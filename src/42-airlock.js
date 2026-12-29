// One clock for the pressure, thresholds, instruments, ambience and suits.
// The short review links are local to watchers. Joined visitors always
// see the ordinary cycle, even if they arrived via a review link.
const lockPreview=new Map([
  ['recover',{at:[-15,-24,180,0,0],time:87}],
  ['return',{at:[-15,-24,180,0,0],time:27}],
  ['rotors',{at:[-15,-21.1,180,-1,0],time:88}],
  ['cranks',{at:[-15,-21.1,180,-1,0],time:88}],
  ['drive',{at:[-14.9,-19.58,180,-9,0],time:95}],
  ['screws',{at:[-15.35,-19.58,180,-9,0],time:95}],
  ['valves',{at:[-15,-21.2,180,11,0],time:28}],
  ['cooling',{at:[-21,-21.5,220,1,0],time:99}],
  ['out',{at:[-16.05,-14,270,0,1],time:82,partner:[-15.7,-12.1]}],
  ['in',{at:[-15,-15.05,180,0,1],time:22,partner:[-17.08,-14.75]}],
  ['ramp',{at:[-15,-7,0,-13],time:65}],
  ['surface',{at:[-8,-14,90,0,1],time:5}],
  ['suit',{at:[-16.05,-14.6,188,-15,1],time:99,partner:[-15.7,-12.1]}]
]).get(TEST?.lock || new URLSearchParams(location.search).get('lock'));

function lockPhase(seconds){
  const t=seconds%120;
  const gap=u=>u>=30 ? 0 : strideEase(Math.min(u,30-u)/1.8);
  const pressure=clamp(Math.min(t-30,120-t)/30,0,1);
  return {t,pressure,outer:gap(t),inner:gap((t+60)%120),suited:t<45 || t>=105};
}
let lock=lockPhase(0), updateLock;
function inLock(x,y,z){
  return y<.3 && x>=-18 && x< -12 && z>=-17 && z< -11;
}
function needsSuit(x,y,z){
  if(y>=.3) return false;
  if(inLock(x,y,z)) return lock.suited;
  return !onLockRamp(x,z);
}

// The outer door slides north/south, the inner east/west. In each
// frame local +Z points into the chamber. The moving slabs run in
// pockets inside the fixed jambs. Only their exposed parts are solid.
const lockWidth=1.28;
// A transparent overlay pivots at the centre of the printed scale.
// Both dials share it. The countdown textures still update once a second.
const dialNeedle=sheet(200,200,c=>{
  c.fillStyle='#d63716';c.fillRect(96,11,8,108);
  c.fillStyle='#182338';c.beginPath();c.arc(100,100,13,0,TAU);c.fill();
});
function lockDoor(outer){
  const x=outer?-12:-15, z=outer?-14:-11, yaw=outer?-PI/2:PI;
  const across=outer?'z':'x', normal=outer?'x':'z';
  const centre=outer?z:x, plane=outer?x:z;
  const halves=[];
  const inside=sheet(960,240,()=>{}), approach=sheet(960,240,()=>{});
  let lamps,needle;
  local(x,0,z,yaw,()=>{
    lamps=doorFrame(inside,approach);
    const unit=2.46/inside.image.width;
    needle=card(dialNeedle,(124-480)*unit,2.92,.274,200*unit,200*unit,0,0,true);
    flush(false);
    for(const side of [-1,1]){
      shutter(side);
      const mesh=flush(false);
      const wall={y0:0,y1:2.55};
      wall[normal+'0']=plane-.105;
      wall[normal+'1']=plane+.105;
      // Start closed, as in lockPhase(0). Walks before the first frame
      // otherwise see a wall of unbounded width along the door plane.
      wall[across+'0']=centre+(side<0?-lockWidth:0);
      wall[across+'1']=centre+(side<0?0:lockWidth);
      colliders.push(wall);
      halves.push({side,mesh,wall});
    }
  });
  let previous;
  return ()=>{
    const gap=lockWidth*(outer?lock.outer:lock.inner);
    for(const {side,mesh,wall} of halves){
      mesh.position[across]=(outer?side:-side)*gap;
      wall[across+'0']=centre+(side<0?-lockWidth:gap);
      wall[across+'1']=centre+(side<0?-gap:lockWidth);
    }
    // A stationary visitor isn't resolved by walker.step. Clear the
    // threshold along its normal before the leaves can pinch them.
    // Also covers resuming a hidden tab after the door has shut.
    const delta=P[normal]-plane, lateral=Math.abs(P[across]-centre);
    const clearance=walker.body.radius+.11;
    if(gap<lockWidth && P.gy<.3 && lateral<lockWidth &&
       lateral+walker.body.radius>=gap && Math.abs(delta)<clearance){
      const side=Math.sign(delta) || (Math.random()<.5?-1:1);
      P[normal]=plane+side*clearance;
      P['v'+normal]=0;
      P.gy=groundAt(P.x,P.z,P.gy);
    }
    lamps((lock.t+(outer?0:60))%120);
    needle.rotation.set(0,yaw,(.5-lock.pressure)*PI*1.35,'YXZ');
    const second=Math.floor(lock.t);
    if(second!==previous){
      paintDisplay(inside,outer,second,true);
      paintDisplay(approach,outer,second,false);
      previous=second;
    }
  };
}

function buildLock(){
  interior=true;
  chamberLining();
  flush(false);
  const outer=lockDoor(true), inner=lockDoor(false);
  interior=false;
  const recovery=airRecovery();
  updateLock=seconds=>{
    lock=lockPhase(seconds);
    outer(); inner(); recovery();
  };
  let start;
  animated.push(seconds=>{
    if(start===undefined) start=performance.now();
    const preview=lockPreview && !net.joined;
    const now=preview ? lockPreview.time+(performance.now()-start)/1000 : Date.now()/1000;
    updateLock(TEST ? (TEST.lockTime ?? seconds) : now);
  });
}

function chamberLining(){
  for(const [x,z,yaw] of [[-15,-16.87,0],[-17.87,-14,PI/2]]){
    local(x,0,z,yaw,()=>{
      for(let i=-1;i<=1;i++){
        const a=i*1.86;
        panel(sand,a,1.66,.018,1.83,3.21,.04,.16);
        panel(ivory,a,1.66,.05,1.78,3.16,.04,.14);
        panel(bone,a,1.85,.074,1.56,2.1,.02,.22);
        box(teal,a,.36,.078,1.78,.42,.032);
        for(let j=0;j<6;j++)box(ink,a,.26+.042*j,.103,.89,.018,.02);
      }
      for(const a of [-2.4,0,2.4])rod(alloy,[a,.95,.08],[a,.95,.21],.046);
      rod(gold,[-2.4,.95,.21],[2.4,.95,.21],.038,1);
      panel(teal,0,2.11,.095,1.44,.71,.04,.09);
      card(sign('Airlock 01','VAPORUM   /   TRANSIT'),0,2.11,.119,1.37,.32);
    });
  }
  for(const a of [-1,1]){
    box(sand,-15+a*1.46,3.35,-14,.45,.11,4.84);
    box(0xffffea,-15+a*1.46,3.283,-14,.31,.03,4.66,2);
    box(bone,-15+a*1.86,.012,-14,.039,.005,3.75);
    box(bone,-15,.012,-14+a*1.86,3.75,.005,.039);
  }
  for(let i=-5;i<=5;i++){
    box(gold,-12.68,.016,-14+i*.232,.18,.006,.105,0,.43);
    box(gold,-15+i*.232,.016,-11.68,.105,.006,.18,0,-.43);
  }
}

function doorFrame(inside,approach){
  // The pressure instruments face into the chamber on both doors.
  for(const side of [-1,1]){
    box(ivory,side*2.14,1.71,0,1.72,3.42,.38);
    box(teal,side*2.14,.33,0,1.72,.44,.397);
    box(sand,side*1.39,1.31,0,.238,2.64,.42,1);
    box(ink,side*1.293,1.28,0,.052,2.56,.44);
    box(gold,side*1.36,1.29,0,.067,2.58,.44,1);
  }
  box(ivory,0,2.95,0,2.63,.98,.38);
  for(const face of [0,PI]) local(0,0,0,face,()=>{
    panel(alloy,0,2.92,.201,2.61,.798,.081,.128,1);
    panel(ink,0,2.92,.248,2.54,.72,.041,.087);
    card(face===0?inside:approach,0,2.92,.272,2.46,.615);
    for(const s of [-1,1]){
      box(red,s*1.7,1.01,.209,.49,.176,.027);
      for(const h of [.46,2.29]) oval(chrome,s*1.47,h,.222,.036,.036,.018,1);
    }
  });
  const lamp=new THREE.MeshBasicMaterial();
  for(const side of [-1,1]){
    box(ink,side*1.37,2.1,0,.159,.64,.474);
    const strip=new THREE.Mesh(new THREE.BoxGeometry(.098,.56,.499),lamp);
    strip.applyMatrix4(frameMatrix.clone().multiply(new THREE.Matrix4().makeTranslation(side*1.37,2.1,0)));
    scene.add(strip);
  }
  // Also keep an indication when the door is shut. Avoid flashing
  // under reduced motion, and retain the written countdown throughout.
  return t=>{
    const warning=t>=25 && t<30;
    lamp.color.setHex(warning?(REDUCED || t%1<.63?0xffab13:0x81321b):t<25?0x64ffb7:0xce3923);
  };
}

function shutter(side){
  const x=side*lockWidth/2;
  box(ink,x,1.25,0,lockWidth,2.5,.108);
  for(const face of [0,PI]) local(0,0,0,face,()=>{
    const a=face? -x:x;
    panel(ivory,a,1.25,.064,1.249,2.466,.034,.084);
    panel(sand,a,1.69,.084,1.05,1.31,.014,.235);
    panel(bone,a,1.69,.094,1.01,1.27,.011,.217);
    box(red,a,.934,.085,1.238,.151,.02);
    box(gold,a,.814,.085,1.238,.048,.02);
    panel(teal,a,.4,.085,1.033,.553,.012,.097);
    panel(0x215761,a,.4,.094,.938,.46,.012,.071);
    for(let i=0;i<5;i++)box(alloy,a,.29+i*.053,.106,.54,.015,.02,1);
    // Recessed inspection ports with a double reflected glint.
    for(const [r,c,d,f] of [[.422,ink,.105,0],[.386,alloy,.113,1],[.325,navy,.121,1]])
      oval(c,a,1.72,d,r,r,.021,f);
    hoop(gold,a,1.72,.144,.364,.019,0,0,1);
    oval(0x426078,a,1.72,.141,.288,.288,.012,1);
    oval(0xb1dddf,a-.125,1.865,.155,.044,.114,.008,1,0,0,-.62);
    oval(bone,a-.041,1.952,.155,.026,.031,.009,2);
    for(let j=0;j<8;j++){
      const u=j*PI/4;
      oval(sand,a+.402*Math.sin(u),1.72+.402*Math.cos(u),.135,.018,.018,.013,1);
    }
  });
}

// Both faces count down to the same door movement. On approach,
// name the destination beyond the chamber, as on the promenade.
function paintDisplay(texture,outer,t,chamber){
  const c=texture.image.getContext('2d');
  const phase=(t+(outer?0:60))%120;
  const left=phase<30?30-phase:120-phase;
  const cream='#fff2c0', amber='#ffb336', green='#71ffc0', dark='#182338';
  c.fillStyle=dark;c.fillRect(0,0,960,240);
  function label(text,x,y,size,colour=cream){
    c.fillStyle=colour;c.font='bold '+size+'px sans-serif';c.textAlign='center';
    c.fillText(text,x,y);
  }
  function line(x,y,a,b,w,colour){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=w;c.strokeStyle=colour;c.stroke();
  }
  function disk(x,y,r,colour){
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=colour;c.fill();
  }
  if(chamber){
    disk(124,120,112,'#bd8847');disk(124,120,104,cream);
    c.save();c.translate(124,120);
    for(let i=0;i<=20;i++){
      c.save();c.rotate((i/20-.5)*PI*1.35);
      line(0,-95,0,i%5?-82:-72,i%5?3:6,dark);
      c.restore();
    }
    c.restore();
    label('0',73,183,25,dark);label('1',175,183,25,dark);label('ATM',124,192,23,dark);
    label(outer?'SURFACE':'INTERIOR',360,99,42);
  }else{
    emblem(c,111,120,86);
    label(outer?'Interior':'Surface',359,119,76);
    label('AIRLOCK  01',359,180,35);
    line(531,38,531,202,4,'#a78e6a');
  }
  label(phase>=30?'OPENS IN':phase>=25?'CLOSING':'CLOSES IN',
    chamber?360:648,chamber?157:133,chamber?32:36,phase>=25&&phase<30?amber:cream);
  c.lineCap='round';
  for(let i=0;i<2;i++){
    const digit=Number(String(left).padStart(2,'0')[i]), x=(chamber?488:766)+i*97;
    const mask=[63,6,91,79,102,109,125,7,127,111][digit];
    const segments=[[8,44,65,44],[73,54,73,110],[73,130,73,186],[8,196,65,196],
      [0,130,0,186],[0,54,0,110],[8,120,65,120]];
    segments.forEach(([a,b,d,e],j)=>line(x+a,b,x+d,e,14,mask&(1<<j)?amber:'#453836'));
  }
  texture.needsUpdate=true;
  if(!chamber) return;
  // Two vertical gates separate the interior, the lock and the surface.
  const inside=t>=60 && t<90, outside=t<30;
  const nextOuter=t>=60;
  label('INTERIOR',746,56,23);label('SURFACE',890,56,23);
  line(705,112,932,112,7,cream);
  disk(818,112,38,cream);disk(818,112,30,'#207975');
  label('01',818,122,27);
  for(const [x,open,next] of [[750,inside,!nextOuter],[886,outside,nextOuter]]){
    const colour=open?green:next?amber:'#aa5943';
    line(x,77,x,open?89:147,13,colour);
    if(open)line(x,135,x,147,13,colour);
  }
  label(nextOuter?'SURFACE NEXT':'INTERIOR NEXT',818,206,30,amber);
}
