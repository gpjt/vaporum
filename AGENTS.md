# Working on this site

This is a World-wide WAD site: one web page that draws a small 3D place
people can walk round, see each other in, and chat. Portals to other
sites are plain links. It began as a copy of `gpjt/wwwad-site-template`.

Read `README.md` first for what is here and how to run it,
`docs/DESIGN.md` for the current scene and `docs/VAPORUM-BRIEF.md`
for the agreed direction and first visual study. The project this belongs to is
described in `gpjt/world-wide-wad` (`DESIGN.md` there); you do not need
it to work here.

This file is for any coding agent. If the owner gives you a rule for
this project, or you learn something the next agent will need, add it
here.

`TEMPLATE-NOTES.md` is a different thing: notes for whoever keeps the
template this site began as, about what the template got wrong. Its
top says what goes in it, and "Rules" below says when.

`CHANGES.md` is the template's own history, as it stood when this copy
was made. It is not this site's: do not add to it. To see what the
template has gained since, read its current one (the address is at the
top of the file).

## What you may change freely, and what you may not

- **Yours to change:** everything in `src/`, `static/`, `place.json`,
  `test/`, `deploy/`, `docs/` and the files at the top.
- **Not yours to change:** anything under `node_modules/`. The page
  code for presence and chat (`wwwad-core`) and for walking
  (`wwwad-walk`) are shared with other sites. They are pinned to a
  commit in `package.json`. If one of them seems wrong, tell the owner;
  do not patch a copy. Their documentation is the comment at the top of
  each file, and `node_modules/wwwad-core/docs/` and
  `node_modules/wwwad-walk/docs/`.

## Rules

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any change to how the place looks, render pictures and
  look at them (`npm run shot`, below). Say what you saw, and say so if
  you could not look.
- **After any change to what is solid or what can be stood on, run the
  walking routes** (`npm run test:walk`), and add a route for anything
  new that people can walk on or bump into.
- **Never re-record a route's expected result just to make a failure go
  away.** A route that now ends somewhere else is telling you something.
  Record a new expectation only when you have checked that the new
  behaviour is what is wanted.
- **The page should work alone** (a recommendation; the owner may
  decide otherwise). With no server answering, it still loads and can
  be walked, just without other people. `npm run test:page` checks
  this, so if the owner drops it, change that test with them.
- **Do not tell the owner that people can sign in until you have
  checked the server they are looking at.** The tests cannot tell you:
  `npm run test:presence` starts a server of its own, with a stand-in
  for Google, and passes whether or not theirs has sign-in. A server
  with no sign-in settings says so as it starts ("no sign-in is set
  up"), every visitor to it is a watcher, and its page shows no
  sign-in button and nothing to say why. To ask a running server
  (with its own address in place of this one):

  ```
  node -e "const ws = new WebSocket('ws://127.0.0.1:8780/ws'); ws.onmessage = (e) => { console.log('sign-in is set up:', JSON.parse(e.data).sign_in); ws.close(); }; ws.onerror = () => console.log('no server answered there');"
  ```

  Setting it up for development is in `README.md`, "Starting". The
  settings must be on the machine the server runs on, which may not be
  the machine the owner's browser is on.
- **Names and chat are untrusted text.** They come from strangers, and
  perhaps from a hostile server. Never put them into `innerHTML`, a
  shader, a URL or a style without cleaning. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from wwwad-core, and
  `textContent` to show them.
- **Keys never go in the repository, in the page, or in a conversation
  with an agent**: Google's client secret, the session secret, bot
  keys. Keep allowlists, blocklists and arrival logs private. They live in
  files on the machine, outside the repository (`docs/DEPLOY.md`,
  `docs/PYTHONANYWHERE.md`). The same goes for a PythonAnywhere API
  token. Do
  not ask the owner to paste one to you; give them a command that
  writes it to its file without showing it.
- **If the places change, change them in three files together:**
  `PLACES` in `src/90-walk.js`, the `arrivals` in `place.json`, and
  `test/site.cjs`. The server lets a visitor jump only to the spots in
  `place.json`, so a place missing from it does not work for anyone but
  the visitor themselves. Other sites' portals ask for places here by
  name: renaming one breaks their links.
- **Keep `run` in `src/90-walk.js` no faster than `max_speed` in
  `place.json`**, and the whole place inside its `bounds`. The server
  refuses moves that break either.
- **Treat phones as mattering as much as desktops** (a recommendation;
  the owner may decide otherwise). Many visitors will come on one. The
  tests run both sizes.
- **Think about how long the place takes to arrive.** Whatever the
  page needs before a visitor sees anything has to be downloaded
  first, often by a phone on a slow connection. If you add something
  heavy (pictures, models, a large library), consider what it does to
  that wait, and do not leave visitors looking at nothing for long:
  show the place early and bring the heavy things in afterwards, or
  show that something is coming. Pictures, models and sounds are kept
  as files beside the page, which is how they come in afterwards: see
  "Pictures, models and sounds" below.
- **Everything in a folder that `place.json` lists under `static` is
  public**, sent to anyone who asks, signed in or not. Put nothing
  there that is not meant to be published, and never list the site's
  own folder (the server refuses to start if you do).
- **Do not add a bot's code here, or anything that knows one
  particular bot.** A bot is a separate program with a repository of
  its own, perhaps somebody else's; the site's part is one line in a
  file on the machine (`docs/DEPLOY.md`, "Bots"). Two things are easy
  to run together:
  - *Bots as a kind are the place's to handle, and it is welcome to.*
    `dress` and `draw` are told which visitors are bots (`bot: true`,
    described at the top of
    `node_modules/wwwad-core/client/wwwad-visitors.js`). Giving every
    bot a figure of its own, or treating bots differently in some
    other way, is a fine thing to build. The BOT mark is there
    whatever the place does.
  - *One particular bot is not.* The place must not name a bot, give
    one a spot, or recognise one by its name, colour or position: a
    new bot must never need a change here. If the owner asks for one
    character with a look of its own (a landlord behind the bar),
    offer what works for every bot or for any visitor: a look for all
    bots, or a character that a visitor's colour picks, which the bot
    can pick too. The bot is told where the bar is, not the bar about
    the bot.
- **If the owner's brief promises something that has not arrived**
  (pictures to work from, a list of places, a file), say so before you
  start, and say what you will assume meanwhile. Do not build a whole
  first version on a guess and mention it at the end.
- **When the template lets you down, write it in `TEMPLATE-NOTES.md`
  at the time**: an instruction here, a step in a guide, a test, a
  tool or a piece of the code that was wrong, misleading or missing.
  That file goes back to the template's keeper, if the owner chooses,
  so that the next site starts from something better. Notes written
  afterwards from memory are thinner and less sure. Keep out of it
  every key, and whatever is true only of the owner's own machines,
  addresses and people.
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks. Before the first commit,
  ask which branch it should go to. For a site that one person is
  building that is usually the main one; a habit of your own, such as
  a new branch for each piece of work, is not the owner's wish until
  they say so.

## Private visual references

The owner keeps a local mood board in `mood-board-images/`. Use it for
inspiration only. Keep the originals and any copies out of Git, the
site and the preview. The directory is deliberately ignored.

## Production

Giles runs the server commands himself on the existing WWWAD host.
Vaporum uses 127.0.0.1:8770 there. Port 8780 belongs to the Interstice.
The shared nginx listens on port 80 behind the HTTPS front end.
The public address is `https://vaporum.gpjt.dev`. Giles chose nginx
to serve both pictures and sounds, including partial downloads.
Keep the aliases in `deploy/nginx.conf` in sync with `place.json`.
Keep the private watcher preview separate from production.
Giles chose open membership using the existing shared
`WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt` on Virtua. Never
overwrite that file. Keep custom avatar uploads disabled until Giles
asks to enable them. The arrival log now contains email addresses.
The Privacy link in `src/80-visitors.js` opens the shared
[privacy page](https://wwwad.gpjt.dev/privacy.html). Flag any change
to what Vaporum stores, logs or shares so Giles can update that page.
Check the bottom row on a narrow phone both before sign-in and after
joining with a second browser watching.

## Phone preview on Vivian

The owner reviews work on a phone over Tailscale. The temporary user
service `vaporum-preview.service` serves this checkout on Vivian's
Tailscale IPv4 address only, port 8782. The owner confirmed the
courtyard works there. Keep this preview watcher-only. The presence
and voice tests exercise signed-in behaviour with a stand-in for Google.

Check the service and address, then rebuild and ask the owner to refresh
the same URL. A temporary service may be gone after a reboot.

```
systemctl --user is-active vaporum-preview.service
tailscale ip -4
npm run build
```

The district plan is a separate drawing in `docs/plan/`. The temporary
user service `vaporum-plan.service` serves just that directory on the
Tailscale address, port 8783. It needs no build. Keep the 3D study
available on 8782 while reviewing the plan.

Plan C is at `index.html`. The current walk tries the 30 m Artemis
Lounge at (−8, −41) and the 42 m glasshouse at (32, −17)
in the 150 m crater. Use `?survey=garden` and the next four stops
to compare the scale and the two approaches. Use `?survey=collection` for
the ten stops around the garden and `?survey=fig` for the Moreton Bay
fig itself. Keep a walkable circuit
inside its five prop roots. Keep a second circuit clear on the lunar
surface under the 5 m overhang. Use a floor limit of 0 on that walk.
Giles approved the recessed foundation at `?survey=foundation` and chose
“Biosystems” over “GARDEN LIFE SUPPORT” for its signs.
See the [garden sequence](docs/DESIGN.md#the-glasshouse--scale-study)
for the two quiet seating areas. Giles is keen on plants.
Giles approved the wisteria arch and the hidden spiral into the holly
in the [planting study](docs/plan/planting.html). Keep the entrance on
the glass side and the mown path through the country garden clear.
Check both approaches in `?survey=holly` and `?survey=country`.
Giles approved the level sand and denser bamboo at `?survey=japan`.
Leave the ferns for discussion. Check the grassy route through the
roses, all three picking aisles and the gap in the herb borders with
the walking tests. Review the new planting on a phone at
`?survey=roses` and `?survey=kitchen`.
The palms can go where space is needed.
Keep the wisteria posts in step with that plan and check the full
2.5 m of headroom in the [arch tour](docs/DESIGN.md#the-glasshouse--scale-study).
Keep the paths, pool and furniture in `src/42-collection.js` in step
with `docs/plan/rooms.js`. Check the ten stops with

```
npm run shot -- collection.json
```

Keep the B drawing at `b.html` working when changing
the shared SVG helpers in `drawing.js`. For the lounge and garden,
check where friends can stand to chat without blocking a route.
See `docs/DESIGN.md` for dimensions and assumptions. Test the drawings
offline on phone and desktop with

```
node test/plan.cjs
```

Use `?artemis=bar` for the solo lounge tour. The widened deck is
above the east approach to the railway crossing. Set the floor limit
for any lower-level preview, arrival or test under the lounge.
The pit steps are 15 cm high.
Check the full window circuit and pit entrance with the walking
tests, then inspect the groups at the bar and in the pit with

```
npm run shot -- artemis.json
```

Review the [model shop](docs/DESIGN.md#model-shop) at `?survey=models`.
If the ferry, tanker or harvester changes shape, check the scale models
in the window and regenerate the paintings with the commands in that
section. The ventilation tests count pictures as well as sounds in
`__dbg.loaded()`. Update those counts when adding a picture.

Review the [Arrivals hall](docs/DESIGN.md#arrivals-hall) at `?survey=hall`.
Keep the directory diagram and floor stripes in step with the walking
routes. Check the USGS chart and its offline Moon locator with

```
npm run shot -- hall.json
npm run shot -- hall-without.json
```

For the [other Arrivals shops](docs/DESIGN.md#news-and-coffee), use
`?survey=shopfronts` to see the row and `?survey=shoppers` to check the
projecting signs from the gate. The covers at News and the postcard
stand across the hall share a sheet. Check both if changing the artwork.
Vaporum's currency is the credit. Write prices as `3 Cr`, as on the
Coffee menu at `?survey=pastry`.
The [ticket office](docs/DESIGN.md#ticket-office) is scenery for now.
Check `?survey=tickets` and `?survey=railmap` if changing local services
or ferry routes. Use `?survey=ferrytickets` and `?survey=orbital` for
the ferry dispenser, `?survey=machine` and `?survey=single` for rail.

```
npm run shot -- shops.json
npm run shot -- shops-still.json
```

Check Sara's floor lamp beside the stairwell with `?survey=lava`.
The glass shader in `src/43-lava.js` runs only over the bottle.
Compare the moving wax and the reduced-motion pose with

```
npm run shot -- lava.json
npm run shot -- lava-still.json
```

In the garden, `?survey=koi` replays a surface ripple after 3.5 seconds.
If the pool outline changes, check the routes in `src/42-koi.js` against
the new shore. Keep the water and the fish on the same ripple clock.

```
npm run shot -- koi.json
npm run shot -- koi-still.json
```

Use `?artemis=coffee` to compare two cups. Giles wants the steam to
move independently on each drink. Keep the two carried teas attached
to the cup joints. Check the window table and sip with

```
npm run shot -- steam.json
```

For the district, visitors arrive indoors facing out at the Moon.
The Interstice designer handles the gate on that site. Keep solar
arrays beyond the rim, visible only from the Artemis Lounge. Compare
Arrivals and Window in portrait when adjusting the starting point.
Keep the return gate clear of the main route across the hall. Keep
the sky starless and Earth at its natural size. Even looking straight
at the Sun, the rover and crater wall should remain legible.
The painted study before the district is preserved in `6b46a52`.

The landscape tour is a solo view at `?survey=window`. See
`docs/LUNAR-LANDSCAPE.md` for camera stops and shadow maps. After
changing the rim, check solar field sightlines as well as walking
routes. The surface includes a cut at z = −32 under the railway.
Use `crossingHeight` there and limit the floor height when jumping
under the lounge. The underpass is outdoors even below zero.

```
npm run shot -- landscape.json
```

Giles approved the [spaceport lights and vent](docs/DESIGN.md#interstice-follow-up)
at `?survey=ferry`, with the moving cloud texture. Keep the lights steady
and omit the jet for reduced motion. Giles approved the steam too.
Giles approved the first planting pass. Review the
[moving harvesters](docs/DESIGN.md#moving-vehicles) from Artemis at
`?survey=harvest` and `?survey=harvest&zoom=2`. Keep moving machinery
out of the static shadow map. Giles wants moving vehicles to share the
ferry's short amber flash once a second. Reuse `vehicleLamp` for distant
vehicles and offset the flashes so neighbouring vehicles blink separately.
For close views Giles wants a permanent housing and lens. Change the
brightness while keeping the shape, as in `trainBeacon`. Check with

```
npm run shot -- harvest.json
npm run shot -- harvest-still.json
npm run shot -- tanker.json
npm run shot -- spaceport.json
```

In the solo `?survey=tanker` tour the arrows jump the field clock to
each stage of collection. Keep that override out of the shared walk.
Use `?survey=harvest` to see the current stage at normal scale.

Giles wants ten quiet minutes with the tube on the rack between
[garden crane](docs/LUNAR-LANDSCAPE.md#garden-crane) lifts. Use
`?survey=lift` to replay the work immediately and `?survey=crane`
for the ordinary timetable.

Giles wants a [local railway](docs/DESIGN.md#mare-vaporum-railway)
as scenery for now. Keep the line fenced and the gallery accessible.
Platform 02 shares the shops and ticket machine in Arrivals. Keep
the glass side of the gallery clear. Review the [platform](docs/DESIGN.md#platform-02)
at `?survey=platform` and the illustration at `?survey=cutaway`.
Check the numbered pointers if the artwork changes, and the docking
plan with the picture held back.

```
npm run shot -- platform.json
npm run shot -- platform-without.json
```

The concourse, platform and Information desk share a timetable.
Only the [solo railway tour](docs/LUNAR-LANDSCAPE.md#railway-tour)
at `?survey=railway` jumps to a chosen service. Keep the shorter
`?survey=rail` bookmark on the normal landscape tour. Review the
lower tunnel from `?survey=tunnel` and the ramp guards from
`?survey=guards`. Keep the terrain and loose rock clear of both
lower bores when changing the rim. Check with

```
npm run shot -- railway.json
npm run shot -- railway-still.json
```

## Commands

```
npm install
npx playwright install chromium     # once, for the tests' browser
npm run serve                       # the site at http://localhost:8780/ (needs `uv`)
npm test                            # everything; several minutes
```

One part at a time:

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the picture in the doorway: there when its file comes, and the place all right when it does not
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:eyes        # two builds in the pit and outside, suit changes, blocklist
npm run test:portal      # this site's side of its portals
npm run test:voice       # two browsers and the real server: one speaks, the other hears, from the correct side
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out.

A new walking route goes into `test/walk.json` as a line with no
expectation: a string holding the expression, like the `js` of the
routes already there. Say where it should end, then record it and
compare:

```
RECORD=new npm run test:walk
```

That writes down where each new route ended, checks every route that
already had an expectation, and writes nothing if one of those fails.
`RECORD=all` is another thing altogether: it rewrites every
expectation in the file, a route that has quietly broken along with
the rest. Keep it for a change that was meant to move many routes, and
look at each one it changes (`git diff test/walk.json`). (`RECORD=1`,
which older notes give, was the same thing and is now refused.)

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

Pictures, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270},{"out":"shots/above.jpg","ui":0,"pos":[0,26,16],"look":[0,0,0]}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east). `pos` and
`look` put a free camera anywhere: `pos` is where the camera is, and
`look` is the point it looks at. `look` is a spot in the place, not a
direction: `[0,0,0]` above is the middle of the yard's floor, and
`[0,0,-1]` would be a spot a metre north of that, not "northward".
`"ui":0` leaves the buttons out. The same tool runs expressions in the
page: see the top of `node_modules/wwwad-core/test/tools/shot.cjs`.

Look at every picture at its full size before it is used for anything,
its corners too. A picture that will be seen by visitors (one made
here for another site's portal, say) is worth a second look by the
owner.

Each picture's line of output ends with what that frame cost to draw:
`"calls"` is draw calls and `"tris"` triangles. Note them for one fixed
view before and after adding something heavy. They say how much is
drawn, which is the nearest thing to a measure of speed to be had
here: the tests' browser draws in software, and its phone is a
phone-sized window, which shows whether the page fits and works by
touch and nothing about how fast a real phone is.
"ready" in the output is when the page's script had finished, which is
before the first frame is drawn.

To see how visitors are drawn, without a server or anyone signed in,
check all six colours on the promenade from both sides. This also
checks that the indoor figures survive a change of list order and
leave the scene on suit changes and departures.

```
npm run shot -- avatars.json
```

For other views,
draw some yourself. The `"cfg"` here tells the page it has no server.
Leave it out and the page keeps trying to connect, every second or
few, and each time it fails the figures are cleared away: in a scene
that takes a while to draw, they are gone by the second picture.

```
npm run shot -- '{"cfg":{"manual":true,"server":null},"eval":["__dbg.drawVisitors([{x:-1,y:0,z:2,yaw:0.4,s:1,tall:1,bob:0,colour:\"#ff2e88\"},{x:1,y:0,z:1.5,yaw:2.6,s:1.03,tall:0.98,bob:0,colour:\"#2ee6ff\"}])"],"shots":[{"out":"shots/visitors.jpg","pos":[0,1.7,6],"look":[0,1,0],"ui":0}]}'
```

An entry is what `src/80-visitors.js` draws from: where the figure
stands, the way it faces in radians, its size, and its colour.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

## Pictures, models and sounds

The page is one file, and what would make it heavy is kept out of it:
a picture, a model or a sound is an ordinary file beside the page,
which the page asks for once it has started. The template has one, as
the example to copy: the picture of the Interstice in the portal's
doorway. The whole account is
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
test harness enable them and apply saved adjustments. Keep the
`sound=tune` comparison links free of the panel.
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

Giles completed the [listening trial](docs/VOICE-LISTENING.md) and
approved the revised airlock on the live site.

Read “The page's side” and “What lies between two people” in
`node_modules/wwwad-core/docs/VOICE.md` before changing voice. Keep
`voiceSpace` in `src/85-sound.js` in step with the walking floors and
the two airlock thresholds. Use feet positions, including height.
Giles approved the [indoor mix, radio and range](docs/DESIGN.md#visitor-voice-trial).
For live voices, a nonzero door gap connects the chamber to that side.
With both visitors in the chamber use `lock.suited` to switch between
indoor speech and radio. Keep pressure fades for the station sounds.
This changes local playback only. The server still sends nearby speech across boundaries
and a silenced speaker still counts towards the four nearest voices.
Never suggest a conversation is private.

- `place.json`: `"voice": {"radius": 12}` turns it on, and says how
  many metres a voice carries. Take the entry out and there is no
  voice: the loudspeaker and the microphone are then not shown (unless
  the place has a sound of its own, when the loudspeaker stays for
  that). The guide lists the other settings and what voice costs the
  server in traffic.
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

**Rules for voice.** These are about people's microphones, so they are
not the owner's to waive lightly: raise it with them if a change would
touch one.

- **Only the visitor turns their microphone on, by pressing its
  button, in this visit.** Never from a setting remembered from last
  time, never from anything in a link, never from your own code. The
  shared code keeps to this; do not write anything that presses the
  button for them or calls `sound.microphone(true)` or
  `voice.speak(true)` unasked.
- **Nothing a microphone picks up is kept, logged or sent anywhere
  but to the people nearby.** Do not add code that records, measures
  or forwards it.
- **Do not change how the buttons and the menu behave**, and do not
  patch the shared files. If something about them seems wrong, tell
  the owner, and note it in `TEMPLATE-NOTES.md`.

**What is yours to change:**

- The radius in `place.json` limits both ordinary speech and helmet
  radio. Indoors, voices are at full within 1.5 m and fade to zero
  at 12 m in a straight line, including through interior partitions.
  The radio holds its level through 12 m. Keep the two range cases
  consecutive in `test/site.cjs` so the server is still sending at
  12.1 m. Include both feet positions for tests on overlapping floors.
- How the place sounds, and how loud people's voices are in it:
  `SOUND_SETTINGS` at the top of `src/85-sound.js`. **You cannot hear
  it, so these numbers are the owner's.** They move the sliders in
  the sound menu while someone talks to them (the two at the top for
  how loud voices and the place's own sound are, the ones under
  "Advanced" for the reverb), press "Copy settings as JSON", and give
  you what it copied. You put it into `SOUND_SETTINGS` whole, as it
  came: every number in it has a use, and the file gives it to both
  pieces of shared code. Then ask the owner to press "Reset the mix"
  in their own browser, or they hear the mix twice over (and so does
  anyone else who moved those two sliders while it was tuned); and
  "Reset advanced", so that their browser follows the site from now
  on. Do not choose these numbers yourself and call
  them good, and do not make a quiet place louder to meet voices:
  `voicesPercent` is what brings voices down to it.
- Where the notice and the menu sit, and the colours: rules for
  `#soundBox` in `src/page.html`, and the `--wwwad-...` colours there,
  which the chat box shares. To colour the sound controls and not the
  chat box, set those variables on `#sound` and `#soundBox`, not on
  `body`. On a narrow screen the menu opens just under the row of
  buttons, over the title where it has moved down: that is as the
  template has it. If your title is more than bare words (a plaque, a
  picture), move `#soundBox` down below it on a narrow screen.
- Whether the site has voice at all (above).

**The buttons at the top are pictures.** The sound controls draw
theirs. Places and Full screen are this page's own buttons, written
in `src/page.html` as buttons of words, and `src/90-walk.js` gives
each its picture with `wwwadIcon` (from `wwwad-core`'s
`wwwad-icons.js`; its top lists the pictures there are). The words
become the button's name for a screen reader. A button of your own in
that row wants a picture too, or it will look odd beside the rest: if
none of the pictures fits, tell the owner, and keep words for now.
Code that changes what such a button says must set its `aria-label`,
not its text, or the picture is wiped. For someone who has joined in
the row is five buttons, about 235 px wide: on a narrow phone the
title at the top left moves down out of its way (the rule for `#mark`
in `src/page.html`). A longer title needs that rule to start at a
wider screen: `shots/voice_phone.jpg` shows the row at its widest.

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

**It cannot tell you how anything sounds, or that a real microphone
works.** Say so to the owner, and ask them to try it:

- on a server with sign-in set up, since only someone who has joined
  in can speak or hear. On `npm run serve` with no sign-in settings
  everyone is a watcher. In a place with no sound of its own, a
  watcher is shown no loudspeaker and no microphone. In a place with
  a sound of its own, a watcher has the loudspeaker, for that sound,
  and its menu holds the one slider for it: no "Voices", no
  "Advanced" and no microphone. Neither is a fault, and neither is a
  trial of voice: tell the owner which they will see, or the menu
  looks as if half of it is missing.
- at an `https` address (or `localhost`). A browser gives a microphone
  to no other kind of page.
- with a second person, or a second device in another room. Two
  devices in one room hear each other through the air as well, which
  muddles what is being judged.
- on a phone as well as a desktop.

Ask what they heard by name: the other voice at all; quieter as they
walked away, and gone by the radius; from the left when the other
person was on their left.

**Say, in the same message, how their settings get back to you.** The
trial is when the owner can set how the place sounds ("What is yours
to change", above), and they will not know that the menu can hand
you its numbers unless you say so. Something like this, with the
part in brackets for a place with a sound of its own:

> Both of you sign in and join in, at the site's `https` address (or
> `localhost`). Turn the sound on, and open the menu with the arrow
> beside the loudspeaker. While the other person talks, set how loud
> voices are with the "Voices" slider [and how loud the place's own
> sound is with the slider above it], and open "Advanced" to set the
> reverb. When it sounds right, press "Copy settings as JSON" at the
> bottom of "Advanced", and send me all of what it copies. Someone
> who has not joined in sees no "Voices" and no "Advanced".

What they send goes into `SOUND_SETTINGS`, whole. Once the site is
running with it, ask everyone who moved a slider during the trial to
load the page again and press "Reset the mix" (it reads "Reset the
volume" in a place with no sound of its own) and "Reset advanced".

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
- `src/42-recovery.js` takes the [air recovery plant](docs/DESIGN.md#air-recovery)
  through that same cycle. Keep the pressure dials inside and the
  route to the west passage clear. Check both directions and the
  stationary mechanism with

  ```
  npm run shot -- recovery.json
  npm run shot -- recovery-still.json
  ```

- `src/42-garden.js` builds the dome, the west link and the water
  gallery return. Keep both walking routes and the tea stop clear.
- `src/41-routes.js` builds the tower, ramp and airlock.
  The surface, deck and lounge overlap in plan. Use the optional
  height limit in Places and test walks to reach a lower floor.
  Keep the collar in `src/41-tower.js` hollow for the spiral stair.
  Match the buttresses to the underside of `shell` in `src/43-artemis.js`.
  Check the circuit around the footing with the walking tests. See
  `?survey=tower` for the five surface views, or include the stair
  and matching sign above the bar with

  ```
  npm run shot -- tower.json
  ```

  The gondola in `src/41-gondola.js` is parked. Keep the centre of
  the turning circle clear and use `?survey=gondola` for its five
  views. Check for loose stones or crater rims through the paving
  in the overhead view with

  ```
  npm run shot -- gondola.json
  ```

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
  controls ("Voice", above).
- `src/90-walk.js` the places, the join to the walking library, the
  pictures on the Places and Full screen buttons, the frame loop, and
  the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `leftovers.mjs` lists what is left of the template's own names
  (`npm run leftovers`): for after the site has been named.
- `TEMPLATE-NOTES.md` notes for the template's keeper (see the top of
  this file).

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.

## Helping the owner put the site on the web

There are two guides: `docs/PYTHONANYWHERE.md` (an account on
PythonAnywhere; suggest this first) and `docs/DEPLOY.md` (a machine of
their own). Read the whole of the one they choose before starting.

- **You will usually not be on the machine.** The commands run in the
  owner's PythonAnywhere console or on their server, typed by them.
  Give one step at a time, each command in a command block, say what
  it should print, and wait for them to tell you what happened.
- **Follow the guide; do not improvise a different way.** The steps
  were tried in that order. If one fails, ask for the exact output and
  work from that and from the logs the guide names.
- **Push first, with the site's real name and port in it.** The guide
  clones the owner's repository, so what is not pushed is not
  deployed, and it copies `deploy/nginx.conf` and the service file
  straight out of the clone: the address, the port and the site's
  name in `deploy/` and in the guide must be the real ones, committed
  and pushed, before the first command is run on the machine.
  `npm run leftovers` lists any of the template's that remain.
- **Never ask to see a secret**, the API token included, and never ask
  for a command's output when that output would show one. The guides'
  commands write secrets to files without showing them; keep it so.
- **A command that waits for something to be typed gets a command
  block to itself**, as the guides' prompts for the Google keys have.
  Pasted together with the lines after it, such a prompt can take the
  next line as its answer.
- **Ask whether the machine already runs a World-wide WAD site, or
  anything else behind nginx,** before starting `docs/DEPLOY.md`. Its
  first section is for a new machine and replaces nginx's
  configuration. A site added to a machine that is already set up
  starts at "Installing", with a port of its own. Ask too what
  provides `https` there: where a web server in front of nginx does,
  step 5 ends after the site's file. The guide has commands that show
  what such a machine has, and print no secret: start with those.
- **Ask who is to serve the static files, every time, before the
  settings are written.** On a machine of the owner's there are two
  ways (`docs/DEPLOY.md`, "The picture, and other files beside the
  page"), and the choice is theirs, not yours. If they do not know
  what is being asked, explain it and say what each costs:
  - *The site's own server.* Nothing to set up, and nothing that can
    be set up wrongly. It sends each file whole and gives it ten
    seconds to go: fine for pictures and small models, not for big
    files.
  - *nginx, in the server's place.* What a web server is for: it
    sends big files well, and part of one when asked. It costs a line
    in the settings file and a block in the site's nginx file, and the
    user nginx runs as must be able to read the folder.

  Say which the machine's other sites use, if it has any (the guide's
  commands for looking at the machine show it), and which you would
  choose. On PythonAnywhere there is nothing to ask: that guide has
  the site's own server send them.
- **When something does not answer, find which part.** "Checking it"
  in `docs/DEPLOY.md` asks the site's server, then nginx, then the
  public address, and its check of sign-in prints the address Google
  will send people back to and nothing else. Ask for that, not for the
  whole address the server sends people to.
- **Where a guide says something is untried or not known, say so** to
  the owner before they rely on it, and if a step turns out wrong,
  correct the guide in the same piece of work.
- **Have the owner check the static files for real, once the site is
  up.** The tests here serve them from this machine and prove nothing
  about the deployed site. Each guide has the check: a command that
  asks the site for a file from each folder and compares it with the
  one in the repository, and then a look at the place in a browser, on
  a phone too. The portal's doorway shows a tower drawn in ink when its
  picture has come, and a plain sheet of moving colour when it has not.
- **When the site is up and checked, tell the owner about
  `TEMPLATE-NOTES.md`**: that it is there, what you have written in
  it, and that the template's keeper would be glad of it (the file's
  top says where to send it). Go through it with them first for
  anything of theirs that should not leave. You ask; the owner
  decides, and the owner sends it.
- **Keep the two [portal destinations](README.md#portals) in sync with
  the Interstice.** The outward destination is `vaporum-door` in
  `arrive` (`src/60-portal.js`) and `asks` (`test/site.cjs`). Keep the
  local **Interstice door** arrival for the return trip and browser Back.

## Things that are easy to get wrong

- Drawing a thing does not make it solid, and does not make it a floor.
  `block` adds a collider unless told `{ solid: false }`; only
  `standOn` and `steps` add floors.
- A visitor cannot go where there is no floor under them. Leaving the
  floor out is how the template keeps people from under the steps.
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
  they are on: it is passed over or under only if its top is no more
  than 0.3 m above their feet, or its bottom more than 1.75 m above
  them. So a rail on a bridge must not reach down to the path beneath,
  and the path's own floor must still be there under the bridge.
- A doorway is narrower to walk through than it looks. A visitor is a
  circle 0.38 m in radius, so an opening 1.6 m wide leaves their
  middle 0.84 m of room. Give a route that comes at it from an angle
  and one that hits the jamb, not only one down the middle.
- A portal's test for "walked in" must end on the far side of the
  doorway as well as the near (`src/60-portal.js`). In the courtyard
  nothing is behind the wall. Once something is, a test with no far
  side takes whoever walks past behind it.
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
