// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// Indoor figures keep the template colours. On the surface and during
// the vacuum half of a lock visit, swap in the two instanced suit meshes.
// Neither figure obstructs another visitor.
// ===========================================================================

const VISITOR_MAX = 32;                                    // how many visitors are drawn at once
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many

// A temporary pressure suit with a pack, joint rings and a tinted bubble.
// Keep the coloured trim in its own batch so each visitor keeps their colour.
function suitGeometry(){
  function take(){
    const mesh=flush(false);
    scene.remove(mesh);
    return mesh.geometry;
  }
  profile(ivory,[[.75,0,0],[.83,.209,.162],[1.07,.20,.174],[1.23,.246,.18],
    [1.32,.259,.16],[1.41,.181,.143],[1.42,0,0]]);
  panel(sand,0,1.14,-.207,.42,.65,.215,.062);
  panel(ivory,0,1.17,-.265,.399,.567,.155,.05);
  panel(navy,0,1.205,.178,.244,.16,.073,.028);
  for(let i=-1;i<=1;i++)box(i===0?red:gold,i*.059,1.208,.219,.038,.057,.014,2);
  for(const s of [-1,1]){
    local(s*.124,0,0,0,()=>{
      profile(navy,[[0,0,0],[.001,.105,.17,.052],[.066,.106,.166,.052],[.18,.096,.104]]);
      profile(bone,[[.061,.107,.166,.052],[.15,.096,.141,.029],[.22,.093,.10],
        [.26,.103,.112],[.44,.102,.107],[.48,.093,.103],[.54,.11,.119],[.77,.122,.14],[.91,.115,.121]]);
      drum(alloy,0,.477,0,.105,.058);
    });
    rod(ivory,[s*.22,1.31,0],[s*.31,1.031,.016],.108,0,.089);
    oval(bone,s*.22,1.31,0,.105,.099,.108);
    oval(navy,s*.31,1.026,.018,.102,.100,.105);
    rod(bone,[s*.31,1.019,.018],[s*.324,.812,.143],.094,0,.074);
    oval(sand,s*.323,.771,.163,.077,.102,.084,0,-.55);
  }
  drum(navy,0,1.422,0,.191,.08);
  oval(bone,0,1.609,0,.222,.234,.226,1);
  oval(gold,0,1.608,.091,.207,.19,.174,1);
  oval(0x20395a,0,1.608,.11,.199,.175,.17,1);
  oval(0xb3d9dc,-.085,1.68,.243,.027,.049,.008,1,-.38,-.46,-.61);
  const shell=take();
  for(const s of [-1,1]){
    drum(0xffffff,s*.124,.315,0,.116,.061);
    rod(0xffffff,[s*.242,1.245,.004],[s*.262,1.185,.008],.11);
  }
  drum(0xffffff,0,1.424,0,.194,.036);
  box(0xffffff,0,1.24,-.35,.38,.081,.017);
  return [shell,take()];
}

// A local stand-in for the watcher previews. Shift the weight over one
// boot, turn about its outer edge and lower the other boot to the deck.
function lockPartner(){
  const [x,z]=lockPreview.partner, [fromX,fromZ]=lockPreview.at;
  const yaw=Math.atan2(x-fromX,z-fromZ);
  const visitor={x,y:0,z,yaw,s:1,tall:1,bob:0,colour:'#f15821'};
  const pivot=V(-.229,0,.052).applyAxisAngle(UP,yaw+PI);
  const roll=new THREE.Matrix4(), offset=new THREE.Matrix4().makeTranslation(.229,0,-.052);
  visitor.pose=matrix=>{
    if(REDUCED || !lock.suited) return;
    const beat=(lock.t+15)%20;
    const lean=strideEase(beat-1)*strideEase(10-beat);
    if(!lean) return;
    matrix.makeRotationY(yaw+PI+TAU*strideEase((beat-2)/7));
    matrix.multiply(roll.makeRotationZ(.145*lean));
    matrix.setPosition(x+pivot.x,0,z+pivot.z).multiply(offset);
  };
  return visitor;
}

function buildVisitors() {
  // A figure stands on y = 0 and faces +Z. A visitor's heading is the way their camera looks, which is -Z: hence the half turn below.
  const bodies = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.3, 1.4, 16).translate(0, 0.7, 0), new THREE.MeshLambertMaterial(), VISITOR_MAX);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 16, 12).translate(0, 1.6, 0), new THREE.MeshLambertMaterial({ color: 0xf0e6d8 }), VISITOR_MAX);
  const visors = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.07, 0.1).translate(0, 1.63, 0.13), new THREE.MeshLambertMaterial({ color: 0x1c2530 }), VISITOR_MAX);
  const indoor=[bodies,heads,visors];
  const outdoor=suitGeometry().map(geo=>new THREE.InstancedMesh(geo,pigments,VISITOR_MAX));
  const meshes=[...indoor,...outdoor];
  const M4 = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3(), at = new THREE.Vector3(), colour = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  for(const mesh of [bodies,outdoor[1]]) mesh.setColorAt(0,colour.set(0xffffff));
  for (const mesh of meshes) { mesh.count = 0; mesh.frustumCulled = false; scene.add(mesh); }
  const partner=lockPreview?.partner ? lockPartner() : null;
  drawVisitors = (list) => {
    const n = Math.min(list.length, VISITOR_MAX);
    for(const mesh of meshes) mesh.count=0;
    for (let i = 0; i < n; i++) {
      const v = list[i];
      M4.compose(at.set(v.x, v.y + v.bob, v.z), turn.setFromAxisAngle(UP, v.yaw + PI), size.set(v.s, v.s * v.tall, v.s));
      if(v===partner) partner.pose(M4);
      const parts=needsSuit(v.x,v.y,v.z)?outdoor:indoor;
      for(const mesh of parts){
        mesh.setMatrixAt(mesh.count,M4);
        if(mesh.instanceColor) mesh.setColorAt(mesh.count,colour.set(v.colour));
        mesh.count++;
      }
    }
    for(const mesh of meshes) if(mesh.count){
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true;
    }
    return n;
  };
  if(partner){
    const solo=[partner];
    let showing=false;
    animated.push(()=>{
      if(net.visitors.size){ showing=false; return; }
      if(!net.joined) drawVisitors(solo);
      else if(showing) drawVisitors([]);
      showing=!net.joined;
    });
  }
}

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  url: TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a test can name a server, or say there is none
  camera, view: canvas, headHeight: 1.9,                   // names go this far above a figure's feet
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, and the way they face
  draw: (list) => drawVisitors(list),
  labels: $('labels'), who: $('who'), nameBox: $('name'), swatchRow: $('swatches'), chat: $('chat'),       // the page's elements
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// Do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
