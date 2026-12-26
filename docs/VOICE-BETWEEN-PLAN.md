# Vaporum Base review of the `between` guide

26 December 2026 · Paper review for the WWWAD core maintainer at `ee5e0f0`

**I could plan the first version from the guide.** The most useful
clarification would be a timeline showing exactly when a shut door
reaches silence and which queued words survive reopening. The other
material gap is how to test loss of a voice at the radius.
The [questions for the maintainer](#3-where-i-had-to-guess) include
the passages I had to interpret.

I used only the requested sections of `docs/VOICE.md`, the header of
`test/tools/voice.cjs` and the worked example in `test/page/plain.js`
for core behaviour. Line numbers below refer to that revision. I
haven't inspected the implementation or run the new tests. The
[previous feedback](VOICE-BETWEEN-FEEDBACK.md) records the earlier
checks of Vaporum's floor heights.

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
promenade. The [ramp and chamber](../src/41-routes.js) need explicit
footprints. On the ramp the floor rises from zero at the inner door
to +4 m at the landing. The chamber itself is at zero. Its east
threshold belongs to the surface, matching the recorded radio.

**Decision for Giles.** Both doorways are currently open for walking.
I propose treating the chamber as the moment just before the outer
door opens, with both doors acoustically shut and the chamber at zero
pressure. This matches the pause with only suit sounds in the current
walk. Two people in the lock can talk by helmet radio. A friend on
the ramp or outside drops out as you cross the threshold. That abrupt
change at a visibly open doorway is a temporary compromise.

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
  return Math.abs(y) < 0.1 ? 'surface' : 'unknown'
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
    highpassHz: 300 - 280 * p, lowpassHz: 3400 + 16600 * p
  }
}
```

The 10 cm tolerance is my first guess for drawn positions. Check a
remote visitor on the slope, when stepping across each threshold and
after a Places jump. A drawn position can briefly be between floors.
Revise the classification if it chatters. The door assignment for a
person straddling a closing door must ultimately agree with walking.

## 2. Cases for Vaporum's `voice.between`

Keep the existing indoor `speaker`, `listener`, side checks, `cfg`
and `ownSound` in [test/site.cjs](../test/site.cjs). Add the following
array under `voice` once the pin changes. Positions are `[x,z]` in
metres. `under` selects a floor. Turn the listener sideways where a
centred voice might otherwise pass by accident.

```js
const deck = { walk: [-8, -14], under: 5 }
const below = { walk: [-8, -14], under: 1 }
const ramp = { walk: [-15, -8] }                         // y = 1
const insideSill = { walk: [-15, -11.87] }             // y = 0
const west = { walk: [-17, -14] }
const east = { walk: [-13, -14] }
const outside = { walk: [-9, -14], under: 1 }
const radio = { level: 0.6, gain: 1, direct: 0.6, side: 0, stereo: 0,
                reverb: 0, highpassHz: 300, lowpassHz: 3400 }

const between = [
  { name: 'along promenade', speaker: { walk: [-8, 6] },
    listener: { walk: [-8, 10] }, metres: 4, hears: 'as usual' },
  { name: 'down through deck', speaker: deck, listener: below, metres: 4, hears: 'nothing' },
  { name: 'up through deck', speaker: below, listener: deck, metres: 4, hears: 'nothing' },
  { name: 'along ramp', speaker: ramp, listener: { walk: [-15, -4.2] },
    metres: 4.01, hears: 'as usual' },
  { name: 'into lock', speaker: ramp, listener: insideSill, metres: 4, hears: 'nothing' },
  { name: 'back to ramp', speaker: insideSill, listener: ramp, metres: 4, hears: 'nothing' },
  { name: 'together in lock', speaker: west, listener: east, metres: 4, hears: radio },
  { name: 'out of lock', speaker: east, listener: outside, metres: 4, hears: 'nothing' },
  { name: 'back into lock', speaker: outside, listener: east, metres: 4, hears: 'nothing' },
  { name: 'radio near', speaker: { walk: [33, -10] },
    listener: { walk: [33, -6], yaw: 90 }, metres: 4,
    hears: { ...radio, distanceLevel: 0.762 } },
  { name: 'radio far and turned', speaker: { walk: [33, -10] },
    listener: { walk: [33, 0], yaw: 270 }, metres: 10,
    hears: { ...radio, distanceLevel: 0.190 } }
]
```

Those last two distance levels use the guide's 1.5 m and 12 m example.
The [place](../place.json) allows 5.6 m/s. The header's jump budget is
9 × 5.6 + 2 = 52.4 m per person. The longest move in this order is
the listener's jump from `[-13,-14]` to `[33,-6]`, about 46.7 m.

**Once doors cycle**, repeat the same pairs with the site clock held
at each phase on both pages. This would require a site test fixture.
The tool's six-second jumps cannot select a live door phase reliably.

| Phase | Ramp ↔ lock | Lock ↔ outside | West ↔ east in lock |
| --- | --- | --- | --- |
| Inner open | as usual | nothing | as usual |
| Both shut at half pressure, each direction of travel | nothing | nothing | level 0.681, stereo and reverb 0.5, filters 160 and 11,700 Hz |
| Outer open | nothing | radio | radio |

Keep both through-deck cases silent throughout. Separately, with
people stationary, listen to a whole cycle in both directions. Check
an utterance ending just before closure, one starting while shut and
a second audible speaker continuing through the change. The shared
site tool has two people, so the last check needs another participant
or a core fixture. Try the radio edge at `[33,1.9]` and `[33,2.1]`
with the same speaker at `[33,-10]`. Expect radio then silence.

## 3. Where I had to guess

References below use **Guide** for `docs/VOICE.md`, **Header** for
`test/tools/voice.cjs` and **Plain** for `test/page/plain.js`.
These questions concern the written contract. I haven't verified
whether any of them affect the implementation.

### Door timing and playback

1. **How hard is zero?** Guide 388 says “0 is silence”, 443–445 says
   “a door that shuts cuts off the words already waiting”, and 449 says
   “A change glides over about a tenth of a second”. Does zero bypass
   the ordinary glide on both the direct path and the echo send? Can
   the next syllable still be heard during that tenth of a second?
   A click-free cut with a stated maximum delay would help.
2. **Close and reopen inside the queue.** Guide 441–442 says “both
   when it arrived and while it is played: the lower of the two answers”.
   A frame arrives at 0 ms while open, the door shuts at 50 ms, opens
   at 150 ms, and the frame plays at 300 ms. Both endpoint answers are
   open. Does the frame survive? “The voice comes up only when what is
   playing arrived after” (446–447) suggests it is discarded. Please
   distinguish this from a frame arriving at 100 ms, which is clearly
   suppressed. Does “arrived” mean received or decoded and queued?
3. **First word.** Guide 452–454 says “Except when nothing of that
   voice is sounding”. Does that include a continuous speaker with
   `gain: 0`, a queue that has yet to start, or just an empty queue?
   I'd expect a voice coming back through an opening to start with
   the correct filters, even after a jump.
4. **Filter transition.** Guide 428's lock example ends with
   “stereo: p, reverb: p” and omits the radio filters in 427. At
   `p = 0` that gives a different voice from the surface. I supplied
   my own interpolation. Guide 448 says “The other four numbers follow
   the answer of the moment”. That means the low-pass can lag pressure
   recovery by up to 400 ms while the high-pass follows it immediately.
   Is bypass treated as unlimited bandwidth for the lower-of-two rule?
   Is the brief asymmetric colour intentional?

### What gets measured

5. **Radius.** Guide 361–362 says “Past it a voice is played at
   nothing”, Plain 69 says “as loud at twelve metres as at one”.
   Does `between` run at exactly 12 m when `distanceLevel` is zero?
   Header 32 defines `'nothing'` as “silent, though the server is still
   sending it”. I can't express an absent stream with that expectation.
   I've kept the edge check separate. The half-metre tolerance also
   exceeds the 20 cm separation of our edge spots.
6. **Reported and applied values.** Guide 473–477 distinguishes “what
   you last answered” from “as they are in use at that moment”. Header
   33–36 accepts “stereo and reverb”, which the guide doesn't list as
   separate top-level readings. Does the tool read those from
   `between`? Is `side` after the stereo multiplier? Does the tool
   wait for the queue, eased positions and glides to settle before
   checking `direct` and filters? I assumed settled values and an
   effective `side` of zero.
7. **Silent voices.** Guide 471 says “for each voice being heard”.
   Can I find a received but silenced voice in `hearing()`, only in
   `stats().speakers`, or neither? For Header 32, how does the tool
   distinguish deliberate silence from loss of the speaker's position
   during a jump? A worked silence assertion would help.
8. **Nominal agreement can hide a gap.** Header 28–29 says distance
   “shows that both got there”. Swapping two people across the deck
   leaves distance unchanged, as does leaving both at the previous
   pair of positions 4 m apart. Does the tool confirm actual positions
   or receipt of the moves too? Header 39–40 explicitly turns reverb
   off. The site cases can check the requested send, but can't detect
   an audible echo leaking through a closed door.

### Smaller wording points

9. Guide 432–438 says “again every 20 ms” while queued, then “It is
   not asked about someone who is silent.” Plain 65 says “fifty times
   a second”. I budget for up to 100 calls per active voice per second,
   including checks after sending stops. Guide 435's “four people at
   most” is our default, configurable per 355–360.
10. Guide 382 allows “`null` or `undefined`” but 463 warns about
    “something that is not an object”. Explicitly exempt both clear-path
    returns. Is an explicit `undefined` **field** also allowed? I'd
    omit it. Plain 87 returns the shared `RADIO.on` object, so I assume
    immutable constants are safe to reuse and core won't modify them.
11. Guide 393 says reverb multiplies the send “after `gain`”. The
    worked calculation at 399–411 covers direct speech only. Does
    overriding `level` also replace the distance input to the echo
    calculation? This affects the half-pressurised chamber. Also,
    “turned down for distance” in “Not done” (537) only holds when
    the site leaves the distance curve in place.

## 4. Compared with our earlier requests

The guide covers the six controls, actual feet coordinates, unknown
positions, `distanceLevel`, per-speaker diagnostics and checks after
the final packet. No new server feature is needed. The arrival-time
restriction on gain and low-pass goes further than the proposal.
The remaining uncertainties are the precise cut and reopening rules
above. “For a radio more than a narrow band” (533–535) explicitly
defers compression, which we were happy to defer. I found no missing
control that would prevent a first listening trial.

## 5. Risks to check with Giles

- **Phone timing.** “About one a second” for background timers
  (457–459) could let the whole queue play after a door shuts. Try
  switching apps during speech, returning during a different door
  phase and jumping via Places. Use the same local phase for sound,
  lights and doors. Guide 518–519 says “Core gives a page no shared
  clock”. Two listeners can disagree briefly. Don't cache a door
  decision for the suggested tenth of a second across a phase change.
- **Failure behaviour.** An invalid result plays the voice “as if
  nothing had been returned” (466). A typo could restore ordinary
  speech through the hull. Prefer validated constants, explicit
  silence for ambiguous geometry and a test for console warnings.
- **Listening and headroom.** “Nothing holding the total down”
  (520–521) matters when four voices stay at constant level. Try
  overlapping speakers on a phone, desktop and headphones. Check that
  live words remain clear over the recorded work channel. Keep live
  voices on Voices and all recorded calls, breathing and suit air on
  Station sounds. No automatic ducking or extra live radio beeps.
  Our existing `ownSound` reads the indoor fans and goes to zero
  outside. Confirm the tool checks it at the original indoor spots.
  Keep the visible countdown and door lights useful with audio off.
