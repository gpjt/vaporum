# Suit ventilation

Use or create a tool to record or generate 24 seconds of steady air
recirculation inside a sealed helmet. The first take used Sound.
Listen from the wearer's ear. A small, slow blower pushes air through
a fabric-lined duct behind the head. Aim for warm, soft airflow with
just a trace of motor hum and no room echo. Avoid wind gusts, hiss,
whistling, clicks, pulsing or changes of speed. Keep breathing, radio,
speech and music out of the recording.

Choose eleven quiet seconds with no bumps or starts. In the first
recording this was 10.75 to 21.75 seconds. For a new take, listen for
a steady stretch and adjust the start time. Check the motor frequency
before applying the 240 Hz cut below.

Use Python 3, NumPy and FFmpeg with libmp3lame. Put the recording in a
private directory. Choose a fresh output name as the script writes
both WAV and MP3.

```sh
python3 docs/sound/suit-air.py /path/to/private/blower.wav /path/to/private/suit-air.mp3 --start 10.75
```

For an equivalent edit, follow [suit-air.py](suit-air.py).

1. Downmix to mono and keep floating-point precision through filtering.
   The air is very quiet. High-pass twice at 180 Hz, reduce a motor
   resonance at 240 Hz by 7 dB with Q 4, then low-pass at 1,150 Hz.
   Use second-order filters. Resample to 24 kHz.
2. Take the eleven-second section. Crossfade its last two seconds
   into the first two with equal power, using cosine and sine over
   a quarter turn. Follow that join with the seven untouched seconds
   in the middle. Loop the result and listen across the join.
3. Set the nine-second loop to −36 dBFS RMS. Write mono 16-bit PCM
   and encode as MP3 at LAME quality 2. Verify that the decoded loop
   has 216,000 samples. The original measures −36.00 dBFS RMS and
   −22.80 dBFS peak after decoding.

Keep only the finished MP3 in `static/sounds/`. At 100% the trial
gain is 0.045, matching 300% in the first trial. Check the spaces
between breaths on a phone speaker, desktop and headphones. Listen
for any repeating surge or buzz.
