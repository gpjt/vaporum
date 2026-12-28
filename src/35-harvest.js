// Two double-ended solar harvesters seen broadside from Artemis.
// x is the centre of a strip, z the north end of the chassis travel.
const harvestLanes=[
  {x:-262,z:-68,length:80,delay:0},
  {x:-396,z:-218,length:112,delay:32}
];
const harvestHeight=x=>9.6+5.1*easeRange(-288,-366,x);
const wheelRadius=1.72, bogies=[-11.25,-7.55,-1.85,1.85,7.55,11.25];
const chute={x:4.36,y:2.43,z:17.2};

// A four-second ramp at either end of each run, then a six-second
// stop to let the last grains settle before the other chute starts.
const rampTime=4, travelTime=204, passTime=travelTime+6, cycleTime=2*passTime;
function harvestRun(seconds,speed){
  const t=(seconds+cycleTime)%cycleTime,u=Math.min(travelTime,t%passTime);
  const ramp=t=>t*t/(2*rampTime);
  const full=travelTime-rampTime;
  const d=u<rampTime?ramp(u):u>full?full-ramp(travelTime-u):u-rampTime/2;
  return speed*(t<passTime?d:full-d);
}

function collectorBody(){
  const yellow=0xffb515;
  for(const z of [-9.4,0,9.4]){
    for(const s of [-1,1]){
      box(yellow,s*5.87,2.44,z,.41,.69,4.14);
      drum(sand,s*6.08,2.42,z,.52,.36,.52,0,0,PI/2,8);
    }
  }
  // A low open chassis, with articulated pairs of wheels either side.
  box(navy,0,3.01,0,6.6,1.14,27.8);
  for(const s of [-1,1]){
    for(const z of bogies){
      rod(gold,[s*3.3,3.85,z+.7],[s*4.38,wheelRadius,z],.41,0,.32,6);
      drum(navy,s*3.6,wheelRadius,z,.48,1.86,.48,0,0,PI/2,8);
    }
    box(yellow,s*3.62,4,0,1.17,.82,28.2);
    for(const z of [-11,0,11])box(red,s*3.62,4,z,1.23,.86,1.08);
    // Scoop and return chute at each end. The trailing chute throws
    // the spent regolith clear of the wheels.
    for(const side of [-1,1]){
      rod(yellow,[side*3.57,3.88,s*12.95],[side*4.35,1.3,s*16.1],.38,0,.29,6);
      box(yellow,side*chute.x,2.25,s*16.04,1.94,.94,2.25,0,-s*.18);
      box(ink,side*chute.x,chute.y,s*chute.z,1.57,.6,.22,0,-s*.18);
    }
    drum(yellow,0,1.04,s*16.6,1.02,12.4,1.02,0,0,PI/2,12);
    for(const x of [-5.7,-2.85,0,2.85,5.7])
      drum(ink,x,1.04,s*16.6,1.09,.22,1.09,0,0,PI/2,12);
    for(const side of [-1,1]){
      drum(ink,side*6.21,1.04,s*16.6,.68,.17,.68,0,0,PI/2,8);
      rod(gold,[side*6.17,1.04,s*16.6],[side*4.08,4.69,s*12.61],.24,0,.33,6);
      rod(alloy,[side*5,2.17,s*15.3],[side*4.2,3.8,s*10],.18,1,.32,6);
    }
    box(yellow,0,2.82,s*14.37,7.8,.51,4.59,0,s*.55);
    // Pressure vessels and matching red bands on the gas train.
    for(const z of [-8.7,0,8.7]){
      drum(ivory,s*2.35,5.98,z,1.62,5.74,1.62,0,PI/2,0,12);
      for(const end of [-1,1]){
        tank(ivory,s*2.35,5.98,z+end*2.85,1.61,1.61,1.04);
        drum(red,s*2.35,5.98,z+end*2.09,1.68,.64,1.68,0,PI/2,0,12);
      }
    }
  }
  // The reflecting foil faces the low south-west Sun. From the east
  // window we mostly see the ribs, trusses and pipework behind it.
  rod(gold,[4.27,8.13,-12],[4.27,8.13,12],.14);
  rod(navy,[1.52,8.52,-10.51],[1.52,8.52,10.51],.28);
  for(const s of [-1,1]){
    rod(sand,[1.52,8.52,s*8.7],[.98,12.41,0],.17);
    for(const z of [1,6,11])rod(gold,[4.27,8.13,s*z],[3.88,4.14,s*z],.1);
  }
  for(const z of [-8.7,0,8.7]){
    const h=z===0?13.25:11.42;
    for(const s of [-1,1]){
      rod(yellow,[s*3.86,4.27,z],[.85,h,z],.33,0,.22,7);
      rod(navy,[3.79,4.25,z+s*3.15],[1.55,h-1,z],.19,0,.16,6);
    }
    local(0,h,z,.56,()=>{
      for(let j=-2;j<=2;j++){
        const a=j*.224;
        local(-7*(1-Math.cos(a)),7*Math.sin(a),0,0,()=>{
          box(0xe4ddbb,0,0,0,.27,1.58,6.32);
          box(alloy,-.16,0,0,.07,1.54,6.29,1);
          for(const s of [-1,1])box(sand,.18,0,s*2.99,.23,1.58,.22);
        },0,a);
      }
      for(const s of [-1,1]){
        box(gold,-1.02,s*3.72,0,.36,.26,6.46);
        rod(ink,[-1.02,s*3.72,0],[-3.4,0,0],.115,0,.115,6);
        for(const v of [-1,1])rod(sand,[-.78,s*3.65,v*2.98],[1.15,0,0],.138,0,.24,5);
      }
      rod(gold,[-3.4,0,-3.29],[-3.4,0,3.29],.24);
      drum(red,.86,0,0,.69,1.35,.69,0,0,PI/2,8);
    },0,-.21);
  }
  // An inspection gondola and a small service deck give the scale.
  rod(yellow,[3.55,4.18,12],[4.99,8.6,12],.46);
  rod(gold,[3.92,4.18,9.7],[5.7,7.51,13.89],.21);
  tank(ivory,5,8.71,12,1.89,1.43,2.1);
  drum(ink,5,9.34,12,1.98,1.19,1.76,0,0,0,12);
  tank(ivory,5,9.98,12,1.89,.79,1.95);
  box(gold,5,7.52,12,4.43,.44,4.64);
  rod(ink,[5,10,12],[5,13.43,12],.09);
  box(red,4.05,5.81,-12.1,.94,2.53,1.49);
  rod(alloy,[4.27,6.91,-12],[4.27,10.56,-12],.17);
  rod(sand,[4.27,10.56,-12],[2.12,12.41,-9.6],.12);
  return flush(false);
}

function collectorAxle(){
  for(const s of [-1,1]){
    drum(ink,s*4.43,0,0,wheelRadius,1.63,wheelRadius,0,0,PI/2,16);
    drum(alloy,s*5.26,0,0,1.29,.21,1.12,0,0,PI/2,12);
    drum(navy,s*5.4,0,0,.88,.18,.88,0,0,PI/2,10);
    drum(gold,s*5.56,0,0,.5,.21,.5,0,0,PI/2,8);
    box(ivory,s*5.54,.8,0,.17,.58,.2);
  }
  const axle=flush(false);
  scene.remove(axle);
  return axle.geometry;
}

function harvesters(){
  const first=collectorBody(),axle=collectorAxle();
  const rigs=[],cut=new THREE.Vector2(),collectors=[],drivers=[];
  for(const [i,lane] of harvestLanes.entries()){
    const body=i?first.clone(false):first;
    body.name='Harvester '+(i+1);
    if(i)scene.add(body);
    collectors.push(body);
    // Keep the lens legible at the same apparent size as the ferry's.
    body.add(vehicleLamp(body.name+' mast light',5,13.55,12,i?1.04:.68,(i+1)/3));
    rigs.push(body.position);
    const wheels=new THREE.InstancedMesh(axle,pigments,bogies.length);
    wheels.receiveShadow=false;
    body.add(wheels);
    const transform=new THREE.Matrix4();
    const speed=lane.length/(travelTime-rampTime);
    const spray=REDUCED?null:harvestDust(body,speed);
    function move(t){
      const seconds=(t+lane.delay)%cycleTime,d=harvestRun(seconds,speed);
      body.position.set(lane.x,harvestHeight(lane.x),lane.z+d);
      const pass=seconds%passTime;
      cut.setComponent(i,(seconds<passTime?1:-1)*Math.min(1,pass/8,(passTime-pass)/8));
      transform.makeRotationX(d/wheelRadius);
      bogies.forEach((z,k)=>wheels.setMatrixAt(k,transform.setPosition(0,wheelRadius,z)));
      wheels.instanceMatrix.needsUpdate=true;
      if(spray)spray(seconds,d);
    }
    move(85);
    drivers.push(move);
  }
  const tanker=gasTanker(collectors);
  if(!REDUCED)animated.push(t=>{
    const seconds=TEST?t:fieldStart===null?Date.now()/1000:fieldStart+t;
    for(const drive of drivers)drive(seconds);
    tanker.move(seconds);
  });
  harvestGround(first.geometry,rigs,cut,tanker);
}

// No drag or lingering cloud. Find the position of the moving chute at
// launch, then follow each grain until it meets the surface again.
function harvestDust(body,cruise){
  const count=700,positions=new THREE.BufferAttribute(new Float32Array(count*3),3);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',positions);
  geometry.boundingSphere=new THREE.Sphere(V(0,3,0),38);
  const grains=Array.from({length:count},(_,i)=>{
    const side=i%2?1:-1,vy=(side>0?2.45:1.55)+1.16*rand();
    const flight=(vy+Math.sqrt(vy*vy+2*1.62*chute.y))/1.62;
    // Whole bursts per cycle, so even a grain in flight wraps cleanly.
    const interval=cycleTime/Math.floor(cycleTime/(flight+.2+rand()));
    return {side,vy,flight,interval,phase:rand()*interval,
      out:.14+rand()*.27,back:2.07+rand()*.83};
  });
  const dust=new THREE.Points(geometry,new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{scale:{value:renderer.getPixelRatio()}},
    vertexShader:`
      uniform float scale;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=scale*clamp(352./gl_Position.w,1.5,4.2);
      }`,
    fragmentShader:`
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(1.,.87,.69,.27*max(0.,1.-4.*dot(p,p)));
        #include <colorspace_fragment>
      }`
  }));
  dust.name='Falling regolith';
  body.add(dust);
  return (t,d)=>{
    let n=0;
    for(const g of grains){
      const age=(t+g.phase)%g.interval;
      if(age>=g.flight)continue;
      const launch=t-age,pass=(launch+cycleTime)%passTime;
      if(pass<2 || pass>=travelTime-2)continue;
      const sign=launch>=0 && launch<passTime?1:-1;
      const speed=cruise*Math.min(1,pass/rampTime,(travelTime-pass)/rampTime);
      positions.setXYZ(n++,g.side*(chute.x+g.out*age),chute.y+g.vy*age-.81*age*age,
        harvestRun(launch,cruise)-d-sign*(chute.z+(g.back-speed)*age));
    }
    geometry.setDrawRange(0,n);
    positions.needsUpdate=true;
    dust.visible=n>0;
  };
}

// Both chassis have the same silhouette. Project it down the sunlight
// once, then slide that print across the actual relief under each rig.
// No moving shadow pass and no second surface on top of the regolith.
function harvestGround(chassis,rigs,cut,tanker){
  const slope=new THREE.Vector2(-toSun.x/toSun.y,-toSun.z/toSun.y);
  const shade=sheet(256,256,(c,w,h)=>{
    c.scale(w/88,h/88);c.translate(12,66);
    const p=chassis.attributes.position,ix=chassis.index.array;
    const x=i=>p.getX(i)+slope.x*p.getY(i),z=i=>p.getZ(i)+slope.y*p.getY(i);
    c.fillStyle='white';c.beginPath();
    for(let i=0;i<ix.length;i+=3){
      const a=ix[i],b=ix[i+1],d=ix[i+2];
      if((x(b)-x(a))*(z(d)-z(a))<=(x(d)-x(a))*(z(b)-z(a)))continue;
      c.moveTo(x(a),z(a));c.lineTo(x(b),z(b));c.lineTo(x(d),z(d));c.closePath();
    }
    for(const z of bogies)c.rect(-5.3,z-1.6,15,3.2);
    c.fill();
  });
  shade.flipY=false;
  const soil=pigments.clone();
  soil.onBeforeCompile=shader=>{
    tankerShade(shader,tanker,slope);
    shader.uniforms.rigs={value:rigs};
    shader.uniforms.midpoint={value:new THREE.Vector2(...harvestLanes.map(lane=>lane.z+lane.length/2))};
    shader.uniforms.halfRun={value:new THREE.Vector2(...harvestLanes.map(lane=>lane.length/2))};
    shader.uniforms.cut={value:cut};
    shader.uniforms.slope={value:slope};
    shader.uniforms.imprint={value:shade};
    shader.fragmentShader=`
      uniform vec3 rigs[2];
      uniform vec2 slope, midpoint, halfRun, cut;
      uniform sampler2D imprint;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      for(int i=0;i<2;i++){
        vec3 delta=p-rigs[i];
        vec2 uv=(delta.xz+slope*delta.y+vec2(12.,66.))/88.;
        float shadow=texture2D(imprint,uv).a;
        float contact=(1.-smoothstep(4.,7.,abs(delta.x)))*(1.-smoothstep(13.,18.,abs(delta.z)));
        outgoingLight*=mix(vec3(1.),vec3(.39,.42,.55),max(contact,shadow));
        // Old rake marks stay fixed. Fresh spoil darkens the return
        // strip aft of the machine as the trailing chute passes over it.
        float lane=(1.-smoothstep(5.7,6.45,abs(delta.x)+fleck.r*.48))*
          (1.-smoothstep(17.,26.,abs(p.z-midpoint[i])-halfRun[i]));
        float fresh=smoothstep(12.,17.,-delta.z*cut[i]);
        outgoingLight*=1.-lane*(.16+.2*fresh+.1*sin(delta.x*3.1)+.09*fleck.g);
      }
      #include <opaque_fragment>`);
  };
  scene.getObjectByName('Western plain').material=soil;
  const yard=pigments.clone();
  yard.onBeforeCompile=shader=>tankerShade(shader,tanker,slope);
  for(const sector of [3,4])scene.getObjectByName('Mare beyond rim '+sector).material=yard;
}
