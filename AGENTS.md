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

Keep this file below 32,768 bytes so Codex can load it in full.
Keep durable rules here. Before editing the scene, read the
[code map](docs/DEVELOPMENT.md#how-the-code-is-laid-out) and the
sections for the work at hand in [the development guide](docs/DEVELOPMENT.md).
Put detailed technical instructions there and link them from here.

[TEMPLATE-NOTES.md](TEMPLATE-NOTES.md)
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

## How the code is laid out

Start with `src/40-scene.js`. The build joins the scripts in filename
order in one scope. See the [code map](docs/DEVELOPMENT.md#how-the-code-is-laid-out)
for each file's role, animation constraints and test hooks.

## Things that are easy to get wrong

Before changing floors, colliders, portals, visitors or rendering, read
[the worked examples](docs/DEVELOPMENT.md#things-that-are-easy-to-get-wrong).
Add a walking floor wherever visitors should be able to stand.
When adding an upper floor,
set the height limit on all Places, shots and routes beneath it.
Test both levels. Check visitor appearance with two signed-in browsers
because watchers see anonymised visitors.

## Pictures, models and sounds

Follow [the static file instructions](docs/DEVELOPMENT.md#pictures-models-and-sounds)
when adding assets. Use `picture()` or `wwwadStatic()`, handle failed
loads and check the scene with and without the files. Discuss files
over a megabyte or two with Giles first.

## Sound

Read [station sound](docs/DEVELOPMENT.md#sound) for the approved mix,
hidden sliders, airlock transitions, listening trials and timing tests.
Keep only finished sounds in `static/sounds/`. For every sound add a
[reproduction recipe](docs/sound/README.md) beside the others. Keep
source takes private. Start audio only on a visitor gesture. Use the
shared controls. Change one sound at a time and give Giles a comparison.
Tell him you cannot hear the result. He judges the mix.

## Voice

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

Read [live voice](docs/DEVELOPMENT.md#voice) before changing voice,
airlock doors, visitor positions or the sound controls. Check the
[two-device script](docs/VOICE-LISTENING.md) with Giles for voice changes.
Acoustics affect playback only. The server still sends nearby speech,
including voices made silent by the listener's page. Never suggest
that a conversation is private.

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
