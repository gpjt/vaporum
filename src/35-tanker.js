// One tanker, making two collections per seven-minute working cycle.
// Local +z is the nose. Keep all four axles below the pressure vessels.
const bayX=-145, bayZ=-23, alongside=11.5;
function fieldHeight(x,z,drift=ripple(x*.08,z*.08),grain=ripple(x*.37,z*.37)){
  // Keep the transfer strips as level as the tracks beside them.
  const folds=mound((x+202)/27)*easeRange(-247,-226,x)+
    mound((x+324)/23)*easeRange(-380,-360,x)*easeRange(-275,-294,x);
  return harvestHeight(x)+folds*(.25*drift+.045*grain+.39);
}

function tankerBay(){
  local(bayX,fieldHeight(bayX,bayZ),bayZ,0,()=>{
    // An enamel loading stand and low return line to the works.
    box(navy,4,.48,0,2.1,1.15,5.7);
    for(const z of [-1.9,1.9]){
      drum(ivory,4,3,z,.72,4.4,.72,0,0,0,10);
      drum(red,4,4.3,z,.74,.62,.74,0,0,0,10);
      tank(ivory,4,5.2,z,.72,.44,.72);
    }
    box(teal,4,5.93,0,1.72,.84,5.4);
    for(const z of [-1.9,1.9])rod(alloy,[4,6.28,z],[4,7.92,0],.21);
    box(gold,2,8,0,5,.58,1.1);
    drum(navy,0,7.48,0,.49,.74);
    rod(sand,[4,1.23,1.9],[13,1.23,1.9],.31);
    rod(sand,[13,1.23,1.9],[17,.45,18],.31);
    for(const [x,z] of [[9,1.9],[13,1.9],[15,10]])
      box(alloy,x,-.32,z,.48,z===10?2.45:3,.62);
  });
  flush(false).name='Separation stand';
}

function tankerBody(){
  box(navy,0,1.43,0,3.8,.82,10.96);
  box(teal,0,2,0,5.04,.59,11.43);
  // A low double load, in the same livery as the gas wagons.
  for(const s of [-1,1]){
    const x=s*1.1;
    drum(ivory,x,3.23,-1.47,1.06,7,1.06,0,PI/2,0,12);
    for(const end of [-1,1]){
      tank(ivory,x,3.23,-1.47+end*3.48,1.06,1.06,.75);
      drum(red,x,3.23,-1.47+end*2.35,1.1,.78,1.1,0,PI/2,0,12);
    }
    rod(bone,[s*2.29,2.36,-5],[s*2.29,2.36,2.2],.13);
    box(gold,s*2.48,1.98,3.98,.14,.4,1.45);
    box(red,s*1.82,1.94,-5.77,.76,.35,.2);
    box(bone,s*1.77,2,5.78,.74,.31,.2,2);
  }
  rod(alloy,[0,4.27,-4],[0,4.27,0],.26);
  drum(teal,0,4.52,0,.52,1.17);
  drum(gold,0,5.15,0,.67,.23);
  // Round pressure cabin, wraparound visor and a short radio mast.
  tank(ivory,0,3.36,4.26,1.97,1.89,1.91);
  drum(teal,0,2.72,4.26,1.75,1.13,2.04,0,0,0,14);
  drum(ink,0,3.96,4.26,2.03,1.18,1.76,0,0,0,14);
  drum(gold,0,3.33,4.26,2.05,.17,2.05,0,0,0,14);
  for(const s of [-1,1])box(sand,s*1.86,3.93,4.26,.2,1.28,.19);
  drum(navy,0,5.83,4.26,.081,1.57,.061,0,0,0,6);
  const body=flush(false);
  body.name='Gas tanker';
  body.add(vehicleLamp('Tanker mast light',0,6.72,4.26,.55,.5));
  return body;
}

function tankerWheels(body){
  for(const side of [-1,1]){
    drum(ink,side*2,0,0,.99,1.04,.99,0,0,PI/2,12);
    drum(alloy,side*2.53,0,0,.72,.13,.72,0,0,PI/2,10);
    drum(navy,side*2.62,0,0,.46,.12,.46,0,0,PI/2,8);
    box(gold,side*2.7,.26,0,.08,.54,.2);
  }
  const axle=flush(false);
  scene.remove(axle);
  const wheels=new THREE.InstancedMesh(axle.geometry,pigments,4);
  body.add(wheels);
  const m=new THREE.Matrix4(),axles=[-4.43,-2.14,1.91,4.2];
  return angle=>{
    m.makeRotationX(angle);
    for(let i=0;i<4;i++)wheels.setMatrixAt(i,m.setPosition(0,.98,axles[i]));
    wheels.instanceMatrix.needsUpdate=true;
  };
}

// A swing arm on the east pipe of each collector. It stays folded
// along the pipe until both machines have matched speed.
function gasArm(collector){
  const reach=alongside-4.27;
  rod(gold,[0,0,0],[reach,0,0],.24,0,.24,8);
  rod(navy,[0,1.17,0],[reach*.84,0,0],.12);
  drum(red,0,.31,0,.45,1.75);
  drum(red,reach,0,0,.39,.66);
  const arm=flush(false);
  arm.name='Transfer arm';
  collector.add(arm);
  arm.position.set(4.27,8.66,0);
  drum(alloy,0,-.5,0,.21,1);
  const pipe=flush(false);
  arm.add(pipe);
  pipe.position.x=reach;
  return amount=>{
    arm.rotation.y=-PI/2*(1-easeRange(0,.7,amount));
    pipe.scale.y=.42+2.99*easeRange(.7,1,amount);
  };
}

// Lay out the timetable once, one sample per metre. Limit speed in
// bends, brake ahead of them and accelerate gently out of them. Solve
// for the cruising speed that puts us alongside at the appointed time.
function tankerLeg(points,duration,startSpeed,endSpeed){
  const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)));
  curve.arcLengthDivisions=1200;
  const length=curve.getLength(),n=Math.ceil(length),step=length/n;
  const samples=curve.getSpacedPoints(n);
  const limit=samples.map((p,i)=>{
    const a=samples[Math.max(0,i-3)],b=samples[Math.min(n,i+3)];
    if(!i || i===n)return 0;
    const turn=p.clone().sub(a).angleTo(b.clone().sub(p));
    return Math.sqrt(.64*a.distanceTo(b)/(2*Math.max(.001,turn)));
  });
  const speed=[],time=[0],accel=.54;
  let lo=0,hi=12;
  for(let pass=0;pass<22;pass++){
    const cruise=(lo+hi)/2;
    speed[0]=startSpeed;
    for(let i=1;i<n;i++)
      speed[i]=Math.min(limit[i],cruise,Math.sqrt(speed[i-1]**2+2*step*accel));
    speed[n]=endSpeed;
    for(let i=n-1;i>0;i--)
      speed[i]=Math.min(speed[i],Math.sqrt(speed[i+1]**2+2*step*accel));
    for(let i=1;i<=n;i++)time[i]=time[i-1]+2*step/(speed[i]+speed[i-1]);
    if(time[n]>duration)lo=cruise;
    else hi=cruise;
  }
  function distance(t){
    let a=0,b=n;
    while(b-a>1){
      const m=(a+b)>>1;
      if(time[m]<t)a=m;
      else b=m;
    }
    const dt=t-time[a];
    return Math.min(length,step*a+dt*(speed[a]+.5*(speed[b]-speed[a])*dt/(time[b]-time[a])));
  }
  return {curve,length,distance};
}

function collectionRun(lane,leave,join,split,home,outward,inward){
  const speed=lane.length/(travelTime-rampTime),x=lane.x+alongside;
  const at=t=>lane.z+harvestRun(t+lane.delay,speed);
  const bay=[bayX,bayZ],first=at(join),last=at(split),run=Math.abs(last-first);
  const out=tankerLeg([bay,[bayX,-36],...outward,[x,first]],join-leave,0,speed);
  const back=tankerLeg([[x,last],...inward,[bayX,-10],bay],home-split,speed,0);
  return {leave,home,length:out.length+run+back.length,
    sample(t,p,forward){
      if(t>=join && t<=split){
        p.set(x,0,at(t));
        forward.set(0,0,Math.sign(last-first));
        return out.length+Math.abs(p.z-first);
      }
      const returning=t>split,leg=returning?back:out;
      const d=leg.distance(t-(returning?split:leave)),u=d/leg.length;
      leg.curve.getPointAt(u,p);
      leg.curve.getTangentAt(u,forward);
      return returning?out.length+run+d:d;
    },
    coupling:t=>Math.min(easeRange(join+1,join+8,t),easeRange(split-1,split-8,t))
  };
}

function gasTanker(collectors){
  const body=tankerBody(),roll=tankerWheels(body);
  const arms=collectors.map(gasArm);
  const trips=[
    collectionRun(harvestLanes[0],4,54,104,151,
      [[-163,-57],[-209,-71],[-237,-70],[-249,-61],[-250.5,-55]],
      [[-250.5,-17],[-242,-4],[-213,1],[-166,3],[-151,0]]),
    // Cross the first strip well north of the scoops, even on return.
    collectionRun(harvestLanes[1],176,249,305,392,
      [[-166,-65],[-225,-95],[-284,-112],[-355,-119],[-380,-130],[-384.5,-140]],
      [[-384.5,-188],[-376,-201],[-359,-203],[-329,-180],[-277,-126],
       [-222,-86],[-192,-57],[-181,-23],[-170,-4],[-154,-2]])
  ];
  drum(alloy,0,-.5,0,.31,1);
  const inlet=flush(false);
  inlet.name='Unloading pipe';
  inlet.position.set(bayX,fieldHeight(bayX,bayZ)+7.26,bayZ);
  // Whole turns per cycle keep the marks on the hubs continuous.
  const length=trips[0].length+trips[1].length;
  const radians=TAU*Math.round(length/(TAU*.99))/length;
  const p=body.position,forward=V(),heading=new THREE.Vector2();
  function move(t){
    t%=cycleTime;
    p.set(bayX,0,bayZ);
    forward.set(0,0,-1);
    let distance=0,docked=1;
    for(const [i,trip] of trips.entries()){
      arms[i](trip.coupling(t));
      docked*=1-easeRange(trip.leave-3,trip.leave,t)*easeRange(trip.home+3,trip.home,t);
      if(t>trip.home)distance+=trip.length;
      else if(t>=trip.leave)distance+=trip.sample(t,p,forward);
    }
    inlet.scale.y=.16+1.86*docked;
    heading.set(forward.x,forward.z);
    const front=fieldHeight(p.x+4.3*forward.x,p.z+4.3*forward.z);
    const rear=fieldHeight(p.x-4.3*forward.x,p.z-4.3*forward.z);
    const right=fieldHeight(p.x+2*forward.z,p.z-2*forward.x);
    const left=fieldHeight(p.x-2*forward.z,p.z+2*forward.x);
    p.y=(front+rear)/2;
    body.rotation.set(-Math.atan2(front-rear,8.6),Math.atan2(forward.x,forward.z),
      Math.atan2(right-left,4),'YXZ');
    roll(distance*radians);
  }
  move(0);
  return {move,p,heading};
}

// Project a rounded tank footprint along the sun, on both sides of
// the seam between the yard and the extended plain. Work in metres.
function tankerShade(shader,tanker,slope){
  pigments.onBeforeCompile(shader);
  shader.uniforms.tender={value:tanker.p};
  shader.uniforms.travel={value:tanker.heading};
  shader.uniforms.sunRun={value:slope};
  shader.fragmentShader=`
    uniform vec3 tender;
    uniform vec2 travel,sunRun;
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 rel=p-tender;
    if(dot(rel,rel)<1156.){
      vec2 s=rel.xz+rel.y*sunRun;
      // Along the vehicle, across it and across the light. The span
      // along each axis is the hull plus its four-metre projection.
      vec2 across=vec2(travel.y,-travel.x);
      vec2 side=normalize(vec2(sunRun.y,-sunRun.x));
      vec2 mid=s-sunRun*2.15;
      float end=abs(dot(mid,travel))-2.15*abs(dot(sunRun,travel));
      float edge=abs(dot(mid,across))-2.15*abs(dot(sunRun,across));
      float flank=abs(dot(mid,side))-3.65*abs(dot(side,travel));
      float shade=max(max(end-3.65,edge),flank);
      outgoingLight*=mix(vec3(.39,.42,.55),vec3(1.),smoothstep(1.75,2.4,shade));
    }
    #include <opaque_fragment>`);
}
