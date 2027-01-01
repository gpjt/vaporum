# Vaporum Base review of the `between` guide

26 December 2026 · Follow-up to the [first review](https://github.com/gpjt/vaporum/blob/d43ebea/docs/VOICE-BETWEEN-PLAN.md)
and [earlier feedback](VOICE-BETWEEN-FEEDBACK.md)

**28 December 2026 · Listening decisions.** See the
[listening instructions](DESIGN.md#visitor-voice-trial),
[playback rules](../src/85-sound.js) and [browser cases](../test/site.cjs).
Giles approved the room mix, deck isolation, filtered helmet radio and
12 m cutoff. The first trial kept the chamber separate. The revised
implementation connects it through each open door and switches speech
with the suits at 45 and 105 seconds. This supersedes both the static
trial and the continuous pressure blend in the original review below.
The inner threshold at z = −11 belongs to the ramp, following `inLock`.

The maintainer answered all eleven questions and [clarified the closing
fade](#3-how-a-voice-fades-at-a-closed-door).
The [original brief](VOICE-ACOUSTICS.md) and
[proposal feedback](VOICE-BETWEEN-FEEDBACK.md) explain the design.

The original trial pinned `wwwad-core` to
`a740d6930dbdbbee8608a98ab16f47b9f8a2045a358dfc06757cf2524938333e`.
I read “What lies between two people”, “Not done” and the site voice
test header at that revision. Line numbers below refer to its
`docs/VOICE.md`. For the current pin see [package.json](../package.json).
The paper review follows.

**This changes playback only.** The server can still send speech that
the page silences. Nothing here provides privacy. A silenced speaker
still occupies one of our four places. We accept that trade-off.

## 1. What Vaporum would return

All listening values below are **untested starting points**. Giles
will set them by ear with a second person. In particular, try the
radio both dry and centred without filters, then with the proposed
300–3,400 Hz band, at the same level.

Use the feet positions already supplied in [bindSound](../src/85-sound.js).
Classify each endpoint independently. What matters is whether the two
people share air or a radio channel. A ray through the scenery would
wrongly block two astronauts standing on opposite sides of a support.
For this pass all indoor rooms, connecting tubes, stairs and the
Artemis Lounge share ordinary acoustics. Leave indoor bulkheads for later.

The [surface](../src/35-mare.js) is at zero, even beneath the +4 m
promenade, except for the [railway crossing](../src/30-promenade.js).
Use the same outdoor radio in its cutting, down to −3.3 m.
The [ramp and chamber](../src/41-routes.js) need explicit
footprints. On the ramp the floor rises from zero at the inner door
to +4 m at the landing. The chamber itself is at zero. Its east
threshold belongs to the surface, matching the recorded radio.

**Giles approved the first airlock trial.** Treat the chamber as a
vacuum with both doors acoustically shut. Two people in the lock can
talk by helmet radio. A friend on the ramp or outside fades out as
you cross the threshold. Both doorways remain open for walking.
Giles will try that compromise with a second person.

Later, sample one snapshot of the same cycle that drives the doors,
countdown and station sounds. An open inner door joins the chamber to
the base at full pressure. An open outer door joins it to the surface
at zero pressure. During pump-down and refill the occupants can
still hear one another, even as their voices change colour. Base and
surface never connect to one another.

Illustrative site pseudocode. `lockState()` belongs to Vaporum. For
the prototype it returns `{door: 'shut', p: 0}`.

```js
const quiet = { gain: 0 }
const helmet = { level: 0.6, stereo: 0, reverb: 0, highpassHz: 300, lowpassHz: 3400 }

function space([x, y, z]) {
  if (![x, y, z].every(Number.isFinite)) return 'unknown'
  if (y >= 3.9) return 'base'
  if (Math.abs(y) < 0.1 && x >= -18 && x < -12 && z >= -17 && z <= -11)
    return 'lock'
  if (x >= -17 && x <= -13 && z > -11 && z <= 1 &&
      Math.abs(y - (z + 11) / 3) < 0.1) return 'base'
  const ground = Math.abs(z - crossingZ) < 1.8 ? crossingHeight(x) : 0
  return Math.abs(y - ground) < 0.1 ? 'surface' : 'unknown'
}

function between({ me, them, distanceLevel }) {
  const a = space(me), b = space(them)
  if (a === 'unknown' || b === 'unknown') return quiet
  if (a === 'base' && b === 'base') return null
  if (a === 'surface' && b === 'surface') return helmet
  if (a !== 'lock' && b !== 'lock') return quiet

  const { door, p } = lockState()
  if (a !== b) {
    const other = a === 'lock' ? b : a
    if (other === 'base' && door === 'inner') return null
    if (other === 'surface' && door === 'outer') return helmet
    return quiet
  }
  if (!Number.isFinite(p) || p < 0 || p > 1) return quiet
  if (p === 0) return helmet
  if (p === 1) return null
  return {
    level: 0.6 + (distanceLevel - 0.6) * p, stereo: p, reverb: p,
    highpassHz: 300 * Math.pow(20 / 300, p),
    lowpassHz: 3400 * Math.pow(20000 / 3400, p)
  }
}
```

The 10 cm tolerance is my first guess for drawn positions. Check a
remote visitor on the slope, when stepping across each threshold and
after a Places jump. A drawn position can briefly be between floors.
We return `quiet` during that gap. Speech queued then still targets
zero gain once the visitor settles. Listen for a clipped first word.
Check that normal ramp movement doesn't repeatedly cut someone off.
For someone straddling a closing door, voice and walking must agree
on which side that person occupies.

## 2. Cases for Vaporum's `voice.between`

Keep the existing indoor `speaker`, `listener`, side checks, `cfg`
and `ownSound` in [test/site.cjs](../test/site.cjs). Add the following
array under `voice` once the pin changes. Positions are `[x,z]` in
metres. `under` selects a floor. The radio cases at x = 33 now run
beneath the glasshouse, so select ground level explicitly. Turn the
listener sideways where a centred voice might otherwise pass by accident.

```js
const deck = { walk: [-8, -14], under: 5 }
const below = { walk: [-8, -14], under: 1 }
const ramp = { walk: [-15, -8] }                         // y = 1
const insideSill = { walk: [-15, -11.87], under: 1 }   // y = 0
const west = { walk: [-17, -14], under: 1 }
const east = { walk: [-13, -14], under: 1 }
const outside = { walk: [-9, -14], under: 1 }
const radio = { level: 0.6, gain: 1, direct: 0.6, side: 0, stereo: 0,
                reverb: 0, highpassHz: 300, lowpassHz: 3400 }

const deckAt = [-8, 4, -14], belowAt = [-8, 0, -14]
const rampAt = [-15, 1, -8], sillAt = [-15, 0, -11.87]
const westAt = [-17, 0, -14], eastAt = [-13, 0, -14], outsideAt = [-9, 0, -14]

const between = [
  { name: 'along promenade', speaker: { walk: [-8, 6] },
    listener: { walk: [-8, 10] }, metres: 4, hears: 'as usual' },
  { name: 'down through deck', speaker: deck, listener: below,
    speakerAt: deckAt, listenerAt: belowAt, metres: 4, hears: 'nothing' },
  { name: 'up through deck', speaker: below, listener: deck,
    speakerAt: belowAt, listenerAt: deckAt, metres: 4, hears: 'nothing' },
  { name: 'along ramp', speaker: ramp, listener: { walk: [-15, -4.2] },
    speakerAt: rampAt, listenerAt: [-15, 2.267, -4.2], metres: 4.01, hears: 'as usual' },
  { name: 'into lock', speaker: ramp, listener: insideSill,
    speakerAt: rampAt, listenerAt: sillAt, metres: 4, hears: 'nothing' },
  { name: 'back to ramp', speaker: insideSill, listener: ramp,
    speakerAt: sillAt, listenerAt: rampAt, metres: 4, hears: 'nothing' },
  { name: 'together in lock', speaker: west, listener: east,
    speakerAt: westAt, listenerAt: eastAt, metres: 4, hears: radio },
  { name: 'out of lock', speaker: east, listener: outside,
    speakerAt: eastAt, listenerAt: outsideAt, metres: 4, hears: 'nothing' },
  { name: 'back into lock', speaker: outside, listener: east,
    speakerAt: outsideAt, listenerAt: eastAt, metres: 4, hears: 'nothing' },
  { name: 'radio near', speaker: { walk: [33, -10], under: 1 },
    listener: { walk: [33, -6], under: 1, yaw: 90 }, metres: 4,
    hears: { ...radio, distanceLevel: 0.762 } },
  { name: 'radio far and turned', speaker: { walk: [33, -10], under: 1 },
    listener: { walk: [33, 0], under: 1, yaw: 270 }, metres: 10,
    hears: { ...radio, distanceLevel: 0.190 } },
  { name: 'just inside radio range', speaker: { walk: [33, -10], under: 1 },
    listener: { walk: [33, 1.9], under: 1 }, hears: { ...radio, distance: 11.9 } },
  { name: 'just outside radio range', speaker: { walk: [33, -10], under: 1 },
    listener: { walk: [33, 2.1], under: 1 }, hears: { distance: 12.1, direct: 0 } }
]
```

Keep the last two cases consecutive with the same speaker talking.
The server continues sending just beyond the radius. At 12 m exactly
the site can still override `distanceLevel: 0`. Beyond it the hook
is skipped. Use the tighter `distance` tolerance (0.05 m) for that
20 cm move. Reserve `'nothing'` for deliberate silence within range.

The 4 m and 10 m distance levels use the guide's 1.5 m and 12 m example.
The [place](../place.json) allows 5.6 m/s. The header's jump budget is
9 × 5.6 + 2 = 52.4 m per person. The longest move in this order is
the listener's jump from `[-13,-14]` to `[33,-6]`, about 46.7 m.
After the final case the tool returns both people to the original
indoor spots under the same six-second rule. The speaker travels
about 44 m and the listener about 42 m, both within budget. The
maintainer confirmed the order of the radio cases, the ramp height
and the half-pressure figures below.

**Once doors cycle**, repeat the same pairs with the site clock held
at each phase on both pages. This would require a site test fixture.
The tool's six-second jumps cannot select a live door phase reliably.

| Phase | Ramp ↔ lock | Lock ↔ outside | West ↔ east in lock |
| --- | --- | --- | --- |
| Inner open | as usual | nothing | as usual |
| Both shut at half pressure, each direction of travel | nothing | nothing | level 0.681, stereo and reverb 0.5, filters 77.46 and 8,246 Hz |
| Outer open | nothing | radio | radio |

Keep both through-deck cases silent throughout. Separately, with
people stationary, listen to a whole cycle in both directions. Check
an utterance ending just before closure, one starting while shut and
a second audible speaker continuing through the change. The shared
site tool has two people, so the last check needs another participant
or a core fixture.

## 3. How a voice fades at a closed door

The core maintainer confirmed that **one fade applies to the whole
incoming voice**. In the pinned guide, “played at nothing” (466–469)
means a target of zero, subject to the closing fade. A frame queued
just after closure can still play under the tail of that fade.

For continuous speech, each 20 ms step leaves two thirds of the
remaining gain. The maintainer gave these approximate values relative
to the level before closure, assuming the door stays shut.

| Time into the fade | Remaining gain |
| --- | --- |
| 120 ms, when the first frame queued after closure could play | 0.088 after six steps |
| 230 ms | About 1% |
| 300 ms, when that frame plays with the guide's example queue | About 1/400 |
| About half a second | Exactly zero |

This also qualifies the 1.23 s row of the guide's timeline. The
maintainer clarified the fade in the subsequent guide. See the
timeline in `node_modules/wwwad-core/docs/VOICE.md`.
The code is unchanged. Scheduling a separate gain change for each
frame against the audio clock would revisit an approach that left
a voice stuck at one level on an iPhone on 20 December.

**Listening check for Giles.** While one person speaks continuously,
have the other cross the chamber threshold. Listen for a whole
intelligible word after the boundary closes. Repeat when the doors
cycle, this time standing still. If a word gets through, report the
device, direction of travel and circumstances to the core maintainer
so they can revisit the fade. No recording is needed.

## 4. What changed since the first review

- **Timing (questions 1–3).** In a visible page allow up to 20 ms for
  the next check, then roughly 110 ms to reach a tenth of the previous
  gain and 230 ms to reach a hundredth. The echo send follows the
  same fade. Existing echoes decay naturally. Checks continue until
  the last queued words finish. A fresh start sets every parameter
  immediately. While a continuous voice stays at zero gain, core
  updates the other parameters immediately so the returning voice
  comes back in the right band.
- **Which words survive (2, 4).** Core takes the lower gain and the
  lower low-pass cutoff independently at two moments, decode into the
  queue and playback. A closure entirely between those moments leaves
  the frame audible. With a 300 ms queue, a frame queued at 0 ms
  survives a closure from 50 to 150 ms. One queued at 100 ms still
  targets zero on reopening, subject to the fade above. An omitted
  low-pass counts as unlimited.
  The other four values follow the current answer. As pressure rises
  the low-pass can trail the high-pass by the queue duration. Use the
  guide's frequency ratios for the blend and return `null` at full
  pressure to restore the normal indoor path.
- **Tests and diagnostics (5–8).** Check each person's feet within
  0.25 m on both sides of the deck and doors. A distance alone can't
  detect swapped floors. Keep positive controls because our own
  `unknown` branch also returns zero gain. The tool waits 1.5 seconds,
  then checks over 4.5 seconds. Numeric cases check reported values
  only. `side` includes the stereo multiplier. `stereo` and `reverb`
  come from the last answer, defaulting to 1. Core tests the audible
  echo separately. Recently active silenced voices with known positions
  still appear in `hearing()` and `stats().speakers`.
- **Callback contract (9–11).** Budget for bursts and about 100 calls
  per second per active speaker at the upper end. Never count calls
  to time a door. Core copies the numbers, so shared constants are
  safe. Missing, null and undefined fields use defaults. `level`
  replaces the distance curve for both direct sound and echo.
  Compression can wait until we've heard the band-limited radio.

## 5. Risks to check with Giles

- **Phone timing.** Background timers can slow to about one check a
  second (507–509). Try switching apps during speech, returning during
  a different door phase and jumping via Places. Use the same local
  phase for sound, lights and doors. Core supplies no shared clock,
  so listeners can briefly disagree. Recompute the cheap position and
  door checks each call.
- **Failure behaviour.** An invalid result plays the voice “as if
  nothing had been returned” (535). A typo could restore ordinary
  speech through the hull. Prefer validated constants, explicit
  silence for ambiguous geometry and a test for console warnings.
- **Listening and headroom.** Four constant-level voices can add up
  to distortion (652–656). Try overlapping speakers on a phone,
  desktop and headphones. Check that live words remain clear over
  the recorded work channel. Keep live voices on Voices and all
  recorded calls, breathing and suit air on Station sounds. No
  automatic ducking or extra live radio beeps. The tool checks our
  fan-based `ownSound` at the indoor spots before moving outside.
  Keep the visible countdown and door lights useful with audio off.
