// The end of the service road, the station's lower storey and the
// collection counter in Arrivals share one small freight office.
function parcelsOffice(){
  goodsIn();
  freightTug();
  interior=true;
  sortingRoom();
  flush(false).name='Sorting room';
  local(-19.48,4,20.26,PI/2,collectionCounter);
  barrier(-20,20.26,1.72,4.2,4,7.36);
  flush(false).name='Parcels and enquiries';
  interior=false;
}

// Brown paper, crossed string and a gummed address label. Keep the
// sizes irregular so that the little shelves don't fill up evenly.
function brownParcel(x,y,z,w,h,d,c){
  box(c,x,y+h/2,z,w,h,d);
  box(ivory,x-.23*w,y+h/2,z,.009,h+.005,d+.005);
  box(ivory,x,y+.42*h,z,w+.005,.009,d+.005);
  box(bone,x+.16*w,y+.69*h,z+d/2,.36*w,.33*h,.009);
  box(red,x+.29*w,y+.74*h,z+d/2+.006,.06*w,.16*h,.004);
}
function sortingRack(x,y,z,n,m){
  const pitch=.462,dy=.309,w=n*pitch;
  const paper=[0xb97941,0xe0aa72,0xeeb876,0xc0cfc3,0xcd9250,0x93bdc1];
  box(ink,x,y+dy*m/2,z-.18,w,m*dy,.05);
  for(let i=0;i<=m;i++)box(0xd89a59,x,y+i*dy,z,w+.05,.031,.40);
  for(let j=0;j<=n;j++){
    const u=x-w/2+j*pitch;
    box(0x9b5431,u,y+dy*m/2,z,.029,dy*m,.38);
    if(j===n)break;
    for(let i=0;i<m;i++){
      const k=(i*17+j*31+j*i*3)%23;
      if(k%4===0)continue;
      brownParcel(u+.22,y+i*dy+.016,z+.014,.21+k%5*.04,.113+k%6*.025,.29,paper[k%6]);
    }
  }
}
function parcelsLift(){
  panel(navy,0,1.25,0,1.36,2.4,.15,.13);
  for(const s of [-1,1]){
    box(alloy,s*.302,1.15,.082,.59,1.97,.048,1);
    box(teal,s*.302,1.72,.112,.585,.1,.02);
    box(ink,s*.136,1.34,.116,.052,.245,.023);
  }
  card(sign('Goods lift','01   /   ARRIVALS','#18565f','#fff7db',false),0,2.276,.082,1.17,.267);
  for(let i=0;i<3;i++)drum([0xffae22,teal,red][i],.623,1.47-.108*i,.092,.032,.06,.032,i?0:2,PI/2,0,10);
}

// Facing east through the serving window. The goods lift lines up
// with its doors one floor down. Leave room to pass the model shop.
function collectionCounter(){
  const burgundy=0xab3224,oak=0xb36a37;
  box(ivory,0,1.65,-1.256,4.16,3.3,.15);
  for(const s of [-1,1]){
    box(ivory,2.013*s,1.65,-.596,.146,3.3,1.29);
    box(burgundy,1.96*s,1.65,.05,.092,3.22,.13);
  }
  box(navy,0,.112,-.28,4.1,.22,.85);
  box(burgundy,0,.55,-.229,4.09,.78,.853);
  for(const y of [.23,.272,.314])box(gold,0,y,.205,4.08,.014,.028);
  for(let j=-1;j<2;j++)box(0x8c291a,j*1.3,.635,.207,.019,.574,.017);
  box(oak,0,.953,-.087,4.18,.108,.81);
  box(ivory,0,1.009,-.092,4.17,.021,.807);
  box(gold,0,.958,.321,4.146,.021,.012,1);
  box(ivory,0,2.917,-.61,4.18,.781,1.41);
  box(0xffefb5,0,2.517,-.514,3.7,.035,.68,2);
  panel(ink,0,2.946,.135,4.19,.783,.145,.12);
  const title=sheet(1280,216,c=>{
    c.fillStyle='#a42c20';c.fillRect(0,0,1280,216);
    c.fillStyle='#ffba30';c.fillRect(0,188,1280,14);
    c.lineWidth=9;c.strokeStyle='#ffefc9';
    c.strokeRect(48,50,157,99);
    c.stroke(new Path2D('M50 53 L126 113 L203 53'));
    c.fillStyle='#fff4d9';c.font='bold italic 108px sans-serif';
    c.fillText('Parcels & Enquiries',250,137,1002);
  });
  card(title,0,2.945,.212,4.035,.681);
  local(1.136,0,-1.099,0,parcelsLift);
  sortingRack(-.727,.765,-.953,5,5);
  // A low gap under the middle pane to pass parcels through.
  frameOpening(0,1.766,.022,3.949,1.586,.073,.135,.09,sand,1);
  for(const i of [-1,0,1]){
    const h=i?1.431:.943;
    card(sheen,i*1.26,2.476-h/2,.027,1.25,h,0,0,true);
    if(i)box(alloy,i*.63,1.766,.027,.039,1.445,.061,1);
  }
  box(chrome,0,1.53,.031,1.26,.025,.048,1);
  local(-1.28,1.02,-.147,.12,postalScale);
  brownParcel(-.251,1.02,.087,.426,.25,.314,0xd18c43);
  // Receipt book, date stamp and its ink pad.
  box(0x598398,.233,1.031,.127,.322,.022,.247,0,0,-.17);
  box(bone,.239,1.047,.128,.294,.012,.211,0,0,-.17);
  box(navy,.445,1.043,-.102,.161,.046,.128);
  drum(ink,.443,1.119,-.107,.023,.129,.033);
  oval(0x89302a,.443,1.189,-.107,.05,.048,.05);
  local(1.42,1.02,.166,0,unclaimedMint);
  const note=sheet(640,494,c=>{
    c.fillStyle='#ffecac';c.fillRect(0,0,640,494);
    c.fillStyle='#23356c';c.font='italic 52px cursive';
    ['Could whoever ordered','the mint cuttings please','come and collect them?','','We’ve had to pot them','on again.'].forEach((line,i)=>{
      c.fillText(line,27,70+i*73,582);
    });
    c.strokeStyle='#29366c';c.lineWidth=4;c.stroke(new Path2D('M105 450 Q161 442 252 446'));
    c.fillStyle='#dfbb798c';c.fillRect(229,0,185,34);
  });
  local(1.172,1.905,.066,0,()=>card(note,0,0,0,.65,.502),0,-.056);
}

function unclaimedMint(){
  drum(0xbb5226,0,.098,0,.102,.196,.146);
  drum(0xd47339,0,.179,0,.155,.052);
  drum(0x502e20,0,.203,0,.14,.012);
  const p=frameMatrix.elements;
  const mint=kitchenLeaves(p[12],p[14])('Unclaimed mint');
  for(let i=0;i<24;i++){
    const a=2.4*i,r=.105*i/24;
    mint.spray(V(r*Math.sin(a),1.22,r*Math.cos(a)),a,1.45-i*.043,.39-.006*i+.042*Math.sin(i),i%2);
  }
  mint.finish();
}

function postalScale(){
  panel(teal,0,.195,0,.594,.39,.273,.074);
  box(navy,0,.022,0,.602,.044,.32);
  drum(chrome,0,.419,0,.068,.084,.068,1);
  box(alloy,0,.471,0,.646,.028,.393,1);
  brownParcel(.037,.485,.012,.46,.202,.298,0xdca469);
  drum(ink,0,.214,.139,.176,.052,.176,0,PI/2);
  const dial=sheet(320,320,c=>{
    c.fillStyle='#ffefcc';c.fillRect(0,0,320,320);
    c.translate(160,160);
    c.fillStyle='#252835';c.font='bold 31px sans-serif';c.textAlign='center';c.fillText('kg',0,64);
    for(let i=0;i<60;i++){
      const a=i*TAU/60;
      c.save();c.rotate(a);c.fillRect(-2,-155,4,i%5?10:21);c.restore();
      if(!(i%5))c.fillText(i/5,109*Math.sin(a),10-109*Math.cos(a));
    }
    c.rotate(1.22);c.fillStyle='#c83013';c.fill(new Path2D('M-8 26 L0 -143 L8 26 Z'));
  });
  const face=new THREE.Mesh(new THREE.CircleGeometry(.159,36),new THREE.MeshBasicMaterial({map:dial}));
  face.applyMatrix4(frameMatrix.clone().multiply(pose(0,.214,.166,0,0,0)));scene.add(face);
  drum(gold,0,.214,.17,.018,.018,.018,1,PI/2);
}

// The west end abuts the sealed boarding level. Keep the public walk
// beneath the other spans open, with the sorting bench at eye level.
function sortingRoom(){
  local(-20.445,0,19.124,PI/2,parcelsLift);
  box(ivory,-19.485,1.517,14.806,2.412,2.785,1.24);
  local(-19.72,0,15.46,0,()=>{
    panel(teal,0,1.31,0,1.414,2.38,.128,.16);
    panel(ivory,0,1.26,.068,1.19,2.066,.074,.14);
    panel(navy,0,1.666,.126,.831,.438,.064,.11);
    card(sign('Platform','02   /   RAIL MAIL','#155862','#fff4d2',false),0,2.682,.098,1.482,.34);
  });
  local(-12.45,0,19.25,PI/2,()=>{
    box(0xc69b69,0,.063,-4.13,10.06,.156,8.06);
    box(ivory,0,3,-4.105,9.98,.16,8.03);
    for(const z of [-1.76,-4.78,-7.2])box(0xffedb5,0,2.894,z,8.16,.057,.243,2);
    for(const s of [-1,1])box(ivory,s*4.944,1.55,-4,.04,2.81,8.09);
    box(ivory,0,1.524,-8.074,9.88,2.83,.038);
    // Airlock housing, with its own closed inner door.
    box(0xcf8e46,-3.85,1.466,-3.85,2.142,2.704,3.54);
    panel(navy,-2.712,1.43,-3.85,.158,2.31,3.28,.074);
    for(const s of [-1,1])box(ivory,-2.61,1.44,-3.85+s*.706,.095,2.04,1.39);
    sortingRack(-2.14,.453,-7.79,6,7);
    local(4.47,0,-3.01,-PI/2,()=>sortingRack(0,.433,0,10,7));
    // A row of canvas mail bags with contrasting necks and routing tabs.
    for(let i=0;i<4;i++){
      const z=-2.79-i*.55;
      local(2.07,.15,z,.14*i,()=>{
        const canvas=[0xc3a777,0xcac89b,0xb08b58,0xe3ce91][i];
        drum(canvas,0,.335,0,.203,.67,.273,0,0,0,10);
        drum(canvas,0,.751,0,.273,.163,.084,0,0,0,10);
        drum(canvas,0,.886,0,.067,.117,.154);
        drum(red,0,.846,0,.099,.043);
        box(bone,.146,.732,.107,.041,.19,.113,0,0,-.44,-.56);
        drum(teal,0,.386,0,.238,.116,.251);
      });
    }
    for(const x of [-1.69,1.69])for(const z of [-1.1,-2.04])box(teal,x,.545,z,.095,.786,.095);
    box(0xad5328,0,.94,-1.58,3.735,.137,1.104);
    box(ivory,0,1.02,-1.58,3.749,.04,1.115);
    for(const [x,y,z,w,h] of [[-1.27,1.04,-1.57,.82,.4],[-1.35,1.44,-1.6,.59,.22],
      [-.44,1.04,-1.47,.621,.27],[.26,1.04,-1.64,.52,.33]]){
      brownParcel(x,y,z,w,h,w*.66,y>1.3?0x9ca6aa:0xca8741);
    }
    local(1.195,1.04,-1.57,-.3,postalScale);
    // Suspended destination boards above the bays.
    for(const [x,z,title,sub] of [[-1.42,-4.76,'Surface','01   /   FERRY'],[1.57,-4.76,'Rail','02   /   LOCAL']]){
      for(const s of [-1,1])box(alloy,x+s*.73,2.795,z,.031,.363,.031);
      legend(title,sub,x,2.503,z,0,1.855,'#ac3920');
    }
    frameOpening(0,1.681,-.108,6.195,1.955,.094,.276,.108,sand,1);
    for(const x of [-1.04,1.04])box(chrome,x,1.681,-.136,.056,1.882,.089,1);
    card(sheen,0,1.681,-.164,6.098,1.912,0,0,true);
  });
}

function freightPaving(x,z,r){
  return x>-21-r && x<-12+r && z>24.25-r && z<33.25+r;
}
function goodsIn(){
  // South face towards the road, east face towards walkers. The two
  // ceiling slabs meet where Arrivals passes over Platform 02.
  solid(-16.6,19.15,8.45,10.46,3.22);
  box(teal,-16.6,3.122,19.25,8.38,.242,10.28);
  box(teal,-20.71,1.52,19.25,.18,3.12,10.26);
  for(const z of [14.085,24.302])box(teal,-16.602,1.538,z,8.24,3.172,.18);
  local(-12.45,0,19.25,PI/2,()=>{
    for(const s of [-1,1])box(teal,s*4.113,1.591,0,2.043,3.226,.202);
    box(teal,0,.328,0,6.23,.774,.206);
    box(teal,0,2.914,0,6.22,.531,.207);
    frameOpening(0,1.681,.013,6.343,2.097,.164,.306,.242,ivory);
    frameOpening(0,1.681,.124,6.151,1.904,.041,.18,.052,gold,1);
    box(navy,0,.123,.093,10.23,.227,.072);
    box(gold,0,.466,.114,10.23,.055,.044);
    for(const s of [-1,1]){
      for(let j=0;j<7;j++)box(navy,s*4.06,1.18+j*.092,.115,.96,.045,.04);
      box(0xffebbe,s*4.06,2.19,.119,.8,.092,.057,2);
    }
    legend('Sorting room','LUNAR MAIL    /    VAPORUM',0,2.903,.138,0,2.161,'#a03420');
  });
  // Nine metres of paving up to the edge of the road at x = -12.
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    box([0x8e8990,0x948f94,0x88868b][(i+j*2)%3],-19.875+i*2.25,-.029,25.375+j*2.25,2.233,.05,2.233);
  }
  box(ivory,-20.72,.002,28.94,.101,.012,8.16);
  for(const z of [25.32,32.255])box(ivory,-12.36,.002,z,.661,.012,.136);
  box(gold,-16.48,.002,33.011,8.37,.012,.118);
  for(const s of [-1,1]){
    for(let i=0;i<6;i++)box(gold,-16.25+1.79*s,.004,25.157+i*.521,.31,.013,.224,0,0,.531);
    box(ivory,-16.25+1.414*s,.002,26.313,.084,.013,3.74);
  }
  local(-16.25,0,24.414,0,()=>{
    panel(navy,0,1.338,.018,3.968,2.618,.195,.296);
    panel(ivory,0,1.347,.116,3.692,2.427,.126,.246);
    panel(ink,0,1.314,.197,3.369,2.192,.114,.214);
    for(const s of [-1,1]){
      panel(alloy,s*.791,1.33,.263,1.552,2.009,.083,.162);
      box(red,s*.79,1.913,.323,1.556,.174,.059);
      for(const y of [.666,1.57])box(navy,1.588*s,y,.302,.227,.311,.191);
      box(0xffefbf,s*1.781,1.336,.198,.064,1.524,.083,2);
      box(navy,s*1.551,2.925,.182,.858,.232,.483);
      box(0xffe6b3,s*1.551,2.873,.438,.756,.082,.062,2);
    }
    legend('Goods in','01    /    CARGO LOCK',0,2.929,.232,0,1.93,'#a83519');
    panel(ivory,2.409,1.42,.025,.616,1.074,.211,.075);
    panel(navy,2.409,1.521,.142,.504,.667,.056,.064);
    for(let i=0;i<3;i++){
      box([0xffae19,teal,red][i],2.41,1.711-.19*i,.192,.39,.107,.047,i?0:2);
      drum([red,teal,gold][i],2.245+i*.161,1.061,.158,.057,.111,.057,0,PI/2);
    }
    box(navy,0,.155,1.36,2.546,.304,2.408);
    box(gold,0,.324,1.36,2.47,.125,2.32);
    for(let j=0;j<15;j++)drum(alloy,0,.417,.311+j*.152,.072,2.246,.072,1,0,PI/2,10);
    local(0,.49,1.351,0,()=>freightPod(0));
  });
  solid(-16.25,25.774,2.55,2.41,1.91);
  solid(-16.25,24.48,3.96,.307,2.64);
  solid(-13.84,24.49,.62,.284,1.95);
  flush().name='Goods in';
}

// Sealed loads outside. All three fit the same trailer and lock.
function freightPod(i){
  const [trim,name,route,colour]=[
    [red,'Apogee','MODEL KITS    /    084','#9f341e'],
    [teal,'Coffee','LISBOA    /    107','#145457'],
    [navy,'Return empty','TYCHO    /    221','#26344a']
  ][i];
  const tag=sign(name,route,colour,'#fff6d3',false);
  panel(ivory,0,.668,0,2.053,1.336,1.365,.197);
  for(const s of [-1,1])local(0,0,0,s===1?0:PI,()=>{
    panel(trim,0,.673,.676,2.074,1.308,.086,.173);
    panel(0xe4d5b9,0,.663,.725,1.92,1.13,.052,.109);
    for(let j=-5;j<=5;j++)box(ivory,j*.164,.656,.766,.092,.969,.052);
    for(const a of [-1,1]){
      box(ink,.723*a,.658,.796,.16,1.084,.055);
      box(alloy,.723*a,.664,.829,.111,.987,.042,1);
      box(navy,.723*a,.462,.863,.197,.26,.056);
      box(gold,.723*a,.482,.907,.113,.191,.054);
    }
    box(trim,0,.779,.825,1.191,.414,.085);
    card(tag,0,.779,.871,1.134,.264);
    box(trim,.601,1.339,0,.146,.039,1.426);
    for(const z of [-.49,.49]){
      box(navy,1.024,.68,z,.068,1.018,.172);
      box(gold,1.077,.68,z,.068,.361,.081);
    }
    for(const j of [-1,0,1])box(sand,1.033,.624,j*.217,.037,.684,.063);
  });
}

function freightTug(){
  const yellow=0xffb019,z=30.46;
  function wheel(x,r){
    for(const s of [-1,1]){
      const axle=(c,radius,off,w,f=0)=>drum(c,x,r,s*off,radius,w,radius,f,PI/2,0,16);
      axle(rubber,r,.711,.294);
      axle(alloy,r*.699,.852,.062,1);
      axle(navy,r*.47,.886,.036);
      axle(gold,r*.284,.916,.051);
    }
  }
  for(const [i,x] of [-16.265,-18.999].entries()){
    local(x,0,z,0,()=>{
      shadow(0,0,3.8,2.88);
      box(navy,0,.306,0,2.225,.244,1.35);
      box(yellow,0,.484,0,2.354,.151,1.886);
      for(const s of [-1,1]){
        wheel(.766*s,.225);
        for(const a of [-1,1])box(red,s*.993,.486,a*.945,.272,.106,.019);
        rod(alloy,[.975,.263,s*.536],[1.499,.277,0],.053,1);
      }
      drum(navy,1.491,.29,0,.09,.157);
      local(0,.561,0,0,()=>freightPod(i+1));
    });
    solid(x,z,2.354,1.907,1.932);
    solid(x+1.333,z,.396,.613,.41);
  }
  const x=-13.45;
  local(x,0,z,0,()=>{
    shadow(0,0,4.18,3.12);
    box(ink,0,.414,0,2.523,.366,1.28);
    wheel(-.849,.336);wheel(.867,.336);
    panel(yellow,0,.717,0,2.681,.214,1.874,.102);
    panel(yellow,-.967,.99,0,.713,.539,1.813,.127);
    panel(yellow,.954,.991,0,.728,.551,1.83,.166);
    box(navy,0,.829,0,1.21,.031,1.73);
    panel(ivory,-.97,1.228,0,.689,.143,1.749,.064);
    panel(navy,1.311,.97,0,.135,.252,1.631,.058);
    const fleet=sign('T • 04','VAPORUM','#1b3c4a','#fff2c5',false);
    for(const s of [-1,1]){
      box(navy,-.952,1.011,.909*s,.547,.197,.046);
      for(let j=0;j<6;j++)box(alloy,-1.152+j*.081,1.011,.943*s,.036,.171,.025);
      for(const dz of [.476,.64])drum(ivory,1.394,.969,dz*s,.07,.065,.07,2,0,PI/2,14);
      rod(alloy,[-.617,.827,s*.84],[-.617,1.445,s*.84],.038,1);
      rod(alloy,[-.617,1.445,s*.84],[-1.171,1.445,s*.84],.038,1);
      rod(alloy,[-1.171,1.445,s*.84],[-1.171,1.269,s*.84],.038,1);
      box(navy,.935,1.015,s*.926,.503,.202,.04);
      card(fleet,.935,1.014,s*.951,.472,.147,s===1?0:PI);
    }
    // A wide, open seat for one suited driver. Twin hand controls
    // flank the cushion, leaving room for the life-support pack.
    box(navy,-.209,.97,0,.463,.313,.712);
    panel(0xb23b21,-.202,1.121,0,.689,.164,.953,.076);
    panel(0x9b2f19,-.551,1.332,0,.16,.483,.952,.072);
    for(const s of [-1,1]){
      rod(chrome,[-.012,.817,.556*s],[.111,1.351,.556*s],.026,1);
      drum(navy,.113,1.377,.556*s,.055,.184,.073,0,0,-.214,10);
      drum(red,.135,1.481,.556*s,.044,.038,.044,0,0,0,10);
    }
    panel(teal,.659,1.261,0,.373,.319,.924,.073);
    for(let j=-2;j<=2;j++)box(j===2?gold:ivory,.467,1.299,.147*j,.032,.136,.098);
    drum(alloy,-1,1.608,-.61,.036,.662,.036,1);
    drum(navy,-1,1.956,-.61,.106,.107);
    drum(0xff8114,-1,2.082,-.61,.092,.154,.075);
    drum(gold,-1,2.163,-.61,.081,.027);
  });
  solid(x,z,2.787,1.91,1.68);
  flush().name='Postal tug and trailers';
}
