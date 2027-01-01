# Surface · taking turns on the radio

Second radio comparison. The normal visit uses the [English calls](radio-english.mp3.md).

Loop 119 seconds. Use or create a tool to record three people on a
routine shift. Record each person separately with a close, dry headset
microphone. Give them the context of the call they're answering. Use
the invented syllables below with natural English stress and pace.
Let the short vowels run together. Give the call sign and the last
word of each readback a little extra weight.

| Start (s) | Dry length (s) | Voice | Dry WAV | Syllables |
| --- | --- | --- | --- | --- |
| 2 | 2.88 | Base | junction.wav | Tenrick, um, d'ya varren olliveth ma shendle? |
| 7.25 | 3.58 | Driver | moving.wav | Shendle, uh, mi larrin astocka. Brennell a vossick m'day. |
| 13 | 2.09 | Base | west.wav | Merren. Delvick enna rosteck. |
| 16.9 | 1.45 | Driver | copy.wav | Rosteck, merren. |
| 36 | 2.36 | Engineer | sun.wav | Ennevor lissick un a derren shalvey. |
| 41.1 | 1.50 | Base | both.wav | Kelven, shorra. |
| 59 | 2.95 | Engineer | main.wav | Brenna kallick. Fessar i vennin asta vel? |
| 64 | 4.63 | Base | reading.wav | Etterly varren, uh, shennit a dresken velem an theck er brinna? |
| 71.5 | 4.76 | Engineer | dial.wav | Shessa, uh, belleren en dresta halvick. Merren, tessick dree. |
| 79 | 1.39 | Base | thanks.wav | Avrick. Tessel. |
| 99 | 1.89 | Driver | ridge.wav | Delvick, esse Tenrick. |
| 103.3 | 1.41 | Base | go.wav | Tenrick, vellin. |
| 107 | 5.06 | Driver | shadows.wav | Ah, kerrelly draff enna velsa morrin. D'vanna rethin onna brellit uska. |

Base is a woman with a clear, forward alto, brisk and matter of fact.
The driver is an older man with a low, rounded voice who checks the road
between thoughts. The engineer is a man in his fifties with a warm middle
register and a more measured delivery. He hesitates as he reads a dial.
Sound recorded the three parts separately. Let pronunciation vary a little
between speakers. The syllables are a performance guide.

The driver checks in at a junction, receives a direction and reads it back.
The engineer reports on the solar plant, then checks a reading with Base.
Finally the driver calls in from the ridge. Keep pauses inside a call short.
Save a dry mono WAV per table row, including about 0.1 s at each end.
Trim in the quiet gaps and fade the cut edges over about 12 ms.

## Finish the transmissions

Use the [first trial's reference and two effects](radio.mp3.md#the-sound-of-the-link).
Put `tone.wav` and `carrier.wav` beside the dry takes. Run the
[radio renderer](radio.py) from the project root using Python 3, NumPy
and FFmpeg with libmp3lame. Choose fresh private output paths for each run.

```sh
python3 docs/sound/radio.py --second /path/to/dry /path/to/private/radio-dry.mp3
```

For an equivalent edit, work in mono at 24 kHz. Apply the frequency
response in `channel` directly to the dry performance. The syllables
already obscure the words. Avoid phase scrambling and room reflections.
Set the filtered speech to −13 dBFS RMS, multiply by 1.65, apply the
hyperbolic tangent for soft saturation and normalise each call to −29 dBFS
RMS. Fade the edges over 160 samples.

End **every** call with the same 250 ms, 2480 Hz beep at −47 dBFS RMS
with 4 ms fades. Under the voice and beep add filtered radio hiss at
−49 dBFS RMS for Base and −45 for the field crew. Cut the hiss with the
beep. Allow 1.5 to 2.7 seconds of silence for replies and longer breaks
between exchanges. Encode mono MP3 at LAME quality 2. Verify thirteen
closing tones and silence in the gaps. The decoded loop measures
−34.10 dBFS RMS with a peak of −15.14 dBFS. The trial gain is 0.255.
