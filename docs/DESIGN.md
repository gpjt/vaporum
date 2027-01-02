# Vaporum Base · the visitor district

[A short walk](#a-short-walk) · [Current work](#to-do) ·
[Review links](#reviewing-changes) · [How it works](#how-it-works)

The [brief](VAPORUM-BRIEF.md) gives the story and the art direction.
These notes describe the walk, decisions made with Giles and how to
check them. The courtyard survives in `5135bcd` and the small painted
study in `6b46a52`. Draw costs throughout are measurements from the
named studies. Recheck them at the same viewpoint before comparing.

| Area | Where to look |
| --- | --- |
| The city | [Ten years of growth](VAPORUM-BRIEF.md#ten-years-of-growth), [scale and journey times](#city-plan-02--agreed-scale), [South Ridge](#south-ridge-skyline), [Mare Central](#mare-central-skyline), [East Works](#east-works-skyline) |
| The crater | [Plan C](#district-plan-c--drawings), [surface](#the-150-m-crater), [airlock](#airlock-01), [goods in](#goods-in), [seismology](#west-plain-seismology) |
| Indoors | [Arrivals](#arrivals-hall), [shops](#ticket-office), [station](#platform-02), [glasshouse](#the-glasshouse--scale-study), [water reclamation](#water-reclamation-gallery) |
| Artemis | [Lounge and telescope](#artemis-lounge--first-walkable-study), [tower](#tower-footing), [glazing crew](#glazing-dock), [sky](#light-and-sky) |
| Beyond the rim | [Landscape and replays](LUNAR-LANDSCAPE.md), [vehicles](#moving-vehicles), [railway](#mare-vaporum-railway), [lights and steam](#interstice-follow-up) |
| Sound | [Mix](#checking-the-mix), [recordings](sound/README.md), [live voices](#visitor-voice-trial), [listening script](VOICE-LISTENING.md) |

## To do

**2 January 2027 · All three skylines approved.** From Artemis, visitors
can pick out [South Ridge](#south-ridge-skyline) beyond Arrivals,
[Mare Central](#mare-central-skyline) beyond the solar field and
[East Works](#east-works-skyline) between the fusion station and the
glasshouse. The [station map](#city-services-map) above the seats on
Platform 02 ties the three districts to the local railway. Giles
approved the [station guide and local paper](#city-services-and-the-local-paper)
and confirmed the [West plain phone check](#reviewing-changes) was smooth.

1. Giles confirmed [South Ridge Station Square](#south-ridge-station-square)
   working live at `78e16c8`. Review the [walk to Mimosa Court](#mimosa-court-study)
   on paper. The streets to the residential courts are still closed.
   Keep enough bare Moon in view from Artemis to feel the distances
   as the city grows.
2. **Rideable trains** are a later shared experience. Check core
   support before planning boarding, moving passengers or journeys
   together. Giles likes the idea of eventually requiring the train
   journey to visit another district. Trains and ferries are scenery
   today. Tickets and the videophone are props. The maintenance
   gondola stays off limits.
   See the [boarding questions](#first-timetable) and
   [ticket office](#ticket-office) before designing a trip.

**Other ideas for later**

- Running animations await the custom avatar work. Indoors try huge
  strides, outdoors Apollo-style hops. Shift already changes speed.
  Keep custom uploads disabled until Giles asks.
- [Road traffic](#moving-vehicles) needs a way to share the road with
  walkers. Leave the parked rover in place for now. Consider whether
  the separation works need any more activity at all.
- **Artemis Lounge music.** Giles would like two quiet discoveries
  on each of his sites. Vaporum already has the koi under the lilies.
  For the other, try John Dowland’s *Flow my tears* as gloriously
  cheesy 1970s instrumental muzak. Make our own arrangement from a
  period score. Let it come softly through the lounge ceiling speakers,
  just audible on the last few stairs. Compare with and without it
  while friends are talking in the pit.
- A robot as a bot could test future avatar support. Keep the bot
  separate from the site. Other possibilities include sitting,
  changing facilities and date-dependent sunlight
  and Earth phase. The [telescope](#artemis-lounge--first-walkable-study)
  is already in place. The Sun is fixed.

## City plan 02 · agreed scale

[The revised drawing](plan/city.html#south) keeps the scale of the first drawing.
All 40 garden courts are in the scene. The service roads, the railway
beyond the tunnels and the school and nursery at South Ridge are
proposals. [Station Square](#south-ridge-station-square) is the first
walkable part of the city beyond the rim. The [visitor crater](plan/index.html) is still
150 m across and the [timetable](#first-timetable) is unchanged.

On the plan service open `/city.html`. Tap a district or use the arrows.
The same six stops work on four maps (city, growth, rail and Artemis).
The railway, ferry, power plant, glasshouse and harvesting strips
give us the bearings.

The basic unit is a garden court. Four wings of
flats, each about 48 by 15 m and five storeys high, give roughly
14,400 m² per court before allowing for stairs, services and the
curves of the hull. At 500 residents per court that comes to about
29 m² each. The growth drawing (`/city.html#base/growth`) tries
one distribution of the [population](VAPORUM-BRIEF.md#ten-years-of-growth).

| District | Courts in 1998 | Added by 2000 | Residents in 2000 |
| --- | ---: | ---: | ---: |
| South Ridge (`#south`) | 12 | 12 | 12,000 |
| Mare Central (`#central`) | 8 | 4 | 6,000 |
| East Works (`#east`) | 2 | 2 | 2,000 |

Trace the East Works local (`#east/rail`) out of the
south tunnel, beneath the eastern spur and round the end of the flats.
Check the tight curve to Shuttle Apron (`#apron/rail`) before laying any track.
The Artemis drawing (`#base/artemis`) gives compass
bearings clockwise from north and horizontal distances from the centre
of the lounge. The gold sector spans the footprint of the glasshouse.
Check actual visibility over the garden and the ridges in 3D.

Giles likes the scale of the first drawing. At 7.2 m/s with twelve
seconds each for acceleration and braking, the journeys from Platform
02 take about 51 seconds to Shuttle Apron, 59 to South Ridge, 61 to
Mare Central and 106 to East Works. These estimates use the lengths
of the drawn curves and exclude dwell time and any slowing for bends.

For a rebuild, use metres east and south of the crater centre.
Platform 02 is at (−25, 6), Artemis at (−8, −41). The south and north
lines run straight. The apron branch doubles
back behind the gantry. The longer streets would put the original
East Works line against the foot of a terrace. Plan 02 moves the
eastbound stretch from z = 186 to z = 169 with a proposed tunnel
from x = 7 to 175. The service road loops round the outer courts
and behind the nursery. The server bounds now extend south to z = 366
for Station Square. There is no walking floor between the crater and
the square. The other districts remain scenery and the trains still
use the [existing timetable](#first-timetable).

| Stop | Map point (x, z) | Landmarks seen from Artemis |
| --- | --- | --- |
| South Ridge | (−25, 342) | Round station, coloured streets, winter gardens |
| Mare Central | (−25, −345) | Library, vaulted market, two office buildings beyond the solar field |
| East Works | (355, −15) | Long roof lights and foundry north of the glasshouse sightline |
| Shuttle Apron | (−83, −140) | Existing gantry, room for a small terminal |
| West plain | (−262, −28) | Harvesters and separation plant, no new streets |

### East Works skyline

At [East Works](plan/city.html#east) they make the next street of
Vaporum. Giles liked the ridge hiding the lower part of the foundry.
Keep the striped hoppers and the lifting block clear of the crest.
The big gantry stands still, with a red beacon at the end of the beam
and another on the taller hopper. The smaller crane in front of the
assembly halls is fitting a length of pressure tube to the new garden.

| Solo review | Look for |
| --- | --- |
| `?survey=eastworks` | The view between the fusion station and the glasshouse |
| `?survey=eastworks&stop=foundry` | The feed hoppers and lifting gantry above the ridge |
| `?survey=eastworks&stop=halls` | The assembly halls behind the garden crane |
| `?survey=eastworks&stop=shift` | The flats behind the fusion station |
| `?survey=eastworks&stop=glasshouse` | The garden dome against the skyline |

Use `?survey=works` for the older helium separation plant across the
western plain. The two districts have different jobs. The East Works
carousel starts during a break in the glazing round so the basket
leaves the glass clear. The ordinary walk keeps the shared clock.

At 980 × 545 with the clock at 119 s, East Works added three draw
calls and 11,376 triangles in each of two walking views. From the
east window (5.85, −41), yaw 276°, pitch 0°, the new total was 149
calls and 1,022,928 triangles. From the west plain (−54, −30),
yaw 237°, pitch 9°, it was 528 calls and 1,268,837 triangles.

### Mare Central skyline

Look north from Artemis, over the solar field. Leave a gap of sky
between the westernmost flats and the ferry gantry.
The two office towers are 14 and 11 storeys above their bases. The
round library at (−25, −274) lines up with the ribbed market vault at
(−25, −410) from this window. They can look like a single building.
The avenue and station between them are largely hidden. Both tower
masts carry the gantry's red double flash, staggered by 1.17 seconds.
The halo is scaled for the longer view across the mare.

| Solo review | Look for |
| --- | --- |
| `?survey=central` | The silhouette above the solar field at normal scale |
| `?survey=central&stop=avenue` | The two office towers and their staggered red lights |
| `?survey=central&stop=market` | Gold library roof in front of the turquoise market |
| `?survey=central&stop=apron` | Sky between the ferry gantry and the nearest street |
| `?survey=central&stop=below` | Only the tower tops over the rim from the crater floor |

The 12 court centres in `src/35-mare-central.js` follow
[the plan](plan/city.html#central). The
eastern streets step down into a hollow. Check `?survey=ridge&stop=nearer`
before raising them. On the first pass, rows of lit windows appeared
behind the floodlights. Keep the existing relief, railway and timetable.
All three districts use the wings and winter gardens in
`src/35-garden-courts.js`, with one batch of flats per district.

### South Ridge skyline

Look south over Arrivals from Artemis. The round station stands beyond
the nearer pressure vessels, between two fragments of old crater wall.
Giles chose **Stepped with gaps**. The raised streets show the second
and third rows of winter gardens. The breaks between them leave the
Moon in view. The level and continuous versions and the comparison
buttons have been retired.

The ordinary walk and the solo carousel use the same scenery in
`src/35-south-ridge.js`. All 96 wings share an instanced mesh and a
single window texture. The two spurs can be culled separately.
Keep `?survey=southridge` for the existing platform tour.

| From the lounge | Look for |
| --- | --- |
| `?survey=city` | Both outcrops and the station from the south window |
| `?survey=city&stop=gardens` | The green roofs behind the nearer streets |
| `?survey=city&stop=station` | The red band on the round station |
| `?survey=city&stop=flats` | The sunlit eastern courts |
| `?survey=city&stop=spur` | The western streets in context |
| `?survey=city&stop=outcrop` | The sunlit eastern spur, on the left looking south |
| `?survey=city&stop=west` | The long shoulder in shadow on the right |

**Layout.** Keep the court centres and cross-links in `docs/plan/city.js`
aligned with the scene. The station is at (−25, 342). Eight courts
surround it and eight stand beyond each spur. The outer groups moved
51 m outwards and 12 m north from the first drawing. Covered ways on
piers cross the hollows at the front. Behind the station the last two
courts flank the proposed nursery. The terrain starts at +8.5 m.
Most courts are spaced 84 m apart and step up by 6–9 m per row.

Centre the eastern spur at (91, 164) and the western one at (−132, 172).
The left spur uses a 124 × 66 grid, two shoulders separated by a cleft
and dipping rock bands broken into ribs. The inner crater's slabs looked
like cut marble here. Half bury irregular fragments along the
exposed seams and in the scree below. From the outcrop stop, check
both ends of the seam against the skyline. A shelf supports the left
edge in front of the flats. The right end dips under the dust. Loose
rocks on either lip looked as though they were falling.
The western spur uses a 96 × 50 grid. Keep the low peak on its outer
slope below the winter garden roof behind it. Sink both skirts into the mare.

The outcrop views use `windowAt(213.75, 1, 206.5)`
and `windowAt(157.5, 1, 149)`, both at 4× zoom in landscape and 1.65×
in portrait. Compare the close views with the ordinary south window
when adjusting the terrain. Check the drawing and the carousel URLs with

```sh
node test/plan.cjs
npm run test:survey
```

### South Ridge station square

**First walk.** Choose **South Ridge · Station Square** in Places or
use `#arrive=south-ridge-station-square` to meet someone there.
Use Places to return to the crater until the trains carry passengers.
The 48 m round station has a deck 6 m above the local dust (+14.5 m
from the crater floor). From the clock you can see both covered streets
through their closed doors. The clock keeps the same time as Platform 02.

The solo carousel `?survey=square` starts in the same spot. Look west
for the estate agent’s open house (`&stop=advert`) and east for the
school drawings (`&stop=drawing`). Giles is happy to keep the second
jump jet here for now. The other is in the Arrivals model shop.
The seats by the nursery’s three lemon trees are beyond the clock’s
12 m voice range. Look back towards the crater and Mare Central at
`&stop=north`. The square interior is built on the first visit. Back
in the crater the distant shell returns and the camera range goes
back from 950 m to 600 m.

**On paper.** Open [the square](plan/ridge.html#clock) or
[the platform](plan/ridge.html#train) from the [city plan](plan/city.html#south).
Switch on **Walk home** and change floors to follow the proposed route
from either carriage to the west courts. The school and nursery
themselves are still on paper.

Reserve room below for the two-car local on the north–south line.
The enclosed platform would sit east of the track, 1.2 m above the
dust, with two pressure sleeves 8 m apart. Two flights of sixteen
150 mm steps and a lift would bridge the 4.8 m to the square.
Agree boarding and lift behaviour separately before building either.

### South Ridge residential courts

**For a later walk.** Station Square is the hub. Open the covered
streets east and west so people can walk from the station into the
residential courts. Giles wants the feel of a new suburb. You’re
welcome to walk through, though unless you live here or know someone
who does, you’ll probably be on your way again quite soon. A few
pushchairs parked by the lift and a row of identical front doors
beginning to acquire quite different plants would suit the
[young families moving in](VAPORUM-BRIEF.md#ten-years-of-growth).

Try a few **open houses**. A visitor should be able to find one easily
and feel sure they’ve been invited in. One idea is to mark a few cards
in the [estate agent’s window](plan/ridge.html#homes) with an **OPEN
HOUSE** sign, a court name, a flat number and simple directions.
Repeat the sign at the entrance to the court and by the open door,
where it might say “Come in and have a look round”. Leave the other
homes closed.

Start with the two-bedroom flat from the advert. Can you stand at
the window and see Earth? At that elevation the top-floor flats
might have a very good reason for a sloping roof window.

### Mimosa Court study

**Proposal only.** Follow the [walk home](plan/mimosa.html#west)
from the west doors in Station Square. On the plan server use
`/mimosa.html#west`. **Walk home** hides or restores the route.
The [garden](plan/mimosa.html#garden) and [roof lights](plan/mimosa.html#earth)
have their own drawings. The live walk ends at the square.

- The first west court at (−89, 342) touches the station at x = −49.
  Try calling it Cedar. Continue the covered street at +14.5 m beneath
  its +19.1 m garden. First left at x = −67 leads up to Cedar.
  Second left at x = −89 turns south towards Mimosa.
- Try Mimosa at (−89, 426), the next court up the slope. Allow four
  flights and a lift to gain 11.6 m before the glazed crossing from
  z = 377 to 391. The level floor at +26.1 m will need a local change
  to the existing sloping tube. Check the silhouette from Artemis.
  The five minutes on the letting card is a resident’s estimate.
  Time the actual walk once the stairs are in.
- Keep the 26 m winter garden open down the middle. Go up at the
  west end of the south wing. Try the fourth door along the top
  landing for the open house. The plan reserves the bay for two
  bedrooms and a living room. Leave the room layout for discussion.
- The Earth direction in `src/35-mare.js` puts the centre of Earth
  about 0.53 m south and 0.17 m west of vertical at the ceiling,
  assuming seated eyes at 1.15 m and glazing at 3.4 m. Check from
  standing height too. The section tests the angle, not a rendered
  sightline. Before opening the street, extend the server bounds in
  x, y and z and make sure no one can step outside the pressurised walk.

## Interstice follow-up

**Complete.** The [return portal](../README.md#portals) leads to
`vaporum-door`. The Interstice artist’s suggestions at the end of
this section inspired our lights, vent and steam. The timings here
are Vaporum’s own.

**The view from Artemis.** Open `?survey=ferry` in the Artemis Lounge.
The ferry mast blinks amber for 0.2 seconds every second. Keep its
original tiny painted lens without a halo.
The hoist, seven neighbouring masts, the two towers at
[Mare Central](#mare-central-skyline) and the gantry and hopper at
[East Works](#east-works-skyline) carry small red beacons with a
faint halo. Each flashes twice every 2.8 seconds, starting at different times.
Going clockwise from the ferry, look for the low light over the tube
and the high one on the round station at `?survey=rail`, two behind
the tokamak at `?survey=power`, two above the south district at
`?survey=town` and one by the dish at `?survey=works`.

Two amber lamps mark the edges of the apron together every 4.3 seconds.
They switch to a double flash for departures and arrivals. While the
ferry is parked between flights, watch the
left tank for 15 seconds to see a short vent from just above the red
band. From the west plain the crater rim hides the vent but leaves
the beacon visible.

Giles approved the lights and the second version of the vent. Every
13.7 seconds a jet expands from the valve and fades in place. Three
scales of the existing paper grain move outwards through the jet,
breaking it into patches even after it reaches full length.

The lights and valve use wall time so visitors can watch together.
Reduced motion holds the lights steady and omits the jet. To check
the timing and see the view from both levels, run

```
npm run shot -- spaceport.json
```

**Coffee and tea.** Giles approved the steam on the tables and the carried drinks.
Open `?artemis=coffee` for the pair by the north window.
The 21 cups in Artemis, four in the garden, six in Arrivals and two carried teas
share the steam shader in `src/36-steam.js`. Each cup samples a different
part of the paper grain and has its own timing. Steam rises across
the whole surface of each drink, gathers into wisps and disappears
within 17 cm. The lounge uses 64% of the usual opacity.
The whole lounge adds one draw call. Reduced motion omits the steam.

At `?desk=tea` the steam keeps rising through the sip. Its base tilts
with the cup. At `?stride=slow` it trails back a little while he walks.
Check both window cups for motion and inspect the sip with

```
npm run shot -- steam.json
```

**Inspiration from the Interstice.** These notes describe the artist's
view from the Artemis Lounge in the portal picture.

- **Coffee steam.** On two tulip tables a warm white wisp rises straight
  from each cup in still air. It widens from one cup width to three and
  disappears within about 15 cm. It wavers sideways a few millimetres
  over four seconds. The texture moves upwards without a visible repeat.
  At most half opaque, it shows against red cushions and almost vanishes
  against the white tabletop.
- **Ferry vent.** A narrow, blue-white jet points out from the side of
  an exposed tank, away from the hull and slightly upwards. Every 11 s
  it fires for 2.5–3.5 s at a slightly different angle. It reaches about
  one tank height in its first third, then thins and disappears in place.
  Nothing hangs or drifts in the vacuum.
- **Gantry beacon.** A hard orange-red point atop the ferry gantry
  flashes twice about a third of a second apart, then stays dark for
  the rest of a 2.6 s cycle. A faint halo spans about three times the
  point's width.
- **Mast light.** On the round building to the right of the ferry,
  a similar point and halo in amber swell and fade slowly, staying
  dark for most of a 3.7 s cycle.

## The glasshouse · scale study

Check the walk inside the five fig prop roots and the separate circuit
on the surface under the overhang (floor limit 0). Keep the glass-side
entrance into the holly, the mown path through the country garden, the
route through the roses, the three picking aisles and the gap in the
herb border open. Walk up to both tables without blocking the paths.

The [planting guide](plan/planting.html) shows ten stops around the
glasshouse. Tap the numbers for details and the circular inset to
enlarge them. Choose Map to hide the labels. The cutaway explores
an 8 m holly with a walk-in hollow. On the west walk, the
[white wisteria](plan/planting.html#wisteria) climbs four posts and
spreads over the 3 m trellis. Allow 50 cm for hanging flowers across
the whole arch, leaving 2.5 m of headroom. Short flowering shoots
emerge at intervals along the trunks, the lowest ones facing the lawn.
Giles approved the arch. It is part of the ordinary garden walk.
The holly and the pool bank replaced two of the original palms.

Open `?survey=wisteria` for the west approach, the view up into the
flowers, one trunk and the reverse view towards the Water gallery.
`src/42-wisteria.js` uses the garden's breeze for the compound leaves
and hanging clusters. From (20.55, −6.8), yaw 8°, pitch 7° at 540 × 740,
the arch took the view from 126 calls and 574,604 triangles to 128
calls and 625,479 triangles. Check all four views and the clearance
over the path with

```
npm run shot -- wisteria.json
```

**The hollow holly.** Giles approved the spiral entrance.
One palm at (−17, −2) relative to the fig has given
way to the holly at (−16.35, −0.8). Open `?survey=holly` and follow
the worn grass round the north side towards the glass. The low
branches spiral round the trunk, hiding the entrance from the main
walk. Turn left with the trail. The fifth stop looks up at the fig
through a gap above eye level. The last looks back from the lawn.
`src/42-holly.js` draws four painted sprays with spiny, folded leaves
and occasional red berries. They share the fig's breeze. The low
branches and the trunk are solid. The walk tests include getting
in and back out again, meeting the trunk and checking the old opening
is closed. Check the seven stops, height and dome clearance with

```
npm run shot -- holly.json
```

**The country garden.** Giles approved the mown path and planting.
Three palms on the north-west side have given
way to tall grass, red poppies, oxeye daisies, buttercups, cornflowers
and pink and white foxgloves. Follow the mown path from the holly
through the flowers and back to the paving near the fern table.
Leave the clearing by the glass for the laurel.

Open `?survey=country` for six views. In `src/42-country.js` the grass
and flowers follow the same curve as the mower. The taller spikes sway
with the rest of the garden. From (23.25, −25.72), yaw 47°, pitch −10°
at 600 × 720, the view stayed at 80 draw calls and went from 272,056
to 309,292 triangles. Check the tour and dome clearance with

```
npm run shot -- country.json
```

**The fern table.** Giles approved the larger laurel and the ivy.
Open `?survey=laurel` for the clearing at the end
of the mown path. A single cherry laurel at (−5.9, −15.9) has pale
new growth and white flower spikes. Its crown now reaches 5.7 m high
and spreads about 4.1 m across the grass, twice the original height
and half as wide again. Devil’s ivy climbs a coir pole at
(−3.35, −18.3) and trails back down between the ferns. Keep the view
across the table clear. The walk tests check the bush, the pole and
the gap between them.

`src/42-fern.js` paints both plants on one sheet. Each leaf bends along
its midrib and moves in the same breeze as the fig. From (29.24, −31.32)
at 25° yaw and 3° pitch, the 520 × 630 view went from 43 calls and
216,492 triangles to 45 calls and 275,660 triangles. Check all five
views, the dome and the space around the table with

```
npm run shot -- laurel.json
```

**Ferns.** Giles approved the finer leaflets. Compare the two views at
`?survey=fronds&leaves=still` and `?survey=fronds` to see the effect
of the breeze. The curled tip against the chair is unchanged. Each
open frond carries 16 to 20 pairs of side branches, each with its own
vein and smaller leaflets. `fernSheet` draws three variants on one
shared texture. Eleven folds along the midrib let the frond bend in
the draught. The two longest fronds by the path arch back a little
to leave the paving clear.

The 108 open fronds went from 62 to 44 triangles apiece. At 390 × 700
the first view went from 632,796 triangles in 84 calls to 631,716 in
85. The second went from 428,868 in 87 to 427,788 in 88.

```
npm run shot -- fronds.json
```

**Japanese garden.** Giles approved the level sand and denser bamboo.
Open `?survey=japan` for seven views. Start
by the pool bench, follow the bamboo behind the giant pads to the maple,
then look across the water at the sand and along it from the east.
The raised sand bed occupies the far bank between −50° and −28° in
plan coordinates. The sand is level at 48 cm above the lawn. Three mossy
rocks sit between white azaleas. Each bamboo grove has 48 stems in three
staggered rows. The bed ends the walk along the glass on each side.
Keep the inner shore open for the full length of the pool.

`src/42-pool-bank.js` builds the bank and the two giant pads. They are
1.7 m and 1.5 m across and drift with the smaller lilies. Leave open
water around the koi's surfacing spot at (7.08, −12.94) relative to the
fig. Check both the plants and the fish after changes to this bank.
Looking across the sand from (42.46, −25.13), yaw 319°, pitch −10°
at 600 × 440, the view went from 33 calls and 138,926 triangles to
35 calls and 220,654 triangles.

```
npm run shot -- japan.json
npm run shot -- koi.json
```

**Roses and kitchen garden.** Giles approved the four roses, the
kitchen beds and the herb borders. The east palm has given way to four
rose bushes. Enter from the bench and pick a way through the middle
to the orchard table. The five stops at `?survey=roses` take in all
four colours. The white bush stands tallest. `src/42-roses.js`
builds the buds and open flowers one petal at a time.

The nine stops at `?survey=kitchen` start between the two wire frames.
From the water pipe eastwards the four beds hold mint and rosemary,
jalapeños and tomatoes, raspberries and runner beans, then potatoes
in a deeper tray. `src/42-kitchen.js` draws a shared sheet of leaves
and flowers. The fruit, pods, canes and supports are solid shapes.
The herbs also grow in low banks beside the west trellis and on the
lawn. A second palm made room for the bank by the glass. Leave the
gap between the mint and rosemary open for a walk towards the fig.

At 540 × 420, the view from (44.1, −13.7), yaw 282°, pitch −16°,
went from 73 calls and 520,525 triangles to 77 calls and 601,309.
Looking down the middle aisle from (29.5, −5.55), yaw 180°,
pitch −13°, it went from 292,812 to 346,616 triangles in 57 calls.

```
npm run shot -- roses.json
npm run shot -- kitchen.json
```

### Earlier studies

Giles approved the empty shell and the new tower position. The first
planting experiment was a single Moreton Bay fig (*Ficus macrophylla*),
inspired by the figueiras-da-Austrália in Lisbon's Jardim do Príncipe
Real. Giles likes the shape and found it ran well on his phone.
Build the garden around the tree.

1. Giles approved the overhang. The signs pair the sprouting leaf
   with **Biosystems** and the line **GARDEN LIFE SUPPORT**.
   Open `?survey=foundation` on the surface. The 42 m deck still stands
   4 m up. A 32 m cylinder replaces the twelve legs and leaves a 5 m
   overhang. Follow the gold pipe from the water gallery into the
   wall. Walk a lap under the deck and check the view from the road.
2. Try the lawn at `?survey=lawn`. Step right for fallen leaves
   and bare soil between the buttresses. Leave some lawn open for
   people to gather when laying out the beds and paths.
3. Keep the fig's shape. Check the mottled bark and creases from
   `?survey=roots`, then the glossy leaves at `?survey=leaves`.
   Compare with `?survey=leaves&leaves=still`. Giles wants movement
   in the foliage. The leafy sprays flex with the circulating air,
   with pauses and different timing across the crown. Reduced motion
   holds them still. The fixed shadow and Sun test use the resting shape.
4. On the [garden floorplan](plan/index.html#garden), **Fig only**
   shows the lawn, the trunk with its eleven buttresses,
   the five rooted columns and the two doors. The green dashes mark
   the approximate extent of the crown. The dotted walk has a radius
   of 5.45 m. The drawing uses the walking limits and tip positions
   from `src/42-fig.js`, relative to the centre at (32, −17).
   Update `figFeet`, `buttresses` and `crownRadii` in `docs/plan/rooms.js`
   if the tree changes shape.

Open `?survey=collection` for the first walk. Turn left at the west
entrance. A pale ochre path runs about 78 m around the fig, 2.45 m
wide. The lawn inside it stays open. The ten stops take in the palms,
the fern table, the lily pool, the east window, the orchard table,
six little citrus trees and four hydroponic beds. The two tables are 29.8 m apart.
People can stand between the chairs to talk. Sitting is still a future
possibility.

Compare `?survey=crops` with `?survey=crops&leaves=still`. Nearby
plants feel the same draught, but each leaf or frond has its own rhythm.
The longer fronds respond more slowly. At `?survey=lilies` the pads
drift with their flowers. Reduced motion holds both foliage and water still.

Six koi swim beneath the lilies. Three circle the whole pool, slowing
in a gap between the pads near the bench. One comes to the surface
every 44 seconds. The other three stay in the broader ends. The water
reflects the dome over the fish, and their colours fade with depth.
Use `?survey=koi` for four views. Tap the first caption to replay the
red-and-white koi's visit. Look for the ripple after 3.5 seconds.
Shared visits use wall time. Compare the surface with reduced motion.

```
npm run shot -- koi.json
npm run shot -- koi-still.json
```

`src/42-collection.js` lays out the paths, furniture and water.
`src/42-planting.js` builds the plants around them. Keep the curves
and table positions in step with `docs/plan/rooms.js`. The pool bench
and inner bank leave room for two people to walk up to the water.
The beds have 90 cm aisles. The old 17 m walk round the empty shell
now meets the roses. The walking tests follow the new loop both ways and
check two approaches at each table, the bench fronts and the inner
circle. Check all ten stops in portrait with

```
npm run shot -- collection.json
```

For the surface study, `test/walk.json` follows a circle of radius
18.5 m beneath the overhang. The four radio checks in `test/site.cjs`
now start at (33, 1) and run south across the road. The original
speaker position in the voice proposal is inside the foundation.
Check the viewpoints and the radio walk with

```
npm run shot -- foundation.json
```

Open `?survey=fig` for the west entrance, lawn, fallen leaves, buttresses, canopy, east glass,
view from Artemis and shadow on the north-east crater wall. Start at
`?survey=shadow` to see the last view directly. Both the shadow map
and the check for a clear view of the Sun use the painted leaf shapes.
The fig stands beneath the oculus. Its outermost
leaf planes reach about 18.4 m above the floor and span roughly 28 m.
Five groups of aerial roots have reached the ground. Walk a full circle
between them and the trunk.

`src/42-fig.js` builds the wood and paints the leafy sprays.
`src/42-lawn.js` uses their positions to paint the shade and the
root tips to shape the patches of earth. Short tufts and folded leaves
give the lawn texture while the walking surface stays level at 4 m.
At 840 × 560 looking across the lawn from (25, 5.68, −9) towards
(32, 3.54, −17), the deck with round beds took 24 draw calls and
170,440 triangles. The lawn took 25 calls and 172,618 triangles.
With the first planting pass, the view from Artemis in `fig.json`
at 840 × 560 went from 86 calls and 254,169 triangles to 117 calls
and 395,572 triangles. Check movement on a real phone as well as
the roof clearance and tour in the browser test. Run the latter with

```
npm run shot -- fig.json
```

**Sunlight through the glasshouse.** Open `?survey=sun` and sidestep
slowly to the right from (65.9, −17.9), yaw 122°. At 69 and 70 cm along
this path the old central ray switched the entire wash off. Both views
now have a partly exposed Sun. A little further on a rib covers it
completely. At the second stop, walk north from (55, −42) to (55, −43.5)
to watch it appear through the fig. The last stop shows the full glare
over the rover. The fixed shadow on the crater wall is unchanged.

For the solo [landscape tour](LUNAR-LANDSCAPE.md#walk-round-it), open `?survey=garden` and
step right. Look down from Artemis, compare both roofs from the south,
then step into the glasshouse. The next two stops show both exits
and the way along the water tanks. In the ordinary visit, choose **Garden**.

The hemisphere is centred at (32, −17). Its floor is at +4 m,
the crown at +25 m. Twenty-four cream ribs rise to a glazed eye.
The fig covers the original centre mark. The traveller with the tea
now stops at (19.55, −10.65). Leave his approach clear as we try
planting. The two doors are close enough for a short circuit. Head
east from the promenade at the Garden sign, turn right inside the
dome, then take the Water gallery back west to the promenade.

## North-east window

Giles picked the low ridge between the solar field and the fusion
station, about 138 m from the glass at (83, −162). Compare
`?survey=ridge` with `?survey=ridge&ridge=0`. The next stop gives
the same view at 3×. Giles approved the [Easter egg](VAPORUM-BRIEF.md#a-possible-easter-egg)
at its current contrast. Leave it unmarked and easy to overlook.
Look over the red bench from the table
on the north-east side of Artemis. The lights should catch your eye
well before the slab does.

## Moving vehicles

The machinery shows what made Vaporum a
[boom town](VAPORUM-BRIEF.md#what-made-vaporum-a-boom-town). The
harvesters, tanker, trains, crane and ferry all run on the shared
clock. Only the road traffic below is still a proposal.

1. **Helium-3 harvesters.** Start at `?survey=harvest` in Artemis.
   The separation works are on the left and the ferry is on the right.
   Giles approved the longer runs on the extended western plain.
   The little impact crater remains, with a lower ridge behind it.
   The two small vehicles remain parked beside the works.

   Two 35 m machines work parallel strips about 240 m and 375 m west
   of the lounge window. The near machine travels 80 m each way and
   the far one 112 m. The raised cabs give the scale. Their masts
   share the ferry's short amber flash once a second, each at a
   different moment. Tilted solar concentrators heat the soil to
   release trapped gases. The red bands on the vessels echo the freight train.
   Each machine has a scoop and chutes at both ends so it can work
   in either direction. A dark swathe of raked soil and overlapping
   fountains of dust follow the trailing end. Try the closer view at
   `?survey=harvest&zoom=2` to watch the dust fall.

   **Collection tanker.** Giles approved the two collection runs.
   A teal eight-wheeler carries twin banded
   tanks between the harvesters and a stand beside the dish. It slows
   to match each machine while a boom swings out and lowers a pipe
   onto its roof. The nearer collection runs south and the farther one
   north. The tanker unloads at the works after each trip. For the
   [solo tour](LUNAR-LANDSCAPE.md#the-western-field) try `?survey=tanker`.

   A future concourse illustration could compare all this machinery
   with the tiny consignment of helium-3 shipped to Earth.

2. **[Mare Vaporum Railway](#mare-vaporum-railway).** Giles approved
   the local service and through freight. Watch the next train from
   the station gallery, the west plain or Artemis.
3. **Other distant machinery.** Giles approved the garden crane.
   The [crane](LUNAR-LANDSCAPE.md#garden-crane) lifts a section of
   pressure tube from a rack, turns it to line up the red stripe and
   lowers it onto the piers for a trial fit. After a pause the crew
   take it back to the rack. Leave ten minutes between lifts so the
   work is an occasional sight from Artemis. Compare `?survey=lift`
   for immediate replay with `?survey=crane` on the ordinary clock.
4. **Surface traffic.** Try rovers and maintenance vehicles on the
   service road, visible from Arrivals and on foot. Decide how they
   share the road with walkers before moving the parked truck.
5. **Space traffic.** The [lunar ferries](LUNAR-LANDSCAPE.md#lunar-ferries)
   serve Tranquillity, Tycho, Copernicus and Clarke Station in orbit.
   The indicator by the Artemis windows gives the next departure
   and arrival. Look for the service cart driving clear, the boarding
   bridge sliding into the tower and the final jet from the tank.
   Giles approved the flights and the paired attitude jets that fire
   as the ferry tips away from the tower and rights itself on approach.

Keep quiet intervals. Use the same clock for everyone so friends at
different windows can watch the same event. Keep the machinery silent
in vacuum. Check reduced motion and phone views, and keep moving
vehicles out of the baked terrain shadows so they leave no silhouettes
behind when they move.

## Mare Vaporum Railway

Imagine coming off shift at East Works and finding someone on the
train home already halfway through the evening paper. Vaporum is
about ten years old. It has grown fast enough to justify a local
railway between the districts, the works and the shuttle apron.
Longer journeys across the Moon still begin with a flight.

The local has two short cream pressure vessels with a broad
vermilion stripe, orange doors, wraparound cab windows and a
destination blind at either end. Look through the sloping roof
lights from the gallery to see the orange seats, brass poles and
commuters. The offside doors stay closed. Two concertina sleeves
reach out from the sealed platform below the gallery to meet the
vestibules while the train stands. The through freight has a teal
motor car and three wagons of paired tanks with the red bands used
on the collection tanker. The driving cabs carry the same short
amber flash each second as the ferry. From the gallery you can see
the ribbed lens and its metal base between flashes.

### Platform 02

The station shares the shops and ticket machine in Arrivals. Turn
back towards the promenade and the reverse of the platform sign
points the way. A double-faced clock ticks away above three orange
seats facing the line. The lockers and the blue case on the end
seat come from the conversation you can overhear here. They are
scenery. The clock takes its seconds from the departure indicator,
including on the railway tour and with reduced motion.

The gallery overlooks the sealed boarding level. Keep the glass
side open for watching trains. Two gold marks on the floor line up
with the sleeves below. Across the aisle, *Inside the lunar local*
shows the leading car of the South Ridge train. Turn round and look
down through the roof lights to find the man with his newspaper.

Start at `?survey=platform` for the walk from the promenade. From
`?survey=cutaway`, advance once for the carriage and again for the
key and docking diagram. Try `?survey=bluecase` for the waiting end.
These views keep ordinary railway time. Use `?survey=railway` to
catch the South Ridge train arriving.

`src/31-platform.js` draws a complete plan of the train docking
while the picture loads, also used offline. The original illustration
in `static/pictures/local.webp` was generated using two views of our
own train, the three-quarter exterior and the passenger with his
paper. Keep the 2:1 crop. The lettering, pointers, numbered key and
small plan are painted separately in the page so they can be revised
without changing the illustration.

Check the numbered pointers with the illustration loaded, then the
docking plan with the picture held back.

```
npm run shot -- platform.json
npm run shot -- platform-without.json
```

### City services map

The map above the orange seats faces west. As you look at it,
north is on your left, as on the ticket diagram. Follow the teal line
round the bend to Shuttle Apron or the vermilion line under the spur
to East Works. The towers, garden roofs and foundry are drawn large
enough to recognise from the [Artemis windows](#city-plan-02--agreed-scale).
The taped nursery notice follows the newsagent's Monday announcement.
The [timetable](#first-timetable) still has four passenger destinations.

Open `?survey=citymap` for the whole board. Step through `northbound`,
`junction`, `southbound` and `waiting` to check the smaller lettering
and the view from across the gallery. The double-faced clock moved
47 cm north to clear the title. Keep the south window clear of the map
so the train remains visible as it enters the tunnel.

`src/31-city-map.js` draws a single canvas when the scene starts.
Keep the route colours and names in step with `src/30-tickets.js`,
`src/31-railway.js` and the [city plan](plan/city.html#base/rail).

### City services and the local paper

The guide hangs over the entrance to Platform 02. Look for an
open book for Mare Central, a sprig for South Ridge, a lander for
Shuttle Apron and a cog for East Works. Teal and vermilion match the
railway map. The same marks follow the destinations on the indicators
in Arrivals and the gallery. The monochrome enquiries terminal
keeps its text display. All three still use the same timetable.

At `?survey=localpaper` compare the guide with the indicator in
Arrivals (`&stop=board`). The last three stops hold a page of
[the Post](#news-and-coffee) for reading. Try `&stop=library` for the
late shift, `&stop=mint` for the fitters' winter garden and
`&stop=nursery` for the original South Ridge announcement.
The unclaimed cuttings at `?survey=cuttings` are still waiting.

### First timetable

The same ten minutes repeat from each ten-minute mark UTC. The
gallery and Arrivals show the same departures as the green screen
at Information. All passenger services use Platform 02. The time
for the gas train is when its middle passes the platform. It runs
straight through and stays off the passenger boards.

| Minute | Service | Direction through the crater |
| --- | --- | --- |
| 00 | Mare Central | North |
| 02 | South Ridge | South |
| 05 | Shuttle Apron | North |
| 07 | East Works | South |
| 08:15 | Gas freight | North |

The local brakes for twelve seconds and stands for thirty. The
indicator changes from **DUE** to **DOCKING** on arrival, **BOARD**
three seconds later and **CLOSING** four seconds before departure.
The sleeves withdraw before the train moves. The local reaches
7.2 m/s in twelve seconds. Freight passes at 6 m/s. Leave time to
look down an empty line between trains.

The track runs north and south at x = −25. The two vestibules stop
at z = 2 and 10. The line crosses the pedestrian underpass and
disappears into the crater wall. The covered climb to the mare is
implied. From Artemis, the same carriages emerge on the upper
track and go into a train shed. Each lower bore now runs 16.03 m
into the hillside, from |z| = 69.97 to 86. The upper bores have
6.9 m of lining and the sheds have ten. The tail lights linger
after the cab falls into shadow. Clip the ends behind the linings
and change elevation while the whole car is out of sight.
Only the length in daylight casts a moving shadow. Keep the train
out of the static shadow maps.

Giles saw the previous shallow south tunnel from (−21.4, 4, 12.6),
yaw 165°, and handrails crossing the track from (−21.2, 4, 1.1),
yaw 16°. The last two [tour stops](LUNAR-LANDSCAPE.md#railway-tour)
zoom in from those spots at `?survey=tunnel` and `?survey=guards`.
Giles approved both fixes.
The ramp guards stop at the bridge.
The retaining walls and low lights continue underneath it.

For now the railway is scenery. Visitors stay on the gallery side
of the glass or outside the fence. The track is silent in vacuum.
There is no boarding action, moving floor or new arrival point.
If we revisit riding, first agree how friends board together and
how their positions and voices travel through the tunnels.

The [solo railway tour](LUNAR-LANDSCAPE.md#railway-tour) replays
short parts of the timetable. The shared walk follows UTC. Reduced
motion holds the 08:42 South Ridge train at the platform at 08:41:45
with steady lights and the sleeves extended.

## The 150 m crater

The new service road follows the eastern side of the garden on a
27 m radius. Look back from the southern plain for the name and
insignia on the back of Arrivals. The rover is still parked on the bend.

The west plain is on the other side of a fenced railway. Turn north
after leaving the airlock and follow the promenade from underneath.
At z = −32 m, before reaching the tower, head west down the slope
signed **West plain**. Two 10 m ramps descend to an 8 m crossing
at −3.3 m. It stays in vacuum. The open ground on either side lets
a group see who is approaching. It gives no guarantee of privacy.

### West plain seismology

Turn south on leaving the railway underpass. Three foil-skirted
instruments surround station S 03 at (−64, 18). Walk over the leads
and round to the rim side of the cabinet. From there you can see
the railway beyond the recorder. The rest of the plain stays open.

The moving pen and the ink on the drum use the same railway clock.
Each major division is a second. The illustrative signal follows the
speed of the train and the passage of each car's bogies. A local
standing at the platform leaves only the background tremor. The
four-car gas train makes a much stronger trace. Giles approved
reducing the train signal to 40% of its first amplitude, leaving
room on the paper for a moonquake. The background tremor is unchanged.

The canvas updates only near the instrument and reconstructs its
history on approach. Reduced motion holds the railway and pen still.

Start the solo tour at `?survey=seismology`. Watch the train and
recorder together at `?survey=rumble`, inspect the same pass at
`?survey=seismogram`, then compare the departing South Ridge local
at `?survey=localtrain`. Tap the name to replay. To check the pen,
paper travel and the trace after a jump in time, run

```
npm run shot -- seismology.json
```

### Tower footing

Follow the service road at `?survey=tower`. The curved sign shares
the crescent and lettering over the bar. Below it, the deck services
hatch faces the road. Two pairs of insulated pipes rise from the
flared skirt to the collar 9 m up. The 24 anchor bolts sit inside a
4.62 m radius. A walking route checks a full circuit at 5.25 m,
including the gap between the footing and the promenade supports.

Look up at `?survey=braces` to see eight swept buttresses carrying
the lounge. Each has two rounded triangular openings. The curved
panels between them carry small warm work lights. The five stops
also take in the hatch up close, the sunlit collar and the view
from the north.

Check the footing, stair and matching sign above the bar together.

```
npm run shot -- tower.json
```

### Glazing dock

The road ends in a turning circle about 14.5 m across. Approach
at `?survey=gondola` for the whole arrangement. The centre stays
clear all the way to the tower. On the right, the yellow cradle
rests on two chocks beneath its carriage. The striped landing pad
always stays clear for its return. **Visitors cannot ride the
gondola.** The fixed steps and landing pad stop visitors even
when the gate opens. The basket has no walking floor.

Giles approved the full inspection round, including the automatic
gate. The engineer keeps his hands free of the latch. A visible
gesture to operate the gate can wait.

The inspection runs every ten minutes on a shared clock.
Half a minute before the lift the WORKSHOP doors part beneath the
Artemis sign. The workshop is for the crew alone. The threshold
remains solid to visitors throughout the cycle. The engineer walks
across the apron and climbs the two steps. The gate opens only
while the cradle is on its chocks and closes before the beacon lights.
An amber beacon gives three seconds' warning before the lift.
The arms telescope up outside the cradle as the four cables wind in.
At window height the carriage follows the circular rail under the rim.
The engineer braces one hand on the gate and raises an optical gauge
to check four successive panes. After two and a half minutes the
cradle settles on its chocks again. The engineer checks a spare
pane on the way back. The CREW OUT panel goes dark when the doors
shut behind him. With reduced motion the empty cradle stays on its
chocks and the workshop stays shut.

The five dock views hold the cradle on its chocks. Check the overhead
view for loose stones or crater rims showing through the paving.

```
npm run shot -- gondola.json
```

Replay the whole round at `?survey=workshop` or skip to the lift
at `?survey=inspection`. Try `?survey=firstpane` to see
the engineer rise into view from Artemis or `?survey=homeward` to
watch over a cup of tea. Tap a caption to replay that part.

```
npm run shot -- inspection.json
npm run shot -- inspection-still.json
```

On the left, two panes matching the 32 bays upstairs lean against
opposite sides of a transport frame. Look through them towards the
Promenade at `?survey=panes`. The little locker stands beside the rack.

### Goods in

The other end of the service road opens onto a nine-metre apron
under the west end of Arrivals. The southern view still looks
through the middle spans beneath the large Vaporum Base sign.
Start at `?survey=freight` and follow the yellow tug to the two
sealed loads. A third, for Apogee, sits on the rollers at the cargo
lock. The deck of a trailer is about level with the sill.

Walk round the corner to `?survey=sorting`. The window looks into
the extension of the station's lower storey. The inner cargo door
is on the left, the railway connection on the right, and the lift
opposite serves the public counter upstairs. These are scenery.
The tug stays parked and the staff doors stay shut.

Giles approved the nine-stop freight tour. At `?survey=parcels`
the counter fits against the west glass between
the seats and the model shop. The note on the partition goes with
the pot of mint at `?survey=cuttings`. It shares its leaves with
the garden, where Giles's grandmother's cuttings have had rather
more room to spread.

## Artemis Lounge · first walkable study

Giles chose 30 m to keep more of the seats close to a view. For this
trial the tower has moved 17 m north to (−8, −41). It keeps the
spiral stair and the +15 m deck. The promenade now reaches the tower
just beyond the railway crossing.

Choose **Artemis Lounge** to face the curved bar. Two breaks in the
stools make space to stand together at the counter. From the stair
landing, bear left and take three shallow steps into the conversation
pit. One continuous bench curves from one side of the steps to the
other. Look west over the seats for the ferry, then back at the enamel
panorama around the stair. A clear path runs right round the windows.
The low tables and seats are solid. Visitors can stand among them.
There is no sitting action yet.

For Sara's carpet suggestion, Giles chose the tonal gold links.
The bolder orange curves felt very seventies but dominated the room.
The links stop at the existing window border. The pit and its steps
keep their plain colours. Use `?survey=carpet` for five views.

Giles approved Sara's 1.83 m floor-standing lava lamp at the end of
the bar nearest the conversation pit, halfway between the stair wall
and the counter's outer edge. It has a spun aluminium base, amber
liquid and orange wax. Three large drops take about half a minute to
rise and fall. Smaller bubbles catch up with them and break away.
The motion follows wall time, so friends can watch together. Reduced
motion holds one arrangement. Use `?survey=lava` for a solo close-up,
then follow the arrows for the views from the stair and facing the bar.

The glass shader in `src/43-lava.js` covers only the bottle.
Compare the moving wax with the reduced-motion pose.

```
npm run shot -- lava.json
npm run shot -- lava-still.json
```

**Earth telescope.** At the south windows, between the bench and
the armchairs, look for the orange tube on a cream pedestal. Giles's
own Celestron NexStar 6SE inspired the short, broad Schmidt-Cassegrain
tube and single-arm mount. The eyepiece faces the windows, at standing
height. The telescope stays trained on Earth without any GoTo controls.

Open `?survey=telescope` for the solo review. Within three metres,
tap the instrument or choose **Look at Earth**. Tap again, press Escape
or walk away to leave the eyepiece. The view looks through the actual
roof from just above the corrector plate. The visitor's position and
voice stay on the lounge floor. Keep the path around the windows clear
and check the line of sight between the roof ribs if the pedestal moves
from (−10.05, −29.85). The original `?survey=earth` study compares the
magnified and unaided views standing beside the instrument.

To check the controls with touch and mouse and the route past the base,
run

```
npm run test:walk
node test/telescope.cjs
```

For a solo review use `?artemis=bar` or `?artemis=pit`. Tap the arrows
for ten viewpoints or the name to return after walking. Check the full
window circuit and pit entrance with the walking tests. Use the plain
address for normal shared visits. To review the room with six test
figures, four in the pit and two at the bar, run

```
npm run shot -- artemis.json
```

The deck in `src/43-artemis.js` has two holes, one for the stair
and one for the pit. The pit floor is at +14.55 m. The floor height
and the treads use the same radii. The audio mix stays at the lounge
setting throughout the room, including the pit. At the east entrance
to the railway crossing the deck, promenade and surface overlap.
Give the floor limit for the lower two routes when jumping there.

## District plan C · drawings

[Open the four drawings](plan/index.html). In C, north is up, distances are in metres and the
crater centre stays at (0, 0). The room drawings use their own centres.
Tap a numbered label for the proposed use of a spot and scroll down
for a section. **B outline** shows the old floor and rooms in their
original positions on the district plan. On each room drawing it
centres the old room on the new one to compare sizes.

The test for the plan is where you would ask friends to meet. Try it
with a pair of visitors and a group of four. Can you spot a friend
coming up the stair, face one another without blocking a route, or
stand side by side looking out? Furnish for sitting but keep space for
standing avatars. Sitting isn't required for this study.

| Place | Original B | Plan C |
| --- | --- | --- |
| Level ground | 84 m diameter | 150 m, with a nominal 178 m crest diameter |
| Artemis | 15 m at (−8, −24) | 30 m at (−8, −41), also drawn at 45 m |
| Garden | 20 m at (13, −10) | 42 m at (32, −17) |
| Solar field | First row at z = −82 | First row at z = −128 |

- [Artemis](plan/index.html#lounge) keeps the 11 m climb and +15 m
  deck. The bar wraps round the enclosed side of the stair. Put the
  conversation pit opposite, three 15 cm steps down. The outside walk
  passes behind the seats. Keep the 30 m version first. The wider option
  uses the same stairs, pit, counter and furniture sizes. At 45 m the
  lounge and garden outlines still have 3.15 m between them.
- [The garden](plan/index.html#garden) borrows the scale and sense of
  discovery of a Kew glasshouse. The path loops round the fig
  past benches at the lily pool and the east window. The orchard and
  hydroponic beds lead to the water gallery and back to the promenade.
- [The surface](plan/index.html#surface) has open ground west of the
  railway and south of Arrivals. An underpass reaches the far
  side of the fenced tracks. The ramps take the floor down to
  −3.3 m. Keep their edges well away from the gathering places.

**12 m radius** draws the current voice radius around the selected
point. Tap the drawing to move it. This is a horizontal distance guide.
It ignores height, obstructions and server selection. It gives no
assurance of privacy. See the [visitor voice trial](#visitor-voice-trial)
for the rules on either side of the hull.

### Checks for the walkable study

1. Check both roofs from the surface, then look east from Artemis.
   The new dome fills the south-east windows. The crane is still
   visible from the north-east windows. Check Earth through the
   roof and the silhouette from Arrivals as the canopy fills out.
2. The section uses a +12 m crest at z ≈ −88.64 m and a solar field
   at +8.5 m. From 1 m inside the north glass the line to the foot of
   the first row clears that point by 0.91 m or 1.42 m, depending on
   the lounge size. Check the full irregular crest from both levels.
   The ground shadows on the plan use simplified roof volumes and
   a low south-west Sun. They omit small structures and supports.
3. Before moving any floors, revisit the server bounds in all three
   axes, the circular wall spacing, stair landing, room acoustics
   and visitor routes. Move Places, arrivals and tests together.
   Revisit the 3D landscape comparison and its old camera stops.

When changing the shared SVG helpers in `drawing.js`, keep the
[earlier B drawing](plan/b.html) working too.
The drawings work offline with the adjacent scripts. Check the
controls on both sizes of screen with

```
node test/plan.cjs
```

## District plan B

Use [Plan C](#district-plan-c--drawings) for the current layout.
Open [the earlier annotated district plan](plan/b.html) in a browser.
It works offline with `drawing.js` and `plan.js` alongside it. Plan A is in `dde44d3`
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

Start at **Arrivals**. Walk about eight metres towards the glass.
Turn around and walk west across the concourse
to the promenade. To go back to the Interstice, look for the
return gate beside the ticket office on the south wall.

| Places | What to try |
|---|---|
| Promenade | Walk north to the tower. Turn right at the core and climb two and a half turns. |
| Station | Read the indicator at the north end, then watch the next local from above. |
| Garden | Walk across the dome, then return to the promenade past the water tanks. |
| Airlock | Walk east under the promenade, then round the dome towards the rover. |
| Lunar surface | See how the district looks from near the eastern wall. |
| Artemis Lounge | Meet at the bar, then look south over Arrivals for the three groups of flats. |
| Earth | Look up through the lounge roof between the ribs. |
| South Ridge · Station Square | Meet under the clock, then look back towards the crater through the north window. |

Window, Concourse, Under the tube and North windows still work as
arrival links for old bookmarks. They no longer appear in Places.

Giles approved all four Arrivals shops. From the [ticket office](#ticket-office)
walk past [Coffee and News](#news-and-coffee) to the [model shop](#model-shop).
Look for the steam at the coffee counter and the changing stories on
the newsagent's screen.

## Water reclamation gallery

Giles approved the gallery, machinery and instruments.
Take the path past the hydroponic beds. The gold drain and blue
supply run together along the foot of the trays, then disappear
under the floor. A poster faces you as you come through the garden
doors. Turn right and follow the handrail towards the promenade.

The [brief](VAPORUM-BRIEF.md#the-promenade) asks for a diagram you
can compare with the real machinery by looking up. Facing south,
the filter housings, the still with its heating rings and the blue
condenser coil read from left to right. The numbers repeat on the
surface side, where you see the tanks in reverse order.

The garden return dial reads around 6.4 litres a minute, a nod to
the [conversation in the gallery](sound/gallery.mp3.md#gauge).
The right edge of the green trace gives the same reading. The last
twenty seconds scroll past to the left. The two needles and trace
share wall time and stay still with reduced motion. The switches
and operating figures are scenery.

Looking along the gallery from (21, 3.6) at 800 × 480, yaw 90° and
pitch −7°, the first pass took the scene from 287 draw calls and
388,616 triangles to 299 calls and 409,848 triangles. The lettering,
poster and diagram are painted on the page with no extra downloads.

The solo tour starts at `?survey=reclamation`. Jump to the rail
at `?survey=circuit`, the desk at `?survey=meters` or the flow
recorder at `?survey=trace`. To check the gallery and the dial
readings with and without motion, run

```
npm run shot -- water.json
npm run shot -- water-still.json
npm run test:walk
```

## Arrivals hall

Start the solo tour at `?survey=hall`. The open view between Information
and the postcards still belongs to the Moon. The yellow case on the
trolley by the desk has a Lisboa sticker. Someone waiting for the
train has come from Tycho. Two empty trolleys stand in the marked bay
at the foot of the departures board.

On the south wall between the gate and the videophone, the directory
answers the two questions in the [brief](VAPORUM-BRIEF.md#arrivals).

- **Where have I landed?** At `?survey=chart` the base sits at our
  adopted coordinates of 13.20° N, 4.09° E. The background is the map
  panel of D. E. Wilhelms, 1968, [Geologic map of the Mare Vaporum
  quadrangle of the Moon, LAC-59](https://doi.org/10.3133/i548),
  U.S. Geological Survey I-548. The [USGS catalogue](https://www.usgs.gov/media/images/usgs-imap-548-lac-59-geologic-map-mare-vaporum-quadrangle-moon)
  marks the map public domain. The base marker and caption are ours.
  The simplified near side of the Moon stands in until the JPEG arrives
  and stays there if the file is unavailable.
- **How do I get up there?** At `?survey=guide` the north-up floor plan
  uses the walking dimensions, including both garden entrances and the
  paths around the fig. Turn round and follow the red and gold stripes
  from the floor marker. Dashes show the last stretch of promenade
  beneath the Artemis Lounge, up to the spiral stair.

The public videophone is scenery. See `?survey=videophone` for the
orange hood and `?survey=relay` for the handset and dial. A single
point orbits every twelve seconds. Earth hides the far arc and clips
the moving point as it passes behind the globe. Reduced motion holds
it still. The phone has no connection to voice chat.

At 840 × 470 the first Arrivals frame in `test/hall.json` went from
213 calls and 1,092,056 triangles to 226 calls and 1,102,790 triangles
with the hall furnished. These counts include the first shadow map.
Check the feel of moving through the hall on a real phone.

Check the chart and the offline Moon locator in turn.

```
npm run shot -- hall.json
npm run shot -- hall-without.json
```

To reproduce the 350 kB chart, render just the map panel of the
[USGS plate](https://pubs.usgs.gov/imap/0548/plate-1.pdf) with Poppler.
The base marker is drawn in `src/30-directory.js` at pixel (861, 191)
on this 1238 × 1008 crop, using the printed graticule.

```
mkdir -p shots
curl -fsSL https://pubs.usgs.gov/imap/0548/plate-1.pdf -o shots/i548-plate.pdf
pdftoppm -scale-to 2738 -x 193 -y 110 -W 1238 -H 1008 -jpeg -jpegopt quality=85 -singlefile shots/i548-plate.pdf static/pictures/mare-vaporum
```

### Lunar mail

Giles approved the letter opposite the model shop.
The [five drawings](VAPORUM-BRIEF.md#arrivals) are on a single sheet
of paper, unfolded between two cups.
There is a clue in the [Arrivals conversation](sound/concourse.mp3.md#drawing).
One of the friends recognises himself in the lander window by his hat.
In the solo tour, `?survey=letter` looks across the table and
`?survey=jumpjet` gives a closer look. Leave it unmarked in the hall.

The original drawings haven't survived. The new crayon picture was
generated from Giles's recollection of the five steps to becoming an
astronaut. In reading order they are a hang glider, a propeller plane,
a jet, a jump jet with long spidery legs to jump with, and an Apollo
lunar module. The 960 × 640 WebP loads after the scene starts.
`src/30-letter.js` makes the folds, shadow and stamped envelope.
The envelope stays on its own if the picture is missing.

## Ticket office

Start at `?survey=tickets` for both dispensers and the route map.
The last counter in Arrivals, nearest the Interstice gate, has a
two-car local painted on its front. At `?survey=railmap` the teal
branches go north and the vermilion branches south from Platform 02.
The map gives the four local destinations and shows where to change
for the ferries. The destination keys use the same colours.

The map sits between two dispensers. On the left at `?survey=ferrytickets`
the three lunar landings have teal keys and the orbital flight has a gold
one. A 120 Cr single from Shuttle Apron to Clarke Station is in the tray
at `?survey=orbital`. On the right at `?survey=machine` someone has left
a 2 Cr railway single to South Ridge. Look closely at `?survey=single`
for the perforated stub. Both tickets and their displays stay put as
the timetables turn over.

Giles wants the office to be scenery for now. If we revisit
[riding the train](#mare-vaporum-railway), consider buying a ticket
here before boarding. The same idea might extend to the shuttles.
No purchases or boarding checks are in the walk today.

## News and Coffee

From the Interstice gate look for a pair of tickets, a cup, a newspaper
and a climbing jet. The four projecting signs share a mounting height above
the walkway. Compare `?survey=shoppers` from the gate with
`?survey=shopfronts` from the promenade.

At `?survey=news` the local paper comes on a cartridge. The big colour
tube at `?survey=post` shows each of five pages for 24 seconds by
the device clock. Reduced motion keeps the marmalade page in view
unless a reader selects a story in the [solo review](#city-services-and-the-local-paper).
The newsagent is trying out the first tourist postcards by the east
window as described in the [brief](VAPORUM-BRIEF.md#arrivals).
Their designs come from the twelve magazine covers. Compare
`?survey=magazines` and `?survey=postcards`.

The marmalade in the garden story is for sale next door at
`?survey=cafe`. On the menu above the pastéis de nata look for coffee
from Kenya and India and tea from Sri Lanka. A pastel de nata costs
3 Cr. The credit is the local currency. See `?survey=pastry` for the
menu and the caramelised custard under the glass. The two cups on the tray
use the existing steam effect. Their wisps are added last in
`buildScene` to preserve the timings of the other drinks.

```
npm run shot -- shops.json
npm run shot -- shops-still.json
npm run shot -- steam.json
```

## Model shop

Look west from the Interstice gate for the little jet on the sign.
The idea comes from Giles's memories of building Airfix kits. There
is a moment when you have glued the legs on, painted the stripes and
can stand the ship up for the first time. The paintbrush on the mat
still has a little red on it.

The Apogee range uses the same vehicles you can watch from Artemis.
The 1:24 ferry on the bench has its cabin open. A finished 1:48
harvester and 1:24 tanker stand beside it. In the solo tour start at
`?survey=models`, step up to the bench and look at the sprue and the
folded instructions. The last two views show the approach from the
promenade and the gate. There is no new surface to walk on here.

`tools/kits.cjs` takes the original vehicle geometry from the built
page, lights it for the box paintings and adds the printed details.
The lids, end labels and assembly sheet share one WebP and one draw
call. Plain labels stand in while it loads. To repaint and check both
versions from the repository root, run

```
npm run build
node tools/kits.cjs
npm run shot -- models.json
npm run shot -- models-without.json
```

## Airlock 01

From the ramp the sign reads **Surface**. Coming back from the
crater it reads **Interior**. The amber seconds count down to the
door opening or closing. Only inside the chamber do you see the
pressure dial in atmospheres and a diagram of which door opens next.
The lamps go amber five seconds before closure and flash unless the
visitor prefers reduced motion.

| Seconds in each two minutes | Door and chamber state |
| --- | --- |
| 0–30 | Surface door open, vacuum |
| 30–60 | Both shut, filling |
| 60–90 | Interior door open, full pressure |
| 90–120 | Both shut, pumping down |

Sliding takes 1.8 seconds at each end of the open period. The door
moves anyone caught in the gap onto the nearer side, picking a side
at random for an exact tie. Other visitors change into their temporary
suits halfway through pump-down and out of them halfway through refill.
The changing facilities can wait. [Visitor voices](#visitor-voice-trial)
follow the door gaps and suit changes.

Ordinary visits use the device clock. For a solo review use
`?lock=ramp` or `?lock=surface` to approach an open door. Use `?lock=out` and
`?lock=in` to start inside eight seconds before closure, facing the
exit you will take. Turn on the loudspeaker and stay in the chamber.
The ramp conversations should cut out when the interior door closes
and return when it starts opening. While both doors are shut, listen
for the station fans fading against the suit sounds. The suit should
be all you hear for a couple of seconds just before the surface door
opens and just after it shuts. For the previous mix, add
`&sound=pressure` to either solo airlock link. Look to your right
for a partner who turns slowly on one boot while suited. For a close
view, `?lock=suit` starts facing them six seconds before the change.
These timings and the partner are for solo watcher previews only.
Reload to replay.

### Air recovery

Walk north from the outer door and turn back before the west passage.
Two rotary screw compressors sit on a rack between receivers A and B.
The screws are sealed inside cream castings. Look through the yellow
guards to see the striped couplings turning between the finned motors
and the compressors. Follow the orange and teal pipes round
the railway side to the fins of the heat exchanger. Everything is silent
in vacuum. Four labelled lamps show the phase. Pressure dials stay inside.

On pump-down the yellow flag on valve A turns through 90° in 1.4 seconds.
At 1.5 seconds the upper motor starts and valve B begins opening. The
lower motor follows at 3 seconds. Each runs for 25.5 seconds including
two seconds to reach speed and two to coast to rest. The upper drive makes
32 turns and the lower drive 30, slowed for easy viewing. Each valve
closes after its machine stops. In this imagined plant the returning
air drives the screws backwards on refill, with B opening first. All
motion follows the door clock, even on a late arrival. Reduced motion
leaves the machinery still and the four lamps continue to work.

The solo links `?lock=recover` and `?lock=return` start three seconds
before pumping down and refilling respectively. Use `?lock=rotors`
for the start-up, `?lock=drive` for the couplings,
`?lock=valves` for the return sequence and `?lock=cooling` to see
the pipework round the corner. Check both directions of the cycle
and the stationary mechanism.

```
npm run shot -- recovery.json
npm run shot -- recovery-still.json
```

The following sound studies record how we reached the current mix.
The pressure cycle has replaced the early fades down the ramp.
Use [Checking the mix](#checking-the-mix) for today’s controls and
[the sound recipes](sound/README.md) to rebuild the recordings.

## Sound study 01 · life support

Start at Arrivals and compare the room with the loudspeaker off and
on. Listen for air moving through the vents and the motor behind it.
Try the promenade, garden and lounge, then walk down the ramp. The
fans stay audible all the way to the chamber. In the first trial
they faded with height and the surface was silent.

We halved the fan gain during the first trial, including on the ramp. The Station sounds slider adjusts fans and voices in the
recordings together. Voice chat has its own slider.

There is a single 20-second loop in `static/sounds/life-support.wav`.
Sound generated the 24-second ventilation recording. We filtered out
low rumble, lifted the higher frequencies, adjusted the level and
crossfaded three seconds across the join. The mono 16 kHz PCM file
is 640,044 bytes. The browser asks for it on first use of sound and
reuses the decoded buffer.

## Sound study 02 · conversations in Arrivals

The hall should feel occupied even when nobody else is visiting. Try
the normal mix for two minutes, then add `?sound=3` to the address to
hear the fans alone. Walk towards the station. By the turn
off the promenade the Arrivals voices should be gone.

The first trial sounded like a restless crowd. In the
second, the five passages had too similar a rhythm.

For the third trial, Sound recorded two friends waiting for a train
separately. They talk about the train, the greenhouse, a child's
drawing and whether there's time for tea. Their exchanges last about
5, 14, 35 and 9 seconds. We edited the pauses and replies, filtered
the voices and added room reflections so that the listener can hear
the change of speaker without needing to follow the words.

Even at low volume Giles could recognise the same two speakers in
every exchange. The finished recording keeps their conversation about the
drawing and gives each of the other three exchanges a different pair
of voices. Sound generated the six new parts. We matched the room
reflections and the average level of each exchange to the previous mix.
The four conversations start at 0, 14, 40 and 94 seconds.

The 111-second mono loop in `static/sounds/concourse.mp3` is 373,628 bytes.

## Sound study 03 · through the door

From Arrivals, follow the floor stripes towards the station through
the opening at x = −8, z = 13. The Concourse viewpoint is in the same
hall as Arrivals. The connecting tube is called the Promenade in Places.
Its three pairs of passers-by have a shorter, quieter rhythm. Sound
recorded six new parts. The 47-second mono loop in
`static/sounds/promenade.mp3` is 107,708 bytes.

The two conversations crossfade over eight metres. At the doorway,
each is at about 71% of its own level. On the hall side the distance
to the opening matters, so voices recede as you walk along the wall.
The Promenade dies away at the foot of the tower stairs.

## Sound study 04 · throughout the district

Giles chose 35% ventilation and 55% conversations in the two-room
trial. The [current mix](#checking-the-mix) builds on those levels.

Listen for ordinary life in the other rooms. Passengers check their
train and collect bags at the Station. In the Garden someone offers
a leaf of lemon basil. Engineers listen for air in the pipes in the
Water Gallery. At the top of the spiral stair, friends in the Artemis
Lounge are trying to pick out a road on the surface. The last voices
on the way outside are people helping each other with their suits.
The recorded conversations stop when the interior door shuts. The
fans fade as the chamber empties. The recorded radio follows the
surface door. [Live voices](#visitor-voice-trial) follow separate rules.

The browser starts fetching sounds on the first interaction with sound
enabled. Arrivals needs only the fans and two neighbouring loops.
Approaching each passage brings in the next room. Distant buffers are
released. Each loop starts at the device's Unix time modulo its duration,
so returning doesn't restart a sentence. This is approximate across
devices. The shared client exposes no server clock.

Compare `?sound=tune` with `?sound=tune-two` for the two-room trial at
the same levels. Both use the approved mix.

Each file has a [rebuild recipe](sound/README.md). Only the finished
recordings are served. Keep the private recordings outside Git.
Check for dropped voices or a jump in level on the way through, in
both directions, on a phone, desktop speakers and headphones.

```
npm run test:voice
```

## Sound study 05 · the surface radio

Start at `?sound=tune&radio=3#arrive=lunar-surface`. The third trial
uses ordinary English. The workers talk about traffic, solar panels,
a gauge reading and a delivery. For a moment they catch up on a
colleague's new job. Speech is 5 dB quieter than in the second trial.
Listen for the rhythm of the exchanges. Words may come through if
you listen closely. Every transmission closes with a beep and a pause
before the reply. No hiss between calls.

Set `radio=2` to compare with the invented syllables that gave the
speech an odd rhythm. The earlier `radio=1` processing spread syllables
in time and introduced a pre-echo. Only the selected take loads.

The 563,636-byte mono [radio loop](sound/radio-english.mp3.md) loads partway down
the ramp or on arrival outside. Inside the chamber, the channel
opens and closes with the outer door. Like the room sounds the
channel keeps its place by the device clock.

## Sound study 06 · breathing inside the helmet

Start at `?sound=tune&breath=3#arrive=airlock` and turn on sound.
Listen for a few quiet breaths as the pressure drops. The radio
joins in when the outer door opens. Try running and stopping. Breathing should feel as calm as
it did standing still. Add `&mix=1` before the hash for the Breathing slider.
The third trial slows the recordings directly, preserving more of
the low frequencies in each breath. Compare `breath=2` for the earlier
treble cut on the exhale, `breath=1` for the brighter first trial
or `breath=0` to remove breathing. The fans and recorded speech still follow
the cycle.

The [62-second loop](sound/breathing-natural.mp3.md) fades in as pressure
drops, holds steady outside and fades during repressurisation. Explicit
`breath` comparisons omit suit ventilation unless you add `&suit=1`
before the hash.

## Visitor voice trial

**Sound check complete.** Giles approved the mix, isolation through the
deck, filtered radio and 12 m cutoff, then confirmed the revised airlock
worked on the live site at `4c51d46`. Keep the [two-device checklist](VOICE-LISTENING.md)
for future changes.

The listener's page silences live speech between the base and the
surface. A door connects the chamber to its side as soon as the panels
part and until they meet. Crossing an open threshold keeps the same
voice processing. The server can still send silenced voices and they
count towards the four nearest speakers. **There is no privacy guarantee.**

| Time in the two-minute cycle | People in the chamber hear each other | Also hear |
| --- | --- | --- |
| Surface door open (0–30 s) | Helmet radio | People outside |
| Refilling (30–60 s) | Radio until suits come off at 45 s, then indoor speech | Nobody else |
| Interior door open (60–90 s) | Indoor speech | People in the base |
| Pumping down (90–120 s) | Indoor speech until suits go on at 105 s, then radio | Nobody else |

These rules work both ways, within the usual 12 m radius. The recorded
voices still follow the doors. The fans and suit sounds follow pressure.
Giles chose 85% for visitor voices and 100% for station sounds. The
indoor reverb amount is 0.1 with a one-second decay and 2,700 Hz
brightness. The [listening checklist](VOICE-LISTENING.md) covers the
door changes in step 4.

Try this with two signed-in visitors in separate rooms, using headphones.
Only the speaker needs to switch on their microphone. See the
[listening trial](VOICE-LISTENING.md) for links to spots off the menu.

1. Start at Arrivals and Concourse, about 3.7 m apart. Turn the listener
   round and check the voice follows the speaker. Try Window, then
   Promenade. Indoor voices fade with distance and reach silence at 12 m.
   The indoor rooms share one reverb and interior walls have no effect.
2. Put both visitors at Under the tube and walk a few metres apart.
   Helmet radio should stay centred, dry and steady at 60% of a nearby
   voice through 12 m. Beyond that it should fall silent. Giles approved
   the 300–3,400 Hz band and the cutoff. The optional comparison
   `?helmet=clear#arrive=under-the-tube` removes both filters at the same gain.
3. Leave one visitor under the tube. Take the other along the Promenade
   to the deck directly overhead at x = −8, z = −14. Try speaking both
   ways. The deck is only 4 m up and the two should hear no live speech.
4. Put one visitor in the Airlock. Walk the other through each open door
   mid-sentence. Check for dropouts and listen for whole words getting
   through once a door shuts between them. Stay together through the
   suit changes and check the voice changes with the other figure.

For joined visitors the arrow beside the loudspeaker opens **Station
sounds** and **Voices**. Sign in and join first, then open
[Tuning](https://vaporum.gpjt.dev/?sound=tune) on the listening device.
Set the indoor balance and reverb, then use **Tuning → Copy settings
as JSON** before leaving or reloading. Give Giles's chosen numbers to
`SOUND_SETTINGS` as a whole. After deployment, anyone who adjusted
the main sliders should reload and press **Reset the mix**. The browser
remembers those levels. Tuning changes last only until reload or exit.
**Reset tuning** restores the defaults during a visit. The helmet settings in
`voiceBetween` and `helmetRadio` are separate from that export.

## Checking the mix

The five trial sliders are hidden. To revisit them, use `?mix=1` or
add `&mix=1` to a comparison link before the hash. Adjustments persist
across reloads in that tab and apply only while the panel is enabled.
**Reset all** restores the approved mix. The Conversations slider
adjusts all seven indoor areas together.

Giles set ventilation to 125%, conversations to 65%, breathing to
300% and radio to 300% during the third breathing trial. Those levels
are now the defaults. Those four sliders read 100%
at that mix. Before the shared volume control, the gains in Arrivals
are 0.0875 for ventilation and 0.089375 for conversations. On the
surface they are 0.054 for breathing and 0.255 for radio.

## Sound study 07 · suit ventilation

Start at `?sound=tune&suit=1#arrive=airlock`. In the pauses between
breaths there should be a little air circulating behind your head.
Walk out through the door. The airflow continues under the radio.
Come back into the chamber and listen for the base fans during refill.

The fifth slider controls [suit ventilation](sound/suit-air.mp3.md)
alone. Giles approved a gain of 0.045, just at the edge of hearing.
That was 300% in the first trial and now reads 100%.
Try `?sound=tune&suit=0#arrive=airlock` for the previous mix
or `?sound=tune&suit=1&breath=0#arrive=airlock` to isolate the airflow.
The 72,308-byte loop loads as you approach the ramp or start outside.

## Light and sky

The Sun is fixed 12° above the south-west horizon. The sky stays
starless even in shadow. Outside, 32 rays from eye height sample the
0.53° solar disc against the static shadow geometry, including the
painted gaps between leaves. A grid perpendicular to the sunlight
gives all rays a shared list of nearby triangles, recalculated only
when the eye moves. The disc has a sharp edge. The wash follows the
visible fraction, reaching 95% of a change in 120 ms. When the Sun
is visible, the wash across the visor stops getting brighter about
12° from the centre of the view.
Only the halo around the disc reaches white. To check the limit, look
directly at the Sun from (34.2, 12.9), yaw 125°, pitch 12°. You should
still be able to pick out the road markings and the wheels of the rover.

For now we use the [centre of Mare Vaporum](https://planetarynames.wr.usgs.gov/Feature/3694)
at 13.20° N, 4.09° E. With the sub-Earth point at zero latitude and
longitude, Earth lies about 76° up, 17° west of south. Its diameter
is about 1.9° using [NASA's diameter and mean distance](https://science.nasa.gov/earth/facts/).
The direction stays constant as you walk. This is a mean view with
a fixed Sun and no lunar libration or date-specific ephemeris.

The same painted Earth appears through the roof and in the eyepiece
study. The shader lights the curved surface from the scene's Sun.
The map is a fixed illustration centred over the Atlantic at 12° N,
32° W with north tipped 13° clockwise. This puts Africa, the South
Atlantic and a spiral of cloud in the illuminated crescent. The
coastlines come from [Natural Earth land polygons at 1:50m](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/).
The colours, ice and weather are invented. The page shows the original
sketch until the detailed WebP arrives and keeps it if the file is lost.

To repaint the texture offline from the public-domain land data and
check the framing on a portrait screen, run the following from the
repository root after installing the test browser. Only the finished
painting goes in the public folder.

```
curl -fsSL https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson -o /tmp/vaporum-ne-land.geojson
node tools/earth.mjs /tmp/vaporum-ne-land.geojson
npm run shot -- earth.json
```

## How it works

- `src/40-scene.js` assembles the district. `src/25-illustration.js`
  groups static geometry into indexed meshes. Positions and normals
  are stored in world coordinates. Set `interior` while building warm
  indoor finishes so exterior surfaces directly above and below them
  can still take the cooler lunar fill.
- `src/35-mare.js` assembles the landscape, illustrated sky, road and
  solar field. `src/34-lunar.js` shapes the crater. `src/34-horizon.js`
  and `src/35-districts.js` build the world beyond the rim. The low
  Sun casts a detailed static shadow map locally and a coarser one
  beyond the rim. Moving a caster requires refreshing the relevant
  map. The rover is in `src/36-rover.js`.
- `src/30-promenade.js` and `src/32-fittings.js` build the hall,
  station, glazed links and furnishings. `src/41-routes.js` builds
  the tower, ramp and airlock. `src/42-garden.js` builds the glasshouse,
  both links and the water gallery. North is −Z.
- `src/31-railway.js` runs the timetable, indicators, platform
  connections and moving shadows. `src/31-trains.js` builds each car
  around its own centre so it can disappear into a tunnel while the
  next car is still in view. Keep the two platform doors aligned
  with the car centres when changing the stopping point.
- Watch the plant by the Arrivals window with `?leaves=1` or see
  the same view at rest with `?leaves=still`. A light draught flexes
  the tips, with the longer leaves responding more slowly.
  Reduced motion keeps the leaves still.
- The woman at Information reads the departures on the green screen,
  shifts her weight and takes an occasional sip. The keyboard in
  `src/33-terminal.js` is within reach. She has a cup in hand and
  isn't typing. `src/38-information.js` moves the figure from
  `src/37-travellers.js` on the device clock. Her hips and knees
  move while her boots and collision circle stay put. Reduced
  motion keeps her still. Open `?desk=1` for the whole figure or
  `?desk=2` for the keyboard. Each reload starts just before the
  sip. In a free-camera shot, try `t` of 2.5, 4.5, 10
  and 20 seconds for the downward glance, sip, hall and window.
- The second traveller takes his tea to the greenhouse, the station
  overlook and Information. He pauses by the west door, looks along
  the train or stops for a chat. She turns away from the screen to
  acknowledge him. Open `?stride=garden`, `?stride=station` or
  `?stride=arrivals` to see the last six seconds of his approach
  and the stop. Reload to replay. Ordinary visits use the device
  clock and a shared sequence of journeys with pauses of 24–78 seconds.
  The order and length of visits vary independently of the visitor.
  The six routes in `src/39-itinerary.js` round the corners before
  placing his feet. The walking tests follow those same marks.
- The original gait study in `src/39-stroll.js` is still available
  along the promenade windows. The first walk looked stiff and
  wide-legged. Along the straight he now takes steps of up to
  80 cm. The 80% timing pass stretches the original 1.08 s
  step to 1.35 s and keeps the same lift, giving him about 0.55 s
  clear of the deck. His last two bounds get progressively smaller
  as he turns to the glass. His weight settles over the planted
  boot and his free arm comes to rest a little later. Try
  `?stride=side` for the crossing, `?stride=slow` for 40% speed
  or `?stride=front` for the approach and turn. `?stride=stop`
  starts just before he slows down. Reload to replay.
  For free-camera shots set `stride` in the test's `cfg` to the
  desired preview name. Use `side` and `t` from 1 to 3.7 for a stride
  or `stop` and `t` from 1.8 to 7.7 for the stop.
  With reduced motion he stays by the north end of the walk.
  Like live visitors he can be walked through. His old fixed
  collision circle is gone. The robot stays put.
- The six colours on the joining panel each pick a visitor with a
  distinct build, face and hairstyle. Indoors they wear that colour
  as a jumpsuit with contrasting trim. They share the Arrivals figures'
  joints and the tea drinker's stride, with both hands free. Faster
  visitors spend more of the stride airborne. Outside they keep their
  build and wear the colour on the neck, sleeves, legs and pack of
  their white pressure suit. The suit has a wider stance and swings
  its arms out to clear the pack. Its boots follow the same timing
  through the airlock change. Watchers see the anonymous colours the
  server assigns them. See `src/79-cast.js`, `src/79-suits.js` and
  `src/80-visitors.js`.
- The view follows the build other people see. Violet sees from
  about 1.52 m and Amber from 1.69 m. The head scales more gently
  than the body. Use the resting pose so the camera stays steady
  through the figure's breathing and stride. The view eases to the
  visor when the suit goes on, even if the visitor stands still.
  A watcher starts at the middle build's eye height. The two-browser
  check in `test/eyes.cjs` puts Violet and Amber two metres apart
  across the conversation pit and on the surface.
- Use `?avatars=1` for the temporary solo viewer. Pick a colour and
  switch between Interior and Surface. Each setting starts with its
  usual outfit. Suit swaps outfits without moving the camera to the
  other location. Drag to turn, or use Turn for a slow rotation.
  Front resets the angle. Close-up shows the face or helmet.
  Walk previews the promenade pace in either outfit, unless reduced
  motion is enabled. The viewer stays out of the live session
  and leaves the saved colour alone. The × returns to Arrivals.
- The surface is level within a 75 m radius except for the underpass. The concourse is at
  +4 m and the lounge at +15 m except for the pit. The stair uses a sloping floor for
  each turn. The optional sixth Places field limits the height when
  picking a floor. **Airlock** and **Under the tube** both use it.
  `test/walk.json` includes continuous walks up and down the stair and
  ramp, through arrivals and round the outside of the district.
- Chat, presence, portals, voice and walking use the existing shared
  libraries. [Visitor voice](#visitor-voice-trial) has a 12 m radius.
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

  and copied here. The picture still shows the Concourse. The
  [portal](../README.md#portals) now takes visitors to the Vaporum
  door in the Interstice. The picture does not update automatically.

## Reviewing changes

Start a solo review by appending one of these queries to the preview
address. The arrows move between stops. Tap the caption to restore the
framing and replay the action. Copy the address or reload to return
to that stop. Walking away does not change the bookmark. The cross
leaves the carousel. Use the ordinary address for a shared visit.

| Start | What to compare |
| --- | --- |
| [Arrivals](#arrivals-hall) `?survey=hall` | Directory, chart, videophone and the view from the entrance |
| [Shops](#ticket-office) `?survey=shopfronts` | Travel tickets, coffee, news and the model kits |
| [Station](#platform-02) `?survey=platform` | Indicator, cutaway and docking sleeves |
| [City services](#city-services-map) `?survey=citymap` | Railway map above the orange seats. Add `&stop=southbound` for the nursery notice |
| [Signs and news](#city-services-and-the-local-paper) `?survey=localpaper` | Station guide, departures and three district stories |
| [Goods in](#goods-in) `?survey=freight` | From the road to the parcel counter |
| [Water gallery](#water-reclamation-gallery) `?survey=circuit` | Treatment plant and flow instruments |
| [Garden](#the-glasshouse--scale-study) `?survey=collection` | The path round the tree, the pool and the two quiet tables |
| [Garden details](#the-glasshouse--scale-study) | `?survey=holly`, `?survey=japan`, `?survey=koi` and `?survey=fronds` |
| [Artemis](#artemis-lounge--first-walkable-study) `?artemis=bar` | The bar, pit and window circuit |
| [Telescope](#light-and-sky) `?survey=telescope` | Earth through the eyepiece and the roof |
| [Landscape](LUNAR-LANDSCAPE.md) `?survey=window` | The same district from indoors, outside and above the rim |
| [South Ridge](#south-ridge-skyline) `?survey=city` | The station, three groups of flats and two rocky spurs |
| [Station Square](#south-ridge-station-square) `?survey=square` | The clock, open house, lemon trees, school drawings and view back |
| [Mare Central](#mare-central-skyline) `?survey=central` | The towers from the north windows and the crater floor |
| [East Works](#east-works-skyline) `?survey=eastworks` | The foundry above the ridge and the assembly halls behind the garden crane |
| [Railway](#mare-vaporum-railway) `?survey=railway` | Replay a service or use `?survey=rail` for the current train |
| [Flights](LUNAR-LANDSCAPE.md#lunar-ferries) `?survey=clarke-out` | Follow a departure, then compare the four routes |
| [Western plain](LUNAR-LANDSCAPE.md#the-western-field) `?survey=tanker` | Follow the tanker between both machines |
| [Crane](LUNAR-LANDSCAPE.md#garden-crane) `?survey=lift` | Replay the trial fit without waiting ten minutes |
| [Recorder](#west-plain-seismology) `?survey=rumble` | The freight passing, then the pen on the same pass |
| [Glazing dock](#glazing-dock) `?survey=inspection` | The lift, travelling rail and crew at the window |

The [airlock](#airlock-01) uses separate timed links, including
`?lock=out` and `?lock=in`. For actual conversation use a shared visit
and [two signed-in devices](VOICE-LISTENING.md).

Keep the entry query when sharing a stop within a carousel. For
example, `?survey=tanker&stop=crossing` follows the tanker across
the plain. The older `?survey=crossing` goes under the railway.
The same distinction lets `?survey=collection&stop=bench` show the
east garden window and `?survey=models&stop=bench` show the model kit.

For a matching shot, use `address` to open the real carousel URL and
name the stop in the shot. Use `{"reload":true}` in `eval` or `after`
to exercise reload. Older `cfg` shortcuts bypass URL selection. Leave the bar visible when checking portrait framing.
This example uses the gondola's replay clock. `elapsed` adds seconds
from the chosen stop. For a walking, Places or free-camera shot,
`t` sets the absolute page clock. Check the relevant animation when
comparing times. Some machinery, including the tanker, uses the page
clock directly under test and a separate offset in the live carousel.

```
npm run shot -- '{"w":390,"h":780,"address":"?survey=inspection","shots":[{"survey":"hoist","elapsed":9,"ui":1,"out":"shots/hoist-phone.jpg"}]}'
```

Run the walk checks and compare the same view at each stage. The
first render includes the cost of the static shadow map. Use the
second render to see what the camera draws on subsequent frames.

```
npm run test:walk
npm run shot -- '{"w":900,"h":580,"cfg":{"manual":true,"server":null},"shots":[{"place":0,"ui":0,"out":"shots/first.jpg"},{"place":0,"ui":0,"out":"shots/second.jpg"}]}'
```

Headless Chromium can check layout and touch controls. Judge motion
and lighting on the phone itself before committing to the technique.

Giles checked the view across the wider crater from the west plain
(`?survey=west`) on his phone. Motion stayed smooth even as a train
passed. He repeated the check on 2 January 2027 with all three
skylines and the railway map in place and found it very smooth.

At 900 × 580 with the UI hidden and the camera at (0, 1.68, 6)
facing north, the courtyard drew 324 triangles in 20 calls. Study
01 drew 287,078 triangles in 78 calls on the first frame and
192,298 in 67 calls on the second. The one-off shadow pass accounts
for the difference. No sound adds a request at startup.

The gallery view in `test/railway.json` at 840 × 470, after the
first frame, drew 142,687 triangles in 44 calls with the original
parked train. With the South Ridge local at the platform it draws
189,671 in 72 calls. Both counts include the rest of the scene
visible from the gallery.
