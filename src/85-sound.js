// ===========================================================================
// Voice chat, and the sound controls at the top of the page. Both are
// wwwad-core's shared code: wwwad-voice.js works the microphone and plays
// the people nearby, and wwwad-sound.js is the loudspeaker, the microphone
// button and the menu a visitor works them with. This file tells them about
// this place. AGENTS.md, "Voice", says what may be changed here and what may
// not; node_modules/wwwad-core/docs/VOICE.md is the guide.
//
// A visitor who has joined in hears the others who have, each quieter with
// distance and from the side they are on, and can speak to them. Nobody else
// hears or is heard over voice chat. The station sounds are for everyone.
// ===========================================================================

// How this place sounds and how loud people's voices are in it: the owner's numbers, set by ear, and nobody else's. The
// owner moves the sliders in the sound menu while someone talks to them, opens "Advanced", presses "Copy settings as JSON"
// and gives you what it copied. Put that here whole, in place of the {}. The voice code takes its own numbers from it
// (`tune`: the reverb, and how much the far ear hears of someone to one side) and the sound controls take theirs (`mix`:
// voicesPercent, and backgroundPercent if the place has a sound of its own). Empty, the shared code's own numbers are
// used, which suit a small open space, with voices at full. Afterwards the owner presses two buttons in their own browser,
// which still remembers their sliders: "Reset the mix", or they hear the mix twice over, their own on top of the site's;
// and "Reset advanced", so that their browser follows the site's numbers from now on.
//   const SOUND_SETTINGS = {"voicesPercent":65,"farEar":0.3,"farDelay":true,"farDelayMs":1,"reverb":0.15,"reverbSeconds":1.1,"reverbBright":2200,"reverbDelayMs":15,"reverbFar":0.25};
const SOUND_SETTINGS = {};

let voice = null;                                          // voice chat, once the page has a connection to ask
let sound = null;                                          // the sound controls
const voiceRight = new THREE.Vector3();

// One continuous loop of the recirculation fans. The hall opens onto the
// promenade at z=13. The upper floors and the surface overlap in plan.
function ventilationLevel(air) {
  const {x, gy, z} = P;
  const arrivals = .20, promenade = .17, greenhouse = .155, lounge = .145;
  if (gy < 4) return promenade * air;
  // The sunken seats and three steps share the lounge mix.
  if (onLoungeDeck(x,gy,z)) return lounge;
  const hall = clamp((z - 7) / 6, 0, 1);
  const garden = clamp((x + 5) / 10, 0, 1) * clamp((9 - z) / 6, 0, 1);
  const tower = clamp((gy - 4) / 11, 0, 1);
  return promenade + (arrivals - promenade) * hall
    + (greenhouse - promenade) * garden + (lounge - promenade) * tower;
}

// The trial mix Giles chose now corresponds to 100% on the sliders.
// These trims are independent of the shared Station sounds volume.
const baseMix = { fanMix: .4375, talkMix: .3575, radioMix: .255, breathMix: .054, suitMix: .045 };
const trim = { fanMix: 1, talkMix: 1, radioMix: 1, breathMix: 1, suitMix: 1 };
const fans = { file: 'life-support.wav', mix: 'fanMix' };
const murmur = { file: 'concourse.mp3' };
const corridor = { file: 'promenade.mp3' };
const platformTalk = { file: 'station.mp3' };
const gardenTalk = { file: 'garden.mp3' };
const waterTalk = { file: 'gallery.mp3' };
const loungeTalk = { file: 'lounge.mp3' };
const rampTalk = { file: 'airlock.mp3' };
const conversations = [murmur, corridor, platformTalk, gardenTalk, waterTalk, loungeTalk, rampTalk];
const soundQuery = new URLSearchParams(location.search);
const soundPreview = soundQuery.get('sound');

// Visitor speech only. This changes local playback. The server still sends
// nearby voices across the hull, so the separation provides no privacy.
const silentPath = { gain: 0 };
const helmetRadio = { level: .6, stereo: 0, reverb: 0 };
// Listening comparison at the same level, independent of recorded chatter.
if (soundQuery.get('helmet') !== 'clear') {
  helmetRadio.highpassHz = 300;
  helmetRadio.lowpassHz = 3400;
}

function voiceSpace([x, y, z]) {
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return null;
  // Feet on all the decks, stairs and lounge seats are at least 4 m up.
  // Allow 10 cm for the remote figure easing towards its reported position.
  if (y >= 3.9) return 'base';
  if (inLock(x, y, z)) return Math.abs(y) < .1 ? 'lock' : null;
  if (onLockRamp(x, z)) return Math.abs(y - lockRamp.y(x, z)) < .1 ? 'base' : null;
  return Math.abs(y - surfaceHeight(x, z)) < .1 ? 'surface' : null;
}

function voiceBetween({ me, them }) {
  const here = voiceSpace(me);
  if (!here || here !== voiceSpace(them)) return silentPath;
  // For this trial the chamber has its own radio throughout the cycle.
  return here === 'base' ? null : helmetRadio;
}

// Keep both earlier listening links working. Only load the selected take.
const radioTrial = soundPreview === 'tune' ? soundQuery.get('radio') : null;
const surfaceRadio = { mix: 'radioMix', file: radioTrial === '1' ? 'radio.mp3'
  : radioTrial === '2' ? 'radio-dry.mp3' : 'radio-english.mp3' };
const breathTrial = soundPreview === 'tune' ? soundQuery.get('breath') : null;
const breathing = { mix: 'breathMix', file: breathTrial === '1' ? 'breathing.mp3'
  : breathTrial === '2' ? 'breathing-soft.mp3' : 'breathing-natural.mp3' };
const suitTrial = soundPreview === 'tune' ? soundQuery.get('suit') : null;
const suitAir = { mix: 'suitMix', file: 'suit-air.mp3' };
const hallOnly = soundPreview === 'tune-hall';
const twoRooms = soundPreview === 'tune-two';
// Listening links use the approved mix. Only open the sliders and
// apply saved trial settings when explicitly tuning the mix.
const tuning = soundQuery.get('mix') === '1' || TEST?.tune;
const stationLoops = soundPreview === '3' ? [fans] : hallOnly ? [fans, murmur]
  : twoRooms ? [fans, murmur, corridor] : [fans, ...conversations, surfaceRadio];
if (stationLoops.includes(surfaceRadio)) {
  if (breathTrial !== '0') stationLoops.push(breathing);
  // Keep the earlier breathing comparisons intact unless suit air is requested.
  if (suitTrial === '1' || (suitTrial === null && breathTrial === null)) stationLoops.push(suitAir);
}
let ambience = null;

// Allow two seconds of just the suit at the vacuum end of either
// pressure change. The ramp itself stays at full indoor pressure.
function airMix(){
  const {x,gy,z}=P;
  if(inLock(x,gy,z)) return clamp((30*lock.pressure-2)/26,0,1);
  return needsSuit(x,gy,z) ? 0 : 1;
}

// Equal-power fades along the connecting passages. Height distinguishes
// the inhabited deck from the ground underneath it and the tower above.
function roomLevels(rampLevel) {
  const { x, gy, z } = P;
  for (const loop of conversations) loop.level = 0;
  if (gy < 4) {
    rampTalk.level = .15 * rampLevel;
    return;
  }
  if (gy > 4) {
    loungeTalk.level = .22 * (onLoungeDeck(x,gy,z) ? 1 : clamp((gy - 11) / 4, 0, 1));
    return;
  }
  const side = Math.max(0, Math.abs(x + 8) - 3);
  if (hallOnly) {
    if (z >= 13 || !side) murmur.level = .25 * clamp((z - 9) / 6, 0, 1);
    return;
  }
  if (!twoRooms && z < 13 && (x > -5 || z > -20) && side) {
    if (x < -11) {
      // The short passage to the ramp and the longer one to the trains.
      const platform = z > 4 || x <= -18;
      const angle = clamp(side / (platform ? 7 : 2), 0, 1) * Math.PI / 2;
      corridor.level = .18 * Math.cos(angle);
      if (platform) platformTalk.level = .25 * Math.sin(angle);
      else rampTalk.level = .15 * Math.sin(angle);
    } else {
      const door = clamp(side / 9, 0, 1) * Math.PI / 2;
      // Follow each tube from the promenade. The south door turns
      // north at x=21, so fade around the corner but not through glass.
      const inGallery = x < 19 && z >= 2;
      const distance = inGallery ? z - 1 + (19 - x)
        : Math.abs(x - 21) <= 2 ? z - 1 : -2;
      const bridge = clamp((distance + 2) / 4, 0, 1) * Math.PI / 2;
      corridor.level = .18 * Math.cos(door);
      gardenTalk.level = .18 * Math.sin(door) * Math.cos(bridge);
      waterTalk.level = .16 * Math.sin(door) * Math.sin(bridge);
    }
    return;
  }
  // In Arrivals measure from the opening at x=-11..-5, z=13, so that
  // voices recede around the corners as well as straight ahead.
  const distance = z >= 13 ? Math.hypot(z - 13, side) : z - 13;
  const angle = clamp((distance + 4) / 8, 0, 1) * Math.PI / 2;
  const passage = z >= 13 ? 1 : clamp(1 - side / 4, 0, 1);
  const stairs = clamp((z - towerZ - 4) / 5, 0, 1);
  if (z >= 13 || !side) murmur.level = .25 * Math.sin(angle);
  corridor.level = .18 * Math.cos(angle) * passage * stairs;
}

// Temporary listening trial. Old percentages already went into baseMix.
function bindMixTrial() {
  for (const id of Object.keys(trim)) {
    // Only suit ventilation changed since the four-slider mix.
    const version = id === 'suitMix' ? 4 : 3;
    const slider = $(id), key = `vaporum.trial.${version}.${id}`;
    if (id !== 'talkMix' && !stationLoops.some(loop => loop.mix === id)) {
      slider.parentElement.hidden = true;
      continue;
    }
    try { slider.value = sessionStorage.getItem(key) ?? '100'; } catch {}
    function adjust() {
      trim[id] = slider.valueAsNumber / 100;
      $(id + 'Value').value = slider.value + '%';
      slider.setAttribute('aria-valuetext', slider.value + '%');
      updateAmbience();
    }
    slider.addEventListener('input', adjust);
    function save() {
      try { sessionStorage.setItem(key, slider.value); } catch {}
    }
    slider.addEventListener('change', save);
    $('mixReset').addEventListener('click', () => {
      slider.value = '100';
      adjust();
      save();
    });
    slider.addEventListener('pointerup', () => canvas.focus({ preventScroll: true }));
    adjust();
  }
  $('mixMaster').textContent = sound.on ? 'Tap to listen' : 'Sound off';
  $('mixTrial').hidden = false;
}

function wakeAmbience() {
  if (ambience?.on && ambience.ctx.state !== 'running') ambience.ctx.resume().catch(() => {});
}

// Fetch along the approach to each door. Give decoded buffers a few
// metres of slack on the way out so pacing nearby doesn't reload them.
function nearby(loop) {
  if (loop === fans || loop.level > 1e-6) return true;
  const { x, gy, z } = P;
  if (loop === surfaceRadio) return gy < 3; // preload on the ramp
  if (loop === breathing || loop === suitAir) return gy < 4 || gy === 4 && x < -11 && x > -18 && z >= 0 && z <= 3;
  const slack = loop.buffer || loop.loading ? 4 : 0;
  if (loop === loungeTalk) return gy >= 8 - slack / 2;
  if (loop === rampTalk && inLock(x,gy,z)) return true;
  if (gy < 2 || gy > 7) return false;
  if (loop === murmur) return z >= 4 - slack && x > -14 - slack;
  if (loop === corridor) return (x >= -17 - slack && x <= 2 + slack) || z >= 13;
  if (loop === platformTalk) return x < -6 + slack && z > 3 - slack && z < 11 + slack;
  if (loop === rampTalk) return x < -6 + slack && x > -18 - slack && z < 5 + slack && z > -8 - slack;
  if (loop === gardenTalk) return x > -10 - slack && z < 6 + slack && (x > 12 - slack || z > -12 - slack);
  if (loop === waterTalk) return x > -10 - slack && x < 28 + slack && z > -5 - slack && z < 6 + slack;
  return false;
}

function updateAmbience() {
  if (!ambience) return;
  const air=airMix();
  const chamber=inLock(P.x,P.gy,P.z);
  fans.level = ventilationLevel(air);
  surfaceRadio.level = chamber ? Number(lock.outer>0) : 1-air;
  breathing.level = suitAir.level = 1-air;
  // In the lock, each channel of recorded speech follows its own door.
  // Keep the old pressure fade available for a solo listening comparison.
  const previous = lockPreview && !net.joined && soundPreview === 'pressure';
  roomLevels(chamber && !previous ? Number(lock.inner>0) : air);
  for (const loop of stationLoops) {
    const near = nearby(loop);
    const play = ambience.on && near;
    if (!near) loop.buffer = null;
    if (play && !loop.buffer && !loop.loading && !loop.failed) {
      loop.loading = true;
      arriving.push(loadLoop(loop));
    }
    if (play && loop.buffer && !loop.source) startLoop(loop);
    if (!loop.source) continue;
    const id = loop.mix ?? 'talkMix';
    const target = play ? loop.level * baseMix[id] * trim[id] * ambience.level : 0;
    const now = ambience.ctx.currentTime;
    if (target !== loop.target) {
      loop.target = target;
      const gain = loop.output.gain;
      gain.cancelScheduledValues(now);
      gain.setTargetAtTime(target, now, play ? .09 : .025);
    }
    if (!play) {
      loop.source.stop(now + .15);
      loop.source = loop.output = null;
    }
  }
}

function startLoop(loop) {
  const { ctx } = ambience;
  const source = ctx.createBufferSource(), output = ctx.createGain();
  source.buffer = loop.buffer;
  source.loop = true;
  output.gain.value = 0;
  source.connect(output).connect(ctx.destination);
  source.onended = () => output.disconnect();
  loop.source = source;
  loop.output = output;
  loop.target = 0;
  // Use UTC on the device. wwwad-core doesn't expose a server clock.
  source.start(0, (Date.now() / 1000) % loop.buffer.duration);
}

async function loadLoop(loop) {
  try {
    const response = await fetch(wwwadStatic('sounds', loop.file));
    if (!response.ok) throw new Error('Missing station sound');
    loop.buffer = await ambience.ctx.decodeAudioData(await response.arrayBuffer());
    updateAmbience();
    return true;
  } catch {
    loop.failed = true;
    if (ambience.on) sound.note('A station sound could not load. Switch sound off and on to retry.');
    return false;
  } finally {
    loop.loading = false;
  }
}

function stationSounds(play, level) {
  if (TEST && !TEST.ambience) return;
  if (tuning) $('mixMaster').textContent = play ? 'Station sounds ' + Math.round(level * 100) + '%' : 'Sound off';
  if (!ambience) {
    if (!play) return;
    try {
      ambience = { ctx: new AudioContext() };
    } catch {
      sound.note('This browser could not start the station sounds.');
      return;
    }
  }
  if (play && !ambience.on) {
    for (const loop of stationLoops) loop.failed = false;
  }
  ambience.on = play;
  ambience.level = level;
  if (play) wakeAmbience();
  updateAmbience();
}

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],                             // where this visitor is: their feet, as the server is told
    where: (id) => { const v = net.visitors.get(id); return v ? [v.x, v.y, v.z] : null; },       // where someone else is, as they are drawn
    // The way the right-hand side of the view points: what is on the right of the screen is heard in the right ear.
    right: () => { camera.updateMatrixWorld(); voiceRight.setFromMatrixColumn(camera.matrixWorld, 0); return [voiceRight.x, voiceRight.y, voiceRight.z]; },
    between: voiceBetween,
    tune: SOUND_SETTINGS,                                   // how this place sounds: the owner's numbers, at the top of this file
    changed: (what) => { if (sound) sound.voiceChanged(what); },
    notice: (text) => { if (sound) sound.note(text); },
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    mix: SOUND_SETTINGS,                                    // how loud voices are, and the place's own sound: the owner's, from the same numbers
    background: stationSounds, backgroundLabel: 'Station sounds',
    wake: () => { wakeAmbience(); if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
  if (tuning) bindMixTrial();
}
