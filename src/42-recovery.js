// North wall of Airlock 01. The machine is seen from the west passage.
// In its frame +x is towards the railway, +z out onto the lunar surface.
function airRecovery(){
  const shell=0xffefcf,blue=0x16465b,orange=0xf48819;
  const labels=printedFaces(672);
  const levels=[1.783,.891];
  barrier(-15,-17.76,5.48,1.28,0,3.35);
  barrier(-18.345,-14.46,.45,6.16,0,3.32);
  local(-15,0,-17.12,PI,()=>{
    shadow(0,.61,7.6,2.52);
    // Recessed plinth, saddles and the pipework behind the two receivers.
    box(navy,0,.115,.59,5.23,.23,1.02);
    box(alloy,0,.248,.62,5.48,.094,1.21);
    box(teal,0,.195,.941,5.42,.09,.459);
    for(const s of [-1,1]){
      const x=s*2.013;
      box(teal,s*2.91,.54,-.007,.205,.48,.062);
      box(sand,s*2.897,1.908,.016,.131,2.32,.097);
      for(const y of [.68,2.204]){
        rod(blue,[x,y,0],[x,y,.6],.238);
        drum(navy,x,y,.681,.553,.128,.553,1);
        drum(alloy,x,y,.681,.56,.052,.56,1);
      }
      drum(shell,x,1.45,.681,.531,1.67,.531,0,0,0,36);
      for(const end of [-1,1]){
        const y=1.45+end*.835;
        oval(shell,x,y,.681,.531,.352,.531);
        drum(sand,x,y,.681,.542,.065,.542,1,0,0,36);
      }
      drum(navy,x,.425,.681,.393,.26,.356);
      drum(teal,x,1.74,.681,.539,.242,.539,0,0,0,36);
      drum(orange,x,1.536,.681,.539,.061,.539,0,0,0,36);
      panel(navy,x,1.203,1.203,.402,.411,.114,.064);
      labels.label(x,1.203,1.266,.343,.347,s<0?0:160,160,0,0,.25);
      drum(navy,x,2.65,.681,.166,.146);
      drum(orange,x,2.819,.681,.096,.313);
      rod(orange,[x,2.964,.681],[s*1.014,2.964,.681],.096);
      oval(orange,x,2.964,.681,.101,.101,.101);
      for(const u of [1.435,1.551]){
        drum(alloy,s*u,2.964,.681,.147,.072,.147,1,0,PI/2,16);
      }
      rod(teal,[x,.45,.681],[s*1.03,.45,.681],.095);
      drum(sand,s*1.409,.45,.681,.144,.069,.144,1,0,PI/2);
    }
    compressorRack(labels,levels);
  });
  flush();
  // Heat exchanger on the railway side. The lines wrap around the
  // corner to the back of the pump, leaving the narrow passage clear.
  local(-18.12,0,-14,-PI/2,()=>{
    box(teal,0,.54,.017,6,.48,.047);
    panel(sand,0,1.817,.103,5.187,2.252,.218,.153);
    panel(blue,0,1.817,.218,5.045,2.129,.087,.113);
    for(let i=-16;i<=16;i++){
      const x=i*.14;
      box(0x35687c,x,1.81,.32,.067,1.627,.173);
      box(alloy,x,1.81,.408,.041,1.596,.021,1);
    }
    for(const [y,col] of [[.935,teal],[2.697,orange]]){
      rod(col,[2.314,y,.322],[-3.46,y,.322],.083);
      rod(col,[-3.46,y,.322],[-3.46,y,-1.99],.083);
      oval(col,-3.46,y,.322,.09,.09,.09);
      for(const x of [-2.46,0,2.27])drum(chrome,x,y,.322,.124,.079,.124,1,0,PI/2,12);
    }
    drum(teal,2.3,1.811,.323,.114,1.888);
    panel(navy,.23,1.795,.415,2.231,.602,.062,.058);
    labels.label(.23,1.795,.455,2.149,.52,320,192);
  });
  labels.finish('Air receivers',sheet(640,672,c=>{
    c.fillStyle='#ffefcb';c.fillRect(0,0,160,320);
    c.fillStyle='#15314a';c.font='bold 132px sans-serif';c.textAlign='center';
    c.fillText('A',80,128);c.fillText('B',80,288);
    c.drawImage(sign('Airlock 01','HEAT EXCHANGER','#125e62').image,0,320,640,192);
    c.fillStyle='#ffefcb';c.fillRect(0,512,640,160);
    c.fillStyle='#1a3445';c.font='bold 33px sans-serif';
    for(const [i,name] of ['READY','PUMP','STORED','RETURN'].entries())c.fillText(name,80+160*i,647,142);
  }));
  flush();

  // Free parts use the same local axes as the fixed rack. Only the
  // housings cast baked shadows. Never bake a rotating part into them.
  const moving=new THREE.Group();
  scene.add(moving);
  moving.position.set(-15,0,-17.12);
  moving.rotation.y=PI;
  const valves=[-1,1].map(s=>{
    drum(rubber,0,0,0,.142,.037,.142,0,PI/2);
    panel(gold,0,0,.034,.084,.31,.052,.026,2);
    drum(chrome,0,0,.07,.036,.024,.036,1,PI/2,0,6);
    const flag=flush(false);
    flag.name='Recovery valve '+(s<0?'A':'B');
    flag.position.set(s*1.04,2.553,1.116);
    moving.add(flag);
    return flag;
  });
  const lamps=[0x92ffc1,0xffbb29,0xff7639,0x68f7ff].map((on,i)=>{
    const lamp=new THREE.Mesh(detailGlobe,new THREE.MeshBasicMaterial());
    lamp.scale.set(.072,.072,.054);
    lamp.position.set((i-1.5)*.352,2.62,1.081);
    lamp.name='Recovery lamp '+i;
    moving.add(lamp);
    return lit=>lamp.material.color.setHex(lit?on:0x493333);
  });
  const phases=[2,3,0,1];
  const drives=levels.map((y,i)=>compressorDrive(moving,y,i));
  let previous;
  return ()=>{
    // Run the same transfer backwards on refill. The first valve to
    // open on pump-down is the last to close when the air returns.
    const u=30*(1-lock.pressure);
    const phase=phases[Math.floor(lock.t/30)];
    if(phase!==previous){
      lamps.forEach((lamp,i)=>lamp(i===phase));
      previous=phase;
    }
    for(let i=0;i<2;i++){
      const open=strideEase((u-i*1.5)/1.4)*strideEase((30-u-(1-i)*1.5)/1.4);
      valves[i].rotation.z=PI/2*(REDUCED?1:1-open);
      drives[i](REDUCED?0:u-1.5-i*1.5);
    }
  };
}

// A pair of horizontal motor and compressor sets, one per receiver.
// The hot pipe is above the compressor casing. The cooler runs below.
function compressorRack(labels,levels){
  const orange=0xf48819,marine=0x12586b;
  panel(navy,0,1.755,.106,2.774,2.958,.21,.122);
  for(const x of [-1.32,-.305,1.32]){
    box(alloy,x,1.705,.245,.088,2.864,.127,1);
    box(marine,x,1.705,.321,.036,2.81,.033);
  }
  for(const s of [-1,1]){
    const x=s*1.04;
    // The amber feed drops from the top of the receiver. The lower
    // pipes run back through the bulkhead to the heat exchanger.
    drum(orange,x,2.74,.681,.094,.452);
    oval(orange,x,2.964,.681,.099,.099,.099);
    rod(teal,[x,.45,.681],[x,.45,.13],.096);
    oval(teal,x,.45,.681,.102,.102,.102);
    for(const y of [2.78,2.331])drum(chrome,x,y,.681,.143,.06,.143,1,0,0,16);
    drum(orange,x,2.553,.681,.162,.407);
    // Motorised valve with a black and yellow shaft indicator.
    panel(marine,x,2.553,.866,.438,.388,.284,.064);
    for(const a of [-1,1])for(const b of [-1,1])
      drum(chrome,x+.174*a,2.553+.145*b,1.016,.023,.022,.023,1,PI/2,0,6);
    drum(sand,x,2.553,1.045,.18,.091,.18,1,PI/2);
    drum(ivory,x,2.553,1.095,.164,.015,.164,0,PI/2);
    // Short rack brackets for the sign and switch box.
    box(navy,s*.542,2.823,.472,.104,.693,.582);
  }
  panel(ivory,0,3.051,.803,1.785,.468,.16,.073);
  card(sign('Air recovery','AIRLOCK   /   01','#105864'),0,3.051,.894,1.69,.39);
  panel(ink,0,2.555,.882,1.497,.405,.345,.051);
  labels.label(0,2.555,1.061,1.408,.352,512,160);
  for(let i=0;i<4;i++)drum(navy,(i-1.5)*.352,2.62,1.068,.091,.026,.091,1,PI/2,0,16);

  // Offset return pipes leave the motors and removable covers accessible.
  rod(orange,[-1.04,2.329,.681],[-1.04,2.329,.405],.081);
  rod(orange,[-1.04,2.329,.405],[.663,2.329,.405],.081);
  rod(orange,[.663,2.329,.405],[.663,2.329,.781],.081);
  drum(orange,.663,2.206,.781,.081,.265);
  rod(orange,[1.04,2.33,.681],[1.247,2.33,.681],.081);
  drum(orange,1.247,1.61,.681,.081,1.44);
  rod(orange,[1.247,.891,.681],[.976,.891,.681],.081);
  for(const [x,y,z] of [[-1.04,2.329,.405],[.663,2.329,.405],[.663,2.329,.781],
    [1.247,2.33,.681],[1.247,.891,.681]])oval(orange,x,y,z,.086,.086,.086);
  for(const y of levels){
    local(0,y,.787,0,()=>{
      box(marine,0,-.353,-.084,2.313,.094,.92);
      box(sand,0,-.373,.388,2.321,.041,.039,1);
      for(const x of [-.815,-.453,.218,.861]){
        box(navy,x,-.273,0,.12,.099,.499);
        for(const z of [-.209,.209])drum(chrome,x,-.206,z,.029,.064,.029,1,0,0,6);
      }
      // A cast end bell, longitudinal cooling fins and terminal box.
      drum(0x157882,-.677,0,0,.222,.726,.222,0,0,PI/2);
      for(let j=0;j<20;j++){
        const a=TAU*j/20;
        box(0x409799,-.679,.242*Math.cos(a),.242*Math.sin(a),.531,.067,.028,0,a);
      }
      for(const x of [-.995,-.362])drum(marine,x,0,0,.262,.074,.262,0,0,PI/2);
      drum(ivory,-1.074,0,0,.249,.107,.194,0,0,PI/2);
      drum(alloy,-1.143,0,0,.161,.044,.161,1,0,PI/2);
      box(marine,-.701,.257,-.022,.31,.163,.315);
      box(sand,-.701,.348,-.022,.337,.03,.337,1);
      box(ink,-.701,.259,.142,.215,.08,.019);
      for(let j=0;j<3;j++)box(alloy,-.77,.237+j*.021,.154,.059+j*.036,.008,.006);
      rod(rubber,[-.7,.3,-.17],[-.7,.3,-.587],.053);
      // The coupling sits inside a slotted safety guard.
      for(let j=0;j<6;j++)drum(gold,-.288+j*.059,0,0,.149,.022,.149,0,0,PI/2,16);
      box(gold,-.14,.136,0,.365,.039,.127);
      // Sealed casting between bolted end flanges. A few cooling ribs
      // stop short of the riveted maker’s plate.
      drum(ivory,.55,0,0,.298,.88,.298,0,0,PI/2,32);
      for(const x of [.218,.306,.394,.482])
        drum(ivory,x,0,0,.32,.034,.32,0,0,PI/2,32);
      panel(navy,.754,0,.297,.283,.119,.021,.015);
      for(const x of [.637,.871])drum(chrome,x,0,.309,.009,.009,.009,1,PI/2,0,8);
      for(let j=0;j<3;j++)box(alloy,.754,.028-j*.028,.309,.177-j*.029,.01,.006);
      for(const x of [.076,1.024]){
        panel(marine,x,0,.032,.105,.645,.521,.039);
        for(const dy of [-.228,0,.228])drum(alloy,x,dy,.309,.031,.047,.031,1,PI/2,0,6);
      }
      // Chamber connection through the wall behind each compressor.
      rod(teal,[.355,0,-.162],[.355,0,-.631],.131);
      drum(sand,.355,0,-.365,.179,.062,.179,1,PI/2);
      drum(alloy,.61,.296,0,.141,.064,.141,1);
    });
  }
}

// Only the drive coupling is visible through the guard.
function compressorDrive(group,y,index){
  drum(alloy,0,0,0,.07,.45,.07,1,0,PI/2,16);
  drum(navy,0,0,0,.107,.241,.107,0,0,PI/2,16);
  for(const a of [0,PI]){
    box(ivory,0,.106*Math.cos(a),0,.237,.011,.05);
  }
  const coupling=flush(false);
  coupling.name='Recovery coupling '+(index+1);
  coupling.position.set(-.117,y,.787);
  group.add(coupling);
  return time=>{
    // Integrate speed from the lock clock. The two seconds of run-up
    // and run-down are part of each 25.5 s run. Whole turns park
    // the coupling at the same angle on both sides of the minute.
    const t=clamp(time,0,25.5);
    const turns=(t<2?t*t/4:t>23.5?23.5-(25.5-t)**2/4:t-1)*(index?30:32)/23.5;
    coupling.rotation.x=TAU*turns;
  };
}
