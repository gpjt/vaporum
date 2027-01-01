# Working on this site

This is a World-wide WAD site: one web page that draws a small 3D place
people can walk round, see each other in, and chat. Portals to other
sites are plain links. It began as a copy of `gpjt/wwwad-site-template`.

Start with [README.md](README.md), then [where we left off](docs/DESIGN.md#to-do).
Check for work in progress. A trial can span several reviews. Keep
unrelated changes separate even if they share a file.

```sh
git status --short --branch
git log -5 --oneline
```

Read [the brief](docs/VAPORUM-BRIEF.md) for what the city should feel
like and [the design notes](docs/DESIGN.md) for what has actually been
built. Record the current question, decision and review link there.
`gpjt/world-wide-wad` describes the wider project.

Keep durable instructions for all agents here. [TEMPLATE-NOTES.md](TEMPLATE-NOTES.md)
is feedback for the template maintainer. Leave `CHANGES.md` alone.
It preserves the template history at the time this site was copied.
For upgrades read the [current steps](https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md)
and compare the pins with `package.json`.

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
- Commit or push only when Giles asks. The established branch is `main`.
  Visual approval alone is not a request to publish. Before a push,
  check exactly what is staged, including any shared files.

## Private visual references

Giles keeps a local mood board in `mood-board-images/`. Use it for
inspiration only. Keep the originals and any copies out of Git, the
site and the preview. The directory is deliberately ignored. A new
clone will lack it, as well as `.codex-attachments/`, `shots/`, private
audio takes and local credentials. The [art direction](docs/VAPORUM-BRIEF.md#how-to-draw-it)
and [sound recipes](docs/sound/README.md) are the portable references.

## Production

Giles runs the server commands himself on the existing WWWAD host.
Vaporum uses 127.0.0.1:8770 there. Port 8780 belongs to the Interstice.
The shared nginx listens on port 80 behind the HTTPS front end.
The public address is `https://vaporum.gpjt.dev`. Giles chose nginx
to serve both pictures and sounds, including partial downloads.
Keep the aliases in `deploy/nginx.conf` in sync with `place.json`.
Keep the private watcher preview separate from production.
Use [the full update](docs/DEPLOY.md#updating) for dependency changes.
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

Giles reviews work on his phone over Tailscale. The temporary user
services bind only to this machine’s Tailscale IPv4 address. The 3D
preview on 8782 is watcher-only. The plan server on 8783 serves only
`docs/plan/`. It needs no build. Keep both available.

From the checkout, check the services and build the preview. Keep
the actual address out of Git.

```sh
systemctl --user is-active vaporum-preview.service vaporum-plan.service
tailscale ip -4
npm run build
```

**On a replacement machine**, first follow [Starting](README.md#starting)
through the Python sync, then build. With Tailscale connected, run
only the block for each missing service from the repository root.
These commands need Linux with a systemd user session. Running the
installed server in a clean environment keeps local development
credentials out of the preview.

```sh
ip=$(tailscale ip -4) && test -n "$ip" &&
systemd-run --user --collect --unit=vaporum-preview --working-directory="$PWD" \
  /usr/bin/env -i HOME="$HOME" PATH="$PATH" \
  "$PWD/node_modules/wwwad-core/server/.venv/bin/wwwad-server" \
  --place place.json --page dist/index.html --host "$ip" --port 8782
```

```sh
ip=$(tailscale ip -4) && test -n "$ip" &&
systemd-run --user --collect --unit=vaporum-plan --working-directory="$PWD" \
  "$(command -v python3)" -m http.server 8783 --bind "$ip" --directory docs/plan
```

Compare the served page with the build and check the plan index.
Expect `preview matches` and `plan matches`. The WebSocket check
should print `sign-in is set up: false`. Check the URL Giles will
actually open, including its query and stop.

```sh
ip=$(tailscale ip -4) && test -n "$ip" &&
curl --noproxy '*' -fsS "http://$ip:8782/" | cmp - dist/index.html && echo 'preview matches'
curl --noproxy '*' -fsS "http://$ip:8783/" | cmp - docs/plan/index.html && echo 'plan matches'
node -e "const ws = new WebSocket('ws://$ip:8782/ws'); ws.onmessage = e => { console.log('sign-in is set up:', JSON.parse(e.data).sign_in); ws.close(); }; ws.onerror = () => console.log('no server answered there');"
```

## Reviewing work with Giles

Agree on the next experiment. If Giles has already asked for it, go ahead.
Pick the views while deciding what to build. A single convincing fig in
an empty glasshouse was enough to decide how to lay out the garden.

- Use the existing solo carousels in `src/35-survey.js`. Keep old
  `?survey=` and `?artemis=` links working. A stop name is local to its
  carousel. Keep replay clocks out of the shared walk and synchronise
  everything involved, including the train, pen and marks on the paper.
- Run the relevant checks and inspect the actual views on desktop and
  upright phone, with the controls visible. Before sending the first
  link, check the preview serves the new build. Give Giles a clickable
  starting link and any useful shortcuts. For example, show the train
  and pen together, then the pen alone during the same pass. Say what
  you think. One link and a sentence can be enough.
- For a fault, start at Giles's sightline and describe any movement
  needed to reproduce it. Keep the approved parts, framing, timing and
  links through revisions. Use a temporary switch or numbered slider
  when Giles can settle a choice directly. Follow ideas that come up
  during review. For live interaction give a short two-device check.
- Once agreed, bake in the choice, finish checks and record the
  relative links beside the feature in [DESIGN.md](docs/DESIGN.md).
  Remove discarded trials. Commit and push only when asked.

See [reviewing changes](docs/DESIGN.md#reviewing-changes) for shot
timing, the phone example and the view catalogue. See
`docs/LUNAR-LANDSCAPE.md` for the terrain, shadows and vehicle replays.
Keep private preview addresses out of those notes.

## Dependencies between parts of the scene

- Visitors arrive indoors facing out at the Moon. Check Arrivals and
  Window in portrait and keep the return gate clear of the main route.
  The Interstice designer handles the gate on that site. Keep the sky
  starless, Earth at natural size and the rover and wall legible even
  looking into the Sun.
- After changing the rim, check walking routes, both lower tunnel bores
  for intruding rock and the solar field sightlines. Keep the arrays
  beyond the rim, visible only from Artemis. Use `crossingHeight` at
  z = −32. The underpass is outdoors even below zero. Set a floor limit
  when jumping under the lounge or the garden deck.
- Keep the glasshouse paths, pool and furniture in `src/42-collection.js`
  aligned with `docs/plan/rooms.js`. Match the wisteria posts and
  headroom to the [planting study](docs/plan/planting.html). If the
  shoreline moves, check the routes in `src/42-koi.js`. Fish and ripples
  share a clock. Keep both garden and lounge gathering spots clear of
  through traffic. Check both plans when changing shared drawing helpers.
- Keep the Arrivals directory and floor stripes in step with routes.
  The concourse, platform and Information desk share a timetable.
  Check the ticket maps when changing train or ferry services. Leave
  the fenced line and glazed gallery clear. News covers and postcards
  share artwork. Use credits (`3 Cr`) for prices.
- When changing the ferry, tanker or harvesters, check the scale models
  and regenerate the [kit paintings](docs/DESIGN.md#model-shop).
  The ventilation tests count pictures as well as sounds in
  `__dbg.loaded()`. Update counts when adding pictures.
- Keep moving machinery out of the static shadow map. Use the ferry's
  short amber flash once a second with offsets for neighbouring
  vehicles. Use `vehicleLamp` at a distance and a permanent housing and
  lens with changing brightness like `trainBeacon` close up. Check
  reduced motion. Keep each drink's steam independent and the two
  carried teas attached to their cup joints.

## Commands

```
npm ci
npx playwright install chromium     # once, for the tests' browser
uv sync --project node_modules/wwwad-core/server --no-dev
npm run serve                       # stays running at http://localhost:8780/
```

The main suite starts its own servers. Run it in a separate terminal.

```sh
npm test
```

One part at a time:

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the picture in the doorway: there when its file comes, and the place all right when it does not
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:survey      # real carousel URLs, reload, replay, framing and shot times
npm run test:eyes        # two builds in the pit and outside, suit changes, blocklist
npm run test:portal      # this site's side of its portals
npm run test:voice       # two browsers and the real server: one speaks, the other hears, from the correct side
```

The drawing and telescope checks are separate from `npm test`.

```sh
node test/plan.cjs
npm run build && node test/telescope.cjs
```

Run browser tests one at a time. Use `launch()` from
`wwwad-core/test/tools/browser.cjs` for new tests. Its first call
waits for the machine’s shared browser lock. The process keeps the
lock until it exits, so another site can take a turn between stages
of `npm test`. Allow for the queue when setting timeouts. The shot
tool takes the same lock. See the pinned core’s `docs/TESTING.md`.
The offline Earth painter in `tools/earth.mjs` starts Chromium
directly, so keep that out of a busy test session too.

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
For voice changes use the [two-device listening script](docs/VOICE-LISTENING.md).
Use HTTPS or localhost, two joined visitors in separate rooms and a
phone as well as a desktop. Watchers hear station sounds only.
Tell Giles how to export the chosen settings and reset the controls
as described above.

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
  route to the west passage clear.
- `src/42-garden.js` builds the dome, the west link and the water
  gallery return. Keep both walking routes and the tea stop clear.
- `src/41-routes.js` builds the tower, ramp and airlock.
  The surface, deck and lounge overlap in plan. Use the optional
  height limit in Places and test walks to reach a lower floor.
  Keep the collar in `src/41-tower.js` hollow for the spiral stair.
  Match the buttresses to the underside of `shell` in `src/43-artemis.js`.
  Check the circuit around the footing with the walking tests.
- `src/41-gondola.js` runs the [inspection round](docs/DESIGN.md#glazing-dock).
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

Giles runs the commands on Virtua. Use [Updating](docs/DEPLOY.md#updating)
for routine releases and [Checking it](docs/DEPLOY.md#checking-it)
to diagnose a problem. The [production choices](#production) are settled.
Use the install steps only for a new installation. Leave the other sites,
shared nginx configuration and email list alone.

- Verify that the intended commits reached `origin/main` before giving
  the update command. Changes to dependencies require the full install,
  Python sync and restart. Warn Giles that a restart disconnects visitors.
- For a new installation or a fault, give one step at a time. Say what
  should happen and check the result before continuing. Give prompts
  their own command block. Never ask for secrets, raw arrival logs or
  the full Google redirect URL. Report any untried steps.
- Check the application, nginx and public address separately. Test
  partial downloads of both a picture and a sound on the host. A local
  browser test cannot verify the public deployment. Check the portal
  picture, sound and the phone controls on the live site.
- Giles decides which observations in `TEMPLATE-NOTES.md` to pass on.
  Review them for private information before sharing.
- **Keep the two [portal destinations](README.md#portals) in sync with
  the Interstice.** The outward destination is `vaporum-door` in
  `arrive` (`src/60-portal.js`) and `asks` (`test/site.cjs`). Keep the
  local **Interstice door** arrival for the return trip and browser Back.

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
