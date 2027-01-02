# Notes for the template's keeper

This site began as a copy of `gpjt/wwwad-site-template`. This file is
for whoever keeps that template, and for nobody else: it is not
instructions for this site, and nothing here need be acted on. What
the next agent working *here* needs goes in `AGENTS.md`.

**What to write, and when.** When something you were given lets you
down, write it here at the time: an instruction in `AGENTS.md`, a
step in a guide, a test, a tool or a piece of the code that was wrong,
misleading or missing. Things that worked well and should be kept are
welcome too. One short entry each:

- what happened;
- what that rests on (read in the code, seen when run, told by the
  owner);
- one thing that would have prevented it.

**What to leave out.** Every key. Anything that is true only of the
owner's own machines, addresses, accounts and people. What the place
is, and how it looks: that is the owner's.

**Sending it.** The owner decides whether to. Once the site is up, an
issue on
[gpjt/wwwad-site-template](https://github.com/gpjt/wwwad-site-template/issues)
with this file's entries in it is the simplest way.

## Built on

23 December 2026, with the template history through 23 December.
The initial package manifest pins `wwwad-core` at `39b4d7e` and
`wwwad-walk` at `ebac33f`.

## Notes

### Build guard and Tuning · 2 January 2027

With template `0912cbf` in an empty checkout, Node resolved the static
import of `wwwad-core/scripts/static.cjs` before the pin check could run.
It printed `ERR_MODULE_NOT_FOUND` and skipped the recovery advice. Moving
that import below the guard with `await import(...)` let the guard name
both missing pins. A stale installation also failed before any write.
With the right pins the generated page was byte-for-byte identical.

“Ends `?sound=tune`” is sufficient but can mislead a site with its own
listening links. Core checks the value of the `sound` query parameter.
`?sound=tune&radio=1#arrive=lunar-surface` also asks for Tuning.
It would help to mention that extra parameters and arrival fragments
work, and that a site using the same parameter should check its links.

During this upgrade a browser check waited over 15 minutes while the
lock changed hands repeatedly. In `browser.cjs` a new process can take
the port immediately while earlier callers sleep for 1.5–2.5 seconds
between attempts. The lock keeps tests apart, but a long string of
short commands can keep overtaking a waiter. Consider giving existing
waiters the first chance when a process finishes.

### Codex project instructions · 1 January 2027

Codex warned that it loaded only the first 32,768 bytes of this site's
`AGENTS.md`. The template at `ea0de47` already has 65,000 bytes in
that file. A fresh site using the same budget would miss the microphone
rules and deployment guidance. Keep the standing rules and review
workflow in the root file, with links to the longer technical guides
in `docs/`. Leave room for site-specific instructions.

### Follow-up · 1 January 2027

The maintainer incorporated the survey feedback below in the
template steps. Vaporum kept its own carousels. At core `47b8c79`
the browser tools take a shared lock. Our standalone drawing test
joined the queue with two changes, importing `launch` from
`wwwad-core/test/tools/browser.cjs` and calling `launch([])` to
keep its original browser flags. A second process identified the
holder, waited and acquired the lock after the first exited.
No further request is open from this review.

### Taking the tours update in a site with its own carousels

Read against template `493cc12`. The two `leftovers.mjs` fixes below
are in that copy. Core `0c841be` counts shader errors in shots. The
template now supplies the solo tour and timed shots requested below.
We took the checks and the walking and Places timing, keeping our
existing review links, controls and stop-relative `elapsed` shots.
The owner confirmed on a phone that advancing from stop 5 to stop 6
and reloading stayed at stop 6, replaying it from its start. The
owner also checked two different views that share a stop name.

- Step 5 still invites copying `camera.zoom = s.zoom || 1` after
  updating a frame. In our code the stop, portrait framing or tracking
  camera may already have set the zoom. That line would silently undo
  it. Tell sites to check who controls the camera during the frame
  and verify a magnified view followed by an ordinary one. Keep the
  site's final render pass and any floor limits too.
- Preserve the entry link when adding addresses to existing tours.
  We found the same stop names in different lists, some with their
  own event clocks. Replacing the entry with just the stop name could
  select another list on reload. We keep the original query and add
  `stop` within it. Test by navigating, copying or reloading the URL,
  then checking the list, view and replay. A test setting that names
  the tour can mask a broken link by overriding the address.
- Our carousel can track a moving subject until the visitor takes
  control. It can also rewind several related events together while
  leaving others on ordinary time. A blanket clock or camera reset
  would lose that behaviour. Keep the simple template and invite sites
  to test one of their own replays, including its dependent animation.

### Original observations

- During deployment checks, `npm run leftovers` reported a missing
  HTML file that occurred only in external references. The pattern
  matches the middle of an absolute URL such as
  `https://host/path/static/history/page.html`. Skip absolute URLs
  when checking local static files.
- When the check could not launch Git, it printed a diagnostic and
  exited successfully. Return a failure status when the check itself
  could not run, while retaining success for an ordinary list of hits.
- During a render, Three reported a shader compilation error on the
  browser console and the affected geometry was missing. The shot tool
  printed the error but reported zero problems. Count shader compilation
  failures as errors so a broken render cannot pass unnoticed.
- The owner found a short tour especially helpful for reviewing changes
  on a phone. We could both revisit the same view after each adjustment
  and replay an event without waiting for it. Include a small working
  example in the template with named links, previous and next buttons,
  and a tappable caption to return to the view and restart the action.
  Keep the tour solo and separate from public Places.
- Matching a timed shot to a walkable view takes extra work. In the
  template at `e3eb52f`, `view(s)` in `src/90-walk.js` reads `s.t` only
  for the free camera. Let walking and place shots choose the same
  instant so one view definition can serve a render and a tour stop.
