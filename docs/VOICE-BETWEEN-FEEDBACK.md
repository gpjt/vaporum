# Vaporum Base feedback on `between`

26 December 2026 · Response to the core proposal of the same date

**Historical feedback.** The [follow-up review](VOICE-BETWEEN-PLAN.md)
records the answers, including the closing fade. For the shipped
airlock behaviour use [the listening decisions](DESIGN.md#visitor-voice-trial).
The positions and proposed values below belong to the original trial.

**Yes to the proposed interface.** All five controls are useful. The
one thing we'd like resolved before relying on it is what happens when
an airlock door shuts while the last words of a sentence are queued.
The [original brief](VOICE-ACOUSTICS.md) gives the door rules.

## 1 and 6 · Silence and timing

We'd return `{ gain: 0 }` across a pressure boundary, in either
direction. Fifty calls per second per speaker is fine. We only need
position checks and the current phase of the airlock cycle. We'd keep
that cadence during playback, even when both people stand still.

**Please test the last packet.** Suppose a speaker stops, 400 ms of
speech is queued, and the inner door shuts 50 ms later. If core asks
`between` only when queuing a frame, nothing asks again while the
remaining 350 ms plays. The same issue arises if a listener jumps
outside using Places. A 200 ms gap in incoming speech also needn't
mean the previous sound has finished playing.

Please keep checking while queued speech can still be heard, even
without another packet. For a transition to zero, cut both direct
sound and the reverb send promptly, with only a short ramp to avoid
a click. The echo of words already heard can decay. Test reopening
before the queue drains too. No speech suppressed during closure
should play on reopening. A second, audible speaker should carry on
unaffected throughout.

## 2 and 8 · Controls and names

Keep the five names. `level` replaces distance attenuation and `gain`
multiplies the result. That distinction matters here. Indoors we'd
normally return `null`. Outdoors we'd start with
`{ level: 0.6, stereo: 0, reverb: 0 }` and tune by ear.

One useful extra **input** would be `distanceLevel`, the level core
would use without an override. In the chamber we could interpolate
from the radio level to `distanceLevel` as pressure rises, and bring
back stereo and reverb with it. That saves copying core's distance
curve and keeps the indoor end of the transition exact. It would also
help to distinguish the ordinary distance level from the effective
level in diagnostics.

## 3 and 4 · Helmet radio

Yes, a high-pass alongside the low-pass would be worth trying if the
dry, centred voice still sounds like someone standing beside you.
Try roughly 300–3,400 Hz first. Live speech must stay intelligible.
Compression can wait. We're happy to listen to the first version
without the extra filter.

Start with constant level to 12 m and cut there. If walking along
the edge causes distracting dropouts, we can taper `level` over the
last metre ourselves. We accept the existing nearest-four selection,
including slots occupied by silenced voices. This is a playback
effect and provides no privacy guarantee.

## 7 · Vaporum test positions

These are feet positions in metres, in `[x, y, z]` order.

| Case | Speaker | Listener | Expected result |
| --- | --- | --- | --- |
| Existing indoor control | `[-8,4,6]` | `[-8,4,10]` | Ordinary distance and stereo at 4 m |
| Directly under the promenade | `[-8,4,-14]` | `[-8,0,-14]` | Same 4 m, silent both ways, including the reverb send |
| Surface radio | `[33,0,-10]` | `[33,0,-6]` then `[33,0,0]` | Same dry, centred level at 4 m and 10 m, even when turning |
| Radio edge | `[33,0,-10]` | `[33,0,1.9]` then `[33,0,2.1]` | Audible at 11.9 m, silent at 12.1 m |

Vaporum's browser harness confirmed the floor heights. For the stacked
pair use `{ walk: [-8,-14], under: 5 }` upstairs and `under: 1` below.
If the site harness can add only one pair, choose this one and swap
the speakers. Core can simulate the timed door test on the Plain
before Vaporum has working doors.
