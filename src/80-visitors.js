// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// Indoor figures wear the visitor's colour. On the surface and during
// the vacuum half of a lock visit, swap in the articulated pressure suit.
// Neither figure obstructs another visitor.
// ===========================================================================

const VISITOR_MAX = 32;                                    // how many visitors are drawn at once
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many

// A local stand-in for the watcher previews. Shift the weight over one
// boot, turn about its outer edge and lower the other boot to the deck.
function lockPartner(){
  const [x,z]=lockPreview.partner, [fromX,fromZ]=lockPreview.at;
  const yaw=Math.atan2(x-fromX,z-fromZ);
  const visitor={x,y:0,z,yaw,s:1,tall:1,bob:0,colour:'#f15821'};
  const {width,height}=visitorStyle(visitor.colour);
  const pivot=V(-.229*width,0,.052).applyAxisAngle(UP,yaw+PI);
  const scale=V(width,height,1);
  const roll=new THREE.Matrix4(), offset=new THREE.Matrix4().makeTranslation(.229,0,-.052);
  visitor.pose=matrix=>{
    if(REDUCED || !lock.suited) return;
    const beat=(lock.t+15)%20;
    const lean=strideEase(beat-1)*strideEase(10-beat);
    if(!lean) return;
    matrix.makeRotationY(yaw+PI+TAU*strideEase((beat-2)/7));
    matrix.multiply(roll.makeRotationZ(.145*lean));
    matrix.setPosition(x+pivot.x,0,z+pivot.z).scale(scale).multiply(offset);
  };
  return visitor;
}

function buildVisitors() {
  // A figure stands on y = 0 and faces +Z. A visitor's heading is the way their camera looks, which is -Z: hence the half turn below.
  const suits=pressureSuits();
  const M4=new THREE.Matrix4(), turn=new THREE.Quaternion(), size=V(), at=V();
  const partner=!wardrobeView && lockPreview?.partner ? lockPartner() : null;
  const people=new Map();
  drawVisitors = (list,previewSuit) => {
    const n = Math.min(list.length, VISITOR_MAX);
    suits.begin();
    for(const person of people.values()) person.present=false;
    for(let i=0;i<n;i++){
      const v=list[i];
      let person=people.get(v);
      if(!person || person.colour!==v.colour){
        person?.model?.dispose();
        person={colour:v.colour,style:visitorStyle(v.colour),gait:{phase:0}};
        people.set(v,person);
      }
      person.present=true;
      const {style}=person, width=v.s*style.width, height=v.s*v.tall*style.height;
      M4.compose(at.set(v.x,v.y,v.z),turn.setFromAxisAngle(UP,v.yaw+PI),size.set(width,height,v.s));
      visitorStride(person.gait,v,clock);
      const suited=previewSuit ?? needsSuit(v.x,v.y,v.z);
      if(!suited){
        person.model??=indoorVisitor(style);
        person.model.pose(v,M4,clock,person.gait);
        continue;
      }
      if(person.model){ person.model.dispose(); person.model=null; }
      if(v===partner) partner.pose(M4);
      suits.draw(M4,person.gait,v.colour);
    }
    for(const [v,person] of people)if(!person.present){
      person.model?.dispose();
      people.delete(v);
    }
    suits.finish();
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

// Only an accepted colour changes the view. A suit change can happen
// without moving, halfway through the airlock cycle.
let viewingInSuit=false;
function visitorEyes(drawn){
  viewingInSuit=needsSuit(P.x,P.gy,P.z);
  const {height}=visitorStyle(drawn.colour);
  const eye=viewingInSuit ? visorHeight*height : standingEyes(height);
  walker.setBody({eye:eye*drawn.s*drawn.tall});
}

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  privacy: 'https://wwwad.gpjt.dev/privacy.html',
  url: surveyName || artemisView ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a test can name a server, or say there is none
  camera, view: canvas, headHeight: 2,                     // clear the tallest helmet
  dress(v){ v.s=v.tall=1; },                              // the swatch supplies the build, independent of session id
  worn(_figure,drawn){ visitorEyes(drawn); },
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
