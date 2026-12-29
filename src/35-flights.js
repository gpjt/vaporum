// Initial great-circle headings from Mare Vaporum, clockwise from north.
// Clarke is the trial orbital rendezvous, with a higher climb to the NE.
const ferryRoutes=[
  {id:'tranquillity',name:'Tranquillity',bearing:121.57},
  {id:'tycho',name:'Tycho',bearing:193.07},
  {id:'copernicus',name:'Copernicus',bearing:263.96},
  {id:'clarke',name:'Clarke Station',bearing:28,orbit:true}
];
const flightPeriod=1200, stand=V(apron[0],8.7,apron[1]);
let flightReview=null,projectFerry;
function ferryTime(t){
  if(REDUCED)return 8*3600+41*60+45;
  if(flightReview!==null)return flightReview+t;
  return TEST?t:Date.now()/1000;
}
function routeAt(i){
  return ferryRoutes[(i%ferryRoutes.length+ferryRoutes.length)%ferryRoutes.length];
}
function ferrySlot(now){
  // :10, :30, :50 UTC. A different ship lands five minutes after take-off.
  const slot=Math.floor(now/flightPeriod),departure=slot*flightPeriod+600;
  return {slot,dt:now-departure,out:routeAt(slot),inbound:routeAt(slot+2)};
}

// Integrate a linear ramp in acceleration, then a steady burn. Time runs
// backwards from touchdown for an approach. Velocity reverses but thrust
// still points back along the track, braking the incoming ferry.
function thrustDistance(t){
  return t<0?0:t<5?t*t*t/30:.5*(t-2.5)**2+25/24;
}
const flightCentre=V(),flightAxis=V(),shipAttitude=new THREE.Quaternion();
function flightPath(route,a,rate,t){
  const u=t-8, blend=clamp(u/5,0,1);
  const forward=route.orbit?2.45:3.85, rise=route.orbit?1.86:.12;
  const range=forward*thrustDistance(u);
  const height=.39*t*t+(rise-.78)*thrustDistance(u);
  // Align the centre of thrust with acceleration plus lunar gravity.
  const thrust=forward*blend*rate*rate;
  flightAxis.set(Math.sin(a)*thrust,1.62+(.78+(rise-.78)*blend)*rate*rate,-Math.cos(a)*thrust).normalize();
  shipAttitude.setFromUnitVectors(UP,flightAxis);
  flightCentre.set(stand.x+Math.sin(a)*range,stand.y+7.5+height,stand.z-Math.cos(a)*range);
  return height;
}

function passengerBridge(){
  const housing=new THREE.Group();
  scene.add(housing);
  housing.position.set(apron[0],8.5,apron[1]);
  housing.rotation.y=1.02;
  const sections=[];
  for(let i=0;i<3;i++){
    const r=1.19+i*.076;
    box(ivory,0,10.4,0,2.1,1.86+i*.124,2*r);
    for(const s of [-1,1])for(const x of [-.47,.47])
      box(navy,x,10.68,s*r,.76,.72,.07);
    box(alloy,-1.02,10.4,0,.105,1.93+i*.124,2*r+.13);
    if(!i)box(ink,-1.14,10.4,0,.22,2.11,2.61);
    const part=flush(false);
    part.name='Boarding gallery '+(i+1);
    housing.add(part);sections.push(part);
  }
  serviceCart(0,.25,0,.91);
  const cart=flush(false);cart.name='Apron service cart';housing.add(cart);
  return dt=>{
    const open=1-easeRange(-30,-18,dt)+easeRange(306,318,dt);
    for(const [i,section] of sections.entries())section.position.x=9.94-(5.75-i*1.89)*open;
    const away=easeRange(-54,-36,dt)-easeRange(321,339,dt);
    cart.position.set(-9.6-7.5*away,0,3.9-5.84*away);
  };
}

function ferryService(){
  const bridge=passengerBridge();
  const lamp=ferry(),vent=ferryVent(),body=flush(false);
  const hull=new THREE.Group(),ship=new THREE.Group();
  hull.add(body,lamp);
  if(vent)hull.add(vent);
  hull.position.y=-7.5;hull.rotation.y=1.22;
  body.name='Ferry hull';ship.name='Lunar ferry';
  ship.add(hull);scene.add(ship);
  const {power,steer}=ferryEngines(ship,hull);
  const grit=apronDust(),shade=ferryShade(body.geometry);
  function fly(seconds){
    const now=ferryTime(seconds),{dt,out,inbound}=ferrySlot(now);
    bridge(dt);
    const landing=dt>150,elapsed=landing?300-dt:dt;
    ship.visible=elapsed<70;
    if(!ship.visible){
      grit.visible=false;shade(100);
      return;
    }
    const route=landing?inbound:out,heading=route.bearing*PI/180;
    const rate=landing?.88:1,t=Math.max(0,elapsed)*rate;
    const height=flightPath(route,heading,rate,t);
    ship.quaternion.copy(shipAttitude);
    const distance=camera.position.distanceTo(flightCentre);
    const burn=landing?easeRange(-.4,.12,elapsed):easeRange(-1.3,-.08,elapsed);
    power(now,dt,height,burn,distance);
    steer(heading,landing,t);
    grit.visible=height<32 && burn>0;
    if(grit.visible)grit.sweep(now,burn*(1-easeRange(4,32,height)));
    shade(height);
  }
  // Use the final eye position after walking or tracking the flight.
  // Preserve angular size beyond the 600 m landscape clipping distance.
  projectFerry=()=>{
    if(!ship.visible)return;
    const distance=camera.position.distanceTo(flightCentre);
    const scale=Math.min(1,430/distance);
    ship.position.lerpVectors(camera.position,flightCentre,scale);
    ship.scale.setScalar(scale*(1-easeRange(2100,3400,distance)));
    ship.visible=ship.scale.x>0;
  };
  if(REDUCED)fly(0);
  else animated.push(fly);
}

// A brilliant throat, a short translucent fan and no smoke trail. The
// luminous point is still readable when the bell itself is sub-pixel.
function ferryEngines(ship,hull){
  const light=signalLamp('Main engine','#b2ddff');
  const throat=new THREE.Sprite(light);
  throat.position.y=.36;hull.add(throat);
  const core=new THREE.Mesh(new THREE.CircleGeometry(1.47,20),
    new THREE.MeshBasicMaterial({color:0xe8faff,transparent:true,depthWrite:false}));
  core.rotation.x=PI/2;core.position.y=.39;hull.add(core);
  const flare=new THREE.Mesh(new THREE.CylinderGeometry(1,4,1,24,1,true).translate(0,-.5,0),
    new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,side:THREE.DoubleSide,
      uniforms:{power:{value:0}},
      vertexShader:`
        varying float along;
        varying vec3 radial, eye;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          radial=normalMatrix*vec3(normal.x,0.,normal.z);
          along=-position.y;
          eye=-p.xyz;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying float along;
        varying vec3 radial, eye;
        uniform float power;
        void main(){
          float axial=abs(dot(normalize(eye),normalize(radial)));
          float mist=pow(1.-along,3.6)*(.05+.9*axial*axial);
          vec3 colour=mix(vec3(.94,1.,1.),vec3(.24,.48,.96),smoothstep(.0,.45,along));
          gl_FragColor=vec4(colour,power*mist);
          #include <colorspace_fragment>
        }`
    }));
  flare.position.y=.42;hull.add(flare);
  const trim=flare.clone();
  trim.material=flare.material.clone();
  trim.material.uniforms.power.value=.68;
  trim.rotation.z=-PI/2;
  trim.position.set(-3.42,10.43,0);
  const other=trim.clone();other.rotation.z=PI/2;other.position.x=3.42;
  hull.add(trim,other);
  function power(now,dt,height,burn,distance){
    flare.visible=throat.visible=core.visible=burn>0;
    core.material.opacity=burn;
    light.opacity=burn*.93;
    throat.scale.setScalar(11+Math.max(0,distance-150)*.024);
    flare.scale.set(1.47,Math.min(10,.41+height),1.47);
    flare.material.uniforms.power.value=burn*(.75+.06*Math.sin(now*31));
    const t=dt>150?dt-300:dt;
    const pulse=Math.max(0,1-Math.abs(t+5)/.37,1-Math.abs(t+3.45)/.26);
    trim.visible=other.visible=pulse>0;
    if(pulse>0){
      trim.scale.set(.23,4.6*pulse,.23);
      other.scale.copy(trim.scale);
    }
  }
  return {power,steer:attitudeJets(ship,trim)};
}

// Two ports just below the windows fire together on the side opposite
// the nose's motion. Their sideways components cancel. On approach the
// nose is coming back upright, so the opposite bank fires.
function attitudeJets(ship,trim){
  const bank=new THREE.Group();
  bank.name='Attitude jets';
  ship.add(bank);
  const material=trim.material.clone();
  for(const s of [-1,1]){
    const jet=trim.clone(),a=s*.68;
    jet.material=material;
    jet.position.set(3.38*Math.sin(a),11.4-7.5,3.38*Math.cos(a));
    jet.rotation.set(-PI/2,a,0,'YXZ');
    bank.add(jet);
  }
  return (heading,landing,t)=>{
    const turn=landing?13-t:t-8;
    const pulse=easeRange(-.16,.03,turn)*(1-easeRange(.92,1.3,turn))
      +.72*easeRange(1.59,1.72,turn)*(1-easeRange(2.07,2.4,turn));
    bank.visible=pulse>0;
    if(!bank.visible)return;
    bank.rotation.y=(landing?PI:0)-heading;
    material.uniforms.power.value=.95*pulse;
    for(const jet of bank.children)jet.scale.set(.36,8.5*pulse,.36);
  };
}

// The pad is paved. The loose material at its edge shoots radially
// outwards at a low angle. Each streak samples a short ballistic arc.
function apronDust(){
  const count=630,geometry=new THREE.BufferGeometry();
  const pos=new THREE.BufferAttribute(new Float32Array(count*6),3);
  geometry.setAttribute('position',pos);
  const dust=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({
    color:0xffe6c6,transparent:true,depthWrite:false
  }));
  dust.name='Apron dust';dust.frustumCulled=false;
  dust.position.set(apron[0],8.54,apron[1]);scene.add(dust);
  const grains=Array.from({length:count},(_,i)=>{
    const a=2.4*i,speed=14+10*Math.sin(i*17)**2;
    return {x:Math.cos(a),z:Math.sin(a),speed,life:.84+.57*Math.sin(i*31)**2,phase:i*.618};
  });
  dust.sweep=(now,power)=>{
    let i=0;
    for(const g of grains){
      const t=(now/g.life+g.phase)%1*g.life;
      for(let j=0;j<2;j++){
        const age=Math.max(0,t-.074*j),r=13.35+age*g.speed;
        pos.setXYZ(i++,g.x*r,.81*age*(g.life-age),g.z*r);
      }
    }
    pos.needsUpdate=true;
    dust.material.opacity=.18*power;
  };
  return dust;
}

// Project the hull once onto a plane perpendicular to the sunlight.
// The shadow travels across both pad and relief as the ferry lifts,
// clearing the near landscape before the pitch programme begins.
function ferryShade(geometry){
  const across=V(toSun.z,0,-toSun.x).normalize(),up=V().crossVectors(toSun,across);
  const map=sheet(256,256,(c,w,h)=>{
    const pos=geometry.attributes.position,ix=geometry.index.array;
    const p=V(),turn=pose(0,0,0,0,1.22,0);
    const xy=Array.from({length:pos.count},(_,i)=>{
      p.fromBufferAttribute(pos,i).applyMatrix4(turn);
      return [across.dot(p),up.dot(p)];
    });
    c.scale(w/24,h/24);c.translate(12,4);c.beginPath();
    for(let i=0;i<ix.length;i+=3){
      const [x,y]=xy[ix[i]],[u,v]=xy[ix[i+1]],[r,s]=xy[ix[i+2]];
      if((u-x)*(s-y)<=(v-y)*(r-x))continue;
      c.moveTo(x,y);c.lineTo(u,v);c.lineTo(r,s);c.closePath();
    }
    c.fill();
  });
  map.flipY=false;
  const foot=stand.clone();
  function cast(shader){
    shader.uniforms.ferryFoot={value:foot};
    shader.uniforms.ferryAcross={value:across};
    shader.uniforms.ferryUp={value:up};
    shader.uniforms.ferryStamp={value:map};
    shader.fragmentShader=`
      uniform vec3 ferryFoot, ferryAcross, ferryUp;
      uniform sampler2D ferryStamp;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 offset=p-ferryFoot;
      vec2 mark=(vec2(dot(offset,ferryAcross),dot(offset,ferryUp))+vec2(12.,4.))/24.;
      float shade=texture2D(ferryStamp,mark).a;
      outgoingLight*=mix(vec3(1.),vec3(.39,.42,.55),shade);
      #include <opaque_fragment>`);
  }
  // Sectors 4 and 5 already carry the tanker and train shadows. Keep
  // those shaders and add the ferry only on the ground it can reach.
  for(const name of ['Ferry pad','Mare beyond rim 4','Mare beyond rim 5','Mare beyond rim 6']){
    const mesh=scene.getObjectByName(name),ground=mesh.material;
    const soil=ground.clone();
    soil.onBeforeCompile=shader=>{ground.onBeforeCompile(shader);cast(shader);};
    soil.customProgramCacheKey=()=>ground.customProgramCacheKey()+'-ferry';
    mesh.material=soil;
  }
  return height=>{foot.y=stand.y+height};
}

// A small two-line indicator in the bay next to the ferry window. The
// times are the same UTC minutes as the trains to the Shuttle Apron.
function flightBoard(){
  const face=sheet(1024,352,()=>{});
  const a=225*PI/180;
  local(14.23*Math.cos(a),2.68,14.23*Math.sin(a),-PI/2-a,()=>{
    for(const s of [-1,1])drum(navy,s*.76,.54,0,.043,.48,.043,1,0,0,10);
    local(0,0,0,0,()=>{
      panel(ivory,0,0,0,2.52,1.005,.3,.108);
      panel(0xca7934,0,0,.15,2.43,.93,.055,.084,1);
      panel(ink,0,0,.18,2.39,.892,.053,.069);
      card(face,0,0,.208,2.31,.794).name='Artemis flights';
    },.18);
  });
  flush(false);
  let previous;
  animated.push(t=>{
    const now=Math.floor(ferryTime(t));
    if(previous===now)return;
    previous=now;
    const {slot,dt}=ferrySlot(now);
    const out=dt<32?slot:slot+1,arrival=dt<331?slot:slot+1;
    const depTime=out*flightPeriod+600,arrTime=arrival*flightPeriod+900;
    const c=face.image.getContext('2d');
    c.fillStyle='#192335';c.fillRect(0,0,1024,352);
    c.fillStyle='#f9b849';c.font='bold 47px monospace';
    c.fillText('LUNAR FERRIES',36,61);
    c.font='bold 38px monospace';
    c.fillText(railHM(now)+':'+String(now%60).padStart(2,'0')+' UTC',711,59);
    const until=depTime-now, due=arrTime-now;
    const rows=[
      ['TO',depTime,routeAt(out),until<=0?'LIFT OFF':until<=60?'T−'+String(until).padStart(2,'0')+' s':
        until<=150?'CLOSED':until<=810?'BOARDING':'ON TIME'],
      ['FROM',arrTime,routeAt(arrival+2),due<=0?'LANDED':due<=60?'APPROACH':'ON TIME']
    ];
    for(const [i,[way,time,route,state]] of rows.entries()){
      const y=85+91*i;
      c.fillStyle=i?'#223644':'#155055';c.fillRect(21,y,982,83);
      c.fillStyle='#ffcb6b';c.font='bold 47px monospace';c.fillText(railHM(time),38,y+57);
      c.fillStyle='#a1ded6';c.font='bold 31px monospace';c.fillText(way,216,y+54);
      c.fillStyle='#fff4d5';c.font='bold 43px monospace';c.fillText(route.name.toUpperCase(),318,y+57,405);
      c.fillStyle=state==='ON TIME'?'#9aeac7':'#ffc056';
      c.font='bold 40px monospace';c.fillText(state,771,y+56,213);
    }
    c.fillStyle='#d2e6df';c.font='bold 32px monospace';
    c.fillText('CLARKE STATION    /    CHANGE FOR EARTH',38,321);
    c.fillStyle='#12132429';
    for(let i=0;i<352;i+=4)c.fillRect(0,i,1024,1);
    face.needsUpdate=true;
  });
}
