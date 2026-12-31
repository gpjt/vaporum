// One design for each colour on the shared joining panel. Keep identity
// independent of the order in which the server introduces visitors.
const cast=[
  {name:'Cyan',skin:0x99533e,tint:0x6a382f,hair:0x251920,gleam:0x452a29,cut:'curls',jaw:1.04,width:1.02,height:1.03,band:ivory},
  {name:'Rose',skin:0xedaa80,tint:0xaf5e40,hair:0x5c2a21,gleam:0x884325,cut:'bob',jaw:.92,width:.95,height:.97,band:gold,studs:true},
  {name:'Violet',skin:0xc5794e,tint:0x853c2e,hair:0x211c28,gleam:0x463036,cut:'bun',jaw:.98,width:1.03,height:.94,band:ivory,studs:true},
  {name:'Mint',skin:0xe9a775,tint:0x965238,hair:0x514847,gleam:0xb8a69a,cut:'part',jaw:1.09,width:1.09,height:1,band:navy},
  {name:'Amber',skin:0x804332,tint:0x552830,hair:0x281b28,gleam:0x502e34,cut:'halo',jaw:.95,width:.96,height:1.045,band:navy,studs:true},
  {name:'Ivory',skin:0xd38c5d,tint:0x974930,hair:0x291e22,gleam:0x553229,cut:'sweep',jaw:1.05,width:1,height:.98,band:teal}
];

function visitorStyle(colour){
  const rgb=wwwadCleanColour(colour);
  const index=WWWAD_SWATCHES.indexOf(rgb.toLowerCase());
  // A portal can bring a colour from outside our six swatches.
  const design=cast[index<0 ? parseInt(rgb.slice(1),16)%cast.length : index];
  const cloth=new THREE.Color(rgb), hsl={};
  cloth.getHSL(hsl,THREE.SRGBColorSpace);
  // Keep the hue, with enough room above it for painted highlights.
  if(hsl.s>.35) cloth.setHSL(hsl.h,.83*hsl.s,.79*hsl.l,THREE.SRGBColorSpace);
  return {...design,cloth};
}

function visitorHair({hair,gleam,cut}){
  if(cut==='curls' || cut==='halo'){
    const full=cut==='halo';
    oval(hair,0,full?.111:.089,-.038,full?.152:.115,full?.127:.098,full?.156:.124);
    for(let i=0;i<24;i++){
      const a=i*2.4,r=full?.047:.033;
      const front=Math.max(0,Math.cos(a));
      oval(i%4?hair:gleam,(full?.116:.086)*Math.sin(a),.061+.027*Math.sin(i*.82)+front*(full?.075:.037),
        (full?.125:.092)*Math.cos(a)-.024,r,r*1.15,r);
    }
    for(const s of [-1,1]) oval(hair,s*.088,.018,.014,.017,.05,.039);
  }else if(cut==='bun'){
    oval(hair,0,.127,-.129,.085,.081,.072);
    hoop(gold,0,.115,-.097,.069,.006,.56,0,1);
    for(const s of [-1,1]){
      oval(hair,.085*s,.045,-.012,.025,.076,.085,0,.32);
      for(let j=0;j<4;j++)oval(j%2?hair:gleam,s*(.053+.008*j),.102,-.017,.02,.046,.11,0,.27,0,s*.56);
      hoop(gold,s*.101,-.053,.009,.019,.003,0,.42*s,1);
    }
  }else{
    const bob=cut==='bob', grey=cut==='part';
    for(const s of [-1,1]){
      oval(hair,.081*s,bob?-.019:.014,-.044,.037,bob?.119:.084,.087,0,.12);
      for(let j=0;j<5;j++) oval(j%3?hair:gleam,s*(.074+j*.006),bob?-.064:.008,-.072+j*.021,
        .014,bob?.084:.057,.029,0,-.25,0,-s*.13);
    }
    for(let i=0;i<12;i++){
      const u=i/11, side=grey?-1:1;
      oval(i%4===0?gleam:hair,side*(-.072+.145*u),.074+.025*Math.sin(u*PI)+(grey?.02:0),
        .065+.015*Math.sin(u*PI),.019,.046,.034,0,.22,0,-side*(bob?.64:1.05));
    }
    if(!bob) for(const s of [-1,1]){
      oval(hair,s*.019,-.05,.098,.023,.009,.009,0,0,s*.22,-s*.24);
      if(grey){
        hoop(ink,s*.039,.001,.109,.032,.0035,0,.19*s,1);
        rod(ink,[s*.069,.013,.105],[s*.093,.008,-.01],.003);
      }
    }
    if(grey) rod(ink,[-.01,.008,.113],[.01,.008,.113],.0035);
  }
}

// Work at the middle of a straight run of footprints so both boots
// have room for a complete swing, including the time clear of the floor.
const visitorSteps=Array.from({length:14},(_,i)=>{
  const side=i%2?1:-1,z=i*.8;
  return {x:0,z,yaw:0,side,footX:side*.058,footZ:z};
});

// A visitor keeps the same lead foot when the airlock changes their outfit.
function visitorStride(gait,v,t){
  const speed=REDUCED?0:v.speed||0;
  const walking=strideEase(speed/.56);
  // At full running speed, 80 cm per step would mean seven steps
  // a second. Stretch the flight, keeping the planted foot moving
  // back at the visitor's ground speed during contact.
  const rate=speed/(.8*v.s), stretch=Math.max(1,rate/1.65);
  const dt=Math.max(0,t-(gait.time??t));
  gait.time=t;
  const phase=gait.phase=walking?(gait.phase+dt*rate/stretch)%2:0;
  const i=6+Math.floor(phase), side=visitorSteps[i].side;
  const land=.5-(.5-flight)/stretch, p=phase%1;
  const u=p<land ? p*flight/land : p>1-land ? 1-(1-p)*flight/land : .5+(p-.5)*stretch;
  const support=side*Math.sin(PI*u)*walking;
  const twist=side*Math.cos(PI*u)*walking;
  gait.walking=walking;
  gait.i=i;
  gait.u=u;
  gait.support=support;
  gait.twist=twist;
}

// Let the camera follow the standing figure, without copying its idle
// sway or its lunar stride. The head scales less than the rest of the body.
const restLift=.012;
function standingEyes(height=1){
  return (headPivot+restLift)*height+(faceHeight+pupilOffset-headPivot)*Math.sqrt(height);
}
function indoorVisitor(style){
  const rig=travellerRig(0,0,0);
  const {root,pelvis,waist,head,eyes,upper,free}=rig;
  eyes.name='visitor eyes';
  upper.position.set(.197,1.35,0);
  const legs=[],wasInside=interior;
  interior=visitorDetails=true;
  try{
    legs.push(walkingLeg(root,-1,style),walkingLeg(root,1,style));
    traveller(0,0,0,false,{...rig,walking:true,style});
  }finally{
    interior=wasInside;
    visitorDetails=false;
  }
  const figure=new THREE.Group();
  scene.add(figure);
  figure.add(root);
  root.position.y=0;
  root.add(card(shade,0,.007,0,1.09,1.23,0,-PI/2,true));
  head.scale.x=1/Math.sqrt(style.width);
  head.scale.y=1/Math.sqrt(style.height);
  let lastPhase,lastWeight;
  function pose(v,matrix,t,gait){
    figure.matrixAutoUpdate=false;
    figure.matrix.copy(matrix);
    figure.matrixWorldNeedsUpdate=true;
    const {phase,walking,i,u,support,twist}=gait;
    const rest=(1-walking)*(style.studs?1:-1);
    if(phase!==lastPhase || walking!==lastWeight){
      for(const leg of legs) leg.setStep(walking);
      plantBoots(legs,visitorSteps,i,u,0,(i+u-.5)*.8);
      pelvis.position.set(.015*support+.024*rest,1.02+restLift*(1-walking)+walking*boundingRise(u),0);
      pelvis.rotation.set(0,-.124*twist,.025*support+.033*rest,'YXZ');
      for(const leg of legs)leg.dress(pelvis);
      lastPhase=phase;
      lastWeight=walking;
    }
    const idle=REDUCED?0:Math.sin(t*1.43)*.007;
    waist.position.copy(pelvis.position);
    // Let the shoulders balance the sideways shift onto one boot.
    // The eyes stay over the centre even as the hips move off it.
    waist.rotation.set(.026+idle,.082*twist-.047*rest,-.019*support+.041*rest,'YXZ');
    free.rotation.set(-.31*twist-.065+idle,.12*twist,-.023-.04*support,'YXZ');
    upper.rotation.set(.31*twist+.042-idle,-.12*twist,.023-.04*support,'YXZ');
    // Counter the lean of the torso. At conversation angles the face
    // follows the visitor's view, with a limit on neck movement.
    head.rotation.set(-.06-clamp(v.pitch||0,-.43,.44),-waist.rotation.y,.024*support,'YXZ');
    const blink=(t+style.width*12)%5.2;
    eyes.scale.y=REDUCED?1:1-.93*strideEase(blink/.077)*(1-strideEase((blink-.086)/.12));
  }
  function dispose(){
    scene.remove(figure);
    figure.traverse(node=>{
      if(!node.isMesh)return;
      node.geometry.dispose();
      if(node.material!==pigments)node.material.dispose();
    });
  }
  return {pose,dispose};
}
