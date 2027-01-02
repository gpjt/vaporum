// Mare Vaporum Railway. A single line through the crater, a local
// departure every two or three minutes and a gas train in the long gap.
// Offsets are UTC seconds from each ten-minute mark. +z runs south.
const railPeriod=600,railStop=6,railDwell=30;
const localServices=[
  {at:0,dir:-1,name:'MARE CENTRAL',mark:'book',for:'Library & market'},
  {at:120,dir:1,name:'SOUTH RIDGE',mark:'leaf',for:'Winter gardens'},
  {at:300,dir:-1,name:'SHUTTLE APRON',mark:'lander',for:'Ferry terminal'},
  {at:420,dir:1,name:'EAST WORKS',mark:'cog',for:'Foundry & assembly'}
];
const gasService={at:495,dir:-1,name:'GAS FREIGHT'};
const railTraffic=[...localServices,gasService];
let railReview=null;

// Distance from rest. Brake along the same curve as we accelerate,
// reaching 7.2 m/s in twelve seconds. The freight runs straight through.
function railDistance(t){
  return t<12?.3*t*t:7.2*(t-6);
}
function passingTrain(now){
  const phase=now%railPeriod;
  for(const service of railTraffic){
    const t=(phase-service.at+900)%railPeriod-300;
    if(t < -60 || t>30)continue;
    const freight=service===gasService;
    const distance=freight?6*t:t< -railDwell?-railDistance(-railDwell-t):railDistance(Math.max(0,t));
    const z=railStop+service.dir*distance;
    if(Math.abs(z)>(freight?164:156))continue;
    return {service,t,z,freight};
  }
  return null;
}

function railHM(seconds){
  const m=Math.floor(seconds/60)%1440;
  return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
}
function departures(now){
  const base=now-now%railPeriod;
  return localServices.map(service=>{
    const {at,name}=service;
    const time=base+at+(base+at<=now?railPeriod:0),left=time-now;
    const status=left<=4?'CLOSING':left<=27?'BOARD':left<=30?'DOCKING':left<=52?'DUE':'ON TIME';
    return {time,name,status,service};
  }).sort((a,b)=>a.time-b.time);
}

// Re-use the large indicator in the gallery. The enquiries terminal
// has a separate phosphor tube but reads the very same four rows.
let enamelBoard,deskTube;
function railIndicator(tube=false){
  if(tube)return deskTube=sheet(640,398,()=>{});
  return enamelBoard??=sheet(1024,352,()=>{});
}
function paintDepartures(now,rows){
  const clockText=railHM(now);
  const c=enamelBoard.image.getContext('2d');
  c.fillStyle='#182437';c.fillRect(0,0,1024,352);
  c.fillStyle='#ffbd43';c.font='bold 43px monospace';
  c.fillText('DEPARTURES',42,61);
  c.font='bold 28px monospace';c.fillText('MARE VAPORUM RAILWAY',364,57);
  c.fillStyle='#ffce66';c.font='bold 45px monospace';c.fillText(clockText,841,61);
  for(const [i,row] of rows.entries()){
    const y=82+i*65;
    c.fillStyle=i?'#202c3c':'#16434a';c.fillRect(28,y,968,59);
    c.font='bold 38px monospace';c.fillStyle=i?'#fff5ce':'#a7f5de';
    c.fillText(railHM(row.time),45,y+43);
    railBadge(c,row.service,217,y+29,49);
    c.fillText(row.name,261,y+43);
    c.fillStyle='#d5cec2';c.font='30px monospace';c.fillText('02',667,y+41);
    c.fillStyle=row.status==='ON TIME'?'#ffedcd':'#ffb839';
    c.font='bold 35px monospace';c.fillText(row.status,784,y+42);
  }
  enamelBoard.needsUpdate=true;
  const d=deskTube.image.getContext('2d');
  d.fillStyle='#153737';d.fillRect(0,0,640,398);
  d.font='bold 27px monospace';d.fillStyle=d.shadowColor='#adffbf';d.shadowBlur=5;
  const lines=['VAPORUM   /   PASSENGER ENQUIRIES','----------------------------------',
    ' DEPARTURES                  '+clockText,'',
    ...rows.map(r=>' '+railHM(r.time)+'  '+r.name.padEnd(14)+'02  '+r.status),'',' ROUTE > ▉'];
  lines.forEach((row,i)=>d.fillText(row,39,45+i*34));
  d.shadowBlur=0;d.fillStyle='#11373255';
  for(let i=0;i<398;i+=4)d.fillRect(0,i,640,1);
  deskTube.needsUpdate=true;
}

function stationPlatform(){
  // Pressure collars line up with the vestibules beneath the gallery.
  box(navy,-22.29,1.66,6,.22,3.32,16);
  for(const z of [2,10]){
    local(-22.45,2.24,z,-PI/2,()=>{
      panel(ink,0,0,0,2.17,2.57,.18,.23);
      frameOpening(0,0,.112,2.12,2.51,.13,.23,.11,gold);
      panel(teal,0,0,.13,1.79,2.18,.05,.15);
      box(ink,0,0,.159,.04,2.14,.02);
      for(const s of [-1,1])panel(navy,s*.41,.37,.17,.56,.67,.05,.08);
    });
  }
  box(ivory,-22.39,3.47,6,.31,.31,16.05);
  box(red,-22.54,3.46,6,.045,.12,16.06);
  legend('Vaporum Base','MARE VAPORUM RAILWAY   /   02',-22.44,2.33,6,-PI/2,4.92,'#145e60');
  flush();
  interior=true;
  panel(ink,-20.15,6.12,-1.7,3.58,1.32,.16,.13);
  card(railIndicator(),-20.15,6.12,-1.61,3.45,1.18).name='Platform 02 departures';
  stationGallery();
  flush(false);interior=false;
}

function railCollars(){
  for(const z of [2,10]){
    local(0,2.24,z,-PI/2,()=>{
      for(let j=0;j<5;j++)box(j%2?navy:rubber,0,0,(j+.5)/5,1.88+j%2*.1,2.28+j%2*.1,.205);
      box(gold,0,0,.966,2,2.4,.068);
    });
  }
  const link=flush(false);
  link.name='Platform bellows';
  link.position.x=-22.62;
  return link;
}

// Look down the bore along local +Z. Matching chamfered frames and
// pairs of guide lights get darker further back. The two open ends
// of the hill use the same lining as the receiving shed.
function railTunnel(z,y,direction,depth){
  local(-25,y,z,direction>0?0:PI,()=>{
    box(0x100e19,0,2.25,depth+.1,5.62,4.7,.2,2);
    box(0x262635,0,4.53,depth/2,5.3,.14,depth,2);
    for(const s of [-1,1]){
      box(0x323143,s*2.56,2.26,depth/2,.12,4.52,depth,2);
      box(0x443c44,s*2.29,.35,depth/2,.45,.46,depth,2);
    }
    const beams=[0x86818a,0x575361,0x484555,0x403d4d,0x363544,0x2d2c3b,0x242331,0x1b1925];
    const lamps=[0xffcd6c,0xffbb4e,0xffab43,0xef9240,0xdf7835,0xb45630,0x853825,0x49252a];
    for(const [i,beam] of beams.entries()){
      const d=i*2.1,lamp=lamps[i];
      if(d>=depth)break;
      box(beam,0,4.374,d,3.8,.21,.23,2);
      for(const s of [-1,1]){
        box(beam,s*2.393,2,d,.239,3.78,.23,2);
        box(beam,s*2.09,4.07,d,.24,1.005,.23,2,0,0,s*.784);
        box(lamp,s*2.18,2.99,d-.04,.225,.124,.23,2);
        if(y===0)box(lamp,s*1.72,4.23,d-.08,.37,.11,.14,2);
      }
    }
  });
}

// The covered ramp connects two visible levels. Keep each car separate
// so the tail can still be in the crater as the engine reaches the mare.
function railCar(car,offset,reverse=false){
  // Fade each point on the moving car into the lining's deep shadow.
  // Even the lit panels and glazing must follow the end into the bore.
  car.traverse(part=>{
    if(part.material===pigments)part.material=pigments.clone();
    part.material.onBeforeCompile=railLighting;
  });
  return (z,dir)=>{
    const centre=z+dir*offset,d=Math.abs(centre);
    // Hide the car only after the last four metres clear the back wall.
    const below=d<tunnelEnd+4;
    car.visible=below || (d>91 && d<151);
    car.position.set(-25,below?0:8.57,centre);
    car.rotation.y=(dir<0)!==reverse?PI:0;
  };
}

function railLighting(shader){
  if(this.isMeshLambertMaterial)pigments.onBeforeCompile(shader);
  shader.vertexShader='varying float railZ;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    railZ=(modelMatrix*vec4(transformed,1.)).z;
    #include <project_vertex>`);
  shader.fragmentShader='varying float railZ;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float zRail=abs(railZ);
    // Clip the hidden ends behind the back walls, including the
    // upper ramp as seen from Artemis.
    if((zRail>${tunnelEnd+.03} && zRail<95.05) || zRail>145.65)discard;
    bool lower=zRail<90.;
    float depth=lower?zRail-${tunnelMouth}:max(102.-zRail,zRail-135.6);
    // Let the lamps recede past a succession of ribs after the cab
    // has gone into shadow. The upper bores have a shorter run.
    float lit=${this.isMeshLambertMaterial?'float(lower && finishType==2.)':'0.'};
    float dark=smoothstep(-.25,lower?3.7:2.1,depth)*(1.-lit*.82);
    outgoingLight*=mix(vec3(1.),vec3(.22,.25,.37),dark);
    float fade=lower?smoothstep(3.+lit*6.,${tunnelEnd-tunnelMouth-.25},depth):smoothstep(.85,6.6,depth);
    outgoingLight=mix(outgoingLight,vec3(.005,.004,.01),fade);
    #include <opaque_fragment>`);
}

// Project a carriage-width shadow along the same low Sun as the
// harvesters. The track is straight, so this needs no extra shadow map.
function trainShade(){
  const consist=new THREE.Vector3(200,0,0);
  const ground=pigments.clone();
  ground.onBeforeCompile=shader=>{
    pigments.onBeforeCompile(shader);
    shader.uniforms.consist={value:consist};
    shader.uniforms.castSlope={value:new THREE.Vector2(-toSun.x/toSun.y,-toSun.z/toSun.y)};
    shader.fragmentShader='uniform vec3 consist; uniform vec2 castSlope;\n'+
      shader.fragmentShader.replace('#include <opaque_fragment>',`
        float trackX=p.x+25., trackZ=p.z-consist.x;
        if(abs(trackX)<2.06 && p.y<.34 && abs(p.z)<90.){
          float depth=smoothstep(${tunnelMouth},${tunnelEnd}.0,abs(p.z));
          outgoingLight=mix(outgoingLight,vec3(.005,.004,.01),depth);
        }
        if(trackX > -2. && trackX < 21. && abs(trackZ)<32. && finishType!=2.){
          float upper=step(90.,abs(p.z));
          float height=consist.z+upper*8.57-p.y;
          // Only the part of the train in daylight casts a shadow.
          // Clip before projection so the shadow cannot precede the
          // nose out of the side of the tunnel under the low Sun.
          vec2 stretch=upper<.5?vec2(-70.,70.):
            (p.z<0.?vec2(-135.5,-102.):vec2(102.,135.5));
          float startZ=max(stretch.x,consist.x-consist.y);
          float endZ=min(stretch.y,consist.x+consist.y);
          float nearH=max(0.,(trackX-1.68)/castSlope.x);
          float farH=min(height,(trackX+1.68)/castSlope.x);
          float ends=max(p.z-castSlope.y*nearH-endZ,startZ-p.z+castSlope.y*farH);
          float edge=max(ends,(nearH-farH)*castSlope.x);
          float exposed=smoothstep(0.,.45,endZ-startZ);
          outgoingLight*=mix(vec3(1.),vec3(.41,.44,.55),exposed*(1.-smoothstep(-.22,.25,edge)));
        }
        #include <opaque_fragment>`);
  };
  for(const name of ['Graded floor','Railway crossing','Station track',
      'Northern track','Southern track','Mare beyond rim 2','Mare beyond rim 5'])
    scene.getObjectByName(name).material=ground;
  return consist;
}

function startRailway(){
  const record=seismicStation();
  interior=true;
  const setClock=platformClock(railClockFace);
  flush(false);interior=false;
  const shade=trainShade();
  const link=railCollars();
  const destination=sheet(640,112,()=>{});
  function display(car){
    const face=card(destination,0,3.348,3.938,1.526,.267);
    car.add(face);
  }
  const passengers=[0,1].map(i=>{
    const car=passengerCar(i);
    car.name='Local '+(i+1);
    railGlass(car);
    display(car);
    if(!i)car.add(trainBeacon('Local mast light',.23));
    return railCar(car,i===0?4:-4,i===1);
  });
  const wagons=[0,1,2,3].map(i=>{
    const car=freightCar(i);
    car.name='Freight '+(i+1);
    if(!i){
      const label=sheet(640,112,c=>writeDestination(c,gasService.name));
      car.add(card(label,0,3.348,3.938,1.526,.267));
      car.add(trainBeacon('Freight mast light',.79));
    }
    return railCar(car,12-i*8);
  });
  function writeDestination(c,name){
    c.fillStyle='#192334';c.fillRect(0,0,640,112);
    c.textAlign='center';c.font='bold 80px monospace';c.fillStyle='#ffde84';
    c.fillText(name,320,84,612);
  }
  let second,boardKey,shown;
  function updateRail(t){
    const now=REDUCED?8*3600+41*60+45:TEST?t:railReview===null?Date.now()/1000:railReview+t;
    record(now);
    if(Math.floor(now)!==second){
      second=Math.floor(now);
      setClock(second);
      const rows=departures(second),key=railHM(second)+rows[0].status;
      if(key!==boardKey){
        paintDepartures(second,rows);
        boardKey=key;
      }
    }
    const train=passingTrain(now);
    const local=train && !train.freight,goods=train && train.freight;
    for(const move of passengers)move(local?train.z:200,local?train.service.dir:1);
    for(const move of wagons)move(goods?train.z:200,-1);
    if(local && train.service!==shown){
      shown=train.service;
      writeDestination(destination.image.getContext('2d'),shown.name);
      destination.needsUpdate=true;
    }
    link.visible=!!local && train.t>=-railDwell && train.t<0;
    if(link.visible)link.scale.x=.03+.57*easeRange(-railDwell,-railDwell+3,train.t)*easeRange(-1,-4,train.t);
    shade.set(train?train.z:200,goods?15.9:7.9,goods?3.14:3.8);
  }
  updateRail(0);
  if(!REDUCED)animated.push(updateRail);
}
