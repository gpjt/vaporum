// The gallery is a floor above the doors. Draw the sleeves in plan so
// the link to the platform can't be mistaken for the joint between cars.
function localPlate(){
  const paper='#fff4dc',blue='#16354b',sea='#126466',orange='#d64422',yellow='#ffbd40';
  function paint(c,art){
    function rect(x,y,w,h,r,fill){
      c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
    }
    function type(text,x,y,size,fill,width){
      c.fillStyle=fill;c.font='bold '+size+'px sans-serif';c.fillText(text,x,y,width);
    }
    function plan(x,y,scale){
      c.save();c.translate(x,y);c.scale(scale,scale);
      rect(18,44,500,40,0,blue);
      for(const a of [6,271]){
        rect(a,0,255,109,29,blue);rect(a+5,5,245,99,24,paper);
        for(const b of [30,162])rect(a+b,19,75,60,8,sea);
        rect(a+98,74,71,128,4,orange);
        for(let i=0;i<5;i++)rect(a+92,114+i*16,83,9,1,yellow);
      }
      rect(0,193,532,58,8,blue);
      type('P L A T F O R M    0 2',97,233,30,paper,340);
      c.restore();
    }
    function number(x,y,n){
      rect(x-32,y-32,64,64,32,paper);rect(x-28,y-28,56,56,28,orange);
      type(n,x-13,y+14,38,paper);
    }
    c.fillStyle=paper;c.fillRect(0,0,2048,1024);
    rect(0,0,2048,124,0,sea);rect(0,124,2048,9,0,yellow);
    emblem(c,74,62,47);
    type(art?'Inside the lunar local':'How the local docks',153,91,79,paper,1260);
    type('MARE VAPORUM RAILWAY',1490,78,40,paper,516);
    if(art){
      // These pointers are registered against the unlabelled 2:1 plate.
      c.drawImage(art,14,214,1428,714);
      const notes=[
        [113,184,186,338,'Pressure hull','A light, ribbed shell keeps the air in.'],
        [797,184,779,354,'Air supply','Fresh air runs through roof ducts.'],
        [1280,184,1159,571,'Driving cab','A cab at each end saves turning.'],
        [231,946,317,626,'Saloon','Air returns under the seats.'],
        [957,946,973,829,'Electric drive','Each bogie carries its own motor.']
      ];
      for(const [i,[x,y,u,v,name,caption]] of notes.entries()){
        for(const [colour,width] of [[paper,10],[blue,5]]){
          c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
          rect(u-width,v-width,2*width,2*width,width,colour);
        }
        number(x,y,i+1);
        const row=203+i*103;
        number(1515,row,i+1);type(name,1563,row-4,38,blue,448);
        type(caption,1563,row+33,30,blue,448);
      }
      rect(1452,158,4,833,0,sea);
      type('At the platform',1485,709,42,sea);
      plan(1490,735,.83);
      type('Two sleeves seal against the doors.',1485,985,29,blue,535);
    }else{
      // A complete alternative plate while the picture is on its way.
      plan(80,292,2.38);
      for(const [i,[title,a,b]] of [
        ['Stop','The driver brings both cars','level with the platform doors.'],
        ['Seal','Two flexible sleeves reach','out to meet the train.'],
        ['Board','Once the air pressure is','equal, the doors can open.']
      ].entries()){
        const y=300+i*248;
        number(1470,y,i+1);type(title,1520,y+15,55,sea);
        type(a,1442,y+78,38,blue,555);type(b,1442,y+128,38,blue,555);
      }
    }
  }
  const plate=sheet(2048,1024,c=>paint(c));
  plate.name='Docking plan';
  picture('local.webp').then(map=>{
    paint(plate.image.getContext('2d'),map.image);
    map.dispose();plate.name='South Ridge cutaway';plate.needsUpdate=true;
  },()=>{});
  return plate;
}

function platformSeats(){
  // Three moulded shells on a common beam, looking out over the line.
  local(-18.19,4,10.16,-PI/2,()=>{
    shadow(0,.39,3,1.58,.013);
    for(const s of [-1,1]){
      box(rubber,.75*s,.038,.391,.122,.07,.558);
      box(alloy,.75*s,.186,.391,.095,.284,.119,1);
    }
    box(navy,0,.331,.392,2,.106,.106);
    for(const x of [-.708,0,.708]){
      for(const s of [-1,1])box(sand,x+s*.212,.386,.385,.05,.077,.466,1);
      const plastic=0xe76323;
      local(x,.463,.417,0,()=>panel(plastic,0,0,0,.659,.58,.087,.11,1),PI/2-.078);
      local(x,.743,.133,0,()=>panel(plastic,0,0,0,.658,.678,.094,.116,1),-.198);
    }
    local(.67,.515,.471,.106,()=>travelCase(.523,.39,.255,0x245ca4,0x913f25),-.078);
  });
  barrier(-18.545,10.16,.71,2.08,4,5.08);

  const tags=printedFaces(512);
  local(-18.19,4,11.99,-PI/2,()=>{
    box(rubber,0,.081,.31,1.169,.16,.512);
    panel(ivory,0,1.127,.3,1.286,1.96,.6,.078);
    panel(navy,0,1.01,.605,1.203,1.652,.031,.044);
    tags.label(0,1.968,.607,1.181,.19,0,128);
    for(let i=0;i<6;i++){
      const x=i%2?.296:-.296,y=1.547-.537*Math.floor(i/2);
      panel(i%2?0x177e79:0x206572,x,y,.636,.568,.516,.05,.033,1);
      tags.label(x-.162,y+.154,.666,.138,.085,128+64*i,64,0,0,.25);
      for(let j=0;j<3;j++)box(navy,x,y-.133-.028*j,.663,.209,.013,.008);
      panel(ink,x+.184,y+.032,.665,.1,.152,.017,.024);
      drum(chrome,x+.184,y+.063,.681,.03,.021,.03,1,PI/2,0,12);
      box(gold,x+.184,y+.063,.694,.013,.038,.009,1);
      box(ivory,x+.184,y-.008,.676,.059,.02,.012);
    }
  });
  tags.finish('Platform lockers',sheet(640,512,c=>{
    c.fillStyle='#ffedcd';c.fillRect(0,0,640,512);
    c.fillStyle='#172f43';c.font='bold 95px sans-serif';c.fillText('LOCKERS',65,97,510);
    c.font='bold 60px monospace';
    for(let i=0;i<6;i++)c.fillText('2'+(i+1),39,180+64*i);
  }));
  barrier(-18.54,11.99,.70,1.286,4,6.11);
}

// Both sides of the platform clock and all four faces in Station Square
// read the same second as Departures.
const railClockFace=sheet(256,256,()=>{});
function platformClock(face){
  local(-18.79,6.72,8.91,0,()=>{
    rod(navy,[0,.36,0],[0,.69,0],.042);
    drum(navy,0,0,0,.431,.204,.431,1,PI/2,0,48);
    for(const s of [-1,1]){
      drum(sand,0,0,s*.105,.395,.016,.395,1,PI/2,0,48);
      card(face,0,0,s*.116,.76,.76,s>0?0:PI,0,true);
    }
  });
  return seconds=>{
    const c=face.image.getContext('2d');
    c.save();c.translate(128,128);
    c.fillStyle='#fff5d5';c.beginPath();c.arc(0,0,128,0,TAU);c.fill();
    c.fillStyle='#15293a';
    for(let i=0;i<60;i++){
      if(i%5)c.fillRect(-1.5,-120,3,10);
      else c.fillRect(-5,-120,10,31);
      c.rotate(TAU/60);
    }
    for(const [period,w,length] of [[43200,15,68],[3600,11,101],[60,5,111]]){
      c.save();c.rotate(TAU*(seconds%period)/period);
      if(period===60)c.fillStyle='#de331e';
      c.fillRect(-w/2,-length,w,length+22);
      c.beginPath();c.arc(0,0,9,0,TAU);c.fill();
      c.restore();
    }
    c.restore();face.needsUpdate=true;
  };
}

// Match the enamel guide to the changing indicators. The two sides of
// the ticket diagram have their own colours, each service its own mark.
function railBadge(c,service,x,y,size){
  const ground=service.dir<0?'#007672':'#d84020',paper='#fff5d5';
  c.save();c.translate(x,y);c.scale(size/100,size/100);
  c.fillStyle=ground;c.beginPath();c.roundRect(-50,-50,100,100,19);c.fill();
  c.fillStyle=paper;
  switch(service.mark){
    case 'book':
      c.fill(new Path2D('M-37 -25Q-18 -29 -3 -20V26Q-18 17 -37 20ZM37 -25Q18 -29 3 -20V26Q18 17 37 20Z'));
      break;
    case 'leaf':
      c.fill(new Path2D('M-31 -22Q-3 -21 -3 5Q-30 4 -31 -22M34 -36Q32 0 3 0Q3 -29 34 -36M-36 4Q-7 4 -3 29Q-31 28 -36 4M34 -1Q32 26 3 27Q4 3 34 -1'));
      c.fillRect(-3,-8,6,46);
      break;
    case 'lander':
      c.fill(new Path2D('M-23 -20L-13 -34H13L23 -20V-6H-23ZM-26 0H26V10H-26ZM-8 15H8L13 26H-13ZM-23 8H-16L-29 30H-22V36H-42V30H-36ZM23 8H16L29 30H22V36H42V30H36Z'));
      c.fillStyle=ground;c.fillRect(-14,-24,28,8);
      break;
    case 'cog':
      for(let j=0;j<8;j++){c.rotate(PI/4);c.fillRect(-7,-38,14,16)}
      c.beginPath();c.arc(0,0,29,0,TAU);c.arc(0,0,13,0,TAU);c.fill('evenodd');
      break;
  }
  c.restore();
}

function platformGuide(){
  return sheet(1536,540,(c,w,h)=>{
    const paper='#fff1cd',blue='#19344e';
    c.fillStyle=paper;c.fillRect(0,0,w,h);
    c.fillStyle='#145e60';c.fillRect(0,0,w,168);
    c.fillStyle='#ffb621';c.fillRect(0,168,w,10);
    emblem(c,90,84,66);
    c.fillStyle=paper;c.font='bold 116px sans-serif';c.fillText('Platform 02',192,126,722);
    c.font='bold 40px monospace';c.textAlign='right';c.fillText('MARE VAPORUM RAILWAY',1494,104);
    c.textAlign='left';
    c.fillStyle='#c69c65';c.fillRect(766,204,4,308);
    for(const [i,s] of localServices.entries()){
      const x=s.dir<0?43:810,y=i<2?274:443;
      railBadge(c,s,x+66,y,132);
      c.fillStyle=blue;c.font='bold 67px sans-serif';c.fillText(s.name,x+166,y-3,533);
      c.font='49px sans-serif';c.fillText(s.for,x+166,y+56,533);
    }
  });
}

function stationGallery(){
  local(-18.235,5.68,1.53,-PI/2,()=>{
    for(const x of [-2.25,2.25])box(sand,x,0,-.055,.084,3.04,.104,1);
    panel(navy,0,0,0,5.34,2.752,.15,.092);
    panel(sand,0,0,.08,5.252,2.672,.033,.059,1);
    card(localPlate(),0,0,.104,5.16,2.58).name='Railway plate';
  });
  barrier(-18.25,1.53,.18,5.34,4.3,7.06);
  platformSeats();
  for(const z of [6,8])box(sand,-18.34,7.29,z,.042,.22,.042,1);
  local(-18.34,6.64,7,PI/2,()=>{
    panel(ink,0,0,0,3.192,1.2,.13,.09);
    card(platformGuide(),0,0,.071,3.072,1.08).name='Platform guide';
  });
  card(sign('Arrivals  ↱','TICKETS   /   SHOPS'),-18.415,6.764,7,2.97,.68,-PI/2);
  for(const x of [-21.26,-19.04])box(sand,x,7.19,12.58,.047,.399,.047,1);
  legend('Platform 02','MARE VAPORUM RAILWAY',-20.15,6.64,12.58,PI,3.55,'#145e60');
  // Above the seats, inside the existing bench footprint. Leave
  // the south window clear for watching the trains enter the tunnel.
  local(-18.235,5.92,10.17,-PI/2,()=>{
    for(const x of [-.89,.89])box(sand,x,-.23,-.055,.052,3.4,.1,1);
    panel(navy,0,0,0,2.29,1.345,.1,.057);
    panel(sand,0,0,.055,2.24,1.295,.025,.042,1);
    card(cityRailMap(),0,0,.073,2.16,1.215).name='City railway map';
  });
  box(red,-21.95,4.005,6,.067,.01,15.61);
  box(gold,-21.863,4.005,6,.036,.01,15.61);
  for(const z of [2,10]){
    for(const s of [-1,1])box(gold,-21.71,4.009,z+s*.13,.066,.015,.326,0,0,s*.685);
  }
  for(const z of [1.5,10.95])strip(-20.15,z,.171,3.2);
}
