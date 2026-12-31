// Display figures, visible even for a solo visit. Each ring of the tailor's
// pattern is [height, half width, half depth, forward offset, lateral offset].
function profile(c,rings,f=0,n=16,half=false) {
  const pos=[],ix=[];
  for(const [j,[y,w,d,z=0,x=0]] of rings.entries()) for(let i=0;i<n;i++){
    // The railway cab uses just the front half, up to its bulkhead.
    const a=half?PI*(i/(n-1)-.5):TAU*i/n;
    pos.push(x+w*Math.sin(a),y,z+d*Math.cos(a));
    const k=j*n+i,l=j*n+(i+1)%n;
    if(j && !(half && i===n-1)) ix.push(k-n,l-n,k,k,l-n,l);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setIndex(ix);geo.computeVertexNormals();
  stamp(geo,c,new THREE.Matrix4(),f);
}
const faceHeight=1.606, pupilOffset=.001;
function face(dark,rig,style) {
  const skin=style?.skin ?? (dark?0xa35d40:0xf0af85), tint=style?.tint ?? (dark?0x743c32:0xae6041);
  const hair=style?.hair ?? (dark?0x261922:0x502922), gleam=style?.gleam ?? (dark?0x43252a:0x783c25);
  const jaw=style?.jaw ?? 1;
  profile(skin,[
    [-.116,.01,.012,.05],[-.103,.04*jaw,.055,.036],[-.078,.065*jaw,.077,.016],
    [-.043,.08*jaw,.094,.001],[-.014,.088,.098],[.004,.088,.093],
    [.031,.089,.101],[.07,.083,.091],[.115,.057,.063],[.13,0,0]
  ],0,28);
  for(const s of [-1,1]){
    oval(skin,.086*s,-.011,0,.014,.028,.019);
    oval(tint,.094*s,-.009,.008,.006,.017,.01);
    if(style?style.studs:!dark)oval(gold,.098*s,-.036,.01,.007,.009,.006,1);
    // Eyes wrap back round the face, framed by an upper lid and a fine brow.
    local(s*.035,.001,.087,s*.41,()=>{
      oval(tint,0,.004,0,.025,.012,.005);
      rod(hair,[-s*.021,.018,.006],[s*.006,.023,.009],.0035);
      rod(hair,[s*.006,.023,.009],[s*.025,.019,.004],.003,0,.0008);
    });
  }
  profile(skin,[[-.044,.008,.006,.095],[-.035,.014,.016,.105],[-.029,.012,.017,.106],[.019,.008,.006,.093]]);
  for(const s of [-1,1]){
    oval(tint,.009*s,-.038,.106,.005,.0027,.006);
    rod(0x802e29,[0,-.061,.096],[s*.026,-.058,.09],.0045,0,.0013);
    rod(dark?0xb66452:0xde7054,[0,-.065,.095],[s*.024,-.06,.091],.0044,0,.001);
  }
  oval(hair,0,.068,-.021,.106,.095,.124);
  oval(hair,0,.002,-.067,.096,.116,.072);
  if(style){
    visitorHair(style);
  }else if(dark){
    for(let i=0;i<32;i++){
      const a=i*2.4;
      oval(i%3?hair:gleam,.083*Math.sin(a),.058+rand()*.05,.091*Math.cos(a)-.014,.036,.047,.034);
    }
    for(const s of [-1,1]) oval(hair,.085*s,.03,.016,.017,.055,.042);
  }else{
    for(const s of [-1,1]){
      oval(hair,.079*s,-.022,-.044,.037,.119,.087,0,.12);
      for(let j=0;j<6;j++){
        oval(j%3===0?gleam:hair,s*(.064+j*.006),-.073,-.055+j*.014,.015,.081,.034,0,-.24,0,-s*.16);
      }
    }
    for(let i=0;i<12;i++){
      const u=i/11;
      oval(i%4===0?gleam:hair,-.069+.145*u,.074+.015*Math.sin(u*PI),.063+.017*Math.sin(u*PI),
        .019,.042,.034,0,.22,0,-.64);
    }
  }
  rig.head.attach(flush(false));
  for(const s of [-1,1]) local(s*.035,pupilOffset,.087,s*.41,()=>{
    oval(0xffefcf,0,0,.003,.018,.0064,.004);
    // The whites wrap round the face. Bring both irises slightly in
    // towards the nose and under the lid for a straight-ahead gaze.
    const x=style ? -s*.0013 : -.001, y=style ? .0015 : 0;
    oval(hair,x,y,.007,.0065,.0067,.002);
    oval(bone,x-.002,y+.002,.009,.0016,.0015,.001,2);
    rod(hair,[-s*.019,.002,.006],[s*.003,.007,.008],.0018);
    rod(hair,[s*.003,.007,.008],[s*.023,.004,.003],.0021,0,.0007);
  });
  rig.eyes.attach(flush(false));
}
function standingLegs(rig,cloth,boot,band){
  shadow(0,0,1.45,1.15);
  for(const s of [-1,1]){
    const lead=s===1?-.033:.042;
    local(.074*s,0,0,s*.10,()=>{
      shadow(.05*s,lead,.37,.53);
      profile(rubber,[[.016,.063,.14,lead+.047,s*.05],[.046,.065,.141,lead+.047,s*.05]]);
      profile(boot,[[.045,.067,.14,lead+.045,s*.05],[.084,.066,.132,lead+.041,s*.05],
        [.132,.055,.086,lead,s*.05],[.18,.052,.065,lead,s*.048],[.229,.045,.054,lead,s*.046]]);
      const start=data.finish.length;
      profile(cloth,[[.188,.083,.094,lead,s*.049],[.21,.084,.093,lead,s*.05],
        [.445,.061,.071,lead*.62+.035,s*.024],[.483,.072,.077,lead*.62+.041,s*.02],
        [.52,.069,.083,lead*.59+.039,s*.02],[.56,.078,.082,lead*.53+.027,s*.016],
        [.78,.098,.105,lead*.22,.005*s],[.91,.094,.126,0,-.006*s],[.99,.083,.093,0,-.011*s]]);
      rig.leg(s,start,data.finish.length);
      for(const y of [.22,.245]) rod(band,[s*.05,y,lead],[s*.05,y+.012,lead],.098,0,.098,16);
    });
  }
  rig.legs(flush(false));
}

function traveller(x,z,yaw,dark,rig){
  const style=rig.style;
  const skin=style?.skin ?? (dark?0xa35d40:0xf0af85), cloth=style?.cloth ?? (dark?0x10888a:0xe2411c);
  const band=style?.band ?? (dark?ivory:gold),boot=dark?navy:bone;
  if(!rig.walking) roundSolid(x,z,.29,5.8,4);
  local(x,4,z,yaw,()=>{
    if(!rig.walking) standingLegs(rig,cloth,boot,band);
    const trousers=[[.765,.11,.08],[.834,.18,.119],[.907,.185,.134],[.99,.159,.119],[1.045,.15,.108]];
    profile(cloth,[...trousers,[1.073,.12,.086]]);
    profile(band,[[.99,.163,.123],[1.052,.161,.12]]);
    box(sand,0,1.021,.123,.114,.06,.02,1);
    box(ink,0,1.021,.136,.07,.031,.009);
    rig.hips.attach(flush(false));
    // Tuck the shirt inside the belt through the full turn of her hips.
    const tucked=[[1.008,.134,.093],[1.048,.153,.11]];
    profile(cloth,[...tucked,[1.066,.165,.119],[1.135,.153,.11],
      [1.29,.185,.132,.013],[1.348,.203,.119],[1.397,.222,.098],
      [1.429,.178,.081],[1.465,.074,.071]]);
    drum(skin,0,1.498,0,.061,.145,.053);
    drum(cloth,0,1.466,0,.079,.062,.074);
    drum(band,0,1.488,0,.079,.013);
    for(const s of [-1,1]){
      rod(band,[s*.055,1.454,.061],[s*.063,1.363,.112],.012);
      rod(band,[s*.063,1.363,.112],[s*.09,1.3,.117],.012);
    }
    rod(gold,[0,1.051,.119],[0,1.286,.147],.006);
    rod(gold,[0,1.286,.147],[0,1.46,.071],.006);
    box(ivory,-.121,1.333,.111,.072,.044,.014);
    box(navy,-.121,1.328,.12,.064,.012,.004);
    rig.body.attach(flush(false));
    local(0,faceHeight,.018,0,()=>face(dark,rig,style));
    for(const s of [-1,1]){
      const bent=s===1 && !style;
      const a=[s*.197,1.35,0], b=bent?[.247,1.09,.01]:[s*.238,1.086,-.023];
      const wrist=bent?[.114,1.17,.251]:[s*.239,.85,.063];
      if(bent){
        rig.upper.position.set(...a);
        rig.lower.position.set(...b);
      }
      oval(cloth,...a,.084,.085,.092);
      rod(cloth,a,b,.084,0,.06,16);
      if(bent) rig.upper.attach(flush(false));
      oval(cloth,...b,.061,.068,.067);
      rod(cloth,b,wrist,.067,0,.047,16);
      rod(band,wrist,V(...wrist).lerp(V(...b),.19).toArray(),.049,0,.057);
      if(bent) rig.lower.attach(flush(false));
      oval(skin,...wrist,.039,.037,.035);
      if(bent){
        oval(skin,.079,1.168,.275,.055,.042,.036);
        oval(skin,.111,1.189,.303,.02,.036,.023);
        drum(bone,.046,1.197,.313,.039,.127,.048);
        drum(teal,.046,1.208,.313,.0455,.028);
        drum(ink,.046,1.261,.313,.041,.002);
        for(let i=0;i<4;i++)oval(skin,.079,1.153+i*.015,.337,.029,.008,.012);
        rig.cup.attach(flush(false));
        rig.animate(V(...a),V(...b),V(...wrist));
      }else{
        oval(skin,s*.237,.801,.081,.031,.062,.041);
        for(let i=0;i<4;i++)oval(skin,s*.232,.747,.057+i*.018,.012,.043-i*.003,.012,0,0,0,s*.15);
        oval(skin,s*.217,.8,.123,.016,.037,.016,0,-.49);
        (s<0?rig.free:rig.upper).attach(flush(false));
      }
    }
  });flush(false);
}
function lens(x,y,z,r){
  drum(rubber,x,y,z,r,.061,r,0,PI/2);
  hoop(chrome,x,y,z+.035,r*.85,r*.103,0,0,1);
  oval(0x15213a,x,y,z+.03,r*.75,r*.75,.04,1);
  oval(0x8febff,x-.019,y+.025,z+.068,r*.19,r*.15,.009,2);
}
function robot(x,z){
  roundSolid(x,z,.37,5.56,4);
  local(x,4,z,-.52,()=>{
    shadow(0,0,1.62,1.43);
    for(const s of [-1,1]){
      for(const d of [-1,1])drum(rubber,s*.21,.122,d*.174,.123,.11,.123,0,0,PI/2);
    }
    profile(alloy,[[.13,.21,.23],[.21,.34,.34],[.32,.33,.33],[.4,.245,.245]],1,32);
    drum(ink,0,.398,0,.238,.12);
    drum(chrome,0,.766,0,.255,.68,.261,1,0,0,36);
    for(const [y,c,h] of [[.475,ink,.024],[.54,red,.08],[.596,gold,.013],[1.038,ink,.068]])
      drum(c,0,y,0,.265,h);
    panel(navy,0,.803,.249,.285,.292,.05,.024);
    for(let j=0;j<7;j++)box(alloy,0,.733+j*.024,.281,.23,.009,.023,1);
    for(let j=-1;j<=1;j++) box(j?gold:teal,j*.083,.902,.281,.063,.024,.016,2);
    drum(rubber,0,1.101,0,.193,.094);
    local(0,1.292,0,-.34,()=>{
      profile(chrome,[[-.175,.225,.225],[-.122,.336,.336],[.062,.319,.319],[.141,.272,.272],[.153,0,0]],1,36);
      drum(navy,0,0,0,.333,.115,.326);
      drum(red,0,.149,0,.236,.015);
      lens(-.093,.008,.31,.093);lens(.117,.006,.307,.064);
      for(let i=0;i<7;i++)box(ink,-.124+i*.04,.087,.306,.026,.049,.013);
      for(const s of [-1,1])drum(sand,s*.33,0,0,.072,.03,.075,1,0,PI/2);
      rod(alloy,[.16,.14,-.066],[.16,.339,-.066],.01,1);
      oval(red,.16,.339,-.066,.028,.028,.028,2);
    },-.16);
    for(const s of [-1,1]){
      const a=[s*.293,.95,0], b=[s*.385,.684,.091], d=[s*.306,s>0?.645:1,.343];
      rod(ink,a,b,.065);
      rod(chrome,a,V(...a).lerp(V(...b),.69).toArray(),.079,1,.072);
      for(const p of [a,b,d]){
        oval(alloy,...p,.096,.096,.096,1);
        drum(rubber,p[0]+s*.086,p[1],p[2],.053,.03,.053,0,0,PI/2);
      }
      rod(chrome,b,d,.062,1,.046);
      rod(rubber,b,V(...b).lerp(V(...d),.51).toArray(),.067);
      for(let i=1;i<=5;i++)oval(sand,...V(...b).lerp(V(...d),i*.086).toArray(),.07,.07,.07,1);
      for(const j of [-1,1]){
        const end=[d[0]+j*.065,d[1]+.044,d[2]+.132];
        rod(chrome,d,end,.025,1);
        rod(ink,end,[d[0]+j*.04,end[1]+.04,end[2]+.067],.024);
      }
    }
  });flush(false);
}
