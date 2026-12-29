// Look south from the gallery. The garden is on the left. Keep the
// three crowns, number plates and pipe colours in this reading order.
const waterStages=[
  {x:15.2,band:0xffae19,print:'#ec9315',name:'Filter'},
  {x:11,band:0xf05728,print:'#d74724',name:'Still'},
  {x:6.8,band:0x219ccc,print:'#127aaf',name:'Condenser'}
];

function reclamationPlant(){
  const [amber,hot,blue]=waterStages.map(s=>s.band);
  const z=7.36;
  const plates=printedFaces(768);
  const numbers=sheet(256,768,c=>{
    c.textAlign='center';c.font='bold 196px sans-serif';
    for(let i=0;i<3;i++){
      c.fillStyle='#ffedcd';c.fillRect(0,i*256,256,256);
      c.fillStyle='#20384d';c.fillText(i+1,128,i*256+200);
    }
  });
  // Coupled horizontal runs. The flanges meet a short lagged spindle
  // with a red handwheel and three spokes.
  function valve(x,y,col){
    local(x,y,z,0,()=>{
      for(const s of [-1,1]){
        drum(alloy,s*.29,0,0,.225,.083,.225,1,0,PI/2,16);
        drum(ink,s*.235,0,0,.19,.035,.19,0,0,PI/2,16);
      }
      drum(col,0,0,0,.19,.45,.19,0,0,PI/2,16);
      drum(navy,0,.19,0,.115,.19,.082);
      drum(brass,0,.36,0,.047,.18);
      hoop(red,0,.456,0,.242,.035,PI/2,0,1,18);
      for(let j=0;j<3;j++){
        const a=j*TAU/3;
        rod(red,[0,.456,0],[.24*Math.cos(a),.456,.24*Math.sin(a)],.023,0,.023,6);
      }
      drum(ivory,0,.456,0,.067,.089,.067,1,0,0,8);
    });
  }
  function pump(x,y,col){
    local(x,y,z,0,()=>{
      box(navy,0,-.268,0,1.42,.144,.51);
      drum(navy,.08,0,0,.166,1.46,.166,1,0,PI/2);
      drum(col,.29,0,0,.246,.78,.246,0,0,PI/2);
      for(let j=0;j<7;j++)drum(teal,.03+j*.084,0,0,.276,.037,.276,0,0,PI/2,16);
      drum(ivory,-.39,0,0,.336,.37,.336,1,0,PI/2);
      drum(alloy,-.39,0,-.295,.156,.114,.156,1,PI/2);
      drum(col,-.39,0,-.365,.116,.058,.116,0,PI/2);
    });
  }
  function column(x,y,r,h,col){
    drum(col,x,y,z,r,h);
    for(const s of [-1,1]){
      const end=y+s*h/2;
      oval(white,x,end,z,r,.4*r,r,1);
      drum(alloy,x,end,z,r+.039,.088,r+.039,1);
    }
  }
  const brass=0xe89037,white=0xf6e6c6;
  for(const [i,{x,band}] of waterStages.entries()){
    drum(teal,x,1.93,z,1.84,3.76);
    oval(alloy,x,3.73,z,1.84,.62,1.84,1);
    drum(ivory,x,3.61,z,1.88,.29);
    drum(band,x,3.24,z,1.858,.38);
    drum(navy,x,.27,z,1.86,.39);
    drum(alloy,x,.55,z,1.85,.092,1.85,1);
    roundSolid(x,z,1.86,4.2);
    // Lift the gallery numbers clear of the handrail and repeat them
    // at eye level on the surface side.
    for(const s of [-1,1])box(sand,x+s*.19,4.28,z-1.28,.067,.64,.11);
    for(const side of [1,-1]){
      local(x,side>0?4.72:2.13,z+(side>0?-1.28:1.829),side>0?PI:0,()=>{
        const size=side>0?.61:.82;
        panel(navy,0,0,0,size,size,.16,.1);
        panel(band,0,0,.087,size-.05,size-.05,.038,.082);
        plates.label(0,0,.109,size*.71,size*.71,i*256,256);
      },side>0?-.23:0);
    }
    drum(navy,x,4.24,z,1.04,.21);
    drum(band,x,4.37,z,1.06,.105);
    if(i===0){
      // Three parallel strainer housings between two common headers.
      rod(amber,[11.6,4.57,z],[x+.87,4.57,z],.131);
      rod(amber,[x-.87,5.51,z],[17.71,5.51,z],.131);
      for(const dx of [-.61,0,.61]){
        drum(navy,x+dx,5,z,.127,1);
        column(x+dx,5.04,.225,.64,white);
        drum(amber,x+dx,5.16,z,.234,.14);
      }
    }else if(i===1){
      column(x,5.08,.7,1.27,white);
      for(let j=0;j<3;j++)hoop(hot,x,4.64+j*.175,z,.705,.067,PI/2);
      drum(hot,x,6.03,z,.161,.42);
      drum(alloy,x,6.21,z,.236,.085,.236,1);
    }else{
      column(x,5.04,.566,1.19,teal);
      for(let j=0;j<5;j++)hoop(blue,x,4.59+j*.219,z,.603,.095,PI/2);
      drum(hot,x,5.99,z,.156,.53);
      drum(alloy,x,6.16,z,.226,.083,.226,1);
    }
  }
  plates.finish('Water plant numbers',numbers);

  // The gold drain drops below the garden path at (23.25, -1.19).
  // Out and back under the deck, well above the surface walk.
  for(const [x,colour,y,dx,zz,end] of [[15.2,amber,3.16,21,3.6,-1.19],[6.8,blue,2.73,21.64,4.19,-.52]]){
    rod(colour,[x,y,5.74],[x,y,zz],.174);
    rod(colour,[x,y,zz],[dx,y,zz],.174);
    rod(colour,[dx,y,zz],[dx,y,end],.174);
    rod(colour,[dx,y,end],[23.25,y,end],.174);
    rod(colour,[23.25,y,end],[23.25,3.89,end],.174);
    for(const h of [-.24,1.03,2.3])drum(alloy,dx,y,h,.226,.12,.226,1,PI/2);
  }
  // Motor, stop valves and a small surge vessel at the inlet.
  oval(amber,17.71,5.51,z,.13,.13,.13);
  rod(amber,[17.71,5.51,z],[17.71,3.03,z],.129);
  rod(amber,[17.71,3.03,z],[16.83,3.03,z],.129);
  column(17.71,4.44,.294,.86,white);
  drum(amber,17.71,4.47,z,.305,.132);
  valve(16.56,5.51,amber);
  valve(13.13,4.57,amber);
  rod(hot,[11,6.31,z],[6.8,6.31,z],.159);
  for(const x of [6.8,11])oval(hot,x,6.31,z,.159,.159,.159);
  valve(8.9,6.31,hot);
  // A blue pump sends the condensate down to the distribution tank.
  rod(blue,[6.28,4.79,z],[5.01,4.79,z],.15);
  rod(blue,[5.01,4.79,z],[5.01,3.98,z],.15);
  rod(blue,[5.01,3.98,z],[5.72,3.98,z],.15);
  box(teal,5.53,4.357,z,1.71,.19,.61);
  pump(5.42,4.79,blue);
}

// A rail guide in the same order as the machinery outside. The lower
// blue line closes the circuit back to the growing beds.
function waterGuide(){
  return sheet(1728,594,(c,w,h)=>{
    const navy='#213649',paper='#fff1cd',green='#136363';
    const [feed,heat,cool]=waterStages.map(s=>s.print);
    function block(x,y,w,h,colour,r=0){
      c.fillStyle=colour;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
    }
    function word(text,x,y,size,width,colour=navy){
      c.textAlign='center';c.fillStyle=colour;c.font='bold '+size+'px sans-serif';c.fillText(text,x,y,width);
    }
    function pipe(path,colour,size=18){
      c.strokeStyle=colour;c.lineWidth=size;c.stroke(new Path2D(path));
    }
    function arrow(x,y,col){
      c.fillStyle=col;c.beginPath();c.moveTo(x-15,y-24);c.lineTo(x+21,y);c.lineTo(x-15,y+24);c.fill();
    }
    block(0,0,w,h,paper);block(0,0,w,91,green);
    emblem(c,61,45,36);
    word('Where the water goes',485,70,69,721,paper);
    word('03   /   GARDEN CIRCUIT',1407,63,45,547,paper);
    c.lineJoin='round';
    pipe('M194 330V178H536 M537 297H994',feed);
    pipe('M994 199V136H1452V194',heat);
    pipe('M1452 275H1674V545H57V252H174',cool);
    arrow(349,178,feed);arrow(744,297,feed);arrow(1224,136,heat);
    arrow(1582,275,cool);arrow(111,252,cool);
    for(const x of [1260,810,342]){
      c.fillStyle=cool;c.fill(new Path2D('M'+x+' 545l38 -26v52Z'));
    }
    // A row of seedlings in the same cream trough seen through the door.
    for(const x of [139,194,249]){
      c.save();c.translate(x,302);c.fillStyle=green;
      c.fill(new Path2D('M-3 0V-45Q-48 -48 -44 -90Q-6 -86 0 -62Q6 -108 39 -110Q46 -62 4 -51V0Z'));
      c.restore();
    }
    block(98,284,190,61,navy,9);block(106,293,174,42,'#e1ba76',5);block(106,301,174,13,green);
    word('Beds',192,419,65,247);word('Drainage',192,486,47,248);
    const notes=['Traps root fibres','Heat drives off vapour','Vapour cools to water'];
    for(const [i,{print,name}] of waterStages.entries()){
      const x=536+i*458;
      c.save();c.translate(x,0);
      if(!i){
        for(const a of [-65,0,65]){
          block(a-27,177,54,123,navy,18);block(a-20,185,40,107,'#ffeece',11);
          block(a-20,209,40,30,feed);
        }
        for(const y of [162,290])block(-90,y,180,16,feed);
      }else{
        block(-75,179,150,152,navy,36);
        block(-66,187,132,142,i===1?'#fff9e3':green,29);
        for(let j=0;j<(i===1?3:5);j++)block(-84,267-j*18,168,13,print,6);
      }
      block(-123,302,246,52,green,21);block(-123,331,246,23,print);
      block(-40,292,80,74,navy,13);word(i+1,0,351,61,68,paper);
      word(name,0,427,62,380);word(notes[i],0,487,44,397);
      c.restore();
    }
  });
}

// Screen-printed poster opposite the garden doors.
function lunarGardenPrint(){
  return sheet(768,1096,(c,w,h)=>{
    const night='#172d47',paper='#fff1ce';
    function shape(d,col){c.fillStyle=col;c.fill(new Path2D(d))}
    function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
    c.fillStyle=night;c.fillRect(0,0,w,h);
    for(const [i,col] of ['#ee5225','#ff8d21','#ffd13f',paper].entries())
      disc(525,413,272-i*32,col);
    shape('M0 580L110 524 257 592 472 496 662 552 768 498V823H0Z','#9b6b65');
    shape('M0 657L129 584 267 630 434 550 496 578 656 544 768 607V815H0Z','#e7a65b');
    shape('M0 716Q365 582 768 684V815H0Z',paper);
    // The drop contains a growing shoot, its roots joining rings in the water.
    shape('M311 54C270 225 68 358 68 518A243 243 0 0 0 554 518C554 351 348 220 311 54Z',night);
    shape('M311 122C253 281 90 396 90 518A221 221 0 0 0 532 518C532 384 372 288 311 122Z','#188ca8');
    shape('M113 483Q212 391 311 529T514 488A204 204 0 0 1 113 483Z','#135061');
    shape('M300 674V528Q128 510 148 359Q268 361 311 479Q326 326 469 292Q477 457 323 498V674Z','#e1e94b');
    shape('M302 528L164 376Q180 511 302 528M323 498L461 310Q466 442 323 498','#77b841');
    for(let i=0;i<3;i++){
      c.strokeStyle=i===2?'#68c4cd':paper;c.lineWidth=8;
      c.beginPath();c.ellipse(311,666,61+65*i,10+i*20,0,0,TAU);c.stroke();
    }
    c.fillStyle=night;c.fillRect(0,798,w,298);
    c.fillStyle=paper;c.font='italic 900 101px sans-serif';c.fillText('Water for',40,905,605);
    c.fillText('a lunar garden',32,1001,698);
    c.font='bold 34px monospace';c.fillStyle='#ffae30';c.fillText('VAPORUM    /    RECLAMATION   03',43,1061,680);
  });
}

function waterGallery(){
  // Slim handrail follows the window mullions, with two free-standing
  // fittings on the near side. Leave the centre of the passage clear.
  rod(teal,[.6,4.87,4.945],[17.4,4.87,4.945],.049,1);
  for(const x of [.6,6.2,11.8,17.4]){
    rod(sand,[x,4,4.945],[x,4.88,4.945],.041,1);
    drum(navy,x,4.06,4.945,.08,.12);
  }
  barrier(9,4.945,16.9,.10,4,4.94);
  local(9,4,4.64,PI,()=>{
    for(const x of [-.9,.9]){
      box(teal,x,.42,0,.097,.84,.16);
      box(navy,x,.042,0,.23,.084,.53);
    }
    local(0,.888,0,0,()=>{
      panel(navy,0,0,0,2.58,.94,.083,.086);
      panel(sand,0,0,.042,2.55,.91,.024,.067,1);
      card(waterGuide(),0,0,.057,2.43,.836).name='Garden circuit';
    },-.78);
  });
  barrier(9,4.64,2.58,.76,4,5.29);
  local(20.77,4,4.88,PI,()=>{
    for(const x of [-.69,.69])box(sand,x,1.7,-.071,.041,3.4,.039,1);
    panel(teal,0,1.68,0,1.668,2.328,.09,.097);
    panel(bone,0,1.68,.041,1.62,2.28,.032,.068);
    card(lunarGardenPrint(),0,1.68,.061,1.515,2.162).name='Water for a lunar garden';
  });
  barrier(20.77,4.91,1.67,.20,4,7.4);
  waterConsole();
}

// A rolling twenty-second record of the same flow as the left-hand
// meter. Move one uniform on the CRT instead of uploading a new picture.
function waterTrace(){
  const screen=sheet(512,320,(c,w,h)=>{
    const glow=c.createRadialGradient(265,139,5,256,160,301);
    glow.addColorStop(0,'#104c40');glow.addColorStop(1,'#071c28');
    c.fillStyle=glow;c.fillRect(0,0,w,h);
    c.fillStyle='#387561';
    for(let i=1;i<=9;i++)c.fillRect(16+48*i,64,2,210);
    for(let i=0;i<6;i++)c.fillRect(64,64+42*i,384,2);
    c.fillStyle='#a5ffd0';c.font='bold 31px monospace';c.fillText('RETURN   L/min',57,46);
    c.font='23px monospace';c.fillText('7',35,74);c.fillText('6',35,282);
    c.fillText('−20 s',61,305);c.fillText('0',437,305);
    c.fillStyle='#020c2438';
    for(let i=0;i<h;i+=4)c.fillRect(0,i,w,1);
  });
  const tube=card(screen,0,0,.203,.716,.447);
  tube.name='Return flow';
  const time={value:0};
  tube.material.onBeforeCompile=s=>{
    s.uniforms.sweep=time;
    s.fragmentShader='uniform float sweep;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 p=(vMapUv*vec2(512.,320.)-vec2(64.,46.))/vec2(384.,210.);
      if(p.x>=0. && p.x<=1.){
        float t=sweep-20.*(1.-p.x);
        float y=.4+.115*sin(t*1.1)+.054*sin(t*2.7)+.018*sin(t*6.);
        float d=abs(p.y-y);
        float spot=length(vec2(1.75*(1.-p.x),d));
        diffuseColor.rgb+=vec3(.39,1.,.51)*(.92*exp(-d*80.)+.24*exp(-d*16.)+exp(-spot*34.));
      }
    `);
  };
  return time;
}

function waterConsole(){
  const x=4.23,z=4.615;
  barrier(x,z,2.7,1.01,4,6.1);
  const gauges=printedFaces(640);
  const faces=sheet(320,640,c=>{
    c.textAlign='center';
    for(const [i,title] of ['L/min','bar'].entries()){
      c.save();c.translate(160,160+i*320);
      c.fillStyle='#fff4cc';c.beginPath();c.arc(0,0,158,0,TAU);c.fill();
      c.fillStyle='#213249';c.font='bold 34px sans-serif';c.fillText(title,0,95);
      for(let j=0;j<=50;j++){
        const a=(j-25)*.084;
        c.save();c.rotate(a);c.fillStyle=j>44?'#c83216':'#232735';
        c.fillRect(-2,-143,4,j%5?11:21);
        if(j%10===0){
          c.translate(0,-95);c.rotate(-a);c.font='bold 31px sans-serif';
          c.fillText(j/(i?10:5),0,11);
        }
        c.restore();
      }
      c.restore();
    }
  });
  local(x,4,z,PI,()=>{
    const wood=0x9b5631;
    shadow(0,0,2.92,1.35);
    box(navy,0,.08,0,2.29,.16,.66);
    box(teal,0,.52,0,2.4,.78,.705);
    box(gold,0,.278,.358,2.42,.041,.016);
    for(let i=0;i<13;i++)box(navy,-.525+i*.087,.54,.36,.044,.298,.02);
    box(wood,0,.904,.01,2.665,.107,.94);
    // Moulded hood and a pair of white-faced moving-coil meters.
    local(0,1.466,-.21,0,()=>{
      panel(ivory,0,0,0,2.66,1.12,.311,.133);
      panel(sand,0,0,.155,2.562,1.031,.037,.113,1);
      panel(navy,0,0,.176,2.506,.98,.032,.099);
      card(sign('Water reclamation','03    /    GARDEN CIRCUIT','#136565'),0,.345,.196,1.07,.23);
      const needles=[];
      for(const s of [-1,1]){
        const i=s<0?0:1,dx=s*.854;
        card(sign(i?'Delivery':'Return',i?'PRESSURE':'FLOW','#893426','#ffeec8',false),
          dx,.325,.197,.547,.147);
        drum(sand,dx,-.09,.212,.314,.043,.314,1,PI/2,0,40);
        drum(rubber,dx,-.09,.239,.293,.026,.293,0,PI/2,0,40);
        gauges.label(dx,-.09,.254,.503,.503,i*320,320);
        drum(ink,dx,-.09,.271,.039,.037,.039,0,PI/2);
        const needle=new THREE.Mesh(new THREE.PlaneGeometry(.014,.25).translate(0,.082,0),
          new THREE.MeshBasicMaterial({color:0xb6291b}));
        needle.name=i?'Delivery pressure':'Garden return';
        needle.applyMatrix4(frameMatrix.clone().multiply(pose(dx,-.09,.26,0,0,0)));
        scene.add(needle);
        needles.push([needle,needle.quaternion.clone()]);
      }
      local(0,-.086,.092,0,()=>{
        panel(teal,0,0,.13,.95,.644,.081,.081);
        frameOpening(0,0,.18,.863,.59,.049,.097,.079,rubber);
        const sweep=waterTrace();
        const spin=new THREE.Quaternion(),axis=V(0,0,1);
        function read(t){
          // All frequencies are multiples of .1 rad/s. Wrap the clock
          // before sending it to the single-precision display.
          sweep.value=t%(10*TAU);
          const f=6.4+.115*Math.sin(t*1.1)+.054*Math.sin(t*2.7)+.018*Math.sin(t*6);
          const p=1.8+.075*Math.sin(.8*t)+.03*Math.sin(t*2.7);
          for(let i=0;i<2;i++){
            const [hand,base]=needles[i];
            hand.quaternion.copy(base).multiply(spin.setFromAxisAngle(axis,(.5-(i?p/5:f/10))*4.2));
          }
        }
        read(0);
        if(!REDUCED)animated.push(t=>read(TEST?t:Date.now()/1000));
      });
    },-.135);
    // Sloping switchboard. Each circuit has a pair of illuminated
    // push buttons, an engraved nameplate and a selector.
    local(0,.996,.245,0,()=>{
      panel(bone,0,0,0,2.628,.52,.085,.064);
      panel(wood,0,0,.046,2.554,.442,.032,.048);
      const names=['INLET','FILTER','HEAT','COOL','PUMP','OUTLET'];
      const strip=sheet(1536,64,c=>{
        c.fillStyle='#fff1cf';c.fillRect(0,0,1536,64);
        c.textAlign='center';c.font='bold 43px monospace';c.fillStyle='#26344a';
        names.forEach((name,i)=>c.fillText(name,128+256*i,48));
      });
      card(strip,0,.116,.067,2.4,.10);
      for(let i=0;i<6;i++){
        const u=(i-2.5)*.4;
        box(ink,u,-.065,.068,.37,.186,.024);
        for(let j=0;j<2;j++){
          const dx=u-.119+.106*j;
          box(alloy,dx,-.064,.09,.099,.131,.034,1);
          box(j?0xde5826:i===2?0xffba39:0x7affba,dx,-.064,.118,.082,.107,.027,j?0:2);
        }
        drum(sand,u+.111,-.064,.087,.07,.027,.07,1,PI/2,0,12);
        drum(navy,u+.111,-.064,.122,.057,.061,.05,0,PI/2,0,12);
        box(ivory,u+.111,-.064,.155,.01,.083,.01,0,0,0,(i-2)*.49);
      }
    },-1.28);
  });
  gauges.finish('Water meters',faces).alphaTest=.5;
}
