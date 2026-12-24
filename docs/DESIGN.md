# Vaporum Base · phase one

The [brief](VAPORUM-BRIEF.md) describes the city. The first phase
established the painted look and the walkable layout of the visitor
district. The original courtyard is in `5135bcd` and the small painted
study in `6b46a52`.

The scale of the district felt right on the phone. Giles identified
two areas to revisit later.

- Give the Artemis Lounge more room and a bar. The view beyond the
  rim also needs more to discover after the climb.
- Give the ground and especially the crater walls a more distinctly
  lunar character. Check the result both at walking height and from
  the lounge.

## District plan B

Open [the annotated district plan](plan/index.html) in a browser.
It works offline with `plan.js` alongside it. Plan A is in `dde44d3`
and B in `ecf4568`. The map uses metres east and south of the crater
centre, with north up.
The section follows x = −8 m. The surface walk passes beneath the
promenade at z = −14 m, between the supports at −18 and −10 m.

After the first phone walk we moved the return gate onto the south
wall and pulled the arrival point back into the hall. Arrive on
the +4 m deck at (−1.65, 22.35), 15° north of east. Walk towards
the window to see the whole rover at (25, 15.1). Its spherical cab
is visible from the starting point. The service road bends round
the district to the north and south. The drawing preserves the
earlier layout. The Interstice designer handles the other end.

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

The district opens in **Painted**. Tap **Original** at the top left
to try the shading from `c8bf208` on this layout. The two buttons keep your position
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

In study 01 at 960 × 610 the opening shot went from 78 calls and 287,078 triangles
to 79 and 287,080, including the initial shadow map. The extra two
triangles cover the whole screen. Pixel shading and the extra colour
and depth buffers cost more than those counts suggest. Check the
feel of walking on a real phone.

## A short walk

Start at **Arrivals**. Compare **Window**, about eight metres
closer to the glass. Turn around and walk west across the concourse
to the promenade. To go back to the Interstice, look for the
return gate beside the ticket office on the south wall.

| Places | What to try |
|---|---|
| Concourse | Look for the way onto the promenade from the arrival hall. |
| Promenade | Walk north to the tower. Turn right at the core and climb two and a half turns. |
| Station | Look down at the train in the western cutting. |
| Garden | Follow the beds round to the water gallery. |
| Airlock | Walk east under the promenade, then round the dome towards the rover. |
| Lunar surface | See how the district looks from near the eastern wall. |
| Under the tube | Compare the walk at ground level with the view from the deck above. |
| Artemis Lounge | Look back over the district from the south windows. |
| North windows | Look over the rim for the three rows of solar panels. |
| Earth | Look up through the lounge roof between the ribs. |

The train, shopfronts and equipment are static. Both airlock thresholds
are open for testing the route. Cycling doors, suits, environmental
sound and most of the architectural detail are still to come.

## Light and sky

The Sun is fixed 12° above the south-west horizon. The sky stays
starless even in shadow. A ray from eye height tests the same static
geometry that casts shadows. When the Sun is visible, the wash across
the visor stops getting brighter about 12° from the centre of the view.
Only the halo around the disc reaches white. To check the limit, look
directly at the Sun from (34.2, 12.9), yaw 125°, pitch 12°. You should
still be able to pick out the road markings and the wheels of the rover.

For now we use the [centre of Mare Vaporum](https://planetarynames.wr.usgs.gov/Feature/3694)
at 13.20° N, 4.09° E. With the sub-Earth point at zero latitude and
longitude, Earth lies about 76° up, 17° west of south. Its diameter
is about 1.9° using [NASA's diameter and mean distance](https://science.nasa.gov/earth/facts/).
The direction stays constant as you walk. This is a mean view with
a fixed Sun and no lunar libration or date-specific ephemeris.

## How it works

- `src/40-scene.js` assembles the district. `src/25-illustration.js`
  groups static geometry into indexed meshes. Positions and normals
  are stored in world coordinates. Set `interior` while building warm
  indoor finishes so exterior surfaces directly above and below them
  can still take the cooler lunar fill.
- The low sun casts a single static shadow map. Moving a caster
  after the first frame requires updating the map. The crater,
  sky, illustrated Earth, solar panels and distant buildings are in
  `src/35-mare.js`. The rover is in `src/36-rover.js`.
- `src/30-promenade.js` and `src/32-fittings.js` build the hall,
  station, glazed links and furnishings. `src/41-routes.js` builds
  the garden, water gallery, tower and airlock. North is −Z.
- The two people and the robot in `src/37-travellers.js` are static
  models for judging scale and detail in the watcher preview. Live
  visitors still use the template figures in `src/80-visitors.js`.
- The surface is flat within a 42 m radius. The concourse is at
  +4 m and the lounge at +15 m. The stair uses a sloping floor for
  each turn. The optional sixth Places field limits the height when
  picking a floor. This lets **Under the tube** land below the deck.
  `test/walk.json` includes continuous walks up and down the stair and
  ramp, through arrivals and round the outside of the district.
- Chat, presence, portals, voice and walking use the existing shared
  libraries. Voice has a 12 m radius and ignores walls and floors.
  The phone preview is for watchers.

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
