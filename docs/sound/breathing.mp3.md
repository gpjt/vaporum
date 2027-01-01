# Breathing inside the helmet

First breathing comparison. The normal visit uses the [slower recording](breathing-natural.mp3.md).

Use or create a tool that can record or generate a single adult
breathing quietly at rest. The listener should occasionally become
aware of their own breath while looking across the crater. A sharp
intake or a forced exhale can suggest alarm or exertion.

## Make two dry takes

The first performances used Sound. For a fresh performance, keep the
same perspective and person throughout. Put the microphone close,
slightly to one side of the air stream. Record in a dead quiet space.
Keep out speech, heartbeat, clothes, machinery, music and room echo.
There is no dialogue. Save these WAVs in a private directory.

* `calm.wav` (about 47 seconds) — someone sitting comfortably reading
  to themselves, lips together, breathing easily through the nose.
* `still.wav` (about 37 seconds) — the same person watching clouds,
  lips just parted. Soft wisps of unvoiced air with a gentle onset
  and a long release. Leave a little stillness after each breath.

## Edit and render

For new takes, reselect the six inhales in `IN` and seven exhales in
`OUT` in [breathing.py](breathing.py). Each tuple gives the source
(`0` for calm, `1` for still), start and end in seconds. Choose clean
fragments close to the listed lengths. Skip clicks, whistles, rasps,
gasps and throat catches. Check that the two takes sound like one
person. The original cuts only match the original recordings.

Run from the project root with Python 3, NumPy and FFmpeg with
libmp3lame. Choose an existing output folder and fresh filenames.
The script writes both a WAV and an MP3.

```sh
python3 docs/sound/breathing.py /path/to/private/takes /path/to/private/breathing.mp3 --original
```

For an equivalent edit in another tool, follow the numerical settings
in the script.

1. Work in mono at 24 kHz. High-pass twice at 260 Hz and low-pass
   at 2,200 Hz. Cut the fragments, high-pass at 310 Hz, slow each to
   the specified speed and lower pitch to 93% of the original.
2. Reduce prominent nasal resonances using the smoothed spectrum and
   frequency curve in `edit`. Soften pressure peaks over 80 ms. Fade
   each inhale up slowly and let each exhale taper away. Add no reverb.
3. Use `CYCLES` as the cue sheet. Each row gives the start in seconds,
   inhale and exhale indices, their two speed ratios, the gap between
   them in seconds and their individual RMS targets in dBFS. Leave
   silence to the next start. Preserve the variation in level, including
   the breaths that almost disappear. Check the last pause across the
   loop boundary. There are 13 cycles in 62 seconds.
4. Encode the 16-bit WAV as mono MP3 with LAME quality 2. The original
   decodes to −37.66 dBFS RMS including pauses, −14.52 dBFS peak.
   Keep only the finished MP3 in `static/sounds/`.

The trial applies a gain of 0.054 at 100% before the station volume
control. Listen in the airlock and again outside between radio calls.
Check the full loop on phone speaker, desktop and headphones. The
pace and level stay independent of movement and radio activity.
