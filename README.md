# Vaporum Base

A holiday on the Moon in the year 2000, as imagined in 1979.
[Visit Vaporum Base](https://vaporum.gpjt.dev/) or meet a friend in
[the Artemis Lounge](https://vaporum.gpjt.dev/#arrive=artemis-lounge).
Anyone can explore. Join with a verified Google account to appear to
others, chat and use voice, subject to the shared blocklist.

## Finding your way around the project

| If you want to… | Start here |
| --- | --- |
| Pick up the work | [Current priorities](docs/DESIGN.md#to-do) and [working with Giles](AGENTS.md#reviewing-work-with-giles) |
| Change the scene | [Code map](docs/DEVELOPMENT.md#how-the-code-is-laid-out) and [walking, visitors and rendering](docs/DEVELOPMENT.md#things-that-are-easy-to-get-wrong) |
| Understand the look, the people and the history | [Design brief](docs/VAPORUM-BRIEF.md) |
| Explore the district | [A short walk](docs/DESIGN.md#a-short-walk), [floorplans](docs/plan/index.html) and [planting guide](docs/plan/planting.html) |
| Revisit an agreed view or replay an event | [Review links](docs/DESIGN.md#reviewing-changes) and [the view beyond the rim](docs/LUNAR-LANDSCAPE.md) |
| Work on audio | [Station sound recipes](docs/sound/README.md), [live voice rules](docs/DESIGN.md#visitor-voice-trial) and [two-device checks](docs/VOICE-LISTENING.md) |
| Update the live site | [Production settings](docs/DEPLOY.md#production-settings) and [update commands](docs/DEPLOY.md#updating) |

## About the site

[World-wide WAD](https://github.com/gpjt/world-wide-wad) is a
cheap-and-cheerful metaverse: you do not need to be a big company to
build a world of your own. Each world is an ordinary web page that draws its
own 3D place. A shared protocol lets visitors see each other and chat,
and a portal from one world to another is a plain link.

The site began as a copy of `gpjt/wwwad-site-template`. The portal
to [the Interstice](https://interstice.gpjt.dev/) is on the south wall
of the arrival hall, beside the ticket office.

Every coding agent uses [AGENTS.md](AGENTS.md). For a new workstation
see [restoring the private previews](AGENTS.md#phone-preview-on-vivian).

## Starting

Clone the repository. You need Node 22 or later and
[`uv`](https://docs.astral.sh/uv/) to run the server (it fetches Python
by itself).

```
npm ci
npx playwright install chromium
uv sync --project node_modules/wwwad-core/server --no-dev
npm run serve
```

(npm 11 and older warn about a setting they do not know, `allow-git`.
That is expected and harmless: `.npmrc` says why it is there.)

Then open `http://localhost:8780/`. You start in the hall facing the Moon.
Use W A S D to walk and hold Shift to hurry. Drag or use the arrow
keys to look around. Left and right turn, and up and down tilt the view.
On a phone, the left thumb walks and the right looks.

Press the loudspeaker in Arrivals. Listen for distant conversations
over the fans. Follow the Promenade to the Station, Garden and Water
Gallery, or climb to the Artemis Lounge. Each has its own voices.
Take the ramp to the airlock. The conversation stops when the
interior door shuts. As the chamber empties, the fans give way to
breathing and the faint flow of air inside your helmet. When the
surface door opens, listen for the occasional radio transmission. Watchers can listen too.
The arrow beside the loudspeaker opens the volume menu. The five
[mix controls](docs/DESIGN.md#checking-the-mix) are hidden by default.

[Sound recipes](docs/sound/README.md) include scripts, processing
instructions and a tool for rebuilding the room recordings.

If something else on your machine has port 8780, give another for this
one run. (The site's usual port is the one in `package.json`.)

```
npm run serve -- --port 8790
```

**Local sign-in is optional.** Without sign-in settings everyone is
a watcher. You can walk and listen to the station. Nobody sees you,
there is no chat, and the page offers no sign-in button. The local
launcher reads `~/.config/wwwad/dev.env` if present, or the file named
by `WWWAD_ENV_FILE`. Keep the private phone preview watcher-only.

To see yourself from a second browser and talk, set up sign-in for
development with `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`: its
Part 1, then, skipping Part 2, from "What to do with the keys" to
"Checking it works". The addresses to give Google for this site are:

```
http://localhost:8780/auth/google/callback
http://127.0.0.1:8780/auth/google/callback
```

Then start the server again, and open the site at one of those two
addresses and no other: Google sends people back only to an address it
has been given. If the site is being built on another machine than the
one your browser is on, that guide says how to reach it ("If the
development server is on another machine").

The tests cannot tell you whether sign-in works where you are looking.
They start a server of their own, with a stand-in for Google, so they
pass whether or not yours has sign-in.

Check that all is well before you change anything:

```
npm test
```

The suite exercises the page, routes, shared visits, portal, voice,
eye contact and survey links. Browser tests on this machine queue
behind one another. Allow time for other sites. The [command list](AGENTS.md#commands)
also covers the separate floorplan and telescope checks.

## Working on the district

1. **Change the place.** `src/40-scene.js` assembles the district. Move a
   wall or change a colour, then build the page again and reload it in
   the browser. The server can be left running: it reads the page
   afresh each time it is asked for.

   ```
   npm run build
   ```
2. **Before deployment**, read [the deployment guide](docs/DEPLOY.md).
   The production service is `deploy/vaporum.service`. The two static
   locations in `deploy/nginx.conf` follow `place.json`. Check for
   template placeholders and missing assets with

   ```
   npm run leftovers
   ```

   Review each result. References to the template in its history can be intentional.
3. **Keep the three lists of places in step**: `PLACES` in
   `src/90-walk.js`, `arrivals` in `place.json`, and the spots in
   `test/site.cjs`.
4. **Add pictures, models or sounds as files beside the page.** The
   picture in the portal's doorway is the example:
   `static/pictures/interstice.jpg`, asked for by
   `src/60-portal.js`. `AGENTS.md` says how ("Pictures, models and
   sounds"). Everything in `static/` is sent to anyone who asks for it.
5. **Write down what the place is** in `docs/DESIGN.md`, and keep
   `AGENTS.md` true as the project grows.

To find the coordinates of a spot, stand on it with `#position=on`
after the address: `http://localhost:8780/#position=on`. (`npm run
serve` says so each time it starts, since it is easy to forget.)

## Portals

Walk through the portal in Arrivals to reach the
[Vaporum door in the Interstice](https://interstice.gpjt.dev/#arrive=vaporum-door).
Walking back through that door or using the browser's Back button
returns you to the [Interstice door in Arrivals](https://vaporum.gpjt.dev/#arrive=interstice-door),
a few steps clear of the portal.

The [picture in the doorway](docs/DESIGN.md#portal-picture) shows the
Interstice's Concourse. The Interstice artist made it in that site's
own scene. Until it loads, the doorway shows a sheet of light.

## Putting it on the internet

Giles deploys Vaporum on an existing WWWAD host using
[the deployment guide](docs/DEPLOY.md). The server logs joining
visitors’ chosen names and account emails for moderation. Check the
[shared privacy page](https://wwwad.gpjt.dev/privacy.html) when
changing data handling. Visitors choose among six built-in figures.
Custom uploads are disabled.

The [PythonAnywhere notes](docs/PYTHONANYWHERE.md) describe an
alternative for a separate installation.

## What is here

- `src/` the site: `page.html` and the script, in parts that
  `build.mjs` joins into one page, `dist/index.html`.
- `place.json` what the server is told about the place, which
  folders of files it serves beside the page, and whether it has
  voice chat and how far a voice carries (take `"voice"` out and it
  has none).
- `static/` the public pictures and station sounds.
- `test/` what the shared tests need to know about this site, and its
  walking routes.
- `deploy/`, `docs/DEPLOY.md`, `docs/PYTHONANYWHERE.md` running it for
  real.
- `docs/DESIGN.md` what the place is.
- `AGENTS.md` instructions for a coding agent; `CLAUDE.md` only points
  to it.
- `leftovers.mjs` lists what is left of the template's names
  (`npm run leftovers`).
- `TEMPLATE-NOTES.md` notes for the template's keeper, kept by your
  coding agent as it works: what in the template was wrong, misleading
  or missing. Yours to send or not.
- `CHANGES.md` the original template history, frozen when this site
  began. Compare the [current template steps](https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md) with the pins in `package.json` before an upgrade.

The code for presence, chat, voice, sign-in and the server is
[wwwad-core](https://github.com/gpjt/wwwad-core), and for walking
[wwwad-walk](https://github.com/gpjt/wwwad-walk). Both are fetched by
`npm ci`, pinned to a commit in `package.json`. To take a newer
version of either, install it again at the newer commit and run the
tests:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#<commit>"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

For a walking update, substitute `wwwad-walk` and its commit in the
first command. Changing the commit in `package.json` by hand and
then running `npm install` leaves the old version in `node_modules`
and says "up to date".

## Licence

Apache 2.0. See [LICENSE](LICENSE).
