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
