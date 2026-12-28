# Vaporum Base

A holiday on the Moon in the year 2000, as imagined in 1979.
The [design brief](docs/VAPORUM-BRIEF.md) describes the city and
[the first visual study](docs/VAPORUM-BRIEF.md#the-first-visual-study).
The [walkable district](docs/DESIGN.md) takes you from arrivals to
the lunar surface, the garden and the Artemis Lounge.

## About the site

[World-wide WAD](https://github.com/gpjt/world-wide-wad) is a
cheap-and-cheerful metaverse: you do not need to be a big company to
build a world of your own. Each world is an ordinary web page that draws its
own 3D place. A shared protocol lets visitors see each other and chat,
and a portal from one world to another is a plain link.

The site began as a copy of `gpjt/wwwad-site-template`. The portal
to [the Interstice](https://interstice.gpjt.dev/) is on the south wall
of the arrival hall, beside the ticket office.

You will almost certainly build with a coding agent. `AGENTS.md` is
written for it, whichever one you use: the rules of the project, the
commands, and where things are.

## Starting

Clone the repository. You need Node 22 or later and
[`uv`](https://docs.astral.sh/uv/) to run the server (it fetches Python
by itself).

```
npm install
npx playwright install chromium
npm run serve
```

(npm 11 and older warn about a setting they do not know, `allow-git`.
That is expected and harmless: `.npmrc` says why it is there.)

Then open `http://localhost:8780/`. You start in the hall facing the Moon.
W A S D or the arrow keys walk, dragging looks around. On a phone, the
left thumb walks and the right looks.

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

**There is no sign-in button yet, and that is as it should be.**
Without sign-in set up, everyone is a watcher: you can walk, but nobody
sees you, there is no chat, and the page offers no way to sign in. The
server says so as it starts ("no sign-in is set up"). That is enough to
build the place.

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

It takes several minutes: it opens the page in a headless browser as a
desktop and as a phone, walks the routes in `test/walk.json`, and runs
two browsers against the real server.

## Working on the study

1. **Change the place.** `src/40-scene.js` assembles the study. Move a
   wall or change a colour, then build the page again and reload it in
   the browser. The server can be left running: it reads the page
   afresh each time it is asked for.

   ```
   npm run build
   ```
2. **Before deployment**, check for the template names "The Courtyard" and
   `courtyard`, at the made-up address `courtyard.example.org`. The
   names that matter to how the site runs are in:
   - `src/page.html`: the title, the mark in the corner, the first
     line of the log, and the label of the view
   - `place.json`: `name`
   - `package.json`: `name`, `description`, and the port in `serve`
   - `test/site.cjs`: `name` and `called`
   - `deploy/courtyard.service` (and its file name) and
     `deploy/nginx.conf`
   - `docs/DEPLOY.md`, `docs/PYTHONANYWHERE.md` and `docs/DESIGN.md`

   The word is in other places too: this file, `AGENTS.md`, the
   comment at the top of each file in `src/`, the names of the routes
   in `test/walk.json`. To list every line that still has it, and any
   file in `static/` that is still named after it has gone:

   ```
   npm run leftovers
   ```

   It only lists. Run it again before the site goes on the web.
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

The portal here leads to the Interstice: a tower with a doorway to
every World-wide WAD site. It is there so that sites need not all be
joined to each other. One portal to it, which you have, and one
doorway in it that leads to you, put your site two steps from every
other.

**To ask for that doorway**, once your site is on the internet, open
an issue on [gpjt/interstice](https://github.com/gpjt/interstice)
giving:

- the address of your site;
- the name of the place people should arrive at (here, "Interstice
  door");
- a picture of your place for the doorway, if you can: that
  repository's `docs/DESIGN.md`, "The portal pictures", says what
  shape it wants and gives the command, which works here too. Without
  one the doorway there is a sheet of moving colour.

The answer will name the place in the Interstice that is beside your
doorway. Put it in `arrive` in `src/60-portal.js` and `asks` in
`test/site.cjs`, in place of `concourse`, so that people who leave
here step out of your own doorway there. Until then they arrive at
its first place, the Concourse, which works.

A portal is only a link, so you can point this one, or more of them,
at any World-wide WAD site (`src/60-portal.js`). The picture in the
doorway is of the Interstice, and was made in that site's repository;
for a portal to somewhere else, ask that site's owner for one, or
leave the doorway as a sheet of light, which is what it is without a
picture. A portal back from any other site has to be added there by
its owner.

## Putting it on the internet

Two ways, both with Google sign-in so that you choose who may join in:

- `docs/PYTHONANYWHERE.md`: an account on PythonAnywhere, at
  `https://<your username>.pythonanywhere.com`. No machine, DNS or
  certificate to arrange. Start here.
- `docs/DEPLOY.md`: a machine of your own, at a name of your own.

## What is here

- `src/` the site: `page.html` and the script, in parts that
  `build.mjs` joins into one page, `dist/index.html`.
- `place.json` what the server is told about the place, which
  folders of files it serves beside the page, and whether it has
  voice chat and how far a voice carries (take `"voice"` out and it
  has none).
- `static/` the portal picture and the station sounds.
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
- `CHANGES.md` what has changed in the template, by date: for seeing
  what a newer copy would have that yours does not.

The code for presence, chat, voice, sign-in and the server is
[wwwad-core](https://github.com/gpjt/wwwad-core), and for walking
[wwwad-walk](https://github.com/gpjt/wwwad-walk). Both are fetched by
`npm install`, pinned to a commit in `package.json`. To take a newer
version of either, install it again at the newer commit and run the
tests:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#<commit>"
```

Use that command. Changing the commit in `package.json` by hand and
then running `npm install` leaves the old version in `node_modules`
and says "up to date".

## Licence

Apache 2.0; see `LICENSE`. Your site is yours: change the licence of
what you add if you wish.
