// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.

// Each spot gives the actual feet we expect in the two browsers. Select a
// floor just above those feet so we can stand underneath a deck as well.
function pair(name, speakerAt, listenerAt, hears, yaw = 0) {
  const spot = ([x, y, z]) => ({ walk: [x, z], under: y + 1 });
  return { name, speaker: spot(speakerAt), listener: { ...spot(listenerAt), yaw },
    speakerAt, listenerAt, metres: Math.hypot(...speakerAt.map((v, i) => v - listenerAt[i])), hears };
}
const deck = [-8, 4, -14], below = [-8, 0, -14];
const ramp = [-15, 1, -8], insideSill = [-15, 0, -11.87];
const west = [-17, 0, -14], east = [-13, 0, -14], outside = [-9, 0, -14];
const radio = { level: .6, gain: 1, direct: .6, side: 0, stereo: 0, reverb: 0, highpassHz: 300, lowpassHz: 3400 };
const underGarden = [33, 0, -10];
const between = [
  pair('along promenade', [-8, 4, 6], [-8, 4, 10], 'as usual'),
  pair('down through deck', deck, below, 'nothing'),
  pair('up through deck', below, deck, 'nothing'),
  pair('under the railway', [-25, -3.3, -32], [-19, -2.64, -32], radio),
  pair('along ramp', ramp, [-15, 2.267, -4.2], 'as usual'),
  pair('into lock', ramp, insideSill, 'nothing'),
  pair('back to ramp', insideSill, ramp, 'nothing'),
  pair('together in lock', west, east, radio, 180),
  pair('out of lock', east, outside, 'nothing'),
  pair('back into lock', outside, east, 'nothing'),
  pair('radio near', underGarden, [33, 0, -6], { ...radio, distanceLevel: .762 }, 90),
  pair('radio far and turned', underGarden, [33, 0, 0], { ...radio, distanceLevel: .190 }, 270),
  // Keep the speaker talking across the edge while the server is still sending.
  pair('just inside radio range', underGarden, [33, 0, 1.9], { ...radio, distance: 11.9 }),
  pair('just outside radio range', underGarden, [33, 0, 2.1], { distance: 12.1, direct: 0 }),
];

module.exports = {
  name: 'vaporum',                                        // the page is served to the tests at https://vaporum.test/
  called: 'Vaporum Base',                                  // in the wording of checks
  flag: '__SITE_TEST__',                                    // the global the page reads its test settings from (src/00-setup.js)
  quick: {},                                                // test settings to make a heavy scene lighter; this one needs none

  // Two browsers at once: two spots a few metres apart on open floor (from the second, heading 0 looks at the first), and
  // what the third entry of the Places menu is.
  presence: { front: [-8, 6], behind: [-8, 10], third: ['promenade', [-8, 11]], phoneDensity: 2 },

  // Voice: where the one who speaks stands, where the one who listens stands (a few metres off, well within the radius in
  // place.json), and the listener at that same spot turned so the speaker is square on their right, then on their left.
  // Here the speaker is north of the listener: facing west (90) puts the north on the right, facing east (270) on the left.
  // A site that gives the sound controls a sound of its own (`background` in src/85-sound.js) adds `ownSound` here, and the
  // voice test then checks that sound under the controls too: the top of node_modules/wwwad-core/test/tools/voice.cjs says how.
  voice: { speaker: { walk: [-8, 6] }, listener: { walk: [-8, 10] }, onRight: { walk: [-8, 10], yaw: 90 }, onLeft: { walk: [-8, 10], yaw: 270 }, phoneDensity: 2,
    cfg: { ambience: true, drawIntervalMs: 2000 }, ownSound: '__dbg.ventilation()', between },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [-1.65, 22.35], named: ['artemis-lounge', [3.6, -34.05]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the Interstice', key: 'interstice', start: { walk: [-1.65, 23.3], yaw: 180 }, sign: 'To the Interstice', asks: 'concourse', back: 'interstice-door', at: [-1.65, 22.35], y: 4 },
  ],
};
