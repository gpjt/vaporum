# Helmet breathing at reduced playback speed

Use or create a tool to record the two dry takes described in the
[first trial](breathing.mp3.md). Follow its directions for selecting
quiet inhales and exhales from the same person at rest. For a direct
comparison keep the same cuts. The processing below replaces the
earlier time stretch, spectral whitening and treble adjustment.

Run [breathing.py](breathing.py) with Python 3, NumPy and FFmpeg with
libmp3lame. Put `calm.wav` and `still.wav` in a private folder and use
a fresh output name. The script writes a WAV beside the MP3.

```sh
python3 docs/sound/breathing.py /path/to/private/takes /path/to/private/breathing-natural.mp3
```

For an equivalent edit in another tool, use the cue sheet in
`CYCLES` and the following steps.

1. Make each take mono at 24 kHz. High-pass once at 120 Hz. Cut
   the fragments in `IN` and `OUT`.
2. Play each fragment at the speed in its cue, letting the pitch
   drop with the speed. Resample to 24 kHz. High-pass at 230 Hz and
   low-pass at 1,450 Hz for inhales or 1,250 Hz for exhales. Use
   second-order filters with Q about 0.707.
3. Use the same 80 ms envelope smoothing and soft fades as the first
   trial. Set each inhale to the listed RMS and each exhale 1.5 dB
   below its listed RMS to keep the balance close to the second trial.
   Keep the same start times and pauses between inhale and exhale.
4. Assemble 13 cycles in 62 seconds with silence between them. Encode
   the mono 16-bit WAV as MP3 with LAME quality 2. The decoded file
   measures −38.00 dBFS RMS including pauses and −15.22 dBFS peak.

The playback gain is 0.054. Compare `breath=3` with `breath=2` in
the airlock. Listen for a fixed hollow or metallic sound on either
half of the breath, and check that the quieter breaths still come
through on a phone speaker.
