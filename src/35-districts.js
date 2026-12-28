// Neighbouring districts. Compose each group from the lounge, then
// check the silhouettes that show over the rim from below. Save the
// roundest curves and small lettering for the walkable buildings.
const tankSkin=new THREE.SphereGeometry(1,12,7);
function tank(c,x,y,z,w,h,d){
  stamp(tankSkin,c,pose(x,y,z,0,0,0).scale(V(w,h,d)));
}
// A single short amber flash every second identifies a vehicle.
// Separate the lens so the mast itself is always visible.
function vehicleLamp(name,x,y,z,size=.23,offset=0){
  const rest=data;
  data=batchData();
  box(0xff841b,x,y,z,size,size*.27/.23,size,2);
  const lens=flush(false);
  data=rest;
  lens.name=name;
  if(!REDUCED)animated.push(t=>{lens.visible=((TEST?t:Date.now()/1000)+offset)%1<.2;});
  return lens;
}
function mast(x,y,z,h,signal,lightScale=1){
  drum(navy,x,y+.31*h,z,.16,h*.62,.11,0,0,0,6);
  drum(ivory,x,y+.8*h,z,.075,h*.4,.043,0,0,0,6);
  if(signal==='blink'){
    vehicleLamp('Ferry mast light',x,y+h,z);
  }else{
    box(alloy,x,y+h,z,.24,.18,.24);
    const lamp=new THREE.Sprite(signal);
    lamp.position.set(x,y+h+.32,z).applyMatrix4(frameMatrix);
    lamp.scale.setScalar(3.55*lightScale);
    scene.add(lamp);
    return lamp;
  }
}
function serviceCart(x,y,z,yaw=0){
  local(x,y,z,yaw,()=>{
    box(gold,0,.68,0,1.9,.61,3.8);
    tank(ivory,0,1.41,.84,.91,.94,.93);
    box(navy,0,1.64,1.54,1.35,.49,.45);
    box(sand,0,1.24,-1,1.65,.62,1.59);
    for(const s of [-1,1])for(const p of [-1.32,0,1.32])
      drum(ink,s,.43,p,.45,.43,.45,0,0,PI/2,7);
  });
}

// Across the ridge from Artemis. The carts face away from the work
// lights. Only the upper part of the slab clears the near lip.
function ridgeCamp(){
  const lamp=signalLamp('Work light','#fff3be');
  lamp.opacity=.92;
  box(0x000000,ridgeX,ridgeY+.7,ridgeZ,3.55,11.4,.84,0,0,ridgeYaw+.34);
  const slab=flush(false);
  local(ridgeX,ridgeY,ridgeZ,ridgeYaw,()=>{
    for(const [a,r] of [[-1.69,15.6],[-.77,14.1],[.68,13.6],[1.35,15.3]]){
      serviceCart(r*Math.sin(a),-.04,r*Math.cos(a),a);
    }
    for(const a of floodAngles)local(10.3*Math.sin(a),0,10.3*Math.cos(a),a,()=>{
      for(const s of [-1,1])rod(alloy,[s*.76,0,0],[0,2.25,0],.09,0,.07,6);
      drum(navy,0,1.85,0,.11,3.7,.09,0,0,0,6);
      box(navy,0,3.7,0,1.65,.85,.39,0,-.55);
      box(0xfffbea,0,3.56,-.22,1.51,.7,.08,2,-.55);
      const glow=new THREE.Sprite(lamp);
      glow.position.set(0,3.72,0).applyMatrix4(frameMatrix);
      glow.scale.setScalar(4.4);
      scene.add(glow);
    });
  });
  flush(false).name='Ridge camp';
  return slab;
}

// The near bank of the excavation is low. The ring, its aperture,
// the red external ribs and the radiator wings should read together.
function fusionStation(){
  local(reactor[0],7.15,reactor[1],-.94,()=>{
    drum(navy,0,1,0,12.65,2.1,12.65,0,0,0,48);
    // The annular service gallery rises towards the heat exchangers
    // at the back. The machine itself is down in the level pit.
    local(0,0,0,0,()=>{
      profile(ivory,[[2.1,13.07,13.07],[2.65,14.1,14.1],[4.12,13.89,13.89],
        [4.76,13.07,13.07],[5.01,12.3,12.3],[5.01,9.37,9.37],[4.64,8.85,8.85]],0,64);
      profile(0x231e32,[[4.67,8.86,8.86],[.8,8.86,8.86]],0,64);
      hoop(alloy,0,3.54,0,8.81,.1,PI/2,0,0,56);
      hoop(navy,0,3.22,0,14.01,.28,PI/2,0,0,56);
      hoop(ink,0,4.91,0,9.11,.29,PI/2,0,0,56);
      hoop(gold,0,4.99,0,10.36,.14,PI/2,0,0,56);
      hoop(teal,0,3.01,0,14.06,.22,PI/2,0,0,56);
      for(let i=0;i<16;i++)local(0,0,0,(i+.5)*PI/8,()=>{
        const rib=i%4<2?red:alloy;
        box(rib,0,3.38,14,.72,1.85,.61);
        box(rib,0,4.52,13.43,.76,1.53,.56,0,-.96);
        box(rib,0,4.99,10.92,.76,.53,4.11);
        box(alloy,0,1.37,13.26,1.13,2.54,1);
        box(navy,0,2.72,14.28,1.02,.68,.26);
      });
    },.156);
    for(const side of [-1,1]){
      // Radiator blades are raked backwards in banks either side of the plant.
      box(alloy,side*19.7,.1,-5,13,3.92,4.2);
      box(red,side*19,2,-5,1.22,2.4,1.4);
      for(let j=0;j<10;j++){
        const x=side*(15.8+j*1.03),h=6.9-j*.28;
        box(0x31405b,x,2+h/2,-5,.55,h,4.8,0,-side*.11,-side*.29);
        box(alloy,x+side*.14*h,2+h,-5,.61,.22,4.91,0,-side*.11);
      }
    }
    for(const x of [-10.7,-7.2,-3.7]){
      drum(alloy,x,4.6,-13.6,1.43,9.2,1.43,0,0,0,12);
      tank(ivory,x,9.2,-13.6,1.45,.9,1.45);
      drum(teal,x,8.45,-13.6,1.48,.77,1.48,0,0,0,12);
    }
    gantryMast(-12.2,0,-9,14,.66);
    box(alloy,6,5,-12,6,9,4);
    box(navy,6,8.3,-12,6.17,1.1,4.13);
    gantryMast(7,9.5,-12,6,1.85);
    for(const h of [6.8,7.44])rod(sand,[-11,h,-13.6],[5,h,-13.6],.23);
    box(gold,6,9.44,-12,6.38,.42,4.28);
    serviceCart(9,.02,13.16,.95);
    box(sand,0,1.04,14.81,4,2.08,1.76);
    box(ink,0,.92,15.71,2.91,1.84,.2);
  });
  flush(false);
}

// A vacuum ferry unloading alongside the tower. It has separate
// propellant tanks, exposed thrust structure and four long legs.
function ferry(){
  drum(ink,0,1.37,0,1.57,1.94,.74,0,0,0,12);
  drum(sand,0,3.28,0,2.24,2.01,2.24,0,0,0,12);
  drum(rubber,0,4.19,0,3.66,.56,3.66,0,0,0,12);
  for(const s of [-1,1])for(const t of [-1,1]){
    const x=s*5.89,z=t*5.89;
    drum(navy,x,.18,z,.93,.35,.72,0,0,0,8);
    rod(ivory,[x,.28,z],[s*2.35,4.58,t*2.35],.24,0,.36,7);
    for(const [u,v] of [[2.6,.47],[.47,2.6]])
      rod(gold,[x*.88,1.16,z*.88],[s*u,3.21,t*v],.13,0,.13,5);
    rod(alloy,[s*2.48,4.43,t*2.48],[s*2.05,9.16,t*2.05],.18,0,.16,6);
    tank(sand,s*2.46,5.07,t*2.46,.86,.92,.86);
  }
  for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
    tank(ivory,0,6.55,3.12,1.56,2.71,1.56);
    drum(red,0,6.77,3.12,1.58,.65,1.58,0,0,0,12);
    drum(ink,0,3.44,3.12,.81,1.31,.45,0,0,0,8);
    box(sand,0,8.43,3.18,.34,1.4,.51);
  });
  drum(navy,0,7,0,2.54,5.5,2.54,0,0,0,12);
  drum(alloy,0,9.08,0,3.48,.65,3.48,0,0,0,16);
  drum(ivory,0,10.72,0,3.45,2.97,3.45,0,0,0,16);
  drum(red,0,10.12,0,3.49,.6,3.49,0,0,0,16);
  drum(0x143349,0,12.37,0,3.51,1.13,3.13,0,0,0,16);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    box(ivory,3.31*Math.sin(a),12.36,3.31*Math.cos(a),.22,1.22,.19,0,-.32,a);
  }
  drum(ivory,0,13.42,0,3.24,1.04,1.94,0,0,0,16);
  drum(navy,0,14.2,0,1.31,.59,1.31,0,0,0,12);
  mast(-2.2,13.31,0,3.7,'blink');
}
function spaceport(){
  local(apron[0],8.5,apron[1],1.02,()=>{
    const apronEdge=signalLamp('Apron','#ffa311');
    drum(0x827d80,0,.08,0,13.3,.24,13.3,0,0,0,40);
    hoop(ivory,0,.19,0,10,.17,PI/2,0,0,40);
    local(0,.2,0,.20,()=>{
      ferry();
      ferryVent();
    });
    // Boarding gallery, service lift and striped hoist.
    box(navy,10.2,6,0,2.5,12,2.15);
    box(ivory,10.2,10.46,0,3.13,3.5,3.6);
    box(red,10.2,10,0,3.2,.71,3.67);
    box(ivory,6.64,10.4,0,7,1.98,2.53);
    for(let i=0;i<5;i++)box(navy,3.98+i,10.68,1.26,.78,.74,.12);
    box(navy,10.2,11.31,1.8,2.95,.83,.15);
    rod(ink,[7.35,15.7,0],[7.35,13.07,0],.06);
    box(red,7.35,12.99,0,.37,.45,.34);
    for(const x of [9,11.4]){
      box(gold,x,8,1.24,.39,16,.47);
      for(let i=0;i<7;i++)box(alloy,x,1.42+i*2.17,0,.34,.21,3.1,0,.63);
    }
    box(gold,9.5,15.74,0,5.17,.54,1.52);
    gantryMast(11.25,15.84,0,4.15,0).name='Ferry gantry';
    serviceCart(-9.6,.25,3.9,.37);
    for(let j=0;j<5;j++){
      box(j===0?red:ivory,12-j*2.4,1.07,9.94,2.25,1.72,1.91);
      box(navy,12-j*2.4,.36,9.94,2.32,.42,2.13);
    }
    for(const x of [-14,14])mast(x,.2,6,6,apronEdge);
    if(!REDUCED) animated.push(t=>signalCycle(TEST?t:Date.now()/1000,apronEdge));
  });
  flush(false);
}

// A standard pressure tube between buildings. Both ends are carried
// into the next vessel. Across the mare the columns give scale.
function conduit(ax,az,bx,bz,y=11.6,r=1.26){
  const n=Math.ceil(Math.hypot(ax-bx,az-bz)/8);
  rod(ivory,[ax,y,az],[bx,y,bz],r,0,r,10);
  rod(red,[ax,y+.87*r,az],[bx,y+.87*r,bz],r*.23,0,r*.23,6);
  for(let i=1;i<n;i++){
    const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;
    box(alloy,x,8.61,z,.7,(y-8.61)*2,.81);
    box(ink,x,y-r,z,1.13,.37,1.07);
  }
}
function vessel(x,z,r,h,band=red){
  drum(alloy,x,8.57,z,r*.82,3.46,r*.82,0,0,0,14);
  drum(ivory,x,10+h/2,z,r,h,r,0,0,0,20);
  tank(ivory,x,10+h,z,r,Math.min(r*.42,2),r);
  drum(band,x,9.96,z,r+.05,.61,r+.05,0,0,0,20);
  for(let j=0;j<Math.floor(h/2.5);j++){
    drum(navy,x,10+h-.94-j*2.52,z,r+.046,1.02,r+.046,0,0,0,20);
  }
  for(let i=0;i<16;i++){
    const a=TAU*i/16;
    box(ivory,x+r*Math.sin(a),10+h/2,z+r*Math.cos(a),.34,h,.24,0,0,a);
  }
}

// The station's track emerges at x=-25. A loaded freight consist
// runs in from the processing yard, a passenger tube leads to the ferry.
function freightLine(){
  for(const s of [-1,1]){
    const dark=s<0?teal:red;
    box(ink,-25,8.47,121*s,4.3,.49,57);
    for(const x of [-26,-24])box(alloy,x,8.77,121*s,.19,.23,57);
    for(let i=0;i<5;i++){
      const z=s*(91+i*2.15);
      const top=s<0?11.33-i*.34:13.32-i*.485;
      box(0x8c8383,-25,(top+4.5)/2,z,6.58,top-4.5,2.23);
      box(i===4?ivory:0xa99e99,-25,top,z,6.74,.34,2.25);
      box(dark,-25,top+.19,z,.64,.18,2.26);
    }
    for(let i=0;i<4;i++){
      const z=(108+6.84*i)*s;
      box(navy,-25,9.47,z,3.2,1.16,6.4);
      if(!i || s>0){
        box(ivory,-25,10.99,z,3.38,2.53,6.52);
        box(dark,-25,10.18,z,3.45,.57,6.58);
        box(navy,-25,11.23,z,3.41,.84,6.61);
        box(gold,-25,12.31,z,2.39,.33,5.69);
      }else{
        for(const x of [-25.81,-24.19]){
          drum(sand,x,10.67,z,.81,5.94,.81,0,PI/2,0,10);
          for(const direction of [-1,1]){
            tank(ivory,x,10.67,z+direction*2.97,.81,.81,.36);
            drum(red,x,10.67,z+direction*1.89,.84,.64,.84,0,PI/2,0,10);
          }
        }
      }
    }
    box(ivory,-25,10.47,s*144,9.2,6.3,17);
    box(navy,-25,10.89,s*135.45,5.66,4.83,.21);
    box(dark,-25,13.41,s*144,9.56,.86,17.4);
    for(let j=0;j<3;j++)box(alloy,-25,14,s*(138+j*5),7.8,.46,3.5);
    flush(false);
  }
  vessel(-39,-146,6.2,4.35,teal);
  conduit(-27,-144,-39,-146);
  conduit(-39,-146,-56,-133);
  conduit(-56,-133,-83,-119);
  const x=apron[0]+5.28,z=apron[1]-8.61;
  conduit(-83,-119,x,z);
  box(ivory,x,10.94,z,3.14,5.67,3.34);
  gantryMast(-56,10.83,-133,4,1.04);
  gantryMast(-39,15.1,-146,6.65,2.06);
  serviceCart(-32,8.5,-140,-.46);
  // Field substation, bus bars and low support beams.
  box(ivory,-18,9.34,-150,3.27,1.92,4.19);
  box(teal,-18,10.15,-150,3.35,.49,4.37);
  for(const z of solarRows){
    box(alloy,-8,8.74,z,17.96,.29,.43);
    for(const x of [-16,0])box(navy,x,8.64,z,.46,.54,.51);
  }
  flush(false);
}

// Dish, feed and three spidery struts. Face east, tilted up from
// the yard, so both the rim and the thin edge show in silhouette.
function aerial(x,z,r,yaw){
  drum(alloy,x,11.46,z,r*.43,6.53,r*.19,0,0,0,10);
  drum(red,x,13.89,z,r*.3,.79,r*.3,0,0,0,10);
  local(x,14.61,z,yaw,()=>{
    profile(ivory,[[0,.11,.11],[.35,r*.44,r*.44],[1.3,r*.82,r*.82],
      [2.26,r,r],[2.43,r,r],[1.51,r*.82,r*.82],[.62,r*.44,r*.44],[.21,0,0]],0,24);
    hoop(sand,0,2.38,0,r,.12,PI/2);
    for(let i=0;i<3;i++){
      const a=i*TAU/3;
      rod(ink,[r*Math.sin(a),2.42,r*Math.cos(a)],[0,5.1,0],.086,0,.086,5);
    }
    drum(red,0,5.1,0,.45,.76,.45,0,0,0,8);
  },.87);
}

function residentialDistrict(){
  local(0,0,34,0,southDistrict);
  local(34,0,0,0,eastDistrict);
}
function southDistrict(){
  // South of the passenger station, seen above the arrivals roof.
  vessel(-46,90,7.92,5.62);
  vessel(-56,84,5.17,3.04,gold);
  vessel(-44.1,77.32,4.52,3.36,teal);
  conduit(-46,90,-25,106);
  conduit(-56,84,-44,77);
  conduit(-46,90,-44,77);
  aerial(-37,88,4.57,1.34);
  flush(false);
  conduit(-25,106,-9,91);
  vessel(-9,91,5,4.77,gold);
  vessel(1,84,7.3,8.3,teal);
  vessel(14,86,4.8,4.92,teal);
  vessel(10,95,5.2,3.03);
  conduit(-11,91,1,84);
  conduit(1,84,14,86);
  conduit(1,84,10,95);
  box(sand,1,20.23,84,5.32,1.36,3.21);
  gantryMast(-.3,20,84,8,.29);
  gantryMast(2.65,20,84,4.3,1.35);
  serviceCart(-9,8.6,81,.2);
  flush(false);
}
function eastDistrict(){
  // The next garden is already open. An unfinished branch of the
  // promenade ends in a row of columns awaiting their next tube.
  vessel(84,4,8.31,5.15);
  vessel(88,19,5.3,3.44,teal);
  conduit(84,4,88,19);
  drum(navy,84,15.46,4,7.99,1.01,7.99,0,0,0,20);
  tank(0x429297,84,15.5,4,7.97,5.2,7.97);
  local(84,15.56,4,0,()=>{
    for(let j=0;j<12;j++)local(0,0,0,j*PI/6,()=>{
      for(let i=0;i<6;i++){
        const a=i*PI/12,b=a+PI/12;
        rod(ivory,[0,5.27*Math.sin(a),8.06*Math.cos(a)],[0,5.27*Math.sin(b),8.06*Math.cos(b)],.115,0,.115,5);
      }
    });
  });
  drum(ivory,84,20.88,4,1.32,.42,1.32,0,0,0,10);
  conduit(84,4,84,-9);
  box(red,84,11.62,-9.21,2.53,2.56,.54);
  for(let i=0;i<4;i++){
    const z=-9-i*5.12;
    drum(ivory,84,9.12,z,.54,2.84,.35,0,0,0,8);
    box(sand,84,10.48,z,2.68,.37,1.12);
  }
  // The next piece is on the crane.
  box(navy,88,9,-14,3.7,1.38,6.2);
  for(const z of [-14.86,-13.14])for(const x of [87.14,88.86])
    box(gold,x,14.37,z,.3,10.9,.3);
  box(sand,88,18.86,-14,2.13,1.73,2.11);
  box(navy,88,19.1,-14,2.25,.74,2.26);
  box(gold,84.36,20,-14,14.6,.59,1.01);
  box(ink,90.68,19.56,-14,1.57,1.2,1.88);
  for(const x of [80,87])rod(gold,[x,20,-14],[88,22.58,-14],.13);
  for(const z of [-16.07,-11.93])rod(ink,[80,19.93,-14],[80,14.76,z],.086);
  drum(ivory,80,13.59,-14,1.22,5.61,1.22,0,PI/2,0,10);
  drum(ink,80,13.59,-11.15,1.06,.22,1.06,0,PI/2,0,10);
  serviceCart(80,8.64,-5,-.32);
  flush(false);
}

// Separation works to the west. A pair of wide collectors on the
// crawler, and identical mobile tanks here and on the north train.
function processingYard(){
  vessel(-94,0,6.6,5.59,gold);
  box(teal,-82,10.23,1,6.5,4.47,13);
  box(ivory,-82,12.58,1,6.58,.85,13.21);
  for(let j=0;j<4;j++){
    const z=-3.9+j*3.1;
    drum(alloy,-82,14.4,z,1.4,3.47,1.4,0,0,0,10);
    tank(ivory,-82,16.1,z,1.43,.97,1.43);
    drum(red,-82,15.21,z,1.45,.65,1.45,0,0,0,10);
    rod(sand,[-80.78,14.4,z],[-77.86,14.4,z],.26);
    rod(sand,[-78,14.4,z],[-78,8.4,z],.26);
  }
  conduit(-94,0,-82,1);
  aerial(-90,-13,4.9,.95);
  gantryMast(-88,9.98,2,11.24,2.24);
  serviceCart(-77,8.6,6,-.6);
  for(let i=0;i<2;i++){
    local(-84-i*9,8.5,15+i*13,.51-i*.7,()=>{
      box(ink,0,.73,0,4.1,1.47,7.65);
      box(gold,0,1.8,0,4.71,.96,8.2);
      for(const s of [-1,1]){
        for(const z of [-2.84,0,2.84])drum(navy,s*2,.89,z,.94,1.06,.94,0,0,PI/2,8);
        drum(ivory,s*1.04,3,-.93,.89,5,.89,0,PI/2,0,10);
        drum(red,s*1.04,3,-2.62,.92,.79,.92,0,PI/2,0,10);
        box(alloy,s*3.14,4.49,-.28,3.7,.28,6.42,0,0,s*.46);
      }
      box(ivory,0,3.11,2.69,3.51,2.21,2.61);
      box(navy,0,3.52,2.9,3.62,.97,2.38);
      box(sand,0,.74,4.6,6.46,1.5,1.36,0,-.39);
    });
  }
  flush(false);
}
