# What has changed in the template

A site made from this template is a copy: it does not follow the
template afterwards. This file says what changed and when, newest
first, so that the builder of an earlier copy can see what they are
missing and whether it matters to them. Your own copy has this file as
it stood when you made it, so its top entry says how new your copy
is; the template's current one is at
https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md.
A copy with no `CHANGES.md` was made before 18 December 2026.

Most of what changes reaches a site through the two shared libraries,
by moving its pins (`README.md`, "What is here", has the command) and
running `npm test`. The rest is this repository's own files, and for
those you read the entry and take what you want by hand: `src/`,
`place.json`, `static/` and the tests of your place are yours, and
nothing here replaces them.

## 23 December 2026: a microphone turned off and on is heard again

**A fault in voice, in every site that has it. Worth taking at
once.**

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`39b4d7e9669e85c3d8d94f079737148d033976f548bd8515b56804c390714323`;
`wwwad-walk` is unchanged):

- **Someone who turned their microphone off and on again was not
  heard again by anyone who had heard them before**, until some
  twenty-two minutes after they first turned it on. (Their page
  loaded again, or the listener's sound turned off and on, brought
  them back.) The count in each message of sound begins again when
  the microphone is opened again, and the listening page took that
  for a very long pause. One line in `client/wwwad-voice.js`; what
  is sent has not changed, and neither has the server.
- It was found by a new test in wwwad-core, of four people speaking
  at once, which a site does not run: your `npm run test:voice` is
  as it was, and still has one speaker and one listener.
- Nothing holds down how loud several voices are together: they are
  added. Nobody has yet heard whether that matters
  (`node_modules/wwwad-core/docs/VOICE.md`, "Not done").

**In the template's own files:** nothing but the pin.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`,
and run `npm test`.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#39b4d7e9669e85c3d8d94f079737148d033976f548bd8515b56804c390714323"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

Then tell the owner that the site needs building again where it is
deployed, and why. Only the page has changed: the server need not be
started again, though it does no harm.

## 22 December 2026, last: the view no longer takes hold of the mouse

**In the shared libraries** (`wwwad-walk` at the commit in
`package.json` here; `wwwad-core` is unchanged, `97a417a`):

- **A plain click on the view no longer takes hold of the mouse**
  (the browser's pointer lock, which let the mouse look around with
  no button held until Escape was pressed). The project's owner had
  only ever set it off by accident. Looking around with a mouse is
  by dragging, as it always could be. The hint loses "(or click to
  hold the view)".
- wwwad-walk's `test/tools/prod.cjs` checks that a click does not
  take the mouse, where it checked that it did. The library and its
  tools come from one commit, so the two change together when the
  pin moves.

**In the template's own files:** `src/60-portal.js` and
`src/80-visitors.js` no longer let the mouse go on leaving through a
portal and on opening the chat box: nothing holds it.

**What to do in a copy:** move the pin of `wwwad-walk`, `npm ci`, and
run `npm test`. The two calls of `document.exitPointerLock()` in your
portal and chat options may come out; they do no harm if they stay.
If your site says anything of its own about clicking to hold the
view (a help panel, a README), change it. Tell the owner: a visitor
who used the click now drags.

## 22 December 2026, night: what to tell the owner at the listening trial

From a third site given voice by the entries below: a town with
music of its own, and the first whose coding agent was not the one
that wrote these steps.

**In the shared libraries** (`wwwad-walk` at the commit in
`package.json` here; `wwwad-core` is unchanged, `97a417a`):

- **The presence test gives a press on "Sign in with Google" two
  minutes**, where it gave thirty seconds, as the voice test has
  since it was written. With two browsers drawing a heavy scene in
  software on a slow machine, thirty were not always enough.
- wwwad-walk's `docs/TESTING.md`, "When two copies of the scene are
  too much for the machine": what a site can do about it, among them
  a test setting that makes the page draw less often.

**In the template's own files:** words only, in `AGENTS.md`, "Voice".
What someone who has not joined in is shown in a place with a sound
of its own (the loudspeaker, and a menu with one slider), which the
note gave only for a silent place. And what to say to the owner when
you ask them to try voice with a second person: how to set the sound
while they are at it, and how to send you the numbers.

**What to do in a copy:** move the pin of `wwwad-walk`, `npm ci`,
and run `npm test`. If you have already asked the owner for a trial
and said nothing of settings, tell them now ("Say, in the same
message, how their settings get back to you" in `AGENTS.md` has
words for it). Nothing else.

**Steps corrected in "22 December 2026" below:** step 9 says to tell
the owner, when you ask for the trial, how to send you their
settings, where only step 11, after deploying, mentioned them. Step
11 is reworded to match.

## 22 December 2026, evening: small things, and what was corrected below

From two sites that followed the entry below this one, one of which
had taken voice from the entry below that when it was new.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here; `wwwad-walk` is unchanged, `d1e4746`):

- **A number in `tune` that does not fit its range is named in a
  console warning**, where it was dropped without a word. The page
  still runs, with the shared code's own number, and the voice test
  fails on the warning. It matters when you move a pin: settings
  copied under an older range may stop fitting.
- The voice test also prints the site's own sound's share of the
  owner's mix, beside the figure for voices.
- `"reduced": true` in a spec for `npm run shot` makes the browser a
  visitor whose device asks for less motion, so that what a page
  leaves out for them can be pictured and tested.
- wwwad-core's `docs/VOICE.md`: `background` may be called the first
  time with a `level` other than 1, and the sound is to be made at
  that level; and what "Reset the mix" and "Reset advanced" are each
  pressed for.

**In the template's own files:** words only. `AGENTS.md`, "Sound":
what a test that listens at set moments must do about its timers.
`AGENTS.md`, "Voice", and `src/85-sound.js`: the two resets.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`,
`uv sync --project node_modules/wwwad-core/server --no-dev`, and run
`npm test`. If your place has a sound of its own, see that your
`background` function makes the sound at the `level` of its first
call. Nothing else.

**Steps corrected in the two entries below since they were first
published**, for a copy that followed them early. From now on a
correction to a published step is listed like this, in a newer
entry, and not only made in place.

- *If you added voice from the template before `7c02f45`*, also
  take: the rule that lifts `#hint` on a
  screen narrower than 700 px, clear of the chat's newest line
  (`src/page.html`); `ownSound` in `voice` in `test/site.cjs`, if
  your site has a sound of its own; the hooks `voice` and `sound`
  written as getters; and read steps 1, 4, 7, 8 and 9 of "22
  December 2026" again, which gained sentences.
- *If you added voice before `38cd362`*: steps 3, 4, 7, 8 and 10
  gained sentences and step 11 is new; the entry "later" is the rest
  of it.
- *In the entry "later"*, corrected with this one: step 1 moves both
  pins; step 3 says which loudness to undo and which may stay.

## 22 December 2026, later: the owner's mix

Found when a second site, a quiet one, was given voice by the steps
below and tried by two people: its owner turned voices down to 65% by
ear, and there was nowhere in a site to write that.

**In the shared libraries** (`wwwad-core` `2d7a06a`; `wwwad-walk`
is as it was for the entry below, `d1e4746`):

- **A site can say how loud voices are**, and its own sound, for a
  visitor who has touched nothing: `mix`, given to `wwwadSound`. It
  takes what "Copy settings as JSON" copies, whole, and so does the
  voice code's `tune`. wwwad-core's `docs/VOICE.md`, "How loud to
  make it: the mix".
- "Copy settings as JSON" now gives what is being heard, of full,
  where it gave the sliders' own figures. For a site with no mix
  they are the same.
- `volume` in `tune` is no longer silently replaced by the slider.
- The voice test takes a third picture, of the phone with its menu
  open, and checks that voices are played at the site's level. Its
  check of a site's own sound (`ownSound`) waits for a sound that
  fades in, and says what is likely wrong when the sound does not
  start.

**In the template's own files:**

- `src/85-sound.js`: `SOUND_SETTINGS`, one place for the owner's
  copied settings, given to both `wwwadVoice` and `wwwadSound`.
- `AGENTS.md`, "Voice": where the owner's numbers go, and how to
  colour the controls apart from the chat box.

**What to do in a copy that already has voice:**

1. Move both pins to the commits in `package.json` here (the
   walking library's may not have moved, and will have if you took
   voice from the entry below when it was new), then `npm ci` and
   `uv sync --project node_modules/wwwad-core/server --no-dev`. Run
   `npm test`: nothing should have changed.
2. If the owner has given you copied settings, put them in one
   constant, whole, and give it to both `tune` and `mix`, as
   `src/85-sound.js` does here. If they have not, or their two
   percentages were both 100, there is nothing to give: with no
   `mix` the place's sound and voices are at full, as they were. A
   `tune` you wrote out by hand can stay as it is, with or without
   a `mix` beside it.
3. If the owner's copied settings had a `voicesPercent` other than
   100 and you made your own sound louder or quieter to make up for
   it, undo that and use `mix`: a quiet place made louder to meet
   voices is louder for everyone, with or without anyone to talk
   to. A sound of your own that you turned down in your own code
   for the owner's `backgroundPercent` may stay there, with that
   figure left out of `mix` or at 100, or go into `mix` with your
   code put back: it sounds the same, and wwwad-core's
   `docs/VOICE.md` allows both. Not both at once, which would turn
   it down twice. Tell the owner what you did, and ask them to
   press "Reset the mix" in their own browser afterwards, as anyone
   else who moved those sliders should.
4. Look at the new picture, `shots/voice_phone_menu.jpg`.
5. Deploying it changes `package.json`, so it is the whole of
   "Updating" in `docs/DEPLOY.md`, not the short form.

## 22 December 2026

**In the shared libraries** (`wwwad-core` and `wwwad-walk` at the
commits in `package.json` here):

- **Voice chat.** People who have joined in can talk: each hears the
  others nearby, quieter with distance and from the side they are on.
  The server's side and the page's side are both in `wwwad-core`, and
  its `docs/VOICE.md` is the guide.
- **Pictures for the round buttons at the top** (`wwwad-icons.js`):
  the sound controls' own, and a pin and a full-screen picture for a
  site's Places and Full screen buttons.
- **A test of voice for any site** (`test/tools/voice.cjs`).
- **A test of a site's own sound** under the sound controls, as part
  of that tool, for a site that has one (`ownSound`).
- `wwwad-walk` refuses, in words, an entry of `alsoButtons` that is
  not in the page, where the page used to stop with an error that
  named nothing. Nothing else in it has changed.
- A place file's `"height_counts"` is now called
  `"max_speed_counts_height"`, and a server refuses to start with the
  old name, saying so. The template never had it; a site that added
  it must rename it.

**In this repository's own files:**

- `place.json`: `"voice": {"radius": 12}`.
- `src/85-sound.js`, new: the join to the shared voice code and sound
  controls. `src/90-walk.js` calls its `bindSound()`, gives the
  Places and Full screen buttons their pictures, and hands the tests
  `voice` and `sound`.
- `src/page.html`: `#sound` in the row of buttons, `#soundBox` under
  it, and one rule to hide the box when not walking.
- `build.mjs`: three more of wwwad-core's files in the list.
- `test/site.cjs`: `voice`. `package.json`: `test:voice`, and in
  `npm test`.
- `src/page.html`, apart from voice: on a screen narrower than 700 px
  the walking hint sits higher (`bottom: 126px`), clear of the chat's
  newest lines, which it used to lie across on a phone. An earlier
  copy with the template's rule for `#hint` can take the rule that
  now follows it.
- `AGENTS.md`: "Voice", and a first point under "Sound". `README.md`,
  `docs/DESIGN.md`, `docs/DEPLOY.md` ("Voice") and
  `docs/PYTHONANYWHERE.md` ("Not known") say what there is to say.

**What to do in an earlier copy.** Nothing has stopped working, and a
site that does not want voice need do nothing. To add it, in this
order, with this repository open beside yours to copy from. (The
steps were tried on two sites that were not made from the template,
by two coding agents, on 22 December 2026, and what each found is
worked in. Where your files have other names than the template's,
the steps say what a thing is for, so that you can find yours.)

1. Move the pins of `wwwad-core` and `wwwad-walk` to the commits in
   `package.json` here (`README.md`, "What is here", has the
   command, once for each), then
   `npm ci` and `uv sync --project node_modules/wwwad-core/server --no-dev`.
   Run `npm test` before changing anything else, so that what fails
   later is known to be yours.
2. `build.mjs`: add `wwwad-icons.js`, `wwwad-voice.js` and
   `wwwad-sound.js` to the list of wwwad-core's files, in that order.
3. `src/page.html`: add `<span id="sound"></span>` to the row of
   buttons and `<div id="soundBox" class="ui"></div>` after it, as
   here, with the rule for `#soundBox`. **The row is wider now**:
   five round buttons for someone who has joined in, about 235 px
   with their gaps, where two buttons of words were. Whatever shares
   the top of the page with it (the template's title, at the left)
   must get out of its way on a narrow screen: the template's rule
   moves the title down below 460 px. Look at the phone's picture
   from step 7 for this. The notice and the menu open just under the
   row, which is where a title that has moved down now is: see in
   step 7's picture of the phone's menu that it may cover the title,
   or move `#soundBox` down by the same rule.
4. Copy `src/85-sound.js`, and call `bindSound()` where your page
   binds its visitors code (`net.bind()`). The file may have any
   name that puts it after the file that makes `net` and before the
   one that calls `bindSound()`: if you have a file about sound
   already, leave that one as it is and add this beside it. The
   file declares `voice`, `sound`, `voiceRight` and `SOUND_SETTINGS`
   for the whole page: if your site already has one of those names,
   rename the file's, not yours. Check its three functions
   against your own page: `me` must give the same spot that
   `wwwadVisitors` is given, `where` the spot each visitor is drawn
   at, and `right` the right-hand side of your own camera.
5. `src/90-walk.js`: the line that calls `wwwadIcon` for the Places
   and Full screen buttons, before `wwwadWalk` is called. If your
   site lights the Full screen button while the page is full screen
   (`#fsBtn[aria-pressed="true"]` in the template's styles), keep
   that rule: the walking library's test looks for it.
6. `place.json`: `"voice": {"radius": 12}`, or the distance that
   suits your place.
7. The tests: `voice` and `sound` among the hooks in `installDebug`
   (`src/90-walk.js`), written as there, so that they are read when
   a test asks and not when the hooks are made; a `voice` entry in
   `test/site.cjs` with spots on your own open floor; and
   `test:voice` in `package.json`. `__dbg.sound` must be the shared
   controls, whatever your code calls them: if your tests already
   have a hook of that name for your own sound, that one moves. If
   `presence` in your `test/site.cjs` has a `cfg` to thin a heavy
   scene out, or a `phoneDensity`, give `voice` the same: it too
   runs two copies of the place at once. Run it, and look at the
   three pictures it takes: the phone's shows the row of buttons at
   its widest, and the phone's menu what the menu covers.
8. **If your site already makes a sound and has a button for it**,
   give the sound to the controls instead (`background` in
   `src/85-sound.js`; wwwad-core's `docs/VOICE.md`, "A site with a
   sound of its own", says when your function is called and with
   what, and how loud to make it beside voices). Then take the old
   button out: search your source for its id and remove every use.
   That is its markup, its style rule, its click handler, and its
   entry in `alsoButtons` if you gave it to `wwwadWalk`, which
   refuses to start with a button that is no longer in the page.
   Add `ownSound` to `voice` in `test/site.cjs` (the top of
   `node_modules/wwwad-core/test/tools/voice.cjs` says what it is),
   and `npm run test:voice` then checks your sound under the new
   controls as well. If your site makes no sound under test unless
   a test asks for it, ask for it in `cfg` under `voice` there. If
   the old button kept the visitor's choice in their browser
   (`localStorage`), remove that key as the page starts. Three
   things change for visitors, and the
   owner should be told each: someone who has never been to the
   site finds the sound off; what they chose under your old button
   is not carried over; and their choice is now remembered, so for
   someone who left the sound on it starts at their first press or
   key on a later visit.
9. Read "Voice" in `AGENTS.md` here and take it into your own notes
   for coding agents, whatever that file is called, with its rules
   about microphones. Then ask the owner to try it with a second
   person, as it says: no test can hear. Tell them in the same
   message how to set the sound while they are at it and send you
   their settings (the words are there): step 11 is what you do with
   what they send.
10. Deploying it is the whole of "Updating" in `docs/DEPLOY.md`
    (`npm ci`, `uv sync`, a restart), not the short form for a
    changed page: `package.json` and `place.json` have both changed,
    and the server is newer. `docs/DEPLOY.md`, "Voice", says what to
    look for afterwards. A site behind nginx set up as wwwad-core's
    needs nothing new. Nobody has tried voice on PythonAnywhere.
11. When the owner has tried it with a second person, put the
    settings they send you in `SOUND_SETTINGS`, whole (ask for them
    if they have not come: "Copy settings as JSON" in the sound menu,
    under "Advanced"). `AGENTS.md`, "Voice", says how, and what to
    ask of everyone who moved a slider once the site runs with them.

To have the pictures on the buttons and no voice: steps 1, 2 (the
first file only) and 5.

## 19 December 2026

**In this repository's own files:**

- **The portal leads to the Interstice**, where it led to Amagasa
  Street. The Interstice (`gpjt/interstice`, `interstice.gpjt.dev`)
  is a tower with a doorway to every site: a site with a portal to
  it, and a doorway in it, is two steps from all the others, and no
  other site's owner has to build anything. Changed with it: the
  picture in the doorway (`static/pictures/interstice.jpg`, in place
  of `amagasa-street.jpg`), the place by it ("Interstice door", in
  `src/90-walk.js`, `place.json` and `test/site.cjs`), and what
  `README.md` ("Portals") says about asking for a way back: an issue
  on `gpjt/interstice`, not on `gpjt/amagasa`.
- **`AGENTS.md`**: once the site is up, tell the owner how to ask for
  that doorway.

**What to do in an earlier copy.** Nothing has stopped working. If
your site still has the template's portal to Amagasa Street, it
works, but the street will not be given a gate back to each new site:
point the portal at `https://interstice.gpjt.dev/`, asking for
`concourse`, and ask for a doorway there as `README.md` here says.
If your portal already leads where you want, there is nothing to do.

## 18 December 2026

From what the second site made from the template found: a hub of
portals, built by a coding agent that was new to the project. Its
builder's notes covered the whole of one use, from the first commit to
a deployed site.

**By moving the pins** (to the commits `package.json` here names):

- **Pictures no longer catch a fade.** The picture tool runs every CSS
  transition to its end before it takes a picture. A start-up screen
  that fades away, or a view that fades in, used to be caught part-way
  and differently each time; one such picture reached a deployed
  portal.
- **`RECORD=new npm run test:walk`** records only the routes that have
  no expectation yet, and writes nothing if a route that has one
  fails. **`RECORD=1` is now refused**, with a line saying what to use.
  What it did, rewriting every expectation in the file, is
  `RECORD=all`. If your notes for agents give `RECORD=1`, change them.
- **`npm run test:page` checks every place's height against
  `place.json`.** Only the two slowest tests did. A floor built over a
  place moves the place up to it, and this is where that shows first.
- **A route's result has `y0`**, the height it set off from. Routes
  recorded before are checked as they were; a route recorded from now
  on fails plainly when a floor is built over its starting point.
- **The check of a deployed site's static files** no longer says
  `sent by:`. It gives the name the reply is signed with, which is the
  outermost web server's, and then whether part of the file can be
  asked for, which is what tells who read it.
- **`npm run serve`** says as it starts how to see where you are
  standing (`#position=on`).

**In this repository's own files:**

- **`AGENTS.md`**, new rules and notes. Worth copying whole:
  - keep `TEMPLATE-NOTES.md` as you go, and tell the owner about it
    once the site is up;
  - say so before starting if something the brief promised has not
    arrived;
  - ask which branch before the first commit;
  - always ask the owner who is to serve the static files, and explain
    the two ways if they do not know;
  - the site's real name and port are pushed before the first command
    on the machine;
  - `look` in a picture is the point looked at, not a direction;
  - a floor built over something changes every place, route and
    picture beneath it that gave no height;
  - a section on sound.
- **New: `TEMPLATE-NOTES.md`**, empty, for notes to the template's
  keeper.
- **New: `npm run leftovers`** (`leftovers.mjs`, and a line in
  `package.json`), which lists every line that still has the
  template's own names, and any file under `static/` that is named
  and is not there. `README.md`'s list of where the names are was
  short of what there is.
- **`steps` in place of `stepsNorth`** (`src/20-build.js`): a flight
  rising north, south, east or west. The courtyard's own is drawn and
  walked exactly as before. If you kept `stepsNorth`, nothing makes
  you change.
- **`docs/DEPLOY.md`:**
  - commands that show what a machine already has, and print no
    secret;
  - why `sudo` with a `*` finds nothing in a closed folder;
  - a second site on the same Google client copies the two lines from
    the first site's settings, unseen;
  - what step 1 prints;
  - a look at the nginx file's name before it is copied;
  - both ways of serving the files beside the page;
  - and, in both guides, that the second browser must join in too
    before you judge how you look from it.
- **`README.md`:** another port for one run
  (`npm run serve -- --port 8790`).
