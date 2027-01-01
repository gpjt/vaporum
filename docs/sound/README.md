# Rebuilding the station sounds

Use or create a tool that can make a new recording from a description
and, for speech, perform the supplied words with distinct speakers.
The first recordings used Sound. The target is a similar impression
in each room. Expect different voices and breaths on each remake.

The [approved mix](../DESIGN.md#checking-the-mix) uses the seven
room conversations, recirculation fans, English radio, natural
breathing and suit ventilation. Only the four earlier radio and
breathing takes need special links. All 15 files below are public.
Live visitor speech has [separate rules](../DESIGN.md#visitor-voice-trial).

| Public asset | Recipe | Duration | Decoded RMS | Peak |
| --- | --- | --- | --- | --- |
| `concourse.mp3` | [Arrivals](concourse.mp3.md) | 111 s | −31.19 dBFS | −8.38 dBFS |
| `promenade.mp3` | [Promenade](promenade.mp3.md) | 47 s | −32.75 dBFS | −12.59 dBFS |
| `station.mp3` | [Station](station.mp3.md) | 61 s | −31.88 dBFS | −9.19 dBFS |
| `garden.mp3` | [Garden](garden.mp3.md) | 67 s | −31.54 dBFS | −10.77 dBFS |
| `gallery.mp3` | [Water Gallery](gallery.mp3.md) | 59 s | −31.89 dBFS | −7.57 dBFS |
| `lounge.mp3` | [Artemis Lounge](lounge.mp3.md) | 83 s | −31.41 dBFS | −9.38 dBFS |
| `airlock.mp3` | [Airlock landing](airlock.mp3.md) | 43 s | −33.31 dBFS | −7.96 dBFS |
| `radio-english.mp3` | [Surface radio](radio-english.mp3.md) | 197 s | −38.71 dBFS | −19.11 dBFS |
| `radio-dry.mp3` | [Second radio trial](radio-dry.mp3.md) | 119 s | −34.10 dBFS | −15.14 dBFS |
| `radio.mp3` | [First radio trial](radio.mp3.md) | 119 s | −33.46 dBFS | −16.45 dBFS |
| `life-support.wav` | [Recirculation fans](life-support.wav.md) | 20 s | −26.57 dBFS | −14.11 dBFS |
| `suit-air.mp3` | [Suit ventilation](suit-air.mp3.md) | 9 s | −36.00 dBFS | −22.80 dBFS |
| `breathing-natural.mp3` | [Helmet breathing](breathing-natural.mp3.md) | 62 s | −38.00 dBFS | −15.22 dBFS |
| `breathing-soft.mp3` | [Second breathing trial](breathing-soft.mp3.md) | 62 s | −38.03 dBFS | −14.52 dBFS |
| `breathing.mp3` | [First breathing trial](breathing.mp3.md) | 62 s | −37.66 dBFS | −14.52 dBFS |

For comparison, use `?sound=tune&radio=1#arrive=lunar-surface`
or `?sound=tune&breath=1#arrive=airlock`. Change 1 to 2 for the
second take and 3 for the approved recording. Explicit `breath`
comparisons omit suit airflow unless you add `&suit=1` before the
hash. Remove the query for the ordinary visit.

For each new sound, put `<filename including extension>.md` here and
add a row. Keep only the finished assets in `static/sounds/`. It is
public. Keep raw recordings, auditions and intermediate edits in a
private folder outside the repository. No original session, proprietary
voice identifier or private file is required for a fresh performance.

The [radio](radio-english.mp3.md), [breathing](breathing-natural.mp3.md)
and [suit ventilation](suit-air.mp3.md)
recipes each have their own finishing script. The steps below apply
to the indoor conversations.

## 1. Record and edit the dry dialogue

Read the entire conversation before casting. Record each person
separately, using the same voice for their replies. Give each actor
the context of the previous line. Use a consistent mic distance and
a relaxed indoor speaking voice. Record in isolation without room
effects, music, footsteps or fans. Look for changes of pace and pitch
that will still be audible after the consonants disappear.

Make one mono WAV per exchange with the name and duration in the recipe.
The table gives absolute start times within the final loop. The script
gives approximate starts **within each exchange**. Keep the written
words, but shift the replies a little to fit the actual breaths.
Leave the internal pauses intact. Trim stray speech, use roughly 20 ms
fades on the cut edges and aim for about −25 dBFS RMS per active turn.
Balance each reply by ear in context. Allow some lines to trail off.
Pad the end with silence if needed. Avoid chopping off the final word.

## 2. Make the voices sound distant

The room recipes double as cue sheets for [render.py](render.py).
It reads the line beginning with “Loop” and the four-column table.
With Python 3, a C compiler called `cc`, and FFmpeg with libmp3lame on
the path, run from the project root. Put the named dry WAVs in a private
directory and substitute its path below. Choose new output names each run.

```sh
python3 docs/sound/render.py docs/sound/concourse.mp3.md /path/to/dry /path/to/private/concourse.mp3
python3 docs/sound/render.py docs/sound/promenade.mp3.md /path/to/dry /path/to/private/promenade.mp3
```

The program also writes a WAV beside each MP3. If those tools are no
longer available, use or create equivalents that perform these steps.

1. Work at 24,000 Hz, mono. Append one second of silence to each dry
   exchange to catch the room decay. High-pass once at 115 Hz and
   low-pass twice at 445 Hz, using second-order filters with Q about 0.707.
2. Run [hall.c](hall.c) with fresh delay lines per exchange. It reads
   and writes little-endian 32-bit floating-point samples on a little-endian
   host. Eight parallel echoes feed four all-pass filters. The integer
   delays in the source are samples at 24 kHz. Mix 0.105 times the direct
   signal with 0.97 times the diffuse reflections. Keep just enough direct
   sound to follow the turns. Avoid a distinct echo or a radio quality.
3. For each filtered exchange including the extra second, measure RMS
   over all samples. Apply a constant gain of 10 raised to the power
   (target dBFS minus measured dBFS) / 20. Use the table's wet RMS.
   Lay these exchanges into silence at their listed starts, through the
   full duration. Leave the end silent so the loop joins cleanly.
4. Save a mono PCM16 WAV. Encode mono MP3 at 24 kHz, variable bitrate
   (LAME quality 2). Decode it again, measure the **whole loop including
   silence** and compare with the table above. Aim within 1 dB of RMS
   and leave headroom for peaks. Runtime gain and the shared slider
   are applied later in `src/85-sound.js`.

## 3. Check in the scene

Make a local preview with the new MP3 under its public filename. Keep
the previous version for comparison. Check both the phone speaker and
headphones, then desktop speakers. You should sense a change of people
even at low volume. If distinct sentences carry over the fans, listen
again with the fans muted and adjust the filter or reflections. Check
the loop seam and both directions through the doorway. The different
loop lengths let the two sides meet at different points each time.

The first three experiments are documented separately for reference
in [retired](retired/). They are outside the current mix.
