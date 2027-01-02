// ===========================================================================
// Walking, and the frame loop. The body, the keys, mouse and touch, and the
// controls round the view (Places, Full screen, the hint, the joystick) are
// the shared library wwwad-walk. This file tells it about the district,
// draws each frame, and starts everything.
// ===========================================================================

// --- places -------------------------------------------------------------------------
// Where a visitor can be put: by the Places menu, by a link from another site, and when they first arrive (the first one).
// Each is: name, x, z, heading in degrees (0 = north, 90 = west, 180 = south, 270 = east), pitch, and an optional height limit when selecting a floor.
// place.json must list the same spots under the same names: the server lets a visitor jump only to those.
const squareArrival = ['South Ridge · Station Square', -15.6, 342.13, 56, 13];
const PLACES = [
  ['Arrivals', -1.65, 22.35, 285, -3],
  ['Window', 6.55, 21.94, 280, -6],
  ['Promenade', -8, 11, 0, 0],
  ['Concourse', 1.4, 20.3, 65, 0],
  ['Station', -20.95, 10.9, 44, -15],
  ['Garden', 18, -6.1, 310, 15],
  ['Airlock', -15, -14, 270, 0, 1],
  ['Lunar surface', 55, 9, 46, 17],
  ['Under the tube', -8, -14, 270, 0, 1],
  ['Artemis Lounge', 3.6, -34.05, 59, -7],
  ['North windows', -8, -54.85, 0, -5],
  ['Earth', -7.65, -27.64, 163, 76],
  ['Interstice door', -1.65, 22.35, 285, -3],
  squareArrival,
];
// Keep the gate discoverable on foot and older bookmarks working without
// offering several jumps into the same room.
const OFF_MENU = ['Interstice door', 'Window', 'Concourse', 'Under the tube', 'North windows'];

// Places and Full screen are buttons of words in src/page.html. Here each is given its picture, and its words become its name
// for a screen reader (wwwad-core's wwwad-icons.js). What they do is the walking library's.
wwwadIcon($('placesBtn'), 'places'); wwwadIcon($('fsBtn'), 'fullscreen');

const walker = wwwadWalk({
  view: canvas, camera, colliders, floors, reduced: REDUCED, test: !!TEST,
  body: { radius: 0.38, step: 0.5, drop: 0.95, eye: standingEyes() }, speed: { walk: 2.7, run: 5.6 },       // run must not be more than max_speed in place.json
  start: { x: PLACES[0][1], z: PLACES[0][2], yaw: PLACES[0][3] * PI / 180 },       // where the body is before anyone has entered: the first place (whose heading is in degrees; this one is in radians)
  ground: (x, z, y) => groundAt(x, z, y),
  places: PLACES, offMenu: OFF_MENU,
  alsoButtons: [$('original'), $('painted')],
  elements: { placesBtn: $('placesBtn'), places: $('places'), fsBtn: $('fsBtn'), hint: $('hint'), fade: $('fade'), joy: $('joy'), knob: $('knob') },
  canChat: () => net.present, openChat: () => net.chat.open(),
  onPlace() { stopFollowing(); leaveScope(); standAside(); net.enter(); },
});
const { P, keys, placeAt, resolve, goTo, closePlaces } = walker;

// --- frame loop ------------------------------------------------------------------------
let lastT = 0, clock = 0, lastDraw = -Infinity;
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect >= 1.2 ? 62 : clamp(2 * Math.atan(Math.tan(27.5 * PI / 180) / camera.aspect) * 180 / PI, 60, 84);       // keep the width of view on a tall phone
  if(earthStudy)fitEarth();
  camera.updateProjectionMatrix();
}
function update(dt) {
  clock += dt;
  for (const fn of animated) fn(clock, dt);
  if (walker.mode !== 'walk') return;
  if(net.drawnAs && viewingInSuit!==needsSuit(P.x,P.gy,P.z)) visitorEyes(net.drawnAs);
  walker.step(dt);                                         // move the body, and put the camera in its head
  if(followFlight)trackFerry();
  scopeFrame();
  updateAmbience();
  net.frame(dt);                                           // tell the server where we are; ease the others to where they are; place their names
  portalFrame();
}
function frame(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t;
  update(dt);
  // Two software renderers can starve the voice test. Keep simulation
  // running every frame. Explicit test views still draw immediately.
  if (!TEST?.drawIntervalMs || t - lastDraw >= TEST.drawIntervalMs) {
    renderStudy();
    lastDraw = t;
  }
  requestAnimationFrame(frame);
}

// --- starting ------------------------------------------------------------------------------
async function main() {
  window.__boot('three.js loaded, WebGL context ok');
  if (TEST) $('boot').style.transition = 'none';             // so that a test's picture, taken at once, does not catch the log fading out
  const pause = () => new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0))));       // let the log on the black screen be seen between steps
  const stage = async (label, fn) => { window.__boot(label + ' ...'); await pause(); fn(); };
  resize();
  await stage('laying the floors and raising the walls', () => buildScene());
  await stage('lighting the portal', () => buildPortal());
  await stage('making room for visitors', () => buildVisitors());
  scene.updateMatrixWorld(true);

  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  if(wardrobeView) openWardrobe();
  else {
    walker.bind(); net.bind(); bindSound(); bindTelescope();
    const arrival = wwwadArrival();                           // did the link that brought them here say where to appear, or who they are?
    walker.startPlace = Math.max(0, PLACES.findIndex((p) => wwwadSlug(p[0]) === arrival.arrive));
    net.arrive(arrival);
    walker.land(walker.startPlace); canvas.focus({ preventScroll: true });       // straight in: there is no title card and nothing to press
    if(surveyName || artemisView) openSurvey();
    else if (net.returning) { const [x, y, z, yaw] = net.returning; placeAt(x, z, yaw * 180 / PI, 0, y + 1); }       // back from signing in: put them where they stood
    else if (lockPreview && !arrival.arrive) placeAt(...lockPreview.at);
    else if (deskView && !arrival.arrive) placeAt(...deskView);
    else if (strideView && !arrival.arrive) placeAt(...strideView.at);
    else if (leafView && !arrival.arrive) placeAt(7.64,20.48,357,-5);
  }
  window.__boot('ready'); document.body.dataset.ready = '1';
  if (TEST) installDebug();
  if (!TEST || !TEST.manual) requestAnimationFrame((t) => { lastT = t; frame(t); });
  window.__ready = true;
}

// Hooks for the tests (node_modules/wwwad-core/docs/TESTING.md and node_modules/wwwad-walk/docs/TESTING.md say what they must be).
// Never set on the published page.
function installDebug() {
  window.__dbg = {
    lockAt(seconds) {
      clock=seconds;
      updateLock(clock);
      return {...lock,suitHere:needsSuit(P.x,P.gy,P.z)};
    },
    lockPhase, voiceBetween,
    sky: () => ({sun:sunlight.visible, glare:glare.visible, fraction:sunFraction, strength:glare.material.uniforms.strength.value}),
    // Sample the whole width of the garden loop. Include the maximum
    // horizontal and vertical displacement of the leaf shader.
    gardenClearance(name,height) {
      const {position:p,sway,spray}=scene.getObjectByName(name).geometry.attributes;
      const curve=document.createElementNS('http://www.w3.org/2000/svg','path');
      curve.setAttribute('d',gardenPaths[0]);
      const path=[],length=curve.getTotalLength();
      for(let d=0;d<length;d+=.04)path.push(curve.getPointAtLength(d));
      for(let i=0;i<p.count;i++){
        // addCrown bends by at most .023 times the spray weight.
        const f=sway?sway.getX(i):spray?.023*spray.getX(i):0;
        if(p.getY(i)-.68*f>=height)continue;
        const x=p.getX(i),z=p.getZ(i),r=mainWidth/2+1.4*f;
        if(path.some(q=>(q.x-x)**2+(q.y-z)**2<r*r))return false;
      }
      return true;
    },
    gardenLoop(reverse) {
      const curve=document.createElementNS('http://www.w3.org/2000/svg','path');
      curve.setAttribute('d',gardenPaths[0]);
      const length=curve.getTotalLength(),n=Math.ceil(length/.5);
      const points=Array.from({length:n+1},(_,i)=>{
        const p=curve.getPointAtLength(i*length/n);
        return [32+p.x,-17+p.y];
      });
      return this.trace(reverse?points.reverse():points,4);
    },
    teaWalk(from,to) {
      const {path}=teaRoute(teaStops[from],teaStops[to]);
      return this.trace(path.map(({x,z})=>[x,z]),4);
    },
    // Test a continuous path across overlapping floors without resetting
    // to the highest floor at every waypoint.
    trace(points,under,lockTimes={}) {
      placeAt(...points[0],0,0,under);
      for (let i=1;i<points.length;i++){
        if(lockTimes[i]!==undefined) updateLock(lockTimes[i]);
        const [x,z]=points[i], count=Math.ceil(Math.hypot(x-P.x,z-P.z)/.06);
        for(let j=count;j>0;j--) walker.tryMove((x-P.x)/j,(z-P.z)/j);
        if(Math.hypot(x-P.x,z-P.z)>.1)return {stopped:i,x:P.x,z:P.z,y:P.gy};
      }
      return {stopped:null,x:P.x,z:P.z,y:P.gy};
    },
    get clock() { return clock; },
    // Place, walking and free shots take an absolute t. Survey shots use
    // their stop's own framing and event clock, with an optional elapsed.
    view(s) {
      // Hold the same door phase in both browsers for each voice case.
      TEST.lockTime = s.lockTime;
      if (s.ui !== undefined) document.body.dataset.ui = s.ui ? '1' : '0';
      const step = 0.016;
      if (s.survey) {
        // Use the phone tour's own framing and replay clock.
        TEST.visitSurvey(s.survey);
        walker.setMode('walk');
        clock+=s.elapsed??0;
        update(step);
      } else if (s.place !== undefined || s.walk) {
        const p = s.place !== undefined ? PLACES[s.place] : null;
        if (p) placeAt(p[1], p[2], s.yaw ?? p[3], s.pitch ?? p[4], p[5]);
        else placeAt(s.walk[0], s.walk[1], s.yaw ?? 0, s.pitch ?? 0, s.under);
        walker.setMode('walk');
        if (s.t !== undefined) clock = s.t - step; // update advances one frame
        update(step);
      }
      else { walker.mode = 'free'; camera.position.fromArray(s.pos); camera.lookAt(new THREE.Vector3().fromArray(s.look)); if (s.t !== undefined) clock = s.t; for (const fn of animated) fn(clock, 0); }
      if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); } else resize();
      renderStudy(!s.moving);
      const r = renderer.info.render; return { calls: r.calls, tris: r.triangles, cam: camera.position.toArray().map((v) => +v.toFixed(1)) };
    },
    walk: (from, to, speed, under) => walker.walkLine(from, to, speed, under),       // drive the real body in a straight line and report where it ends up
    P, PLACES, THREE, scene, camera, renderer, net, keys, floorAt: groundAt, portalLeaving: () => portalWays.leaving,
    get voice() { return voice; }, get sound() { return sound; },       // voice chat and the sound controls (85-sound.js), for the voice test: read when asked for, so it does not matter that they are made after these hooks, if they are
    ventilation: () => fans.source && ambience.ctx.state === 'running' ? fans.output.gain.value : 0,
    stationGains: () => stationLoops.map(loop =>
      loop.source && ambience.ctx.state === 'running' ? loop.output.gain.value : 0),
    murmur: () => murmur.source && ambience.ctx.state === 'running' ? murmur.output.gain.value : 0,
    corridor: () => corridor.source && ambience.ctx.state === 'running' ? corridor.output.gain.value : 0,
    visitors: () => [...net.visitors.values()].map((v) => ({ id: v.id, name: v.name, colour: v.colour, at: [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], target: v.person.p, shown: v.el.style.display !== 'none' })),
    drawVisitors: (list) => drawVisitors(list),              // for a picture with figures in it and no server
    // The files that arrive after the page (00-setup.js): settled when every one has come or been given up. The tools that
    // take pictures wait for this, so that a picture shows the same thing each time. It gives which came, in the order they
    // were asked for. Station sounds are only fetched when sound is enabled.
    loaded: () => Promise.all(arriving),
    portalHasPicture: () => !!portalView,
  };
}

main().catch((err) => { console.error(err); window.__fail(err && err.message ? err.message : 'WebGL error'); });
