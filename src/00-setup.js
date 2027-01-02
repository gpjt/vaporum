import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Vaporum Base. Units are metres. +Y is up, north is -Z, east is +X.
//
// This file: the things every other file uses. The files are joined end to
// end by build.mjs, in the order of their names, so they share one scope.
// ---------------------------------------------------------------------------

const TEST = window.__SITE_TEST__ || null;           // set only by the tests (test/site.cjs names this flag); a published page never has it
const canvas = document.getElementById('view');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const PI = Math.PI, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// --- renderer, scene, camera ----------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(TEST ? 1 : Math.min(window.devicePixelRatio || 1, 1.65));       // limit fill cost on high density displays

const SKY = 0x090816;
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);

// Enough for the western field from the east rim. South Ridge needs a
// longer view across the crater to Mare Central (see 35-square.js).
const craterRange=600;
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, craterRange);
camera.rotation.order = 'YXZ';                       // turn, then tilt: what a head does. The walking library expects it.

// The low sun and the landscape are fixed. Reuse the first shadow map
// throughout the walk. The cool fill keeps shaded regolith legible.
scene.add(new THREE.HemisphereLight(0x9eb7ed, 0xab8988, 1.24));
const sun = new THREE.DirectionalLight(0xffeed3, 5.3);
sun.position.set(-98.30, 25.51, 68.83); sun.target.position.set(0,0,0); scene.add(sun.target);
sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-101,right:101,top:42,bottom:-26,near:16,far:235});
sun.shadow.radius=1.2; sun.shadow.normalBias=.027; sun.shadow.bias=-.00014;
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate=false; renderer.shadowMap.needsUpdate=true;
scene.add(sun);

const animated = [];                                 // functions run every frame: (seconds since the page opened, seconds since the last frame)

// --- pictures --------------------------------------------------------------------
// A picture is a file beside the page, in static/pictures (place.json lists that folder as "pictures", and docs in
// wwwad-core, docs/STATIC.md, say how files like it are served). It is asked for after the page has started and arrives
// when it arrives, or never: on a poor connection, or if whoever set the site up left the files out. So whatever uses one
// must be drawn first without it, and must be all right left like that.
//   picture('interstice.jpg').then((texture) => { ...use it... }, () => { ...it never came: nothing to do... });
const arriving = [];                                 // one promise a file, settled when it has come or been given up: the tests wait for these
function picture(file) {
  // The file's address, from the name place.json gives its folder. A name that is not listed there stops the page here, with
  // a message that says so: that is a mistake in the code, to be seen at once, and not a file that failed to arrive.
  const address = wwwadStatic('pictures', file);
  const loading = new Promise((came, lost) => new THREE.TextureLoader().load(address, came, undefined, lost));
  arriving.push(loading.then(() => true, () => false));
  return loading.then((texture) => { texture.colorSpace = THREE.SRGBColorSpace; return texture; });       // its colours are as a screen shows them, like the colours in 40-scene.js
}
