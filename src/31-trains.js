// Each car is built around its own centreline. +z points to the cab,
// y=0 is the crater floor and the railhead is 31 cm above it.
function runningGear(){
  box(navy,0,.85,0,2.52,.62,6.84);
  for(const z of [-2.4,2.4]){
    for(const s of [-1,1]){
      drum(rubber,s,.65,z,.35,.32,.35,0,0,PI/2,12);
      drum(alloy,s*1.17,.65,z,.235,.055,.235,0,0,PI/2,10);
      box(ink,s*1.21,.83,z,.2,.26,1.43);
    }
  }
  for(const side of [-1,1]){
    box(ink,side*1.27,.77,0,.21,.56,2.33);
    for(let i=-3;i<=3;i++)box(alloy,side*1.38,.8,i*.29,.08,.28,.13);
  }
}

// A few readers and commuters, seated facing the vestibule. Small
// profiles keep these figures inexpensive even from the far hillside.
function commuter(i,reading){
  const skin=[0xb96c47,0xf5b07c,0x854934,0xe29d6e][i%4];
  const hair=[0x30212a,0x8e4733,0x231e27,0x52342a][i%4];
  const suit=[teal,0xf2bb54,0x4e758d,0xbd4225,0xa2af55][i%5];
  const lean=reading?.127:.052;
  for(const s of [-1,1]){
    const x=s*.112;
    rod(suit,[x,.5,0],[x,.44,.42],.105,0,.089,7);
    rod(suit,[x,.44,.42],[x,.1,.49],.093,0,.064,7);
    box(ink,x,.086,.546,.15,.148,.253);
    rod(suit,[s*.204,.94,lean],[s*.246,.641,.125],.084,0,.064,7);
    rod(suit,[s*.246,.641,.125],[s*.149,reading?.754:.56,.394],.068,0,.046,7);
    stamp(detailGlobe,skin,pose(s*.149,reading?.76:.56,.418).scale(V(.059,.053,.077)));
  }
  profile(suit,[[.412,.18,.13],[.59,.188,.14],[.88,.234,.16,lean],
    [.986,.205,.127,lean],[1.045,.082,.084,lean]],0,9);
  drum(bone,0,1.016,lean,.103,.057,.091,0,0,0,8);
  local(0,1.162,lean+.036,reading?0:i%2?.54:-.52,()=>{
    profile(skin,[[-.118,.063,.078,.03],[-.046,.097,.119],[.051,.095,.102],[.116,.038,.045]],0,10);
    stamp(detailGlobe,hair,pose(0,.068,-.017).scale(V(.118,.105,.134)));
    stamp(detailGlobe,hair,pose(0,-.013,-.084).scale(V(.114,i%2?.155:.089,.079)));
    if(i%3===0)stamp(detailGlobe,hair,pose(0,.07,-.165).scale(V(.081,.078,.071)));
    for(const s of [-1,1])box(hair,s*.042,.003,.103,.025,.013,.012);
  },reading?.38:.01);
  if(reading)for(const s of [-1,1]){
    local(s*.113,.822,.436,s*.31,()=>{
      box(bone,0,0,0,.228,.308,.011);
      box(s>0?red:teal,0,.086,.007,.155,.05,.005);
      for(let j=0;j<4;j++)box(sand,0,.014-.028*j,.007,.172,.012,.005);
    },-.38);
  }
}

// Follow the roof line over both shoulders, where the glazing slopes
// down to the side windows. The gallery sees the tops of these walls.
function carriageWall(colour,z){
  const section=[[-1.64,1.18],[1.64,1.18],[1.64,3.338],[.58,3.761],
    [-.58,3.761],[-1.64,3.338]].map(([x,y])=>new THREE.Vector2(x,y));
  const wall=new THREE.ExtrudeGeometry(new THREE.Shape(section),{depth:.082,bevelEnabled:false});
  wall.setIndex(Array.from({length:wall.attributes.position.count},(_,i)=>i));
  stamp(wall,colour,pose(0,0,z-.041));
}

function passengerSaloon(number){
  interior=true;
  box(0xc78246,0,1.207,-.21,3.2,.032,6.68);
  for(const end of [-1,1]){
    const z=end>0?2.21:-2.69;
    carriageWall(sand,z+end*.36);
    panel(teal,0,2.27,z+end*.305,.78,1.96,.053,.13);
    for(const side of [-1,1]){
      const i=number*4+(side>0?2:0)+(end>0?1:0);
      local(side*1.04,1.225,z,end>0?PI:0,()=>{
        box(ink,0,.21,0,.54,.42,.46);
        panel(0xe86828,0,.68,-.231,.685,.796,.165,.114);
        box(0xff8c32,0,.42,.03,.68,.164,.597);
        box(0xffd790,0,.959,-.132,.54,.159,.05);
        if(i!==3 && i!==4)commuter(i,i===1 || i===6);
      });
    }
  }
  for(const side of [-1,1]){
    box(0xffe6a2,side*1.54,1.74,-.16,.11,.44,6.53,2);
    box(0xffe8a4,side*.44,3.685,-.21,.125,.05,6.39,2);
    rod(gold,[side*.67,1.215,.63],[side*.67,3.72,.63],.028,0,.028,6);
  }
  interior=false;
}

// Rounded end with a dark wraparound screen. The front carries twin
// headlamps and the trailing cab shows two red tail lights.
function trainCab(lead,band){
  local(0,0,2.76,0,()=>{
    const nose=(colour,rings,f=0)=>profile(colour,rings,f,17,true);
    nose(ivory,[[.96,0,0],[.96,1.21,.76],[1.14,1.58,1.02],[1.41,1.69,1.18],
      [2.26,1.69,1.18],[3.22,1.62,1.12],[3.52,1.51,1.02],[3.79,1.05,.74],
      [3.88,.65,.41],[3.88,0,0]]);
    nose(band,[[1.46,1.704,1.202],[1.93,1.704,1.202]]);
    nose(gold,[[1.98,1.703,1.197],[2.055,1.703,1.197]]);
    nose(0x192939,[[2.21,1.709,1.21],[3.16,1.66,1.17]],1);
    for(const s of [-1,1]){
      rod(ivory,[s*.96,2.19,1],[s*.94,3.25,.964],.047);
      local(s*.81,1.684,1.067,s*.365,()=>{
        panel(ink,0,0,0,.59,.312,.114,.117);
        for(const x of [-.125,.125])drum(lead?0xfff4bd:0xff3619,x,0,.073,.103,.045,.103,2,PI/2,0,10);
      });
    }
    box(navy,0,1.11,1.01,.71,.29,.45);
    panel(ink,0,3.342,1.086,1.72,.366,.175,.1);
    if(lead){
      drum(navy,0,3.918,.23,.13,.106,.105,0,0,0,16);
      drum(alloy,0,3.972,.23,.108,.023,.108,0,0,0,16);
    }
  });
}

// Seen at arm's length through the gallery glass. Tint a permanent
// ribbed amber lens instead of hiding the lamp between flashes.
function trainBeacon(name,offset){
  local(0,3.982,2.99,0,()=>{
    profile(0xffcb74,[[0,.087,.087],[.107,.081,.081],[.13,.061,.061],
      [.14,.034,.034],[.141,0,0]],2,16);
    for(const y of [.022,.05,.078,.106])
      drum(0xff8a30,0,y,0,.091-y*.045,.011,.09-y*.045,2,0,0,16);
    oval(0xfff3bd,-.027,.133,.029,.023,.009,.014,2);
  });
  const lens=flush(false);
  lens.name=name;
  lens.material=pigments.clone();
  if(!REDUCED)animated.push(t=>{
    const lit=((TEST?t:Date.now()/1000)+offset)%1<.2;
    lens.material.color.setHex(lit?0xffffff:0x904b41);
  });
  return lens;
}

function passengerCar(number){
  const lead=number===0;
  runningGear();
  box(ivory,0,1.098,-.38,3.31,.21,6.63);
  // Only the thin outer walls rise above the seats.
  for(const side of [-1,1]){
    const x=side*1.68;
    box(ivory,side*1.603,1.626,-.38,.15,.894,6.64);
    box(red,x,1.69,-.38,.073,.472,6.69);
    box(gold,x,2.014,-.38,.063,.074,6.69);
    box(ivory,x,3.24,-.38,.12,.229,6.69);
    box(ivory,x,2.67,-3.446,.122,1.22,.52);
    box(ivory,side*1.656,2.62,2.749,.136,1.13,.263);
    for(const [z,w] of [[-1.998,2.47],[1.77,2.004]]){
      local(x,2.597,z,side*PI/2,()=>{
        frameOpening(0,0,0,w+.12,1.202,.113,.235,.124,ivory);
        frameOpening(0,0,.009,w-.086,1.016,.049,.153,.136,navy);
        box(sand,0,0,0,.054,.97,.113);
      });
    }
    local(x,2.247,0,side*PI/2,()=>{
      panel(ink,0,0,0,1.58,2.33,.142,.233);
      for(const s of [-1,1]){
        panel(0xf57023,s*.359,0,.072,.69,2.146,.053,.107);
        panel(navy,s*.359,.345,.102,.492,.794,.025,.123);
        box(bone,s*.121,-.421,.11,.045,.246,.035);
      }
    });
    // Glazing turns over the shoulder of the car. Leave a view down
    // onto the seats from the elevated station gallery.
    local(side*1.143,3.54,-.34,0,()=>{
      for(const [z,w] of [[-2.975,.788],[.34,1.646],[3.026,.916]])
        box(ivory,0,0,z,1.26,.14,w,0,0,0,-side*.381);
      for(const z of [-1.658,2.11])box(sand,0,0,z,1.24,.104,.074,0,0,0,-side*.381);
    });
  }
  box(ivory,0,3.8,-.4,1.21,.165,6.67);
  for(const z of [-2.59,1.98]){
    box(teal,0,3.906,z,.99,.127,1.63);
    for(let i=-3;i<=3;i++)box(navy,0,3.982,z+.184*i,.69,.031,.072);
  }
  for(const z of [-3.66,2.769])carriageWall(ivory,z);
  // Ribbed pressure connection between permanently coupled cars.
  for(let j=0;j<5;j++)box(j%2?navy:rubber,0,2.31,-3.724-.066*j,2.73+.1*(j%2),2.4+.09*(j%2),.068);
  passengerSaloon(number);
  trainCab(lead,red);
  return flush(false);
}

function railGlass(car){
  // Four panes on each side share one sheet of drawn reflections.
  const positions=[],indices=[],uv=[];
  function pane(x1,y1,x2,y2,z0,z1){
    const i=positions.length/3;
    positions.push(x1,y1,z0,x1,y1,z1,x2,y2,z1,x2,y2,z0);
    indices.push(i,i+1,i+2,i,i+2,i+3);
    uv.push(0,0,1,0,1,1,0,1);
  }
  for(const s of [-1,1]){
    for(const [a,b] of [[-3.18,-.78],[.78,2.77]]){
      pane(s*1.68,2.045,s*1.68,3.15,a,b);
      pane(s*1.69,3.301,s*.571,3.757,a,b);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);
  const glazing=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({
    map:sheen,transparent:true,side:THREE.DoubleSide,depthWrite:false,color:0xc9f0ff
  }));
  glazing.material.forceSinglePass=true;
  car.add(glazing);
}

function freightCar(number){
  runningGear();
  box(teal,0,1.161,0,3.29,.34,7.44);
  box(ink,0,.92,0,.46,.39,8);
  if(!number){
    box(ivory,0,2.37,-.414,3.36,2.414,6.51);
    box(teal,0,1.69,-.47,3.42,.482,6.56);
    box(sand,0,3.641,-.32,2.92,.166,6.27);
    for(const s of [-1,1]){
      box(navy,s*1.694,2.706,1.86,.043,.93,1.85);
      for(let j=0;j<12;j++)box(navy,s*1.692,2.71,-3.117+.307*j,.052,.99,.184);
    }
    trainCab(true,teal);
  }else{
    for(const x of [-.815,.815]){
      drum(ivory,x,2.237,0,.8,5.91,.8,0,PI/2,0,14);
      for(const d of [-1,1]){
        tank(ivory,x,2.237,d*2.95,.8,.8,.544);
        drum(red,x,2.237,d*1.89,.831,.64,.831,0,PI/2,0,14);
        box(sand,x,1.46,d*2.46,1.64,.39,.45);
      }
      drum(navy,x,3.088,0,.272,.19);
    }
    if(number===3)for(const s of [-1,1])box(0xff3519,s*1.31,1.201,-3.744,.27,.15,.084,2);
  }
  return flush(false);
}
