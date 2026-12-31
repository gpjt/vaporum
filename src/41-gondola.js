// Only the solo tour offsets the inspection clock. Visitors see the
// same run every ten minutes. Angles here face outwards along local +z.
let inspectionStart=null;
function glazingDock(cx,cz){
  const angle=114*PI/180, reach=16.6;
  const yellow=0xffc329, stripe=0xe65521;
  local(cx,0,cz,0,()=>{
    // Rolled rail under the lip of the deck, held between the ribs.
    function band(c,r,y,w,h,f){
      profile(c,[[y,r,r],[y+h,r,r],[y+h,r+w,r+w],[y,r+w,r+w],[y,r,r]],f,96);
    }
    band(navy,14.25,13.61,.12,.32,0);
    band(alloy,14.12,13.58,.38,.095,1);
    band(bone,14.14,13.89,.34,.09,0);
    for(let i=0;i<32;i++)local(0,0,0,i*TAU/32,()=>{
      box(teal,0,14.06,14.31,.23,.31,.23);
      box(alloy,0,14.13,14.31,.43,.115,.45,1,.34);
    });
  });
  flush();
  const x=cx+reach*Math.sin(angle),z=cz+reach*Math.cos(angle);
  local(x,0,z,angle,()=>{
    shadow(0,0,6.1,3.45);
    // Two chocks keyed into the paving. A short set of marks locates
    // the cradle from above when the operator is lowering the basket.
    for(const s of [-1,1]){
      box(navy,s*1.21,.06,0,.53,.14,1.86);
      box(teal,s*1.21,.166,0,.394,.114,1.69);
      box(rubber,s*1.21,.241,0,.32,.073,1.38);
      for(const t of [-1,1]){
        box(gold,s*1.21,.202,t*.803,.42,.174,.132);
        box(ivory,s*1.85,.004,t*1.111,.56,.012,.09);
        box(ivory,s*2.087,.004,t*.835,.086,.012,.46);
      }
    }
    // The cradle's reserved landing area stays solid even when empty.
    box(navy,0,.063,0,3.54,.12,1.46);
    for(const side of [-1,1]){
      box(rubber,0,.098,side*.739,3.52,.157,.088);
      for(let j=-7;j<=7;j++)box(gold,j*.22,.099,side*.739,.12,.166,.099,0,0,0,-.4);
    }
    for(let i=-4;i<=4;i++)box(alloy,i*.19,.132,0,.078,.024,1.27);
  });
  flush();
  // Two permanent treads below the hinged gate. Like the landing pad,
  // they obstruct a visitor but add no floor to the walker.
  local(x,0,z,angle,()=>{
    for(let i=0;i<2;i++){
      const depth=-1.267+i*.357,h=.239*(i+1);
      box(navy,0,h/2,depth,1.02,h,.354);
      box(gold,0,h-.024,depth-.173,1.036,.051,.035);
      for(let j=-4;j<=4;j++)box(alloy,j*.096,h,depth,.052,.012,.266);
    }
  });
  flush();
  for(let i=-1;i<=1;i++)roundSolid(x+i*.285*Math.cos(angle)-1.2*Math.sin(angle),
    z-i*.285*Math.sin(angle)-1.2*Math.cos(angle),.254,1);
  const workshop=glazingWorkshop(cx,cz);
  const carriage=new THREE.Group(),basket=new THREE.Group();
  carriage.name='Glazing carriage';
  basket.name='Glazing cradle';
  scene.add(carriage);
  carriage.position.set(cx,0,cz);
  carriage.add(basket);
  basket.position.z=reach;
  // Both arms pass outside the cheeks and the flared toe board.
  box(navy,0,13.34,14.17,4.52,.26,.61);
  for(const s of [-1,1]){
    const x=s*2.19;
    panel(yellow,x,13.55,14.31,.73,.47,.23,.12);
    for(const dx of [-.19,.19])drum(rubber,x+dx,13.74,14.2,.116,.22,.116,0,PI/2,0,12);
    box(ivory,x,13.29,15.46,.36,.25,2.77);
    rod(teal,[x,13.39,14.53],[x,13.91,16.58],.084);
  }
  carriage.add(flush(false));
  // Three nested sliding sections. Even fully extended, each stays
  // inside the previous sleeve by 20 cm. A short jib carries the sheaves.
  const sections=[.217,.174,.133,.097].map((r,i)=>{
    for(const s of [-1,1]){
      const x=s*2.19,y=13.17+i*.12;
      drum(i?alloy:ivory,x,y,reach,r,1.74,r,1,0,0,12);
      drum(navy,x,y+.818,reach,r+.012,.088,r+.012,0,0,0,12);
      if(i!==3)continue;
      box(yellow,s*1.86,14.42,reach,.9,.22,.28);
      panel(yellow,s*1.52,14.42,reach,.35,.29,1.05,.11);
      for(const side of [-1,1]){
        const z=reach+side*.4;
        drum(navy,s*1.52,14.43,z,.158,.39,.158,0,0,PI/2,12);
        drum(chrome,s*1.52,14.43,z,.088,.41,.088,1,0,PI/2,12);
      }
    }
    const pair=flush(false);
    carriage.add(pair);
    return pair;
  });
  for(const s of [-1,1])for(const side of [-1,1]){
    const z=reach+side*.536;
    rod(alloy,[s*1.52,0,z],[s*1.52,1,z],.019,1,.019,6);
  }
  const lines=flush(false);
  lines.name='Glazing cables';
  carriage.add(lines);
  const gate=glazingBasket(basket,yellow,stripe);
  const inspect=glazingEngineer(basket,angle,reach);
  drum(0xff8519,-1.509,1.911,.045,.102,.193,.087);
  oval(gold,-1.509,2.004,.045,.086,.031,.086);
  const lens=flush(false);
  lens.name='Glazing beacon';
  basket.add(lens);
  const halo=new THREE.Sprite(signalLamp('Glazing lamp','#ff9d16'));
  halo.scale.setScalar(.87);
  halo.position.set(-1.509,1.94,.045);
  basket.add(halo);
  const lit=new THREE.MeshBasicMaterial({color:0xffe890});
  function move(t){
    // A constant hoist speed between the soft starts and stops.
    function hoist(start){
      const u=clamp(t-start,0,24);
      return (u<3?u*u/6:u>21?21-(24-u)**2/6:u-1.5)/21;
    }
    const rise=14.72*(hoist(3)-hoist(126));
    const extension=4.26*(easeRange(4,15,t)-easeRange(136,149,t));
    basket.position.y=rise;
    for(let i=1;i<4;i++)sections[i].position.y=extension*i/3;
    lines.position.y=1.61+rise;
    lines.scale.y=14.43+extension-lines.position.y;

    // Align with the first pane, then stop at three more on 11¼° centres.
    const bays=easeRange(42,50,t)+easeRange(62,70,t)+easeRange(82,90,t);
    carriage.rotation.y=angle-(1.5*easeRange(27,30,t)+11.25*bays-35.25*easeRange(102,125,t))*PI/180;
    halo.visible=t<153 && t%1<.22;
    lens.material=halo.visible?lit:pigments;
    const shift=t>=540?t-600:t;
    workshop(shift);
    const open=(a,b)=>easeRange(a,a+1.3,shift)-easeRange(b,b+1.3,shift);
    gate.rotation.y=-1.83*(open(-10,-2.5)+open(153,161));
    inspect(shift);
  }
  move(300); // Reduced motion holds the empty cradle on its chocks.
  if(!REDUCED)animated.push(t=>{
    const time=inspectionStart!==null?inspectionStart+t:TEST?t:Date.now()/1000;
    move(time%600);
  });
  // Only the fixed dock obstructs walking. No moving floor or boarding.
  for(let i=-4;i<=4;i++)roundSolid(x+i*.268*Math.cos(angle),z-i*.268*Math.sin(angle),.839,1.79);
  glazingStores();
}

function glazingBasket(basket,yellow,stripe){
  const gate=new THREE.Group();
  gate.name='Glazing gate';
  gate.position.set(.519,0,-.708);
  basket.add(gate);
  // A rolled toe board surrounds the open, ribbed deck.
  local(0,0,0,0,()=>{
    panel(navy,0,0,.317,3.54,1.57,.108,.29);
    panel(yellow,0,0,.441,3.68,1.66,.171,.29);
    panel(stripe,0,0,.55,3.689,1.667,.062,.293);
    panel(yellow,0,0,.633,3.68,1.66,.109,.29);
    panel(rubber,0,0,.692,3.29,1.44,.023,.189);
    for(let j=-13;j<=13;j++)box(0x535158,j*.105,0,.709,.038,1.24,.018);
  },-PI/2);
  const identity=sign('G • 02','ARTEMIS   /   GLAZING','#22354a','#ffefbc');
  for(const s of [-1,1]){
    // Rounded end housings carry the cable grips and guide wheels.
    local(s*1.523,0,0,s*PI/2,()=>{
      panel(yellow,0,1.08,0,1.518,1.033,.465,.235);
      panel(ink,0,1.108,.239,1.24,.744,.031,.18);
      panel(0xe69819,0,1.108,.264,1.17,.682,.037,.157);
      for(const a of [-1,1]){
        drum(rubber,a*.536,1.613,0,.103,.119,.078,0,0,0,12);
        drum(navy,a*.33,1.104,.303,.206,.067,.206,0,PI/2,0,20);
        drum(alloy,a*.33,1.104,.347,.15,.046,.15,1,PI/2,0,20);
        drum(red,a*.33,1.104,.386,.073,.043,.073,0,PI/2,0,6);
      }
    });
    // Guard tubes return into the cheeks. The inboard gate opens
    // towards the tower and has a pair of hinges and a red catch.
    local(0,0,0,s>0?0:PI,()=>{
      for(const u of [-1,1]){
        rod(alloy,[u*.556,.644,.714],[u*.556,1.747,.714],.035,1);
        rod(chrome,[u*.562,1.164,.714],[u*1.486,1.164,.714],.027,1);
        const path=[V(u*.556,1.749,.714),V(u*1.286,1.749,.714),V(u*1.394,1.73,.709),V(u*1.446,1.659,.69),V(u*1.446,1.491,.67)];
        stamp(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),12,.04,8),chrome,new THREE.Matrix4(),1);
      }
      if(s<0){
        for(const y of [.873,1.527])drum(teal,-.519,y,.708,.065,.187,.065,0,0,0,10);
      }else{
        rod(chrome,[-.56,1.749,.714],[.56,1.749,.714],.04,1);
        rod(chrome,[-.56,1.153,.687],[.56,1.153,.687],.027,1);
        panel(yellow,0,1.153,.735,1.012,.349,.087,.063);
        basket.add(card(identity,0,1.154,.782,.946,.218));
      }
    });
  }
  // Clip the handset to the rail, within reach of a gloved hand.
  for(const u of [.82,1.12]){
    drum(teal,u,1.749,.714,.058,.061,.058,0,0,PI/2,10);
    box(teal,u,1.663,.72,.061,.18,.07);
  }
  local(.97,1.557,.613,PI,()=>{
    panel(ivory,0,0,0,.51,.323,.162,.062);
    panel(navy,0,0,.084,.473,.286,.038,.049);
    for(let j=0;j<3;j++){
      const u=(j-1)*.142;
      drum(chrome,u,0,.117,.06,.044,.06,1,PI/2,0,12);
      drum([teal,ivory,red][j],u,0,.151,.046,.057,.046,0,PI/2,0,12);
    }
  },-.6);
  const lead=Array.from({length:97},(_,i)=>{
    const t=i/96,a=TAU*12*t;
    return V(.935+.376*t+.04*Math.cos(a),1.473-.305*t-.45*Math.sin(PI*t),.51+.04*Math.sin(a));
  });
  stamp(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lead),96,.014,5),rubber,new THREE.Matrix4());
  drum(navy,-1.509,1.669,.045,.123,.193,.123);
  drum(alloy,-1.509,1.79,.045,.129,.062,.129,1);
  basket.add(flush(false));
  local(-.519,0,.708,PI,()=>{
    frameOpening(0,1.211,.71,.991,1.074,.056,.117,.061,alloy,1);
    box(red,.505,1.53,.764,.235,.066,.081);
    panel(yellow,0,1.153,.735,1.012,.349,.087,.063);
    gate.add(card(identity,0,1.154,.782,.946,.218));
  });
  gate.add(flush(false));
  return gate;
}

// A hand-held optical gauge. The engineer braces against the inboard
// handrail, sights along each seal, then looks down at the reading.
function glazingEngineer(basket,angle,reach){
  const rig=new THREE.Group(),figure=new THREE.Group();
  rig.name='Glazing engineer';
  basket.add(rig);
  rig.add(figure);
  const orange=0xf46120;
  const walk=glazingWalk(rig,figure,orange,angle,reach);
  suitTorso();
  drum(orange,0,1.424,0,.194,.036);
  box(orange,0,1.24,-.35,.38,.081,.017);
  figure.add(flush(false));
  // Left glove on the top tube beside the hinged gate.
  rod(ivory,[-.22,1.31,0],[-.424,1.1,.242],.111,0,.093);
  rod(orange,[-.28,1.248,.07],[-.317,1.211,.114],.112);
  oval(navy,-.424,1.1,.242,.101,.103,.101);
  rod(bone,[-.424,1.1,.242],[-.53,1.06,.574],.102,0,.076);
  oval(sand,-.544,1.047,.635,.083,.086,.117);
  const free=pivot(-.22,1.31);
  function pivot(x,y){
    const part=flush(false);
    part.geometry.translate(-x,-y,0);
    part.position.set(x,y,0);
    figure.add(part);
    return part;
  }
  suitHelmet();
  const head=pivot(0,1.465);
  oval(bone,.231,1.306,0,.11,.108,.11);
  rod(ivory,[.231,1.306,0],[.353,1.064,.155],.108,0,.095);
  rod(orange,[.263,1.242,.041],[.287,1.194,.072],.11);
  oval(navy,.353,1.064,.155,.104,.102,.107);
  rod(bone,[.353,1.064,.155],[.296,1.114,.442],.098,0,.074);
  oval(sand,.286,1.128,.502,.087,.106,.086);
  // Cant the instrument so its sights level out as the arm rises.
  local(.28,1.128,.505,0,()=>{
    box(navy,0,.063,0,.065,.193,.072);
    panel(orange,0,.164,0,.247,.165,.19,.042);
    panel(navy,0,.164,-.101,.18,.116,.02,.025);
    box(0xbde371,0,.164,-.114,.117,.052,.009,2);
    drum(ink,-.038,.164,.118,.068,.072,.068,0,PI/2);
    drum(chrome,-.038,.164,.156,.054,.014,.054,1,PI/2);
    drum(0x144560,-.038,.164,.165,.045,.009,.045,1,PI/2);
    panel(navy,.06,.164,.098,.066,.12,.017,.013);
    for(const s of [-1,1])drum(s<0?teal:0xffe994,.06,.164+s*.025,.113,.017,.013,.017,2,PI/2,0,8);
  },.48);
  const arm=pivot(.231,1.306);
  return t=>{
    // Change visibility only behind the shut outer door.
    rig.visible=t>=-33 && t<201;
    if(!rig.visible)return;
    const {swing,walking}=walk(t);
    const hold=easeRange(-1.15,-.13,t)-easeRange(151,152.6,t);
    const panes=easeRange(171,172.5,t)-easeRange(175.35,176.8,t);
    free.rotation.set((1-hold)*(1.12-.34*swing),0,(1-hold)*.39,'ZXY');
    const u=(t-30)%20;
    const sight=t>=30 && t<102 ? easeRange(.5,2.4,u)-easeRange(8,10,u) : 0;
    const scan=sight*(easeRange(2,7.8,u)-.5);
    const lookUp=easeRange(0,6,t)-easeRange(24,30,t);
    const lookDown=easeRange(102,107,t)-easeRange(148,154,t);
    const beat=TAU*t/600;
    const tucked=1-easeRange(-30,-27,t)+easeRange(194,197,t);
    arm.rotation.x=-.06-.49*sight-.32*scan+.031*Math.sin(63*beat)
      +(1-hold)*(.94+.09*swing)-1.14*panes+.24*tucked;
    arm.rotation.y=-.12*sight+.27*scan;
    head.rotation.x=.27-.36*sight-.42*scan-.58*lookUp+.09*lookDown+.039*Math.cos(88*beat);
    head.rotation.y=.35-.23*sight+.41*scan-.64*lookDown+.089*Math.sin(45*beat);
    head.rotation.x-=.19*walking+.31*panes;
    head.rotation.y*=.22+.78*hold;
  };
}

// Two spare panes matching the 32 bays upstairs. A carrying frame
// takes the load through rubber blocks clear of the glass itself.
function glazingStores(){
  const x=8.87,z=-39.24;
  const glass=sheet(256,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#426b828a');g.addColorStop(.58,'#87d8e82e');g.addColorStop(1,'#23708878');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.transform(1,0,-.55,1,0,0);c.fillStyle='#fffbda54';
    for(const [a,b] of [[91,15],[112,4],[207,38],[252,9],[329,6]])c.fillRect(a,0,b,h);
  });
  local(x,0,z,PI,()=>{
    shadow(0,0,5.63,2.83);
    box(teal,0,.187,0,3.39,.171,1.34);
    for(const s of [-1,1]){
      box(navy,s*1.17,.071,0,.346,.166,1.266);
      box(ink,s*.601,.172,0,.458,.106,1.356);
      box(teal,s*1.598,1.737,0,.127,3.028,.137);
      for(const d of [-1,1])rod(alloy,[s*1.604,.227,d*.607],[s*1.604,2.52,0],.053,1);
      box(teal,0,s===1?3.161:.397,0,3.14,.11,.163);
    }
    for(const s of [-1,1])local(0,.27,0,s===1?0:PI,()=>{
      local(0,0,.388,0,()=>{
        frameOpening(0,1.531,0,2.915,2.88,.059,.175,.094,alloy,1);
        frameOpening(0,1.531,0,2.82,2.779,.027,.118,.053,navy);
        card(glass,0,1.531,0,2.798,2.75,0,0,true).material.side=THREE.DoubleSide;
        for(const u of [-1,1]){
          box(rubber,u*.955,.068,0,.412,.153,.245);
          box(rubber,u*.955,2.963,0,.331,.13,.198);
          box(red,u*.955,1.541,.108,.073,3.114,.033);
          box(navy,u*.955,.908,.141,.118,.201,.066);
          box(alloy,u*.955,.908,.184,.073,.135,.034,1);
        }
      },-.081);
    });
    for(const s of [-1,1]){
      box(red,s*.955,3.347,0,.073,.035,.525);
      box(teal,s*1.603,3.197,0,.183,.143,.206);
    }
    for(const s of [-1,1])box(teal,s*.488,.515,.491,.054,.521,.048);
    panel(ivory,0,.867,.477,1.194,.337,.059,.039);
    card(sign('A   /   32','LOUNGE PANES   •   2','#234052','#fff3c6',false),0,.87,.511,1.093,.254);
  });
  solid(x,z,3.39,1.34,3.38);
  const lockerX=5.81;
  local(lockerX,0,z,PI,()=>{
    shadow(0,0,2.865,2.09);
    box(navy,0,.114,0,1.38,.246,.754);
    panel(teal,0,.833,0,1.547,1.364,.868,.178);
    panel(ivory,0,.885,0,1.513,1.242,.922,.151);
    for(const s of [-1,1]){
      panel(navy,s*.345,.887,.461,.667,1.059,.038,.077);
      panel(bone,s*.345,.887,.485,.627,1.014,.042,.063);
      box(alloy,s*.081,.9,.539,.058,.242,.089,1);
      for(let j=0;j<4;j++)box(teal,s*.345,.531+j*.045,.509,.446,.016,.034);
      box(red,s*.345,1.211,.509,.621,.074,.025);
    }
  });
  solid(lockerX,z,1.545,1.033,1.535);
  flush();
}
