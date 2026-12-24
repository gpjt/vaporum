"""Finish edited dialogue WAVs using the cue table in a room's Markdown recipe."""
import argparse
import array
import math
from pathlib import Path
import subprocess
import sys
import tempfile

RATE = 24000
HERE = Path(__file__).resolve().parent


def run(*args, data=b''):
    return subprocess.run(args, input=data, stdout=subprocess.PIPE, check=True).stdout


def ff(*args, data=b''):
    return run('ffmpeg', '-v', 'error', '-n', *args, data=data)


def samples(raw):
    values = array.array('f', raw)
    if sys.byteorder != 'little':
        values.byteswap()
    return values


def rms(values):
    return math.sqrt(sum(x * x for x in values) / len(values))


def render(recipe, folder, output, effect):
    # Each cue supplies the start, dry duration, post-filter dBFS and WAV name.
    lines = recipe.read_text().splitlines()
    duration = int(next(line.split()[1] for line in lines if line.startswith('Loop ')))
    track = array.array('f', [0]) * (duration * RATE)
    end = 0
    for line in lines:
        if not line.startswith('| ') or not line[2:3].isdigit():
            continue
        start, length, target, name = (cell.strip() for cell in line.strip('|').split('|'))
        start = round(float(start) * RATE)
        size = round(float(length) * RATE)
        if start < end or start + size + RATE > len(track):
            raise ValueError(f'Check overlap and loop length at {name}')
        dry = ff('-i', folder / name, '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-')
        if abs(len(dry) // 4 - size) > RATE // 20:
            raise ValueError(f'Edit {name} to {length} seconds including pauses')
        dry = dry[:size * 4].ljust((size + RATE) * 4, b'\0')
        filtered = ff('-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
                      '-af', 'highpass=f=115,lowpass=f=445,lowpass=f=445',
                      '-f', 'f32le', '-', data=dry)
        wet = array.array('f', run(effect, data=samples(filtered).tobytes()))
        level = rms(wet)
        if not level:
            raise ValueError(f'No signal in {name}')
        gain = 10 ** (float(target) / 20) / level
        end = start + len(wet)
        track[start:end] = array.array('f', (x * gain for x in wet))
    if not end or max(map(abs, track)) > .95:
        raise ValueError('Missing cues or insufficient headroom. Check the dry edits.')
    if sys.byteorder != 'little':
        track.byteswap()
    wav = output.with_suffix('.wav')
    ff('-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le',
       wav, data=track.tobytes())
    ff('-i', wav, '-codec:a', 'libmp3lame', '-q:a', '2', output)
    decoded = samples(ff('-i', output, '-f', 'f32le', '-'))
    print(f'{output}  {len(decoded)/RATE:.2f} s  {20*math.log10(rms(decoded)):.2f} dBFS RMS'
          f'  {20*math.log10(max(map(abs, decoded))):.2f} dBFS peak')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('recipe', type=Path)
    parser.add_argument('folder', type=Path, help='Directory containing dry dialogue WAVs')
    parser.add_argument('output', type=Path, help='New MP3 path. Also writes the matching WAV.')
    args = parser.parse_args()
    if args.output.suffix != '.mp3':
        parser.error('Choose an .mp3 output')
    with tempfile.TemporaryDirectory() as tmp:
        effect = Path(tmp) / 'hall'
        run('cc', '-O2', HERE / 'hall.c', '-o', effect)
        render(args.recipe, args.folder, args.output, effect)
