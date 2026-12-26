# Surface · English radio calls

Loop 197 seconds. Use or create a tool to record ordinary English
spoken quietly into a headset by workers on shift. Use dry recordings
with a consistent close microphone position. Read each exchange in
order for context, then record each person separately. Let little
words run together. Keep the inflection of someone answering a
familiar colleague, even in the brief acknowledgements.

| Start (s) | Dry length (s) | Voice | Dry WAV | Words |
| --- | --- | --- | --- | --- |
| 2 | 2.88 | Traffic | junction.wav | Fourteen, are you clear of the junction? |
| 7.28 | 3.21 | Driver | moving.wav | Just coming up to it now. There's a crawler coming through. |
| 13.12 | 2.09 | Base | west.wav | All right. Make it the west gate. |
| 17.18 | 1.61 | Driver | copy.wav | West gate, understood. |
| 22.54 | 2.74 | Driver | clear.wav | We're clear of the junction now. You can let them through. |
| 41 | 2.21 | Engineer | sun.wav | The second bank's coming into the sun now. |
| 45.93 | 2.89 | Base | mast.wav | Both rows, or just the one by the mast? |
| 50.68 | 1.43 | Engineer | both.wav | Both of them, yes. |
| 73 | 3.16 | Engineer | main.wav | We're back on the main line now. How does that look from your end? |
| 78.34 | 4.13 | Base | reading.wav | I've got the numbers here. Can you give me another reading on the return? |
| 85.56 | 5.45 | Engineer | dial.wav | Let me just, uh, get round the other side. There it is. Six point two. |
| 93.31 | 2.01 | Base | thanks.wav | That's good, thank you. |
| 114 | 3.43 | Stores | spare.wav | I've got the spare pump here. I'll bring it up on the next run. |
| 119.51 | 2.41 | Base | steps.wav | Good. Leave it by the yellow steps. |
| 125.37 | 2.72 | Base | train.wav | Was that Leela I saw on the early train, by the way? |
| 130.27 | 3.11 | Driver | job.wav | Yeah, she got that job at East Works after all. |
| 135.93 | 3.04 | Base | dad.wav | Oh, good for her. Has she told her dad yet? |
| 141.06 | 1.31 | Stores | told.wav | Who do you think told me? |
| 165 | 2.83 | Driver | ridge.wav | Base, this is Fourteen, back on the ridge. |
| 169.79 | 0.91 | Base | go.wav | Go ahead. |
| 173.09 | 4.55 | Driver | shadows.wav | You might want to tell the next one up, the shadows are right across the bend now. |
| 180.31 | 1.61 | Base | pass.wav | Right, I'll pass that on. |

Traffic has an alert, even baritone. Base has a clear alto and keeps
one eye on the readings. The driver speaks low and occasionally stops
to check the road. The engineer is a middle-aged man with a warm voice,
hesitating as he moves round to read the dial. Stores sounds younger,
almost laughing at the idea that Leela's father might keep quiet about
the job. Let that moment pass quickly. The next call is back to work.

Sound supplied the dry English performances, the carrier hiss and the
tone. Thirteen work lines came from the first trial's dry
recordings. We trimmed long pauses within those lines and recorded
nine more. Make one mono WAV per row using the dry length above.
Leave around 100 ms of space on either side of the speech. Use short
fades on cut edges. The start column is seconds into the whole loop.

## Finish the calls

Use the [reference and two effects from the first trial](radio.mp3.md#the-sound-of-the-link).
Put `tone.wav` and `carrier.wav` alongside the dry WAVs. Use Python 3,
NumPy and FFmpeg with libmp3lame. Run [radio.py](radio.py) from the
project root with fresh private output paths. It also writes a WAV.

```sh
python3 docs/sound/radio.py /path/to/dry /path/to/private/radio-english.mp3
```

For an equivalent process, work at 24 kHz mono. Leave speech timing
intact and omit reverb. Apply the `channel` frequency response, set
each take to −13 dBFS RMS, multiply by 2.4 and apply a hyperbolic
tangent to model saturation. Roll off the upper frequencies with
the `receiver` curve to soften consonants. Set each transmission to
−34 dBFS RMS and taper the first and last 160 samples.

Immediately follow every transmission with a 250 ms, 2480 Hz beep
at −49 dBFS RMS with 4 ms fades. Mix filtered hiss under both the
voice and the beep at −45 dBFS RMS for Traffic, Base and Stores or
−43 for Driver and Engineer. Leave silence after each beep. Keep at
least 1.5 seconds before a reply and longer gaps between exchanges.

Encode mono MP3 with LAME quality 2. Listen for 22 closing beeps.
The decoded loop measures −38.71 dBFS RMS including silence, with
a peak of −19.11 dBFS. The scene applies 0.255 gain at the trial
slider's 100% setting. Judge intelligibility at that level.
