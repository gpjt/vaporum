"""Edit two private foley takes into the quiet suit breathing loop."""
import argparse
from pathlib import Path
import subprocess
import wave

import numpy as np

RATE = 24000

# In and out points in seconds. Reselect these for new performances.
IN = [(1, 18, 19.05), (0, 15, 16.12), (1, 11, 12),
      (1, 24.51, 25.79), (0, 36.57, 37.83), (0, 32.53, 33.69)]
OUT = [(1, 7.19, 8.96), (1, 14.18, 15.92), (0, 34.06, 35.63),
       (1, 27.56, 29), (0, 38.32, 39.84), (0, 11.98, 13.16),
       (0, 17.48, 18.55)]

# Start, IN index, OUT index, speed of each, gap, RMS of each in dBFS.
CYCLES = [
    ( .25, 0, 0, .67, .91, .08, -31, -38),
    (4.99, 1, 1, .75, .88, .13, -36, -42),
    (9.55, 2, 2, .64, .76, .14, -41, -45),
    (14.86, 3, 3, .77, .78, .12, -33, -36),
    (19.20, 2, 0, .61, .90, .09, -32, -40),
    (24.11, 4, 4, .78, .73, .11, -37, -45),
    (29.35, 5, 5, .70, .64, .14, -41, -43),
    (33.91, 0, 1, .75, .91, .13, -36, -40),
    (38.75, 2, 3, .61, .79, .07, -32, -37),
    (43.20, 0, 4, .67, .73, .10, -37, -39),
    (48.34, 1, 6, .71, .64, .16, -43, -39),
    (52.62, 3, 1, .75, .85, .10, -39, -41),
    (57.38, 5, 2, .71, .80, .04, -30, -36),
]


def filtered(*args, data=None):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', *args, '-f', 'f32le', '-'],
                                  input=data)
    return np.frombuffer(raw, '<f4')


def stretch(part, speed):
    audio = filtered('-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
                     '-af', f'highpass=f=310,atempo={speed/.93},asetrate=22320,aresample=24000',
                     data=part.tobytes())
    # Reduce nasal resonances while keeping the texture of the original air.
    f = np.fft.rfftfreq(len(audio), 1 / RATE)
    spectrum = np.fft.rfft(audio)
    power = np.convolve(abs(spectrum)**2, np.ones(155) / 155, mode='same')
    spectrum *= (power + np.max(power) * .00001)**(-.39)
    spectrum *= np.interp(f, [0, 170, 300, 480, 780, 1450, 2300, 3600, 5500],
                            [0, .01, .28, .66, 1, .95, .6, .35, 0])
    return np.fft.irfft(spectrum, n=len(audio))


def edit(takes, cut, speed, target, exhale, trial):
    source, start, end = cut
    part = takes[source][round(start * RATE):round(end * RATE)]
    if len(part) < RATE // 2 or not np.any(part):
        raise ValueError(f'Check the source breath at {cut}')
    if trial == 3:
        # Slow the original waveform in one pass. Keep the low air sound
        # and avoid both overlapping grains and spectral whitening.
        rate = round(RATE * speed)
        cutoff = 1250 if exhale else 1450
        x = filtered('-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-',
                     '-af', f'aresample={RATE},highpass=f=230,lowpass=f={cutoff}',
                     data=part.tobytes()).astype(float)
        if exhale:
            target -= 1.5
    else:
        x = stretch(part, speed)

    # Smooth pressure peaks over 80 ms. Air flows out more gradually.
    power = np.cumsum(np.pad(x**2, 960))
    env = np.sqrt((power[1920:] - power[:-1920]) / 1920)
    x *= np.maximum(env, .2 * env.max())**(-.74)
    phase = np.linspace(0, 1, len(x))
    attack, release = (.32, .63) if exhale else (.52, .45)
    x *= (np.sin(np.minimum(phase / attack, 1) * np.pi / 2)**2 *
          np.sin(np.minimum((1 - phase) / release, 1) * np.pi / 2)**2)
    return x * 10**(target / 20) / np.sqrt(np.mean(x**2))


def soften_exhale(x):
    # Leave the body of the breath alone and take the edge off the hiss.
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    db = np.interp(f, [950, 1450, 2100, 2800], [0, -1.5, -5, -7])
    return np.fft.irfft(np.fft.rfft(x) * 10**(db / 20), n=len(x))


def render(folder, out, trial):
    filters = 'highpass=f=120' if trial == 3 else 'highpass=f=260,highpass=f=260,lowpass=f=2200'
    takes = [filtered('-i', folder / name, '-ac', '1', '-ar', str(RATE),
                      '-af', filters)
             for name in ('calm.wav', 'still.wav')]
    track = np.zeros(62 * RATE)
    end = 0
    for start, i, j, si, sj, gap, di, dj in CYCLES:
        a = edit(takes, IN[i], si, di, False, trial)
        b = edit(takes, OUT[j], sj, dj, True, trial)
        if trial == 2:
            b = soften_exhale(b)
        at = round(start * RATE)
        release = at + len(a) + round(gap * RATE)
        if at < end or release + len(b) >= len(track):
            raise ValueError(f'Check the breath length at {start} s')
        end = release + len(b)
        track[at:at+len(a)] = a
        track[release:end] = b

    if not np.all(np.isfinite(track)) or np.max(abs(track)) > .95:
        raise ValueError('Check the cuts and peak levels')
    wav = out.with_suffix('.wav')
    with wav.open('xb') as raw, wave.open(raw, 'wb') as f:
        f.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        f.writeframes((track * 32768).round().astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-n', '-i', wav, '-c:a', 'libmp3lame',
                    '-q:a', '2', out], check=True)
    decoded = filtered('-i', out)
    print(f'{len(decoded) / RATE:.2f} s, {10 * np.log10(np.mean(decoded**2)):.2f} dBFS RMS, '
          f'{20 * np.log10(np.max(abs(decoded))):.2f} dBFS peak')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('out', type=Path)
    version = parser.add_mutually_exclusive_group()
    version.add_argument('--original', dest='trial', action='store_const', const=1)
    version.add_argument('--soft', dest='trial', action='store_const', const=2)
    parser.set_defaults(trial=3)
    args = parser.parse_args()
    render(args.folder, args.out, args.trial)
