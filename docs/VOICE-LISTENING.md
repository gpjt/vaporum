# Vaporum Base · two-device listening trial

Allow about 10–15 minutes. A is the talker. B is the listener with
headphones. Use **Places** (the pin) for jumps. Three stops now have
links only. Open [Concourse](https://vaporum.gpjt.dev/#arrive=concourse),
[Window](https://vaporum.gpjt.dev/#arrive=window) or
[Under the tube](https://vaporum.gpjt.dev/#arrive=under-the-tube)
in the same tab, reload and rejoin. Check the speaker’s microphone
after a reload. After each jump give the other figure a moment to settle.

**Completed on the live site at `4c51d46`.** Giles approved the indoor
mix, silence through the deck, filtered radio and 12 m cutoff. He then
confirmed that the revised airlock worked as intended. The optional
unfiltered comparison was unnecessary. The boxes below are for repeat
checks. For the airlock alone, use the setup and [step 4](#4--walk-both-thresholds).

**2 January 2027 · Live Tuning checks passed.** Giles confirmed all
three checks for the core update in `61fffb3`. The plain sound menu
showed only the mix controls. After joining, opening `?sound=tune`
showed **Tuning** expanded with **Reset tuning** and **Copy settings
as JSON**. Reloading after moving the reverb slider restored the
site's value of 0.1. The approved mix was unchanged.

The [approved mix and door rules](DESIGN.md#visitor-voice-trial)
are in [the sound code](../src/85-sound.js). At reset, the two main
sliders both show 100%. The exported defaults are 100 for station
sounds and 85 for live voices. Leave the sliders at reset for a
regression check. Only adjust them to audition a new mix.

## Set up

- [ ] Reload [Vaporum Base](https://vaporum.gpjt.dev/) on both devices.
  Sign in, join in and choose different colours. Keep both tabs visible
  and both screens awake. Check that you can see one another.
- [ ] Once joined, open [Vaporum with Tuning](https://vaporum.gpjt.dev/?sound=tune)
  on B in the same tab. Signing in drops the query. A stays at the
  plain address. Check that B has rejoined.
- [ ] Use separate rooms if possible. If you're alone, put a spoken
  recording on repeat near A's microphone. Use something you're happy
  for other visitors to hear. The server still sends nearby speech
  across boundaries, even when the receiving page silences it.
- [ ] Turn down A's device output to avoid feedback. Switch on A's
  microphone and B's loudspeaker. Leave B's microphone off.
- [ ] On B open the arrow beside the loudspeaker. **Tuning** should
  already be expanded. Use **Reset the mix** for the two volume sliders.
  **Reset tuning** restores the other numbers during this visit.
  Use **Copy settings as JSON** before leaving or reloading if you want
  to keep any changes. Only the main volume adjustments persist.

Use the same conversational voice each time. Pause at each full stop.
For crossings, count steadily without pausing.

> The next ferry leaves at six. I've saved you a seat by the window.
> Shall I get us some tea? One, two, three, four, five, six, seven,
> eight, nine, ten.

At the bottom of **Tuning**, a line shows the nearest active voice's
distance and playback settings. During silence it can disappear. If it
says **0% direct** while A is talking, B is still receiving speech.

## 1 · Set the indoor mix

- [ ] **A at Arrivals, B at Concourse** (3.7 m). On B take **Voices**
  to zero briefly. A should vanish and the fans and recorded conversations
  should remain. Restore Voices. Keep **Station sounds** at 100% to
  start and adjust **Voices** for comfortable conversation.
- [ ] Face A. Under **Tuning**, compare **Reverb amount** at zero
  with the chosen 0.1. Bring it up from zero until the voice belongs
  in the room. Listen to the pauses. Shorten **Reverb length** if one
  sentence runs into the next. Lower **Reverb brightness** if the
  reflections sound hard or metallic. Change one thing at a time.
- [ ] Turn slowly through a full circle. When A is on the left the
  voice should favour the left ear, and likewise on the right. Try
  **Far ear volume** if it feels pinned to one ear.
- [ ] Leave A at Arrivals. Move B to **Window** (8.2 m, quieter),
  **Promenade** (13 m, silent) and **Concourse** (clear again). Listen
  for excessive echo at Window. Increasing **Reverb fades with distance**
  towards 1 makes the echo fade more like the direct voice.
- [ ] Try both at **Artemis Lounge**, a few metres apart. Would you
  happily sit and chat here? It shares the indoor settings with Arrivals.
  On B use **Tuning → Copy settings as JSON** and send the whole result
  to the agent before leaving the page.

## 2 · Check the deck

- [ ] **A at Under the tube, B at Promenade**. On B enable **You →
  Show my position**. Walk straight ahead from Promenade until the
  third coordinate reaches −14. B should be near (−8, 4, −14), directly
  above A at (−8, 0, −14). A should be silent even as the distance
  falls to 4 m. Check for **0% direct** while A counts.
- [ ] Move B to **Under the tube**. The same voice should now be clear
  on helmet radio. For the reverse check, leave B there and walk A from
  **Promenade** to the same point overhead. Return A to **Under the tube**.

## 3 · Check the radio

- [ ] With A stationary at **Under the tube**, select **Under the tube**
  on B again. Walk B straight ahead about 4 m and turn around. The voice
  should stay in the middle with no room echo. **Tuning** should show
  60% and the 300–3,400 Hz filters. Can you distinguish A from the
  recorded work channel? Briefly mute **Station sounds** to check, then
  restore the chosen value.
- [ ] Face away from A again. Walk out to 10 m, then past 12 m and
  back. Expect steady level, a cutoff and a clean return. Judge the
  distance on the readout while A speaks. The server may stop sending
  entirely outside range.
- [ ] Optional for future tuning. On B compare [unfiltered](https://vaporum.gpjt.dev/?sound=tune&helmet=clear#arrive=under-the-tube)
  and [filtered](https://vaporum.gpjt.dev/?sound=tune#arrive=under-the-tube) in the
  same tab, at the same volume. Tap to resume sound if needed. Finish
  on filtered. Only the live radio filters change.

## 4 · Walk both thresholds

- [ ] **A at Airlock, B at Under the tube.** Leave A in the middle of
  the chamber counting. Turn B round to face the surface door. While
  shut, A should be silent at 7 m. As the door opens, listen for A on
  helmet radio before either visitor moves.
- [ ] **Surface door open.** Walk B in, back out and in again. Radio
  should continue without a gap or change in tone across the sill.
  Stay in the chamber, a couple of metres from A.
- [ ] **Refilling.** When the door shuts, recorded work chatter cuts
  out. A continues on radio until the suit comes off halfway through
  refill. Listen for ordinary directional speech at that moment.
- [ ] **Interior door open.** Walk B a few steps up the ramp and back.
  Expect ordinary speech all the way. Stay together through pump-down.
  The recorded conversations stop when the door shuts. A switches back
  to radio as the suit goes on.
- [ ] **With the door between you.** Walk B outside during the next
  opening. Stop just clear of the door. A should fade to silence when
  it shuts and return on radio when it reopens. Repeat on the ramp
  side for indoor speech. The voice should stay silent while the
  opposite door is open.

Switch off A's microphone afterwards. Flag a dropout at an open sill,
a whole word leaking through a closed door or a mistimed suit change.
Include the listening device and direction of travel. No recording needed.

After deploying a new mix, reload and use **Reset the mix** on each
device where you moved the main sliders. Voices should read 100% at
the chosen level. Reloading already restores the site's Tuning values.
