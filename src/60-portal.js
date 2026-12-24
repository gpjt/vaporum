// ===========================================================================
// The portal: a doorway beside arrivals that leads to another site. A portal
// is a link. Walking into it takes the browser to the other site's address, as
// clicking a link would, and the Back button comes back. What happens on
// walking in is wwwad-core's (wwwad-links.js); this file draws the doorway,
// says when the visitor is near it or in it, and names where it leads.
//
// It leads to the Interstice: a tower with a doorway to every World-wide WAD
// site, so that this one portal, and a doorway there to here, join this site
// to all the others. README.md, "Portals", says how to ask for that doorway.
//
// In the doorway is a picture of the place it leads to. This page cannot draw
// another site's scene, so the picture is a file: static/pictures/
// interstice.jpg, made in that site's own repository (docs/DESIGN.md here
// says how). It is the template's one example of a static file: a picture
// served beside the page and not built into it.
//
// To add a portal: another entry in PORTALS, something drawn for it, and its
// own "near" and "through" in portalFrame. Say where "through" ends on every
// side, the far side of the doorway too: a test that only asks "have they
// come this close?" also takes whoever is walking past behind the wall. To
// have people arrive here from another site, that site's portal asks for one
// of this site's places by name: here, 'Interstice door' (see PLACES in
// 90-walk.js and place.json).
// ===========================================================================

// Where each portal leads, written here as a link's address is written in a page. A test can name other addresses (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  // key: this page's name for it. label: what the visitor is told. href: the other site. arrive: the place there to appear at
  // (one of that site's arrival points, by name). back: the place here to come back to when the visitor presses Back.
  // 'concourse' is the Interstice's first place. Once it has a doorway to your site, ask here for the place by that doorway instead.
  { key: 'interstice', label: 'the Interstice', href: PORTAL_HREF.interstice || 'https://interstice.gpjt.dev/', arrive: 'concourse', back: 'Interstice door' },
];
const PORTAL_AT = { x: -1.65, z: 26.48, w: 1.8, h: 2.4 };
const PORTAL_RIM = 0.1;                                    // how much of the light shows round the picture in it. The picture is made to fit: 1.6 m by 2.2 m, so 320 by 440
let portalView = null;                                     // the picture in the doorway, once it has come

function buildPortal() {
  const { x, z, w, h } = PORTAL_AT;
  // Face north from the south wall, clear of the main east-west aisle.
  barrier(x,z+.17,w+.32,.36,4,6.6);
  box(ink,x,5.28,z+.17,w+.32,2.56,.36);
  for(const s of [-1,1])box(sand,x+s*(w/2+.075),5.28,z,.15,2.56,.14,1);
  legend('Interstice','RETURN GATE',x,6.79,z,PI,2.03);
  flush(false);
  const glow = new THREE.MeshBasicMaterial({ color: 0xff4fa3 });
  const glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow);
  glowPlane.rotation.y = PI; glowPlane.position.set(x,4+h/2,z-.025);
  scene.add(glowPlane);
  // It moves between two colours, slowly, so that it reads as a way out and not as paint. Still, for those who ask for less motion.
  const a = new THREE.Color(0xff4fa3), b = new THREE.Color(0x4fd8ff);
  if (!REDUCED) animated.push((t) => glow.color.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(t * 1.3)));
  // The view through it: the picture, a little smaller than the doorway and just in front of the light, which is left
  // showing as a rim round it. Until the picture has come the doorway is the sheet of light alone, and it stays so if the
  // picture never comes. The picture is as it is: not lit, and not tinted by the light behind it.
  picture('interstice.jpg').then((texture) => {
    const view = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * PORTAL_RIM, h - 2 * PORTAL_RIM), new THREE.MeshBasicMaterial({ map: texture }));
    view.rotation.y = PI; view.position.set(x,4+h/2,z-.036);
    scene.add(view); portalView = view;
  }, () => {});
}

// Called every frame while walking: say where the portal leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  const { x, z, w } = PORTAL_AT, out = z-P.z;
  const facingIt = Math.cos(P.yaw) < -0.65;
  const inFront = P.gy === 4 && out >= 0;
  let near = null, through = null;
  if (inFront && out < 4 && Math.abs(P.x - x) < 1.5 + out * 0.5 && facingIt) near = PORTALS[0];
  if (inFront && facingIt && out < 0.65 && Math.abs(P.x - x) < w / 2) through = PORTALS[0];
  portalWays.frame(near, through);
}

// What wwwad-core needs from this site to work its portals.
const portalWays = wwwadPortals({
  sign: $('door'),
  identity: () => net.identity(),                          // who the visitor is, to hand on to the next site
  onStep(portal, url) { if (TEST) window.__dbg.portalTaken = url.href; return !(TEST && !TEST.portals); },       // under test, only leave when the test asks for it
  onLeave() { $('fade').classList.add('on'); net.leave(); },
  onReturn(portal) { $('fade').classList.remove('on'); goTo(PLACES.findIndex((p) => p[0] === portal.back)); },      // they pressed Back at the other site
});
