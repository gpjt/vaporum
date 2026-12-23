# The current scene

The [Vaporum Base design brief](VAPORUM-BRIEF.md) describes what
we plan to build. This file documents the courtyard you can walk
around in the meantime.

What this site is, and why it is built as it is. Keep it up to date as
the place changes: it is what the next person, or the next agent, reads
to learn what was meant.

## What it is

A walled courtyard, twenty metres square, open to a plain sky. At the
north end a terrace a metre and a half up, reached by a flight of
steps. A yellow wall and a blue pillar to walk round. In the east wall,
a doorway of moving colour with a picture of a tower drawn in ink in
it: a portal to the Interstice, the site whose doorways lead to all
the others.

Everything is a flat colour but that one picture. That is by decision:
this is a template, and anything with a look of its own would have to
be torn out before the place could become something else. Each of the
four walls is a different colour so that a visitor always knows which
way they are facing.

The picture is there as the example of a file served beside the page
(a "static file"). To be rid of it, remove the `picture(...)` call in
`src/60-portal.js`, the file, and the two specs `test/door*.json` with
their line in `package.json`; the doorway is then the sheet of light it
is whenever the picture has not arrived.

## Places

| Name | Where | In the menu |
|---|---|---|
| Courtyard | the middle of the yard, facing the steps | yes; where visitors start |
| Terrace | on the terrace, looking back down | yes |
| Far corner | the south-west corner, looking across | yes |
| Interstice door | just inside the portal | no: it is where the Interstice's doorway to this site would put people |

## How it is built

- The page draws the scene with three.js, from boxes and one cylinder
  (`src/20-build.js`, `src/40-scene.js`).
- Walking is the shared library `wwwad-walk`. It is given a list of
  colliders and a list of floors and knows nothing else about the
  scene.
- Seeing other people, their names, sign-in and chat are the shared
  code in `wwwad-core`, and so is the server. This site supplies how a
  visitor is drawn: a plain figure in their own colour.
- Voice chat is `wwwad-core`'s too (22 December 2026): the microphone,
  playing the people nearby, and the loudspeaker, microphone button
  and menu at the top right. `place.json` turns it on with a radius
  of 12 m; `src/85-sound.js` tells the shared code where people are
  and which way is the visitor's right. The reverb is the shared
  code's own: nobody has tuned it for this place. The pictures on
  all the round buttons at the top are the shared code's as well.
- The steps are drawn as ten steps and walked as one slope.
- The picture in the doorway is `static/pictures/interstice.jpg`,
  320 by 440, the shape of the doorway less a rim of 0.1 m. It is not
  in the page: the page asks for it once the place is up, and the
  doorway is drawn without it until it comes. It was made on 19
  December 2026 from the Interstice's own scene, in a copy of that
  site's repository (`gpjt/interstice`, at its commit `8fe6e01`),
  with:

  ```
  npm run shot -- '{"w":320,"h":440,"shots":[{"out":"shots/portal_view_for_template.jpg","ui":0,"place":0,"pitch":7,"fov":60,"t":3}]}'
  ```

  and copied here. It is the view from the Interstice's first place,
  the Concourse, which is where the portal puts people. Nothing
  remakes it when the Interstice changes.
- Under the steps and the terrace there is no floor, which is what
  keeps people out from under them.

## What has and has not been checked

Fill this in as you go: what the tests cover, what you looked at in
pictures, what has been tried on a real phone, and what nobody has
checked.

- The template's tests passed when it was made (December 2026), in
  headless Chromium at a desktop and a phone size.
- The picture in the doorway (17 December 2026): looked at in pictures
  from in front, close to and from one side, with the file and without
  it; the tests assert both states. Opened straight from disk, with no
  web server, the page starts and the doorway has no picture (seen in
  headless Chromium). It has not been seen on a deployed site, on a
  real phone or on a real graphics card.
- The portal turned to the Interstice (19 December 2026): the new
  picture looked at in the doorway from in front and close to, in
  headless Chromium. Nobody has walked through it to the real
  Interstice from a deployed copy of the template.
- Voice (22 December 2026): `npm run test:voice` passes, in two
  headless browsers with a sound file for a microphone, and the two
  pictures it takes were looked at. **Nobody has spoken or listened
  in the template itself.** The same shared code is in use in two
  deployed sites, where people have talked through it on desktops, an
  Android phone and an iPhone.
- Nothing here has been tried on a real phone or a real graphics card
  by the template's authors beyond one test deployment.

## Decisions

Write down choices that someone might otherwise undo by accident: why a
wall is where it is, why a place is left out of the menu.

- The portal's place is left out of the Places menu so that portals are
  found by walking.
- The portal leads to the Interstice, and not to any one other site
  (19 December 2026; until then it led to Amagasa Street). A site
  joined to the Interstice is joined to all the rest, and its doorways
  are made to be added to; a portal to one site asks that site's owner
  to build a way back for every newcomer.
- The portal asks the Interstice for `concourse`, its first place, by
  name. A template cannot ask for a doorway of its own there, because
  it has none until the site made from it asks for one (`README.md`,
  "Portals").
- The doorway's light shows as a rim round its picture, and is all
  there is until the picture has come: a visitor on a slow connection
  is in the courtyard at once, and the doorway reads as a way out
  either way.
