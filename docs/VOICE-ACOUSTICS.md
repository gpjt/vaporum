# Voice chat at Vaporum Base

**Historical request to the WWWAD infrastructure maintainer.** Core
implemented `between`. See the [review](VOICE-BETWEEN-PLAN.md), the
[approved live behaviour](DESIGN.md#visitor-voice-trial) and the
[listening checklist](VOICE-LISTENING.md). The gradual pressure blend
below was a proposal. Live speech now switches with the suits.

Stand on the promenade and look down. A friend in a spacesuit can walk
directly beneath you, four metres away. You can wave to each other.
Neither of you should hear a word the other says. A second friend
four metres along the promenade should sound exactly as they do today.

**The smallest useful change is an optional decision on the listener's
page, for each incoming voice.** Can this listener hear this speaker
right now? Vaporum can answer that question. The core can apply the
answer wherever it mixes that voice.

## Must have

- **Silence across a pressure boundary, in both directions.** Suppress
  the direct voice and its contribution to room reverb, even with the
  visitor's reverb setting turned up. Other speakers remain audible.
  Keep ordinary distance, direction and room sound indoors.
- **A decision that can change mid-sentence.** Supply both positions
  in three dimensions, using the same coordinates as `me()` and
  `where(id)`. Vaporum knows about the decks, windows and doors. It can
  also consult the clock. Recheck during playback even if nobody moves.
  Keep a voice silent while either position is unknown.
- **Existing controls still work.** The listener's loudspeaker and
  Voices slider govern every live voice, including the radio. Keep the
  existing microphone consent and sending behaviour. The site needs
  no access to microphone samples. Sites that omit the option should
  sound exactly as they do today.

## The airlock is the interesting case

Imagine two friends going out together. They keep talking as the air
is pumped out. They lose contact with the people in the corridor when
the inner door shuts. They pick up the people outside only when the
outer door opens. Coming back in, the sequence reverses.

| Door state | Who can talk to someone in the chamber? |
| --- | --- |
| Inner open | Others in the chamber and people inside the base |
| Both shut, pumping down | Others in the chamber only |
| Outer open | Others in the chamber and people on the surface |
| Both shut, refilling | Others in the chamber only |

These are the desired rules for the [planned airlock](VAPORUM-BRIEF.md#the-airlock).
The prototype has open thresholds. Eventually the site will use the
same synchronised cycle for the doors, countdown and voice decisions.
The core need never know what an airlock is.

## Nice to have, in order

1. **Helmet radio.** For two people outside, try a constant playback
   gain within earshot, centred in both ears, with no far-ear delay
   or room echo. Turning your head should leave the voice in the
   helmet. A multiplier on the normal distance curve alone can't do
   this. We'd like to be able to replace that curve for this pair.
2. **Radio colour.** Try a narrow speech band and a little compression.
   Keep live conversation easy to understand. The deliberately
   indistinct [recorded work channel](sound/radio-english.mp3.md)
   remains a separate background sound on the Station sounds slider.
3. **A gradual change of sound for the two friends in the lock.** As
   pressure falls, blend their voices from room sound to helmet radio.
   Reverse the blend as the chamber refills. Keep the door rules above
   independent of that blend.
4. **Partial attenuation indoors.** A bulkhead or bend in a passage
   could soften a voice. A gain between zero and one would suffice for
   a first experiment.

## What stays on the server

Please keep the existing selection rules. Vaporum's [place file](../place.json)
sets a 12 m radius and leaves the default limit of four nearest active
speakers. Constant radio gain would apply only to voices the server
already sends. A fifth astronaut can drop out if four nearer speakers
are inside the station and the listener's page silences all four.
We're happy to accept that limitation. No replacement streams, room
identifiers or changes to the wire protocol are requested.

This is a playback effect. A receiving client still gets the selected
audio, so a closed door provides **no privacy guarantee**.

## A possible first implementation

In the version of `wwwad-core` pinned at the time (`39b4d7e`), the
client's `volume()` already has both positions. [Vaporum's voice
setup](../src/85-sound.js) supplies them. A site could return `null`
from `where(id)` to suppress a voice today, but that loses its real
position and conflates a closed door with a missing visitor.

An optional callback taking the two positions and returning a boolean
would cover the essential case. The names and shape are open. For
the later effects, a few per-speaker mix parameters or a core-provided
radio preset would be enough to experiment with.

One detail worth testing is a door closing during speech. The current
client queues audio and feeds a shared reverb. Close both paths for
the affected speaker promptly, even if the last packet has already
arrived. A short decay from words already heard in the room is fine.
No new words should leak through, and reopening the door shouldn't
replay speech from the closed interval. Try this with a second speaker
still talking beside the listener, on a phone as well as a desktop.
