# Helmet breathing with a softer exhale

Second breathing comparison. The normal visit uses the [slower recording](breathing-natural.mp3.md).

Use or create a tool to make the two quiet performances described in
the [first breathing trial](breathing.mp3.md). Follow its instructions
for selecting cuts and setting up Python, NumPy and FFmpeg. Use the
same takes and cut points for both versions when comparing them.
Run [breathing.py](breathing.py) with fresh output paths.

```sh
python3 docs/sound/breathing.py /path/to/private/takes /path/to/private/breathing-soft.mp3 --soft
```

Keep the first trial's processing, timings, inhales and pauses. After
setting the RMS of each exhale, apply the following gain curve to its
Fourier spectrum. Interpolate linearly in dB over frequency and leave
the phase intact.

| Frequency | Gain |
| --- | --- |
| Up to 950 Hz | 0 dB |
| 1,450 Hz | −1.5 dB |
| 2,100 Hz | −5 dB |
| 2,800 Hz and above | −7 dB |

Transform back to the original sample count. Leave the resulting
level alone so the low end stays unchanged. Assemble the same 13
cycles over 62 seconds and encode at 24 kHz mono with LAME quality 2.
The decoded file measures −38.03 dBFS RMS and −14.52 dBFS peak.
Playback gain remains 0.054. Compare `breath=2` and `breath=1` in
the airlock with the same slider settings.
