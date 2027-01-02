// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.

// Each spot gives the actual feet we expect in the two browsers. Select a
// floor just above those feet so we can stand underneath a deck as well.
function pair(name, speakerAt, listenerAt, hears, yaw = 0, lockTime) {
  const spot = ([x, y, z]) => ({ walk: [x, z], under: y + 1, lockTime });
  return { name, speaker: spot(speakerAt), listener: { ...spot(listenerAt), yaw },
    speakerAt, listenerAt, metres: Math.hypot(...speakerAt.map((v, i) => v - listenerAt[i])), hears };
}
const deck = [-8, 4, -14], below = [-8, 0, -14];
const ramp = [-15, 1, -8], insideSill = [-15, 0, -11.87];
const west = [-17, 0, -14], east = [-13, 0, -14], outside = [-9, 0, -14];
const radio = { level: .6, gain: 1, direct: .6, side: 0, stereo: 0, reverb: 0, highpassHz: 300, lowpassHz: 3400 };
// Stand just outside the foundation and walk south across the road.
const underGarden = [33, 0, 1];
const between = [
  pair('along promenade', [-8, 4, 6], [-8, 4, 10], 'as usual'),
  pair('down through deck', deck, below, 'nothing'),
  pair('up through deck', below, deck, 'nothing'),
  pair('under the railway', [-25, -3.3, -32], [-19, -2.64, -32], radio),
  pair('along ramp', ramp, [-15, 2.267, -4.2], 'as usual'),
  // Hold the clock while core measures. Use identical spots on either
  // side of each change so a jump can't account for the difference.
  pair('ramp to lock, shut', ramp, insideSill, 'nothing', 0, 60),
  pair('ramp to lock, opening', ramp, insideSill, 'as usual', 0, 60.1),
  pair('lock to ramp, open', insideSill, ramp, 'as usual', 0, 75),
  pair('lock to ramp, shut', insideSill, ramp, 'nothing', 0, 90),
  pair('pumping down, before helmets', west, east, 'as usual', 180, 104.9),
  pair('pumping down, helmets on', west, east, radio, 180, 105),
  pair('lock to surface, shut', east, outside, 'nothing', 0, 0),
  pair('lock to surface, opening', east, outside, radio, 0, .1),
  pair('surface to lock, open', outside, east, radio, 0, 15),
  pair('surface to lock, shut', outside, east, 'nothing', 0, 30),
  pair('refilling, still suited', west, east, radio, 180, 44.9),
  pair('refilling, helmets off', west, east, 'as usual', 180, 45),
  pair('base to surface, outer open', deck, below, 'nothing', 0, 15),
  pair('surface to base, inner open', below, deck, 'nothing', 0, 75),
  pair('radio near', underGarden, [33, 0, 5], { ...radio, distanceLevel: .762 }, 90),
  pair('radio far and turned', underGarden, [33, 0, 11], { ...radio, distanceLevel: .190 }, 270),
  // Keep the speaker talking across the edge while the server is still sending.
  pair('just inside radio range', underGarden, [33, 0, 12.9], { ...radio, distance: 11.9 }),
  pair('just outside radio range', underGarden, [33, 0, 13.1], { distance: 12.1, direct: 0 }),
];

module.exports = {
  name: 'vaporum',                                        // the page is served to the tests at https://vaporum.test/
  called: 'Vaporum Base',                                  // in the wording of checks
  flag: '__SITE_TEST__',                                    // the global the page reads its test settings from (src/00-setup.js)
  quick: {},                                                // test settings to make a heavy scene lighter; this one needs none

  // Two browsers at once: two spots a few metres apart on open floor (from the second, heading 0 looks at the first), and
  // what the third entry of the Places menu is.
  presence: { front: [-8, 6], behind: [-8, 10], third: ['Station', [-20.95, 10.9]], phoneDensity: 2,
    cfg: { drawIntervalMs: 2000 } },

  // Voice: where the one who speaks stands, where the one who listens stands (a few metres off, well within the radius in
  // place.json), and the listener at that same spot turned so the speaker is square on their right, then on their left.
  // Here the speaker is north of the listener: facing west (90) puts the north on the right, facing east (270) on the left.
  // A site that gives the sound controls a sound of its own (`background` in src/85-sound.js) adds `ownSound` here, and the
  // voice test then checks that sound under the controls too: the top of node_modules/wwwad-core/test/tools/voice.cjs says how.
  voice: { speaker: { walk: [-8, 6] }, listener: { walk: [-8, 10] }, onRight: { walk: [-8, 10], yaw: 90 }, onLeft: { walk: [-8, 10], yaw: 270 }, phoneDensity: 2,
    cfg: { ambience: true, drawIntervalMs: 2000 }, ownSound: '__dbg.ventilation()', between },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [-1.65, 22.35], named: ['south-ridge-station-square', [-15.6, 342.13]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the Interstice', key: 'interstice', start: { walk: [-1.65, 23.3], yaw: 180 }, sign: 'To the Interstice', asks: 'vaporum-door', back: 'interstice-door', at: [-1.65, 22.35], y: 4 },
  ],
};
