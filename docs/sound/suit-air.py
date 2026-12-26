"""Loop the steady part of a private recording of a small air circulator."""
import argparse
from pathlib import Path
import subprocess
import wave

import numpy as np

RATE = 24000


def decode(path, filters='anull'):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path,
                                   '-af', filters, '-ac', '1', '-ar', str(RATE),
                                   '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4').astype(float)


def render(source, dest, start):
    # Keep the very quiet upper frequencies in floating point throughout.
    air = decode(source, 'aformat=sample_fmts=fltp:channel_layouts=mono,'
                 'highpass=f=180,highpass=f=180,'
                 'equalizer=f=240:t=q:w=4:g=-7,lowpass=f=1150')
    offset = round(start * RATE)
    air = air[offset:offset + 11 * RATE]
    if offset < 0 or len(air) != 11 * RATE or not np.any(air):
        raise ValueError('Choose eleven seconds of steady airflow')

    # Crossfade the last two seconds into the first two. Both edges
    # of the resulting loop are adjacent samples from the same take.
    n = 2 * RATE
    angle = np.linspace(0, np.pi / 2, n)
    join = air[-n:] * np.cos(angle) + air[:n] * np.sin(angle)
    loop = np.concatenate((join, air[n:-n]))
    loop *= 10**(-36 / 20) / np.sqrt(np.mean(loop**2))
    if not np.all(np.isfinite(loop)) or np.max(abs(loop)) > .95:
        raise ValueError('Check the input level and transients')
    wav = dest.with_suffix('.wav')
    with wav.open('xb') as raw, wave.open(raw, 'wb') as f:
        f.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        f.writeframes((loop * 32768).round().astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-n', '-i', wav, '-c:a', 'libmp3lame',
                    '-q:a', '2', dest], check=True)
    decoded = decode(dest)
    if len(decoded) != len(loop):
        raise ValueError('Check encoder padding before looping')
    print(f'{len(decoded) / RATE:.2f} s, {10 * np.log10(np.mean(decoded**2)):.2f} dBFS RMS, '
          f'{20 * np.log10(np.max(abs(decoded))):.2f} dBFS peak')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('dest', type=Path)
    parser.add_argument('--start', type=float, default=10.75)
    args = parser.parse_args()
    render(args.source, args.dest, args.start)
