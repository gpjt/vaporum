# Vaporum Base · visual study 01

The [brief](VAPORUM-BRIEF.md) describes the eventual city. This
walkable study is a small sample of it, built in the site's normal
page so it can be tried over Tailscale on a phone. The original
courtyard remains available in the pre-study revision `5135bcd`.

## District plan B

Open [the annotated district plan](plan/index.html) in a browser.
It works offline with `plan.js` alongside it. The drawing is a proposal
for the next scene. The walkable study still uses its original layout.
The map uses metres east and south of the crater centre, with north up.
The section follows x = −8 m. The surface walk passes beneath the
promenade at z = −14 m, between the supports at −18 and −10 m.

The first draft is in `dde44d3`. In B, arrive inside at (5, 22)
on the +4 m deck. Face the rover tracks at (23.6, 20), about 6°
north of east. Keep a low sill and space for the black sky above
the rim. Leave the gate artwork in the Interstice to its designer.

The solar field moves onto the mare north of the tower. The second
section tries rows at z = −82, −91 and −100 m on ground at +8.5 m.
At x = −8, an eye at +16.68 m by the lounge window (z = −30)
looks over the +12 m crest with about 1.6 m to spare on the line
to the foot of the nearest row. Keep the stair enclosed. Check the
whole field against the actual ridgeline from every public path
and window so only the lounge overlooks it.

Try the views from the gate, the garden bench and the top of the stair
first. Check the 3 m gap between the hall and water plant and the
proposed ramp down to the airlock at walking speed. The sunlight layer
estimates ground shadows from a round rim and simplified buildings.
Test the actual crest and roof shapes before settling the low Sun.

## Comparing the illustrations

The study opens in **Painted**. Tap **Original** at the top left to
see the rendering from `c8bf208`. The two buttons keep your position
and view, including the angle of your head. The choice lasts until
you reload. Try the curve of the robot's casing, the traveller's
red sleeves and the edge of the crater against the sky.

The material in `src/25-illustration.js` lays strokes over the models
in world coordinates. It brings up warm highlights and cools the
shaded side of a curve. `src/26-print.js` draws a brush texture once
with its own random seed, independent of the scenery. A final pass
uses the colour and depth of neighbouring pixels to pick out edges
in brown or blue-black and deepen contact shadows. The same depth
locates the visible surface in the world so the paper grain, brush
marks and pencil pressure follow it as you walk. The grain blends
between fixed scales with distance. On the sky it follows direction
alone.

At 960 × 610 the opening shot went from 78 calls and 287,078 triangles
to 79 and 287,080, including the initial shadow map. The extra two
triangles cover the whole screen. Pixel shading and the extra colour
and depth buffers cost more than those counts suggest. Check the
feel of walking on a real phone.

## A short walk

Walk between the traveller with the coffee and the robot, through
the opening marked Surface. Keep going past the rover and solar
panels, under the tube, and turn around. The travellers are visible
through the windows from outside. Walk around either laboratory to
see the light on the other side. Look high to the east for Earth.
Back inside, look on the west wall for the power poster.

| Places | View |
|---|---|
| Promenade | Starting view down the aisle towards the surface |
| Lunar surface | Beside the rover, looking towards the eastern laboratory |
| Under the tube | Back towards the promenade |
| Promenade west | Across the furniture towards the figures and the glass |

The Interstice door is on the east wall and has a separate arrival
point outside the menu. The transit doors, instruments, laboratories
and rover are scenery. The opening to the surface is deliberately
clear. A functioning airlock, suits and environmental audio come later.

## How it works

- `src/40-scene.js` assembles the study. `src/25-illustration.js`
  groups static geometry into indexed meshes. Positions and normals
  are stored in world coordinates. A seeded texture gives the paint
  a grain that stays put as you walk. The shader blends warm indoor
  light into the cooler lunar fill across the window wall. Revisit
  those bounds if the room changes.
- The low sun casts a single static shadow map. Moving a caster
  after the first frame requires updating the map. The crater,
  sky, illustrated Earth, solar panels and pressure vessels are in
  `src/35-mare.js`. The rover is in `src/36-rover.js`.
- `src/30-promenade.js` and `src/32-fittings.js` build the room
  and its contents. All new graphics, including the emblem, poster,
  monitor lettering and floor tiles, are drawn in the page.
- The two people and the robot in `src/37-travellers.js` are static
  models for judging scale and detail in the watcher preview. Live
  visitors still use the template figures in `src/80-visitors.js`.
- The floor extends from x = −19 to 19 and z = −29 to 10, all at
  y = 0. North is −Z. The opening is at (0, −2) and the bridge at
  z = −16. The crater rim and small stones are scenery. Walking uses
  the flat floor and explicit colliders. See `test/walk.json` for
  routes through the opening, past the equipment and around the labs.
- Chat, presence, portals, voice and walking use the existing shared
  libraries. Voice has a 12 m radius and ignores walls. The phone
  preview has sign-in disabled.

## Portal picture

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

## Reviewing changes

Run the walk checks and compare the same view at each stage. The
first render includes the cost of the static shadow map. Use the
second render to see what the camera draws on subsequent frames.

```
npm run test:walk
npm run shot -- '{"w":900,"h":580,"cfg":{"manual":true,"server":null},"shots":[{"place":0,"ui":0,"out":"shots/first.jpg"},{"place":0,"ui":0,"out":"shots/second.jpg"}]}'
```

Headless Chromium can check layout and touch controls. Judge motion
and lighting on the phone itself before committing to the technique.

At 900 × 580 with the UI hidden and the camera at (0, 1.68, 6)
facing north, the courtyard drew 324 triangles in 20 calls. Study
01 drew 287,078 triangles in 78 calls on the first frame and
192,298 in 67 calls on the second. The one-off shadow pass accounts
for the difference. The new scene adds no asset requests.
