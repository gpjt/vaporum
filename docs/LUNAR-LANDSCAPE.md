# Over the rim at Vaporum

The first clue is in Arrivals. Above the rover, a crane and the roof of
another garden just clear the skyline. Upstairs in the Artemis Lounge
you can see the row of supports and the next length of pressure tube
hanging from the hook.

## Walk round it

Open the site with `?survey=window`. The arrows move between twelve
spots. Walk or look around, then tap **Before** and **After** to swap
the landscape without moving. Tap the name to return to the original
view, or **×** for the ordinary site. These are local camera stops in
a solo preview. The Places menu and the server's arrivals are unchanged.

| Start at | Look for |
| --- | --- |
| `window`, `road` | How the same east wall reads through glass and in the open |
| `rim`, `dust`, `shade` | Broken shelves, small impacts and the colour of the shadowed wall |
| `ferry`, `rail`, `solar` | The boarding bridge, the passenger tube back to the station, the tank train and the field north of the tower |
| `power` | The open centre of the fusion station and a service cart beside its door |
| `crane`, `town`, `works` | The new garden, housing south of the line, the harvesting machines and the separation plant |

Use the name as the query value, for instance `?survey=ferry`. For a
second look at the old scene alone, use `?moon=before`. The baseline
is `400ab3f`. The ordinary page builds only the new scenery.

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
district has a graded floor and excavated faces. The distant hills are
compressed to fit the camera's 200 m range.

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

All the geometry and surface marks are generated here. No reference
photographs, scans or paintings ship with the page.

## Checks and costs

```
npm run shot -- landscape.json
npm run test:walk
npm run test:page
```

The landscape spec checks the floors at all twelve stops, the switch,
and rays against the actual inner wall. It samples the upper edges of
the solar field from 36 points around the floor and four indoor spots,
and the lower edges from the north windows. Inspect the three pictures
in `shots/landscape-*.jpg` for the glazing and the rest of the view.

These are 720 × 420 Chromium renders, in order, with the old and new
landscapes loaded separately. The first shot includes the local shadow
pass. Each cell gives draw calls and triangles.

| View | Before | After |
| --- | ---: | ---: |
| East wall from (32, 1.68, 6) | 15 / 170,182 | 39 / 173,180 |
| Arrivals window | 30 / 136,214 | 42 / 143,918 |
| North windows | 22 / 68,700 | 33 / 68,561 |
| Artemis Lounge arrival | 144 / 298,880 | 161 / 316,591 |

The crater wall and highlands each share vertex data across eight
sectors. The camera can skip whole sectors. Small impacts on the
walkable ground are just surface relief. The walking plane stays at
zero and the usable radius stays 42 m.

The counts omit a one-time render during construction. `mareShadows`
draws the terrain and distant districts into a 1536 × 576 depth map
along the same sunlight as the detailed local shadows. It runs before
the walkable buildings are added. The other new texture is a 1024 × 1024
sheet of dust marks, sampled at two scales in world coordinates. Both
cost GPU memory. The comparison also keeps both landscapes in memory.
Judge frame rate on a phone at the plain address.

After review, retire `src/35-survey.js`, the survey UI and start-up
hooks, the old crater and skyline in `src/35-mare.js` and the shader's
`showMare` switch together. Keep the solar sightline checks and remove
the comparison-specific checks from the spec.
