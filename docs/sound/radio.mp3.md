# Surface · first radio trial

This is the earlier comparison take. Use the [English calls](radio-english.mp3.md)
for the current sound. The first trial smeared syllables before distortion
and only the controllers had a closing tone.

Loop 119 seconds. Use or create a tool to record four adults in dry mono,
close to a headset microphone. They're partway through an ordinary shift.
Leave room for breaths and words running together. Save one WAV per line
with about a tenth of a second of space at each end. Use these dry lengths
including the pauses. Keep the two controllers distinct.

| Start (s) | Dry length (s) | Voice | Dry WAV | Words |
| --- | --- | --- | --- | --- |
| 2 | 3.62 | Traffic | junction.wav | Fourteen, are you clear of the junction? |
| 7.1 | 3.93 | Driver | moving.wav | Just coming up to it now. There's a crawler coming through. |
| 12.5 | 2.65 | Base | west.wav | All right. Make it the west gate. |
| 16.4 | 2.03 | Driver | copy.wav | West gate, understood. |
| 36 | 2.21 | Engineer | sun.wav | The second bank's coming into the sun now. |
| 41.1 | 1.67 | Engineer | both.wav | Both of them, yes. |
| 59 | 3.51 | Engineer | main.wav | We're back on the main line now. How does that look from your end? |
| 63.8 | 4.91 | Base | reading.wav | I've got the numbers here. Can you give me another reading on the return? |
| 70.7 | 5.84 | Engineer | dial.wav | Let me just, uh, get round the other side. There it is. Six point two. |
| 78.1 | 2.01 | Base | thanks.wav | That's good, thank you. |
| 99 | 3.40 | Driver | ridge.wav | Base, this is Fourteen, back on the ridge. |
| 104 | 0.91 | Base | go.wav | Go ahead. |
| 106 | 5.09 | Driver | shadows.wav | You might want to tell the next one up, the shadows are right across the bend now. |

Traffic is a quietly alert man with an even American baritone. Pause after
the call sign. Base is a woman in her thirties with a clear, forward alto.
She glances at her notes between phrases. The driver has an older, rounded
low voice, checking the road between thoughts. The engineer is a man in
his fifties with a warm middle register and a slight hesitation as he
changes position to see the dial.

## The sound of the link

Listen to the radio check at the start of NASA's
[Trying to Rest](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.posteva.html).
We measured the audio in the first restored video. The speech is
concentrated around 500–700 Hz with little above 2 kHz. The closing
beep lasts about 250 ms near 2480 Hz. For this trial only the controllers
have a closing beep. Omit the opening tone. Sound supplied the original
performances and both effects. No reference audio goes into the loop.

Make two isolated effects. Save a steady high electronic test tone as
`tone.wav`, flat in pitch from 0.5 to 1.2 seconds. Our source measured
988 Hz. If yours differs, replace 988 in the resampling ratio with its
measured frequency. Save at least seven seconds of faint grainy,
narrow-band analogue radio hiss as `carrier.wav`. Keep voices, room
sound and music out of both. Put them beside the dry lines.

With Python 3, NumPy and FFmpeg with libmp3lame on the path, run
[radio.py](radio.py) from the project root using private paths.
Choose a fresh output name. The script also writes a WAV.

```sh
python3 docs/sound/radio.py --first /path/to/dry /path/to/private/radio.mp3
```

To reconstruct the process in another tool, work at 24 kHz mono.
Shift the phase of each voice by a repeatable random amount at 2 Hz
intervals, interpolating the unwrapped angles. Restore the original
speech envelope with a 70 ms moving RMS window. Keep the rhythm but
lose the words. Apply the response curve in `channel`, gently saturate
and set each transmission to −29 dBFS RMS. Add filtered hiss during
the call at −49 dBFS for the controllers and −45 for the field crew.
After each controller add the retuned quarter-second beep at −47 dBFS
with 4 ms fades. End the hiss with the transmission or its beep.
Keep the gaps silent. Encode mono MP3 at LAME quality 2.

Check that the 119-second decoded loop measures about −33.46 dBFS RMS
and leaves ample headroom (first pass peak −16.45 dBFS). The scene
applies a trial gain of 0.255 before the shared volume control.
