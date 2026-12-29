// Trial fit at the east garden. Distances are world metres. The rack
// and piers share saddles so the tube can land at either end of the run.
const craneX=122,craneZ=-14;
const craneReturn=136,cranePeriod=craneReturn+10*60;
const rack={x:114,y:10.28,z:-24.25,yaw:.79};
const joint={x:118,y:11.6,z:-12.55,yaw:0};
let craneStart=null;

function tubeSeat(x,y,z){
  box(sand,x,y-1.405,z,2.68,.37,1.08);
  for(const s of [-1,1])box(navy,x+s*.84,y-1.04,z,.82,.22,1.05,0,0,0,s*.65);
}

// Only the fixed steelwork goes into the one-time shadow map.
function craneBase(){
  local(craneX,0,craneZ,0,()=>{
    box(navy,0,9,0,3.7,1.38,6.2);
    box(gold,0,9.76,0,3.79,.25,6.29);
    for(const z of [-.86,.86])for(const x of [-.86,.86])
      box(gold,x,14.61,z,.27,9.86,.27);
    for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
      for(let j=0;j<4;j++){
        const s=j%2?1:-1,y=9.88+2.35*j;
        rod(gold,[s*.86,y,.86],[-s*.86,y+2.35,.86],.092,0,.092,5);
      }
    });
    box(gold,0,19.36,0,2.4,.51,2.4);
    drum(navy,0,19.84,0,1.3,.52,1.3,0,0,0,12);
  });
  local(rack.x,rack.y,rack.z,rack.yaw,()=>{
    for(const s of [-1,1]){
      box(teal,0,-1.7,s*1.35,3.14,.42,1.51);
      tubeSeat(0,0,s*1.35);
    }
  });
  flush(false).name='Crane tower and tube rack';
}

// The jib points along local -X. The cab, ballast and tower head
// turn as a unit, with the travelling hoist running beneath the rail.
function craneJib(){
  box(gold,-4.75,20.56,0,18.9,.61,1.05);
  box(ink,-7.72,20.24,0,12.95,.11,.73);
  box(red,-13.93,20.57,0,.65,.74,1.12);
  box(gold,0,22.07,0,.44,3.26,.45);
  for(const x of [-12.96,-6.8,4.28])rod(gold,[x,20.77,0],[0,23.65,0],.109,0,.109,6);
  box(navy,3.6,20.02,0,2.38,1.66,1.89);
  for(const x of [3.03,4.18])box(ivory,x,19.89,0,.98,1.38,2.01);
  box(red,4.825,20,0,.09,1.42,2.03);
  // A glazed pressure cab offset from the line of the ropes.
  box(ivory,-1.01,20.13,1.26,2.32,2.12,1.75);
  box(0x243849,-1.09,20.28,1.29,2.36,1.02,1.83,1);
  box(red,-1.01,19.33,1.26,2.4,.27,1.83);
  for(const x of [-2.08,-.91])box(ivory,x,20.31,2.22,.089,1.21,.087);
  const jib=flush(false);
  jib.name='Garden crane jib';
  jib.position.set(craneX,0,craneZ);
  return jib;
}

function suspendedTube(){
  drum(ivory,0,0,0,1.22,5.61,1.22,0,PI/2,0,20);
  box(red,0,1.18,0,.58,.34,5.53);
  for(const s of [-1,1]){
    drum(teal,0,0,s*2.7,1.285,.23,1.285,0,PI/2,0,20);
    drum(sand,0,0,s*2.84,1.25,.1,1.25,0,PI/2,0,20);
    drum(ink,0,0,s*2.91,1.06,.08,1.06,0,PI/2,0,20);
    drum(alloy,0,0,s*2.956,.78,.06,.78,0,PI/2,0,16);
    drum(red,0,0,s*2.01,1.265,.23,1.265,0,PI/2,0,20);
    for(const side of [-1,1]){
      rod(ink,[side*.96,.79,s*2.01],[side*.12,2.31,s*1.93],.068,0,.068,6);
      box(gold,side*.95,.805,s*2.01,.22,.21,.32);
    }
  }
  box(gold,0,2.31,0,.45,.32,4.43);
  drum(ink,0,2.56,0,.36,.19,.36,0,0,0,10);
  box(red,0,2.91,0,.61,.6,.74);
  const tube=flush(false);
  tube.name='Garden pressure tube';
  return tube;
}

// Raise before slewing. Let the tackle settle before lowering, with
// a slow final alignment and a longer pause on the new supports.
function cranePath(t){
  const turn=easeRange(9,35,t)-easeRange(87,113,t);
  const haul=easeRange(14,39,t)-easeRange(85,109,t);
  const lift=easeRange(0,12,t)-easeRange(47,59,t)+easeRange(78,90,t)-easeRange(122,craneReturn,t);
  const facing=p=>Math.atan2(p.z-craneZ,craneX-p.x);
  const reach=p=>Math.hypot(p.z-craneZ,p.x-craneX);
  const yaw=facing(rack)+(facing(joint)-facing(rack))*turn;
  const r=reach(rack)+(reach(joint)-reach(rack))*haul;
  const floor=rack.y+(joint.y-rack.y)*haul;
  const swivel=easeRange(12,40,t)-easeRange(89,118,t);
  return {yaw,r,x:craneX-r*Math.cos(yaw),z:craneZ+r*Math.sin(yaw),
    y:floor+(15.16-floor)*lift,angle:rack.yaw*(1-swivel),lift};
}

// Tabulate the small lateral swing once, independent of frame rate
// and of when someone arrives. The trolley accelerates the pivot. A
// damped pendulum follows it under lunar gravity, guided at touchdown.
function craneSway(){
  const hz=30,steps=hz*craneReturn,offset=new Float32Array(2*(steps+1));
  let prev=cranePath(0),p=prev,dx=0,dz=0,vx=0,vz=0;
  for(let i=0;i<steps;i++){
    const next=cranePath((i+1)/hz),k=1.62/(19.75-3.13-p.y);
    vx-=(k*dx+.46*vx)/hz+(next.x-2*p.x+prev.x)*hz;
    vz-=(k*dz+.46*vz)/hz+(next.z-2*p.z+prev.z)*hz;
    dx+=vx/hz;dz+=vz/hz;
    offset[2*i+2]=dx;offset[2*i+3]=dz;
    prev=p;p=next;
  }
  return (t,p)=>{
    const u=t*hz,i=Math.floor(u),f=u-i;
    const shift=j=>(offset[j]*(1-f)+offset[j+2]*f)*p.lift;
    p.x+=shift(2*i);p.z+=shift(2*i+1);
  };
}

function gardenCrane(){
  const jib=craneJib(),tube=suspendedTube(),sway=craneSway();
  const jibAxis=V(),tubeAxis=V();
  craneShadows(tube.position,jibAxis,tubeAxis);
  box(navy,0,19.97,0,1.06,.53,1.19);
  for(const s of [-1,1])box(gold,0,19.97,s*.61,.83,.4,.13);
  const trolley=flush(false);
  trolley.name='Crane trolley';
  jib.add(trolley);
  for(const x of [-.145,.145])drum(ink,x,.5,0,.056,1,.056,0,0,0,6);
  const ropes=flush(false);
  ropes.name='Hoist ropes';
  const pivot=V(),span=V();
  function move(t){
    const p=cranePath(t);
    jib.rotation.y=p.yaw;
    jibAxis.set(-Math.cos(p.yaw),0,Math.sin(p.yaw));
    tubeAxis.set(Math.sin(p.angle),0,Math.cos(p.angle));
    trolley.position.x=-p.r;
    pivot.set(p.x,19.75,p.z);
    sway(t,p);
    tube.rotation.y=p.angle;
    tube.position.set(p.x,p.y,p.z);
    ropes.position.set(p.x,p.y+3.13,p.z);
    span.subVectors(pivot,ropes.position);
    ropes.scale.y=span.length();
    ropes.quaternion.setFromUnitVectors(UP,span.normalize());
  }
  move(25);
  let parked=false;
  if(!REDUCED)animated.push(t=>{
    const seconds=TEST?t:craneStart===null?Date.now()/1000:craneStart+t;
    const phase=seconds%cranePeriod;
    // Both ends of the run have the same pose. Hold it for ten
    // minutes without simulating the ropes while the tube is down.
    if(phase<craneReturn)move(phase);
    else if(!parked)move(0);
    parked=phase>=craneReturn;
  });
}

// Only the ground east of the crater sees these moving shadows.
// In the plane normal to sunlight the load and arm are short strokes.
// Test the actual terrain point so they follow the folds in the mare.
function craneShadows(load,jibAxis,tubeAxis){
  const soil=pigments.clone();
  soil.onBeforeCompile=shader=>{
    pigments.onBeforeCompile(shader);
    shader.uniforms.sunward={value:toSun};
    shader.uniforms.jibCentre={value:V(craneX,20.56,craneZ)};
    shader.uniforms.jibAxis={value:jibAxis};
    shader.uniforms.tubeCentre={value:load};
    shader.uniforms.tubeAxis={value:tubeAxis};
    shader.fragmentShader=`
      uniform vec3 sunward,jibCentre,jibAxis,tubeCentre,tubeAxis;
      float craneStroke(vec3 offset,vec3 axis,float lo,float hi){
        offset-=dot(offset,sunward)*sunward;
        axis-=dot(axis,sunward)*sunward;
        return length(offset-axis*clamp(dot(offset,axis)/dot(axis,axis),lo,hi));
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(p.x>105. && p.x<196. && p.z<0. && p.z> -78.){
        float shadeArm=craneStroke(p-jibCentre,jibAxis,-4.5,14.)-.45;
        float shadeTube=craneStroke(p-tubeCentre,tubeAxis,-2.36,2.36)-1.21;
        float edge=min(shadeArm,shadeTube);
        outgoingLight*=mix(vec3(.39,.42,.55),vec3(1.),smoothstep(-.16,.22,edge));
      }
      #include <opaque_fragment>`);
  };
  scene.getObjectByName('Mare beyond rim 7').material=soil;
}
