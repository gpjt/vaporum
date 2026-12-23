// ===========================================================================
// Builders: the few shapes the courtyard is made of. Each draws something and,
// where it should, tells the walking library about it. That library
// (wwwad-walk) knows nothing of what is drawn: it is given two lists.
//
//   colliders   what cannot be walked through: boxes and round posts.
//   floors      what can be stood on: rectangles, flat or sloping.
//
// A visitor stands on the highest floor under them that is within a step up
// (0.5 m) of where they are, will not step off a drop of more than 0.95 m, and
// is pushed out of any collider that overlaps their height. So a thing is
// solid only if it is in `colliders`, and can be stood on only if it is in
// `floors`. Drawing it does neither.
// ===========================================================================

const colliders = [];          // boxes { x0, x1, z0, z1, y0, y1 } and posts { cx, cz, r, y0, y1 }
const floors = [];             // { x0, x1, z0, z1, y } where y is a height, or a function (x, z) => height for a slope

// One material a colour, shared by everything of that colour. No textures: a surface is its colour and the light on it.
const materials = new Map();
function paint(colour) {
  if (!materials.has(colour)) materials.set(colour, new THREE.MeshLambertMaterial({ color: colour }));
  return materials.get(colour);
}

// A box of one colour, from corner to corner. Solid unless told otherwise: { solid: false } draws it and nothing more.
function block(colour, x0, x1, y0, y1, z0, z1, o = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), paint(colour));
  mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  scene.add(mesh);
  // The collider stops a little short of the top, so that someone standing on top of the block is not pushed off it.
  if (o.solid !== false) colliders.push({ x0, x1, z0, z1, y0, y1: y1 - 0.05 });
  return mesh;
}

// Say that a rectangle at height y can be stood on. It draws nothing: draw what is there with block().
function standOn(x0, x1, z0, z1, y) {
  floors.push({ x0, x1, z0, z1, y });
}

// A round post of one colour, solid.
function post(colour, cx, cz, r, y0, y1) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 24), paint(colour));
  mesh.position.set(cx, (y0 + y1) / 2, cz);
  scene.add(mesh);
  colliders.push({ cx, cz, r, y0, y1 });
  return mesh;
}

// A flight of n steps filling the rectangle x0..x1, z0..z1, rising from yLow to yHigh toward `rising`: 'north' (-Z), 'south' (+Z),
// 'east' (+X) or 'west' (-X). What is drawn is n separate steps. What is walked on is one slope over them: a body that climbed
// real steps would jolt at each one. Nothing here is solid, and the only floor added is the slope: the courtyard's own flight
// (40-scene.js) shows how the sides are closed, and how the ground beneath is left out so that nobody walks in under it.
function steps(colour, x0, x1, z0, z1, yLow, yHigh, n, rising = 'north') {
  if (!['north', 'south', 'east', 'west'].includes(rising)) throw new Error("steps: rising is 'north', 'south', 'east' or 'west', not " + rising);
  const alongX = rising === 'east' || rising === 'west';       // the axis the flight runs along
  const up = rising === 'south' || rising === 'east';          // whether it rises as that axis grows
  const a0 = alongX ? x0 : z0, a1 = alongX ? x1 : z1, tread = (a1 - a0) / n, rise = (yHigh - yLow) / n;
  for (let i = 0; i < n; i++) {                                // step i, counted from the bottom
    const lo = up ? a0 + i * tread : a1 - (i + 1) * tread, hi = up ? a0 + (i + 1) * tread : a1 - i * tread;
    if (alongX) block(colour, lo, hi, yLow - 0.2, yLow + (i + 1) * rise, z0, z1, { solid: false });
    else block(colour, x0, x1, yLow - 0.2, yLow + (i + 1) * rise, lo, hi, { solid: false });
  }
  const along = (x, z) => { const a = alongX ? x : z; return clamp((up ? a - a0 : a1 - a) / (a1 - a0), 0, 1); };       // 0 at the foot, 1 at the head
  floors.push({ x0, x1, z0, z1, y: (x, z) => yLow + (yHigh - yLow) * along(x, z) });
}
