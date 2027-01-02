# Working on the Vaporum scene

Start with the [project rules](../AGENTS.md) and [review workflow](../AGENTS.md#reviewing-work-with-giles).
Paths in code spans and commands are relative to the repository root.
For the current experiment and agreed views, see [DESIGN.md](DESIGN.md).

[Code map](#how-the-code-is-laid-out) ·
[Walking, visitors and rendering](#things-that-are-easy-to-get-wrong) ·
[Static files](#pictures-models-and-sounds) ·
[Station sound](#sound) · [Live voice](#voice)

## How the code is laid out

`build.mjs` joins the shared code and `src/*.js`, in name order, into
`src/page.html`, and writes `dist/index.html`: the whole site in one
file. There is no bundler. The files share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown on
  a black screen while the place is made.
- `src/00-setup.js` the renderer, the camera, the lights, and
  `picture()`, which fetches a picture from `static/pictures/`.
- `src/20-build.js` the shapes: `block`, `post`, `steps` (a flight
  rising north, south, east or west), `standOn`. Read its top: it says
  what makes a thing solid and what makes it a floor.
- `src/40-scene.js` **the place itself. Start here.** Files 25
  through 39 build the scenery and staged figures. See `docs/DESIGN.md`
  for their roles. Mark indoor finishes with `interior`. The sun shadow
  map is drawn once.
- `src/35-square.js` builds Station Square on the first floor query
  there, including a direct arrival. When the camera enters the square,
  `squareView()` swaps the distant station shell for the interior and
  extends the view to Mare Central. Keep the camera and the painted
  depth pass in sync on the return to the crater too.
- `plant()` in `src/32-fittings.js` serves every room. Its leaf motion
  assumes two consecutive copies of each blade with three vertices
  across each fold. Revisit `addLeafMotion` if changing that geometry.
- `src/37-travellers.js` and `src/38-information.js` show how to move
  an illustrated figure. Set each joint's pivot **before** attaching
  the world-space mesh returned by `flush(false)`. Three.js preserves
  the world pose at attachment. Moving the pivot afterwards will
  carry the whole limb with it. See `docs/DESIGN.md` for preview times.
- `src/39-stroll.js` places the promenade traveller's boots. Both
  landing marks at a stop are needed so there's a planted foot as
  well as a swinging one on the first and last steps. He has no
  fixed collider at the window. His three stops and approaches are
  in `src/39-itinerary.js`. Keep the final straight perpendicular
  to the way he faces at rest so he can turn in either direction.
  The six tea walks in `test/walk.json` follow the actual step marks.
  Recheck them when moving the beds, station glass or Information.
- `src/42-airlock.js` drives both doors, their colliders, the gauges,
  station sounds, visitor suits and live voice from one two-minute cycle.
  Use `__dbg.lockAt(seconds)` to sample a phase in a manual test. A
  `lockTime` in both visitors' test views holds that phase during the
  two-browser voice checks. For continuous walks
  the third argument of `__dbg.trace` maps waypoint indices to seconds
  to advance the lock before walking to that point.
- `src/42-recovery.js` takes the [air recovery plant](DESIGN.md#air-recovery)
  through that same cycle. Keep the pressure dials inside and the
  route to the west passage clear.
- `src/42-garden.js` builds the dome, the west link and the water
  gallery return. Keep both walking routes and the tea stop clear.
- `src/41-routes.js` builds the tower, ramp and airlock.
  The surface, deck and lounge overlap in plan. Use the optional
  height limit in Places and test walks to reach a lower floor.
  Keep the collar in `src/41-tower.js` hollow for the spiral stair.
  Match the buttresses to the underside of `shell` in `src/43-artemis.js`.
  Check the circuit around the footing with the walking tests.
- `src/41-gondola.js` runs the [inspection round](DESIGN.md#glazing-dock).
  Keep the turning circle clear and the workshop and gondola inaccessible
  to visitors, even with the gate open.
- `src/26-print.js` switches the study between Painted (default) and
  Original (`c8bf208`). Both live and test frames use `renderStudy()`.
  Keep the paper and brush textures anchored to the scene. The owner
  found grain fixed to the screen distracting during movement.
  For matching Original shots, add this field to a shot spec. Keep
  the brush seed independent of the scenery so both show the same place.

  ```json
  "eval": ["document.getElementById(\"original\").click()"]
  ```
- `src/60-portal.js` the portal: where it leads and when a visitor is
  in it.
- `src/79-cast.js` the six indoor avatars. Use the visitor's colour
  for their appearance and build across visits and suit changes.
- `src/79-suits.js` the articulated pressure suits. They share the
  visitor's walking phase with the indoor figure through a suit change.
  Giles wants to revisit running animations once custom avatar
  support is ready.
  See the to-do list in `docs/DESIGN.md`.
- `src/80-visitors.js` the outfit choice and the join to the shared
  visitors code. `src/81-wardrobe.js` is the temporary solo viewer at
  `?avatars=1`. It uses the same figures without connecting to presence.
  Keep the view at the standing eyes or visor of the accepted build.
  Core calls `dress` for the local visitor too, without a label or a
  remote person. Use `worn` and `net.drawnAs` for changes, including
  a suit switch while standing still. Keep the camera near plane at
  0.1 m or less. Check both directions in `shots/eyes-*.jpg`.
- `src/85-sound.js` the join to the shared voice chat and sound
  controls ([Voice](#voice)).
- `src/90-walk.js` the places, the join to the walking library, the
  pictures on the Places and Full screen buttons, the frame loop, and
  the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `leftovers.mjs` lists what is left of the template's own names
  (`npm run leftovers`): for after the site has been named.
- `TEMPLATE-NOTES.md` notes for the template maintainer. See the
  [project rules](../AGENTS.md#rules).

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.

## Things that are easy to get wrong

- Drawing a thing does not make it solid, and does not make it a floor.
  `block` adds a collider unless told `{ solid: false }`. The walker
  needs a matching entry in `floors`. Use `standOn` for a flat or sloping
  rectangle. `steps` adds a slope beneath the drawn treads. A missing
  floor can stop a visitor even when there is no collider in the way.
- Where one floor is above another (a bridge over a path, an upstairs
  room), putting a visitor at a spot puts them on the highest floor
  there. To mean a lower one, give its height: a sixth value in a
  place in `PLACES`, `"under"` in a picture
  (`{"walk":[4,-3],"under":0}`), the fourth argument of `__dbg.walk`
  in a route (`__dbg.walk([4,-3],[4,2],undefined,0)`). Give routes
  both over and under.
- Building a floor over something changes the meaning of what is under
  it. Every place, route and picture at that spot that gave no height
  now means the new floor: a place moves up a storey, and a route sets
  off from the wrong level and ends somewhere odd though nothing on
  its way has changed. When you add a floor above anything, give the
  height to each place, route and picture beneath it in the same piece
  of work. Two things are there to catch it: a route's result has
  `y0`, the height it set off from, and `npm run test:page` checks
  each place's height against `place.json`.
- A collider stops anyone whose body is level with it, whichever floor
  they are on: it is passed over or under only if its top is less
  than 0.3 m above their feet, or its bottom more than 1.75 m above
  them. So a rail on a bridge must not reach down to the path beneath,
  and the path's own floor must still be there under the bridge.
- A doorway is narrower to walk through than it looks. A visitor is a
  circle 0.38 m in radius, so an opening 1.6 m wide leaves their
  middle 0.84 m of room. Give a route that comes at it from an angle
  and one that hits the jamb, not only one down the middle.
- A portal's test for "walked in" must end on the far side of the
  doorway as well as the near (`src/60-portal.js`). A test with no far
  side can take someone walking behind the wall.
- A watcher (someone who has not signed in) is not shown people as
  they are. The server gives each person a number for a name and a
  colour picked at random, and picks again whenever that person joins
  in afresh, which changing their name or colour does. So check how
  visitors look to each other from two browsers that have both joined
  in. From a signed-out window the colours look wrong, and are meant
  to.
- A visitor's `id` is theirs for one stay: it is new when they come
  back, and when they change their name or colour. So is the number
  handed to `dress`, which is made from it (`dress` is where a site
  gives each new visitor what its figures need: see the top of
  `node_modules/wwwad-core/client/wwwad-visitors.js`). If a figure has
  something that should belong to the person, such as which of several
  characters they are, take it from their colour or name, and by the
  same rule wherever else it shows.
- Two boxes of different colours that meet edge to edge can show a
  hairline of sky between them. Let one lap a little into the other.
- A static file's name must be right to the letter, capitals included.
  `Sign.PNG` is not `sign.png` on the machines sites are served from,
  whatever the machine it was made on says. A file or folder whose
  name starts with a dot is never served.
- A picture's colours come out wrong unless the texture is marked as
  holding screen colours (`texture.colorSpace = THREE.SRGBColorSpace`,
  which `picture()` does). A picture that is not lit, like the one in
  the doorway, goes on a `MeshBasicMaterial`.
- three.js is loaded from a CDN at the version in `src/page.html`'s
  import map. Keep it the same as `three` in `package.json`: the tests
  serve it from `node_modules`.
- A heading of 0 looks north, along -Z, and positive turns left (west).
  The page's own angles are radians; `PLACES`, `place.json` and the
  protocol use degrees.
- The server does not know where the walls are. Only this page keeps
  people out of them.

## Pictures, models and sounds

The page is one file, and what would make it heavy is kept out of it:
a picture, a model or a sound is an ordinary file beside the page,
which the page asks for once it has started. See `src/60-portal.js`
for the Interstice picture. The full guide is in
`node_modules/wwwad-core/docs/STATIC.md`. In short:

- **Where the files go.** `static/pictures/`, which `place.json` lists
  under `"static"` with the name `pictures` and the address
  `/static/pictures/`. For another kind of file, add a folder and an
  entry of its own (`static/models`, say, named `models`, at
  `/static/models/`). They are committed with the rest.
- **How the code asks for one.** For a picture to put on a surface,
  `picture('name.jpg')` in `src/00-setup.js` gives a promise of a
  texture. For anything else, `wwwadStatic('models', 'hall.glb')` gives
  the file's address, for whatever loads it. Never write the address
  out by hand: the build puts the addresses from `place.json` into the
  page, and they are relative to the page on purpose.
- **A file arrives after the page, or never.** Draw what uses it
  without it first, and leave it all right like that: the doorway is a
  sheet of light until its picture comes. Whatever loads a file must
  add a promise to `arriving` (as `picture` does) that settles when the
  file has come or been given up, and must not let a failure go
  uncaught.
- **Opened straight from disk, the page gets none of them.**
  `dist/index.html` opened as a file, with no web server, starts and
  can be walked, and the doorway stays a sheet of light: a browser will
  not let a page opened from disk read other files into its scene
  (seen in Chromium). To see a file in its place, serve the site:
  `npm run serve`.
- **The tests.** A file that the page asks for and does not get fails
  `npm test`, so a name typed wrongly is found there. The tests also
  hold every file back, and the place must still start
  (`npm run test:page`). `test/door.json` and `test/door-without.json`
  are the two specs to copy for something new: each asserts what the
  page reports and takes pictures, the second with `"noStatic": true`.
- **Look at it both ways**: with the file, and with `"noStatic":true`
  in the spec, which is what a visitor sees until it arrives.

  ```
  npm run shot -- '{"shots":[{"out":"shots/door.jpg","walk":[4.5,0],"yaw":270}]}'
  npm run shot -- '{"noStatic":true,"shots":[{"out":"shots/door_without.jpg","walk":[4.5,0],"yaw":270}]}'
  ```
- **Size.** A file is downloaded by every visitor, often on a phone.
  The site's own server also sends each file whole and gives it ten
  seconds to go, which suits pictures and small models and not big
  files (`STATIC.md`, "What the server is not good at"). Say so to the
  owner before adding anything of more than a megabyte or two.
- **What is already there.** `static/pictures/interstice.jpg` was
  made in the Interstice's own repository; `docs/DESIGN.md` says how.
  A picture of someone else's place is theirs: ask before using one.

## Sound

Keep only finished sounds in `static/sounds/`. For every sound add
`docs/sound/<filename including extension>.md` to the repo and update
`docs/sound/README.md`. Giles wants another agent to be able to
**use or create a tool** to make a comparable recording, even without
the original provider or session. Give the voice characteristics,
transcript where applicable, timings, filtering, room treatment,
encoding and measured RMS of the finished file. Keep source recordings,
auditions and continuation files private and outside the repo.

The current baseline applies Giles's 125% ventilation, 65% conversation,
300% breathing and 300% radio settings to the previous mix. All four
now read 100% in `?mix=1`. See `baseMix` in `src/85-sound.js`.
Giles wants the five trial sliders hidden. Only `mix=1` and the
test harness enable them and apply saved adjustments. The separate
**Tuning** section in the shared menu appears for joined visitors at
`?sound=tune`, including comparison links with other parameters.
Those links alone leave the five station sliders hidden.
When baking in another mix, change the storage key so the old trims
do not apply twice. Compare with `?sound=tune-two` for Arrivals and
Promenade alone or `?sound=3` for fans alone. Keep each inhabited room's
conversations distinct, with crossfades at openings, varied pairs,
pauses and turns. Avoid crowd swells.

The third trial slider controls the surface radio independently. Keep
the working channel quiet, with no static between transmissions.
Giles wants a closing beep after every speaker and a pause before the
reply. Use normal English for routine work with occasional chat.
Giles found the rhythm of invented syllables odd. Keep the voices
low and use radio distortion. The first trial's phase processing
caused a pre-echo. See `docs/sound/radio-english.mp3.md` for the separate
finishing process. In the chamber, the radio plays only while the
surface door is open. It stays available outside. Giles wants the
recorded ramp conversations to follow the interior door in the same
way. Both speech tracks are quiet in the sealed chamber. Only the
fans, breathing and suit ventilation follow pressure.

Giles wants calm, ordinary breathing inside the helmet. Keep it faint,
with no panting, gasps or change of pace when running. The fourth trial
slider isolates its level. Giles found the first trial bright,
especially on the exhale. The second still sounded like a flanger
paused at the high point of its cycle. The third uses plain resampling
and keeps more of the low end. See `docs/sound/breathing-natural.mp3.md`.

The fifth slider controls suit ventilation. Giles approved 0.045
at 100%, just at the edge of hearing. Keep it independent of the
base fans and the breathing level. Compare `?sound=tune&suit=1` with
`?sound=tune&suit=0`. Suit airflow and breathing fade together as
chamber pressure changes. See `docs/sound/suit-air.mp3.md`.

- **Give it to the sound controls; do not add a button for it.** The
  loudspeaker at the top right is the one switch for everything a
  visitor hears, and its menu gains a slider for the place's sound
  beside the one for voices. `src/85-sound.js` connects the loops
  through `background` and `backgroundLabel`, and
  `node_modules/wwwad-core/docs/VOICE.md`, "A site with a sound of its
  own", says exactly when your function is called and with what, and
  how loud to make it beside people's voices. `npm run test:voice`
  checks the fades and missing files, then the loudspeaker and slider
  via `ownSound` in `test/site.cjs`. Tests opt in with `ambience: true`.
- **You cannot hear it, and must say so.** The owner's ears are the
  only test of whether a sound is any good, or can be heard at all.
- **Ask the owner to listen three ways before calling a sound done:**
  on a phone's own speaker, on a desktop, and through headphones. A
  small speaker gives almost nothing low and is loud in the middle;
  headphones show low tones that no speaker did. Ask what they hear
  of each sound by name, the ones they cannot hear included: two
  sounds playing together are easily taken for one.
- **Change one sound at a time**, and give the owner each change as
  before and after.
- **A browser plays nothing before the visitor's first key, click or
  touch.** Start sound then. Under test, make none unless the test
  asks for it.
- **Some of it can be measured between listenings.** The tests'
  browser does run sound: an expression in a spec for `npm run shot`
  can put an `AnalyserNode` on any part of it and read how loud that
  part is and which pitch is strongest. That compares one sound with
  another and shows that a sound is there, and says nothing about
  whether it is good. A spec runs with the page's own frame loop
  stopped, so one that measures sound over time has to drive the
  page's frame itself.
- **A test that listens at set moments must not set its timers in
  the turn that makes the sound.** Making many sounds can take the
  tests' browser most of a second, and moments reckoned in that same
  turn, from the sound's clock, come out late by as long as the turn
  took: one site's test heard the second note of a phrase for its
  first, about one run in three. What cured it there: make
  everything first; start the sound a second or two ahead, in a turn
  of its own; arrange the listening in the turn after; have each
  listener wait by the sound's clock (`currentTime`), looking again
  when its timer fires, and not trust one `setTimeout`; and count a
  reading that still came late as late, not as a wrong note.

(That the tests' browser runs sound and an analyser reads it was seen
with this template in December 2026. The rest is what one site made
from it learned by doing, over about ten rounds with its owner. Why
the timers came late was not proved: what fits what was measured is
that the sound's clock, as a page reads it, does not move during one
turn of script.)

## Voice

Read the [microphone rules](../AGENTS.md#voice) before changing live audio.

Giles completed the [listening trial](VOICE-LISTENING.md) and
approved the revised airlock on the live site.

Read “The page's side” and “What lies between two people” in
`node_modules/wwwad-core/docs/VOICE.md` before changing voice. Keep
`voiceSpace` in `src/85-sound.js` in step with the walking floors and
the two airlock thresholds. Use feet positions, including height.
Giles approved the [indoor mix, radio and range](DESIGN.md#visitor-voice-trial).
For live voices, a nonzero door gap connects the chamber to that side.
With both visitors in the chamber use `lock.suited` to switch between
indoor speech and radio. Keep pressure fades for the station sounds.
This changes local playback only. The server still sends nearby speech across boundaries
and a silenced speaker still counts towards the four nearest voices.
Never suggest a conversation is private.

- `place.json` sets `"voice": {"radius": 12}`. Removing voice leaves
  the station loudspeaker available to everyone.
- `src/85-sound.js`: tells the shared code about this place. Where
  the visitor is, where the others are, which way is the visitor's
  right, and, when you have them, the numbers for how the place sounds
  and the place's own sound.
- `src/page.html`: two empty elements, `#sound` in the row of buttons
  and `#soundBox` under it, which the shared code fills.
- `build.mjs`: lists `wwwad-icons.js`, `wwwad-voice.js` and
  `wwwad-sound.js`, in that order.
- `test/site.cjs` lists the two visitors' positions in `voice.between`.
  The presence and voice tests each run two software renderers. Their
  `drawIntervalMs` settings space out automatic redraws while movement,
  networking and audio continue normally. Each explicit test view still
  renders.

**What is yours to change:**

- The radius in `place.json` limits both ordinary speech and helmet
  radio. Indoors, voices are at full within 1.5 m and fade to zero
  at 12 m in a straight line, including through interior partitions.
  The radio holds its level through 12 m. Keep the two range cases
  consecutive in `test/site.cjs` so the server is still sending at
  12.1 m. Include both feet positions for tests on overlapping floors.
- How the place sounds, and how loud people's voices are in it:
  `SOUND_SETTINGS` at the top of `src/85-sound.js`. **You cannot hear
  it, so these numbers are the owner's.** For a listening trial give
  Giles the [Tuning link](https://vaporum.gpjt.dev/?sound=tune) and
  [two-device instructions](VOICE-LISTENING.md) together. Sign in
  and join first because the callback loses the query. While the
  other person speaks, adjust Station sounds and Voices at the top
  of the menu and the reverb and far ear controls under **Tuning**.
  Ask Giles to use **Copy settings as JSON** and send the entire
  result before leaving the page. Put it into `SOUND_SETTINGS` whole.
  Use `voicesPercent` to bring voices down to a quiet scene.
  After the new mix goes live ask anyone who moved either main
  slider to press **Reset the mix** so their adjustment is applied
  only once. The browser remembers those levels and the loudspeaker
  switch. Reloading clears Tuning adjustments and drops any old
  saved voice overrides. **Reset tuning** restores the site's
  values without a reload.
- Layout and colours in `src/page.html`. The sound controls share
  variables with chat. Scope adjustments to `#sound` and `#soundBox`
  if they affect sound alone. Check narrow screens with the title,
  comparison controls and menu visible.

Keep the button icons from `wwwadIcon`. Use `aria-label` for a change
of accessible name. Replacing `textContent` removes the icon. Check
the signed-in button row at phone width if you add another control.

**Testing it, and what the test cannot tell you.** `npm run
test:voice` starts the real server and two browsers, one with a sound
file for a microphone. It shows that a voice gets from one page to the
other, is played, and comes from the correct side, and it takes three
pictures of the controls (`shots/voice_desktop_menu.jpg`,
`shots/voice_phone.jpg`, `shots/voice_phone_menu.jpg`): look at them. When the place changes, the
spots in `voice` in `test/site.cjs` must still be on open floor,
within the radius of each other, with nothing said there about which
way is right that is no longer true. If "which side" fails after you
changed the camera, `right` in `src/85-sound.js` is the place to
look.

**The browser checks cannot judge the sound or a real microphone.**
For voice changes use the [two-device listening script](VOICE-LISTENING.md).
Use HTTPS or localhost, two joined visitors in separate rooms and a
phone as well as a desktop. Watchers hear station sounds only.
Tell Giles how to export the chosen settings and reset the controls
as described above.
