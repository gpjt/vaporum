# Over the rim at Vaporum

[Window circuit](#walk-round-it) · [Ferries](#lunar-ferries) ·
[Crane](#garden-crane) · [Railway](#railway-tour) ·
[Harvesters and tanker](#the-western-field) · [Checks](#checks-and-costs)

The first clue is in Arrivals. Above the rover, a crane and the roof of
another garden just clear the skyline. From the north-east windows of
Artemis you can see the row of supports. Catch the crane at work and
you can watch the next length of pressure tube hanging from the hook.

At the south windows, look over Arrivals for [South Ridge](DESIGN.md#south-ridge-skyline).
Open `?survey=city` to compare its seven views. The [city plan](plan/city.html#south)
shows the three groups of flats and the proposed routes beyond the rim.

At the north windows, look over the solar field for
[Mare Central](DESIGN.md#mare-central-skyline). Open `?survey=central`
and step back once to see how much of the towers clears the rim from
the crater floor. The two masts flash in turn above the skyline.

At the east windows, look between the fusion station and the
glasshouse for [East Works](DESIGN.md#east-works-skyline). Open
`?survey=eastworks` and advance twice to see the curved roofs of
the assembly halls behind the garden crane.

## Walk round it

Open the site with `?survey=window`. The arrows move between twenty-one
spots. Walk or look around. Tap the name to return to the original
view, or **×** for the ordinary site. These are local camera stops in
a solo preview. The ordinary Places menu has a separate set of arrivals.
For a particular stop within a replay keep the entry query as well as
`stop`. See [sharing a view](DESIGN.md#reviewing-changes).

| Start at | Look for |
| --- | --- |
| `window`, `road` | How the same east wall reads through glass and in the open |
| `garden`, `glass` | The 42 m dome from the lounge and from behind the rover |
| `dome`, `doors`, `water` | The fig, both ways out of the garden and the return via the water tanks |
| `south` | Look back at Arrivals across the open ground |
| `crossing`, `west` | Walk beneath the railway and turn round on the far side |
| `rim`, `dust`, `shade` | Broken shelves, small impacts and the colour of the shadowed wall |
| `ferry`, `rail`, `solar` | The boarding bridge, passenger tube, northern railway tunnel and field north of the tower |
| `power` | The open centre of the fusion station and a service cart beside its door |
| `crane`, `town`, `works` | The new garden, housing south of the line and the separation plant |
| `harvest` | Two harvesters crossing the western plain between the dish and the ferry |

Use the name as the query value, for instance `?survey=ferry`. The
old Before/After comparison and `?moon=before` live in `1c5034e`.
The tour and the ordinary visit now use the same terrain and floors.

## Lunar ferries

The indicator in Artemis and the apron use the same UTC timetable.
The Shuttle Apron train leaves the district five minutes before each
departure at 10, 30 and 50 minutes past the hour. Five minutes after
lift-off another ferry lands, leaving fifteen minutes to turn it round.
For example, at 09:10 a ship leaves for Clarke Station and at 09:15
one arrives from Tycho. The next departure is for Tranquillity.
Clarke is where passengers change for Earth.

The three surface routes take their initial bearings clockwise from
north at [Mare Vaporum](https://planetarynames.wr.usgs.gov/Feature/3694).
The orbital route uses a fixed north-easterly heading. Use the same corridor in reverse for
an arrival, with a longer braking phase. In both directions keep the
ferry upright close to the gantry. The flight model covers the part
of the journey visible from Vaporum.

| Route | Bearing | Departure | Arrival |
| --- | ---: | --- | --- |
| [Tranquillity](https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_sites.html) | 121.57° | `tranquillity-out` | `tranquillity-in` |
| [Tycho](https://planetarynames.wr.usgs.gov/SearchResults?Feature+Name=Tycho&Target=16_Moon) | 193.07° | `tycho-out` | `tycho-in` |
| [Copernicus](https://planetarynames.wr.usgs.gov/Feature/1296) | 263.96° | `copernicus-out` | `copernicus-in` |
| Clarke Station | 028° | `clarke-out` | `clarke-in` |

Use `?survey=clarke-out` or any of the eight stops above. The solo
camera follows from just above the Artemis windows. Move or turn to
take control, tap the stop name to replay, or use the arrows to change
flights. Add `&window=1` to watch from inside with a free view.
Departures start seven seconds before lift-off, arrivals 33 seconds
before touchdown. Stay another 18 seconds to see the bridge reconnect.
`?survey=boarding` starts 55 seconds before the Tranquillity departure.
`?survey=flights` shows the board just before the Clarke countdown.
`?survey=ferry` keeps real time. Reduced motion parks the ferry and
holds the indicator at the same time as the railway.

In `src/35-flights.js` the ferry rises vertically for eight seconds.
The thrust then tilts over five seconds, with a steeper climb for
Clarke. Two attitude jets below the cabin windows fire together
as the ferry tips away from the tower, followed by a shorter pulse.
On approach the opposite pair fires as the ferry rights itself.
Keep the exhaust short and the machinery silent. The low
sheets of dust described in [NASA's lunar site guidance](https://www.nasa.gov/wp-content/uploads/2023/12/nasa-usg-lunar-historic-sites-reva.pdf#page=12)
inspired the shallow ballistic streaks at the edge of the paving.
The ferry casts a moving shadow across the apron and the ground
shared with the train and tanker. Beyond 430 m scale the model along
the sightline to keep it inside the 600 m camera range until it fades.

```
npm run shot -- flights.json
npm run shot -- flights-still.json
npm run shot -- spaceport.json
```

## Garden crane

The ordinary `?survey=crane` stop looks out from Artemis in real
time. Start the solo replay at `?survey=lift`. Tap the name to
repeat a stage or use the arrows to move between them.

| Stop | What to watch |
| --- | --- |
| `lift` | The hoist taking the tube clear of its cradle |
| `slew` | The cab and counterweight turning as the trolley runs in |
| `fit` | The tube settling onto two saddles just short of the end plate |
| `lower` | The return swing and descent onto the rack |
| `skyline` | The same lift from the window in Arrivals |
| `extension` | The full view from Artemis at ordinary magnification |

The 736-second cycle in `src/35-crane.js` uses the device clock.
The tube rests on the piers from 59 to 78 seconds. It returns to
the rack at 136 seconds and stays there for ten minutes before the
next lift. A small damped pendulum follows
the trolley under lunar gravity. Calculate the swing once at 30 Hz
and interpolate by time so it survives a replay or a slow frame.
Reduced motion holds the tube aloft at 25 seconds.

Only the mast, rack and piers go into the mare shadow map. Project
the moving arm and tube onto the terrain separately. At 800 × 460
and 60° vertical field of view, the Artemis window frame in the
first test drew 368,833 triangles in 78 calls, up from 367,157 in
73 with the old stationary crane.

```
npm run shot -- crane.json
npm run shot -- crane-still.json
```

## Railway tour

Start at `?survey=railway`. The arrows jump between moments on the
[local timetable](DESIGN.md#mare-vaporum-railway). Tap the caption
to replay one. Each stop can also be opened directly with its own
query value. The ordinary `?survey=rail` window keeps real time.

| Stop | What to watch |
| --- | --- |
| `railway` | The 08:42 South Ridge local pulling in below the gallery |
| `saloon` | A commuter reading under the roof lights |
| `westtrain` | The platform and the arriving train from across the fence |
| `departure` | The local moving off five seconds after you arrive |
| `gastrain` | The through freight heading north towards the underpass |
| `rimtrain` | A closer view from Artemis as the Mare Central train emerges on the far side of the rim |
| `inbound` | The South Ridge train coming out of the northern shed towards the same window |
| `timetable` | The gallery indicator going from **DUE** to **DOCKING** to **BOARD** |
| `tunnel` | From the south end of the gallery, watch the tail lights recede past the amber lamps |
| `guards` | From beneath the indicator, watch the train cross the pedestrian passage between the two sets of handrails |

Check both directions, the midnight change of day, the three
indicators, the docking sleeves and reduced motion with

```
npm run shot -- railway.json
npm run shot -- railway-still.json
```

## What to take from the photographs

- In [Apollo 12's view of Surveyor III](https://science.nasa.gov/resource/view-of-surveyor-iii-in-its-crater/)
  the shallow light gives a little chip of rock an enormous shadow.
  [Frame AS12-48-7133](https://images-assets.nasa.gov/image/AS12-48-7133/AS12-48-7133~medium.jpg)
  has great quiet stretches of powder and a tiny lander on the ridge.
  Leave room between the patches of stone. Give the eye something of
  known size to measure the slope against.
- The [Apollo 15 geology chapter, figures 5-32 and 5-34](https://ilrs.gsfc.nasa.gov/docs/2026/lunar/Apollo15-Preliminary_Science_Report_NASA-SP-289.pdf#page=95)
  shows ledges along Hadley Rille. Follow an exposure sideways for a
  while, break it up and leave a scatter of blocks below. The cut faces
  at Vaporum borrow that pattern on a much smaller scale.
- In the [Apollo 17 panorama at Shorty Crater](https://science.nasa.gov/image-article/apod-2007-december-14-apollo-17-shorty-crater-panorama/)
  compare the dark hollow and its stones with the long, smooth outline
  of the hills. Save the sharpest changes of scale for the foreground.
- [LROC frame M117792992L](https://lroc.im-ldi.com/images/318) shows
  impacts of different ages with the Sun 12° above the horizon, the
  same angle as our scene. Let a sharp young rim cut across a worn
  one. [M103138324L](https://lroc.im-ldi.com/images/41) suggested
  concentrating bright ejecta on just part of a rim.

The [1968 USGS map of Mare Vaporum](https://www.usgs.gov/maps/lac-59-geologic-map-mare-vaporum-quadrangle-moon)
sets the region. The local relief, crater and city are invented. The
district has a graded floor and excavated faces. The western plain
extends the original 214 m landscape to about 502 m in that direction.
The camera draws out to 600 m.

## Drawing the city

Figure 8.3-1 in the [1971 Lunar Base Synthesis Study, volume III](https://ntrs.nasa.gov/api/citations/19710016384/downloads/19710016384.pdf#page=232)
suggested how much a thin connection between two bulky pressure vessels
can explain. Follow the tube from the ferry to the station, or look
for the same banded tanks at the works and on the freight line.

In the [Ames paintings by Rick Guidice and Don Davis](https://settlement.nss.org/70sArtHiRes/70sArt/art.html)
look at the rhythm of pale buildings in AC75-1086-1 and the exposed
frame in AC75-1886. Keep the big shapes legible at window scale. Give
the ferry a pressure cabin, exposed tanks and braced legs. It only flies
in vacuum. The fusion station and harvesting equipment belong to the
[imagined history](VAPORUM-BRIEF.md) of Vaporum.

The terrain and distant machinery are generated here. The photographs
and paintings listed above are references only. The visitor district
has separate [public artwork](../static/pictures/), including the
[geological map](DESIGN.md#arrivals-hall).

## The western field

The two strips in `src/35-harvest.js` run north to south. The near
machine travels from z = −68 to 12 m at x = −262 m. The far machine
travels from z = −218 to −106 m at x = −396 m. Each takes 204 s per
pass and rests for 6 s at either end. The second runs 32 s ahead.
Read the time directly so that late arrivals see the same pass.
The ferry and both cabs flash for 0.2 s each second, a third of a
second apart. Reduced motion parks both machines, keeps the lights
steady and omits the dust. For a closer look try `?survey=harvest&zoom=2`.
The next survey stop restores the usual field of view.

Each grain starts at the chute position at launch, inherits the
machine's speed and falls under 1.62 m/s² until it reaches the plain.
The moving machines are added after `mareShadows`. Their shared
silhouette is projected once along the sunlight. The western terrain
samples it relative to each moving chassis, along with the rake marks.

The collection tanker shares the harvesters' 420 s cycle. Its shadow
uses a rounded footprint projected over both the western plain and the
two sectors adjoining the unloading stand. Keep the strips under the
transfer arms level. At each collection the roof inlet must stay under
the pipe while both vehicles roll. Reduced motion leaves the tanker
connected to the works.

| Trip | Depart | Alongside | Back at the stand |
| --- | ---: | ---: | ---: |
| Near, southbound | 4 s | 54–104 s | 151 s |
| Far, northbound | 176 s | 249–305 s | 392 s |

The six stops at `?survey=tanker` jump the solo viewer to moments in
that cycle. Tap the current label to replay a stop. The ordinary
`?survey=harvest` view follows the same clock as the live lounge.

## Checks and costs

```
npm run shot -- landscape.json
npm run shot -- harvest.json
npm run shot -- harvest-still.json
npm run shot -- tanker.json
npm run test:walk
npm run test:page
```

The harvest spec checks both directions, the pause, a repeated pass,
the three mast lamps and the ground beneath the wheels. The still spec
checks the parked machines and the close-up. The tanker spec checks
coupling at both harvesters, wheel contact, the mast flash and unloading.
The 390 × 680 west window view at 100.75 s in `harvest.json` went
from 31 calls and 113,697 triangles to 39 calls and 117,977 triangles
with the tanker, loading stand and transfer arms.

The landscape spec checks all
twenty-one stops and the floor mesh.
It casts rays at eye height through the two entrances to the dome
and through the adjacent panes to check the openings in the glass.
The triangles must face up and cover the polygonal apron less the
28 × 3.6 m cutting. Some original triangles ran over 130 m across the
apron, producing a dark flickering seam from the west. `settleApron`
swaps interior edges to improve their angles after triangulation.

The spec tests the upper edges of the solar field against the actual
wall from 72 points around the floor and nine indoor spots. It checks
the lower edges from the north windows. The rows are at z = −128,
−137 and −146 m. Inspect the nine pictures in `shots/landscape-*.jpg`
for the glazing, ramp, wall and views back across the district.

These are 720 × 420 Chromium renders in order. The first shot includes
the local shadow pass. Each cell gives draw calls and triangles.
All three have the 30 m lounge. The last two have a 150 m crater.
The final column moves the tower 17 m north and enlarges the garden.

| View | 84 m floor (`1c5034e`) | 150 m floor (`7af8527`) | Northern tower and glasshouse |
| --- | ---: | ---: | ---: |
| East wall from (32, 1.68, 6) | 41 / 183,118 | 42 / 203,400 | 48 / 263,670 |
| Arrivals window | 42 / 143,918 | 42 / 158,144 | 53 / 188,879 |
| North windows | 32 / 78,549 | 32 / 91,985 | 31 / 83,324 |
| Artemis Lounge arrival | 68 / 214,281 | 66 / 227,646 | 66 / 210,433 |

The crater wall and highlands each share vertex data across eight
sectors. Small impacts are surface relief. The walkable plane stays
at zero except for the railway crossing. The inner wall rises from
75 m out to a nominal crest at 89 m. The outer landscape starts at
100 m. Keep the Sun's detailed shadow camera wide enough for the wall.

The counts omit a one-time render during construction. `mareShadows`
draws the terrain and nearby installations into a 1536 × 576 depth map
along the same sunlight as the detailed local shadows. It runs before
South Ridge, Mare Central, East Works and the walkable buildings are added.
The other texture is a 1024 × 1024
sheet of dust marks, sampled at two scales in world coordinates.
Looking back across the entire base draws considerably more than
looking out from the lounge. Giles confirmed smooth motion on his
phone from `?survey=west` with a train passing. Repeat that check
after expanding the skyline.
