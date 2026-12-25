"""Edit dry dialogue and two recorded effects into the surface radio loop."""
import argparse
from pathlib import Path
import subprocess
import wave

import numpy as np

RATE = 24000


def load(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path,
                                   '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4').astype(float)


def rms(x):
    return np.sqrt(np.mean(x ** 2))


def level(x, db):
    measured = rms(x)
    if not np.isfinite(measured) or measured == 0:
        raise ValueError('Missing or silent recording')
    return x * (10 ** (db / 20) / measured)


def taper(x, n):
    fade = np.linspace(0, 1, n)
    x[:n] *= fade
    x[-n:] *= fade[::-1]
    return x


def channel(x):
    # Smooth frequency response shaped to the opening check in Trying to Rest.
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    db = np.interp(f, [0, 160, 300, 490, 610, 900, 1450, 1800, 2100, 2700, 3400],
                      [-70, -36, -12, 3, 5, 0, 4, 1, -8, -20, -64])
    return np.fft.irfft(np.fft.rfft(x) * 10 ** (db / 20), n=len(x))


def first_trial_effect(x):
    # Spread the recorded voice across nearby syllables with varying
    # delay per frequency. Preserve its spectrum and syllabic stress.
    pad = RATE // 2
    padded = np.pad(x, pad)
    freq = np.fft.rfftfreq(len(padded), 1 / RATE)
    phase = np.random.default_rng(1979).uniform(-np.pi, np.pi, 6001)
    shift = np.interp(freq, np.arange(len(phase)) * 2, np.unwrap(phase))
    shifted = np.fft.rfft(padded) * np.exp(1j * shift)
    result = np.fft.irfft(shifted, n=len(padded))[pad:-pad]
    # Restore the shape of the original breaths and vowel stress.
    def envelope(samples):
        power = np.cumsum(np.pad(samples ** 2, 840))
        return np.sqrt((power[1680:] - power[:-1680]) / 1680 + 1e-6)
    return result * np.clip(envelope(x) / envelope(result), .1, 5)


def receiver(x):
    # Soften the consonants after saturation without moving the syllables.
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    db = np.interp(f, [0, 450, 650, 980, 1370, 1800, 2300, 3100],
                      [0, 0, -3, -12, -20, -25, -30, -40])
    return np.fft.irfft(np.fft.rfft(x) * 10 ** (db / 20), n=len(x))


def render(folder, out, recipe):
    first = recipe == 'radio.mp3.md'
    english = recipe == 'radio-english.mp3.md'
    lines = Path(__file__).with_name(recipe).read_text().splitlines()
    duration = int(next(s.split()[1] for s in lines if s.startswith('Loop ')))
    track = np.zeros(RATE * duration)
    rng = np.random.default_rng(1979)
    # Retune and trim a steady recorded beep to match the reference.
    tone = load(folder / 'tone.wav')
    positions = .5 * RATE + np.arange(6000) * 2480 / 988
    if positions[-1] >= len(tone):
        raise ValueError('Need a longer stretch of steady tone')
    tone = np.interp(positions, np.arange(len(tone)), tone)
    beep = taper(level(tone, -49 if english else -47), 96)
    hiss = channel(load(folder / 'carrier.wav')[2400:7 * RATE])
    end = 0
    for line in lines:
        if not line.startswith('| ') or not line[2].isdigit():
            continue
        start, length, who, file, _ = [s.strip() for s in line.strip('|').split('|')]
        a, n = round(float(start) * RATE), round(float(length) * RATE)
        x = load(folder / file)
        if abs(len(x) - n) > RATE // 20:
            raise ValueError(f'Edit {file} to {length} seconds')
        x = np.pad(x[:n], (0, max(0, n-len(x))))
        voice = channel(first_trial_effect(x) if first else x)
        voice = np.tanh(level(voice, -13) * (2.4 if english else 1.65))
        voice = level(receiver(voice), -34) if english else level(voice, -29)
        local = who in ('Traffic', 'Base', 'Stores')
        b = a + n
        sign_off = local or not first
        stop = b + (len(beep) if sign_off else 0)
        if a < end or stop >= len(track) or (not first and end and a - end < 1.5 * RATE):
            raise ValueError(f'Check timing and pause before {file}')
        end = stop
        track[a:b] = taper(voice, 160)
        if sign_off:
            track[b:stop] = beep
        offset = rng.integers(len(hiss) - (stop - a))
        carrier = hiss[offset:offset + stop - a]
        hiss_db = (-45 if local else -43) if english else (-49 if local else -45)
        track[a:stop] += taper(level(carrier, hiss_db), 180)
    if not end or np.max(abs(track)) > .95:
        raise ValueError('Check headroom')
    with out.with_suffix('.wav').open('xb') as wav, wave.open(wav, 'wb') as f:
        f.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        f.writeframes(np.rint(track * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-n', '-i', out.with_suffix('.wav'),
                    '-codec:a', 'libmp3lame', '-q:a', '2', out], check=True)
    decoded = load(out)
    print(f'{len(decoded) / RATE:.2f} s, {20 * np.log10(rms(decoded)):.2f} dBFS RMS, '
          f'{20 * np.log10(np.max(abs(decoded))):.2f} dBFS peak')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('out', type=Path)
    trials = parser.add_mutually_exclusive_group()
    trials.add_argument('--first', dest='recipe', action='store_const', const='radio.mp3.md',
                        help='Rebuild the first trial with phase processing')
    trials.add_argument('--second', dest='recipe', action='store_const', const='radio-dry.mp3.md',
                        help='Rebuild the second trial with invented syllables')
    parser.set_defaults(recipe='radio-english.mp3.md')
    args = parser.parse_args()
    render(args.folder, args.out, args.recipe)
