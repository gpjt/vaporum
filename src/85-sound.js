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
// hears or is heard. With no server, or with no "voice" entry in place.json,
// none of this shows.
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

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],                             // where this visitor is: their feet, as the server is told
    where: (id) => { const v = net.visitors.get(id); return v ? [v.x, v.y, v.z] : null; },       // where someone else is, as they are drawn
    // The way the right-hand side of the view points: what is on the right of the screen is heard in the right ear.
    right: () => { camera.updateMatrixWorld(); voiceRight.setFromMatrixColumn(camera.matrixWorld, 0); return [voiceRight.x, voiceRight.y, voiceRight.z]; },
    tune: SOUND_SETTINGS,                                   // how this place sounds: the owner's numbers, at the top of this file
    changed: (what) => { if (sound) sound.voiceChanged(what); },
    notice: (text) => { if (sound) sound.note(text); },
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    mix: SOUND_SETTINGS,                                    // how loud voices are, and the place's own sound: the owner's, from the same numbers
    // A place with a sound of its own (wind, rain, a fountain) gives it to the controls here, and the loudspeaker then works
    // it and voices together, with a slider for each in the menu. `play` says whether it should be heard at all; `level` is
    // what to multiply your own loudness by: 1 as your code makes it, and otherwise the owner's mix times the visitor's slider.
    // The first call may already carry a level other than 1: make the sound at that level, not at full and then changed.
    //   background: (play, level) => { ... }, backgroundLabel: 'Wind',
    wake: () => { if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
}
