// The recorder faces back across the line, so a walker can see what
// made the mark. Local x runs south, local z towards the crater wall.
const seismicX=-64,seismicZ=18;

// An illustrative waveform, not a calibrated ground-motion model.
// Sample the railway's history directly. A visitor arriving halfway
// through a train sees the same ink as someone who watched it arrive.
function groundSignal(t){
  const u=(t%railPeriod+railPeriod)%railPeriod;
  const train=passingTrain(u);
  const a=TAU*u/railPeriod;
  const y=.0031*Math.sin(2483*a)+.0023*Math.sin(1051*a)+.0019*Math.sin(5252*a);
  if(!train)return y;
  const {freight,z,t:phase}=train;
  const speed=freight?1:clamp(Math.max(phase,-phase-railDwell)/12,0,1);
  if(!speed)return y;
  // Each pair of bogies passes the instrument's latitude in turn.
  // Stop exciting the pen as the wheels come to rest at Platform 02.
  let load=0;
  const half=freight?12:4;
  for(let i=-half;i<=half;i+=8){
    const d=z+i-seismicZ;
    load+=mound(d/13)+.58*(mound((d-2.4)/2.1)+mound((d+2.4)/2.1));
  }
  const motion=.57*Math.sin(17*phase)+.29*Math.sin(31*phase+.3)+.14*Math.sin(43*phase);
  return y+.0188*speed*load*motion;
}

// The paper wraps halfway round a vertical drum. Its red ruling advances
// one major division a second. The last blue point sits under the nib.
function chartRecorder(){
  const radius=.356,height=.508,w=768,h=320,tip=480,rate=64;
  const angle=PI*(tip/w-.5),x=-.237,y=1.437,z=-.031;
  const nibX=x+radius*Math.sin(angle),nibZ=z+radius*Math.cos(angle);
  const texture=sheet(w,h,()=>{});
  const c=texture.image.getContext('2d');
  const shade=c.createLinearGradient(0,0,w,0);
  for(const [a,colour] of [[0,'#8e7359'],[.19,'#efd5a1'],[.48,'#fff9da'],[.72,'#fceaba'],[1,'#988163']])
    shade.addColorStop(a,colour);
  const roll=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,height,64,1,true,-PI/2,PI),
    new THREE.MeshBasicMaterial({map:texture}));
  roll.name='Seismogram';
  roll.applyMatrix4(frameMatrix.clone().multiply(pose(x,y,z,0,0,0)));
  scene.add(roll);
  for(const s of [-1,1]){
    drum(chrome,x,y+s*.268,z,.372,.03,.372,1,0,0,48);
    drum(navy,x,y+s*.3,z,.347,.035,.347,0,0,0,48);
    drum(alloy,x,y+s*.343,z,.106,.064,.106,1);
  }
  // The recorder's moving coil slides on two vertical steel guides.
  for(const dx of [.393,.48]){
    drum(alloy,dx,y,nibZ-.047,.018,.692,.018,1);
    for(const s of [-1,1])drum(gold,dx,y+s*.3,nibZ-.047,.036,.059);
  }
  box(navy,.438,y,nibZ-.133,.202,.67,.085);
  flush(false).name='Seismograph drive';
  box(teal,.437,y,nibZ-.047,.187,.134,.109);
  box(gold,.437,y,nibZ+.017,.167,.064,.034);
  rod(chrome,[.427,y,nibZ+.044],[nibX+.044,y,nibZ+.061],.017,1,.009);
  rod(red,[nibX+.081,y,nibZ+.061],[nibX,y,nibZ+.061],.024,0,.017);
  rod(ink,[nibX,y,nibZ+.061],[nibX,y,nibZ+.001],.016,0,.004);
  const pen=flush(false);
  pen.name='Recording pen';
  let last;
  return now=>{
    // The full chart is only legible up close. Skip the canvas upload
    // elsewhere and rebuild from the clock on the first frame back.
    if(last!==undefined && (camera.position.x>seismicX ||
      Math.abs(camera.position.z-seismicZ)>7 || camera.position.x<seismicX-8))return;
    const frame=Math.floor(now*30);
    if(frame===last)return;
    last=frame;
    const t=frame/30;
    c.fillStyle=shade;c.fillRect(0,0,w,h);
    c.fillStyle='#cc674b';c.font='bold 17px monospace';c.textAlign='center';
    for(let i=-7;i<=5;i++){
      const u=tip+(i-t%1)*rate;
      c.fillRect(u,0,1.3,h);
      const sec=(Math.floor(t)+i+60)%60;
      c.fillText(String(sec).padStart(2,'0'),u+rate/2,22);
      for(let j=1;j<5;j++)c.fillRect(u+j*rate/5,32,.44,h-64);
      for(const v of [10,h-10]){
        c.fillStyle='#8c6543';c.fillRect(u+6,v-4,9,8);c.fillStyle='#cc674b';
      }
    }
    for(let i=-10;i<=10;i++)c.fillRect(0,h/2+i*12.8,w,i%5?.44:1.55);
    c.strokeStyle='#182a57';c.lineWidth=3.1;c.lineJoin='round';c.beginPath();
    for(let i=0;i<=tip;i++){
      const dy=groundSignal(t+(i-tip)/rate);
      c.lineTo(i,h/2-dy*h/height);
      if(i===tip)pen.position.y=dy;
    }
    c.stroke();texture.needsUpdate=true;
  };
}

function seismicStation(){
  let record;
  local(seismicX,0,seismicZ,-PI/2,()=>{
    shadow(0,0,3.8,2.4);
    // Levelling shoes, cross braces and the insulated battery slung
    // under the sealed cabinet. A pack of fins faces the crater.
    for(const s of [-1,1]){
      for(const d of [-1,1]){
        const x=s*.86,z=d*.437;
        drum(rubber,x,.017,z,.155,.095,.135,0,0,0,12);
        drum(gold,x,.084,z,.141,.064,.076,0,0,0,12);
        rod(alloy,[x,.096,z],[x*.86,.78,z*.71],.056,1);
        rod(ivory,[x,.191,z],[0,.77,z*.71],.028);
      }
      rod(teal,[s*.85,.197,-.424],[s*.85,.197,.424],.044);
    }
    panel(navy,0,.528,0,1.165,.362,.646,.06);
    for(let i=-5;i<=5;i++)box(0xcc8926,i*.096,.539,0,.072,.288,.68,1);
    panel(teal,0,.77,0,1.945,.193,1.039,.072);
    panel(ivory,0,1.459,-.322,2.041,1.414,.493,.16);
    frameOpening(0,1.459,.14,2.041,1.414,.137,.16,.496,ivory);
    frameOpening(0,1.459,.414,2.047,1.42,.09,.16,.098,teal);
    panel(ivory,0,1.998,.218,1.846,.261,.492,.047);
    panel(ivory,0,.934,.208,1.85,.238,.53,.053);
    panel(ivory,.733,1.446,.188,.415,.885,.573,.052);
    for(const s of [-1,1])local(0,0,0,s*PI/2,()=>{
      panel(teal,0,1.439,1.026,.689,.937,.073,.11);
      for(let j=0;j<8;j++)box(navy,0,1.18+j*.069,1.082,.521,.035,.057,0,-.34);
      rod(chrome,[-.295,.977,1.056],[.294,.977,1.056],.034,1);
      for(const x of [-.293,.293])box(alloy,x,.977,1.024,.071,.115,.109);
    });
    const plaque=sheet(1024,176,c=>{
      c.fillStyle='#13545e';c.fillRect(0,0,1024,176);
      c.fillStyle='#fff3d6';c.font='bold italic 96px sans-serif';c.fillText('Seismology',232,98,562);
      c.font='bold 34px monospace';c.fillText('WEST PLAIN   /   VAPORUM BASE',233,148,545);
      c.fillStyle='#ffae19';c.fillRect(819,0,205,176);
      c.fillStyle='#172d43';c.font='bold 81px sans-serif';c.fillText('S 03',837,119,164);
      c.strokeStyle='#ffb633';c.lineWidth=7;
      c.stroke(new Path2D('M0 85 H46 L55 64 L68 106 L81 16 L97 151 L112 42 L123 109 L138 73 L152 85 H206'));
    });
    local(0,1.459,-.607,PI,()=>{
      panel(navy,0,0,0,1.871,1.14,.11,.099);
      panel(bone,0,0,.062,1.776,1.046,.078,.071);
      card(plaque,0,.26,.108,1.655,.284);
      for(let j=-9;j<=9;j++)box(alloy,j*.08,-.199,.153,.031,.414,.157,1);
      for(const s of [-1,1])for(const d of [-1,1])
        drum(navy,s*.826,d*.44,.114,.032,.048,.032,0,PI/2,0,6);
    });
    flush().name='West plain station';
    // The local work light is inside the housing, in permanent shade.
    interior=true;
    box(navy,-.182,1.447,-.062,1.41,.907,.042);
    panel(ink,.745,1.443,.489,.38,.909,.063,.071);
    for(let j=0;j<2;j++){
      const y=1.647-.241*j;
      drum(alloy,.745,y,.521,.108,.042,.108,1,PI/2);
      drum(bone,.745,y,.55,.09,.021,.09,0,PI/2);
      for(let k=-4;k<=4;k++){
        const a=k*.314;
        box(navy,.745+Math.sin(a)*.07,y+Math.cos(a)*.07,.564,.006,.022,.008,0,0,-a);
      }
      rod(red,[.745,y,.574],[.745+(j?.04:-.024),y+.061,.574],.005);
      drum(ink,.745,y,.578,.014,.011,.014,0,PI/2,0,10);
    }
    for(let j=-1;j<=1;j++){
      const x=.745+j*.094;
      drum(chrome,x,1.822,.533,.036,.035,.036,1,PI/2);
      drum([0x6fff90,0xffb21a,0x851d12][j+1],x,1.822,.559,.027,.02,.027,j<1?2:0,PI/2);
      drum(alloy,x,1.166,.539,.041,.046,.041,1,PI/2);
      drum(j?teal:red,x,1.166,.585,.031,.067,.031,0,PI/2);
    }
    frameOpening(-.191,1.434,.465,1.481,.951,.117,.149,.124,navy);
    frameOpening(-.191,1.434,.528,1.429,.884,.049,.119,.039,sand,1);
    box(0xffedb5,-.191,1.783,.157,1.12,.025,.113,2);
    card(sheen,-.191,1.434,.531,1.309,.772,0,0,true);
    card(plaque,0,1.997,.481,1.536,.208);
    card(sign('Vertical','GROUND MOTION     •     UTC','#9b3621','#fff1c8',false),-.203,.875,.536,.616,.14);
    for(const s of [-1,1]){
      for(let i=0;i<5;i++)box(teal,s*.632-.115+i*.053,.904,.484,.028,.095,.047);
    }
    record=chartRecorder();
    interior=false;
    seismicAerial();
    flush().name='Telemetry aerial';
  });
  solid(seismicX+.091,seismicZ,1.324,2.188,2.17);
  seismicArray();
  return record;
}

// A lightweight parabolic reflector with a tripod feed. The narrow
// aerial beside it is just tall enough to pick out from the underpass.
function seismicAerial(){
  drum(navy,.473,2.19,-.133,.263,.083);
  drum(gold,.473,2.293,-.133,.189,.128,.144);
  drum(alloy,.473,2.517,-.133,.084,.359,.084,1);
  drum(red,.473,2.673,-.133,.142,.276,.142,0,0,PI/2);
  local(.473,2.677,-.133,PI+.44,()=>{
    // Axis along local +y.
    const rings=[];
    for(let i=1;i<=9;i++){
      const r=i*.062;
      rings.push([.129+.59*r*r,r,r]);
    }
    profile(0xffefd0,[[.13,0,0],...rings,[.34,.565,.565],
      ...rings.slice().reverse().map(([y,r])=>[y+.024,r,r]),[.152,0,0]],0,32);
    hoop(teal,0,.338,0,.563,.018,PI/2);
    drum(navy,0,.092,0,.14,.132,.178);
    for(let j=0;j<8;j++)local(0,0,0,TAU*j/8,()=>{
      rod(alloy,[0,.111,.135],[0,.208,.399],.014,1,.014,6);
      rod(alloy,[0,.208,.399],[0,.305,.552],.014,1,.014,6);
      if(j%2===0)rod(navy,[0,.331,.534],[0,.628,.038],.012,0,.012,6);
    });
    drum(red,0,.638,0,.068,.134,.052);
  },1.009);
  drum(teal,-.735,2.239,-.28,.118,.15,.077);
  drum(alloy,-.735,3.229,-.28,.034,1.921,.02,1);
  for(let i=0;i<4;i++)drum(red,-.735,3.294+i*.25,-.28,.039,.127);
  for(let j=0;j<3;j++){
    const a=TAU*j/3;
    rod(ivory,[-.735,3.095,-.28],[-.735+.339*Math.sin(a),2.924,-.28+.339*Math.cos(a)],.016);
  }
  drum(gold,-.735,4.189,-.28,.046,.112);
}

// Short individual leads lie on the dust, low enough to step across.
// The instruments stand clear of the cabinet on three separate pads.
function seismicArray(){
  const roll=figRandom(1977);
  for(const [j,[x,z]] of [[-60.27,14.45],[-66.44,12.79],[-61.02,22.17]].entries()){
    const s=j===2?1:-1;
    const socket=seismicX+(j===1?-.22:.22);
    const cable=[V(socket,.484,seismicZ+.34*s),V(socket,.08,seismicZ+.915*s)];
    for(let i=0;i<8;i++){
      const t=i/8;
      cable.push(V(socket+(x-socket)*t+.27*Math.sin(8*t),-.004,
        seismicZ+1.23*s+(z-seismicZ-1.23*s)*t));
    }
    cable.push(V(x,.054,z));
    stamp(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cable),43,.024,6),j===1?0xc56928:gold,new THREE.Matrix4());
    local(x,0,z,0,()=>{
      shadow(0,0,2.447,2.48);
      drum(navy,0,.065,0,.439,.173,.405);
      // Quilted foil skirt. Vary the fold of each gore and use flat
      // normals on the creases to catch the light even in shadow.
      const pos=[],n=40;
      for(const [y,r] of [[-.058,.861],[.085,.76],[.117,.51],[.373,.391],[.426,.298]]){
        for(let i=0;i<n;i++){
          const a=TAU*(i+roll()*.17)/n,rr=r+roll()*.052;
          pos.push(rr*Math.sin(a),y+roll()*.062+(i%2?.014:0),rr*Math.cos(a));
        }
      }
      const idx=[];
      for(let k=n;k<pos.length/3;k++){
        const l=k+1-(k%n===n-1?n:0);
        idx.push(k-n,l-n,k,k,l-n,l);
      }
      const folds=new THREE.BufferGeometry();
      folds.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      folds.setIndex(idx);
      const foil=folds.toNonIndexed();
      foil.computeVertexNormals();
      foil.setIndex(Array.from({length:idx.length},(_,i)=>i));
      stamp(foil,j===1?chrome:0xffbc47,new THREE.Matrix4(),1);
      drum(teal,0,.482,0,.371,.095);
      drum(ivory,0,.575,0,.352,.121,.297);
      drum(red,0,.637,0,.305,.048,.282);
      drum(bone,0,.719,0,.284,.121,.261);
      drum(alloy,0,.785,0,.192,.038,.171,1);
      for(let i=0;i<3;i++)local(0,0,0,TAU*i/3,()=>{
        rod(ivory,[0,.519,.297],[0,.126,.623],.038);
        drum(navy,0,.092,.628,.091,.156,.069,0,0,0,8);
        drum(gold,0,.185,.628,.064,.046,.064,0,0,0,6);
      });
      const tag=sheet(192,104,c=>{
        c.fillStyle='#153646';c.fillRect(0,0,192,104);
        c.fillStyle='#fff5cb';c.font='bold 92px monospace';c.fillText('0'+(j+1),39,86);
      });
      const a=card(tag,0,.81,0,.253,.137,-PI/2,-PI/2);
      a.name='Sensor '+(j+1);
    });
    roundSolid(x,z,.677,.815);
  }
  flush().name='Seismic array';
}
