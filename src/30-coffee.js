// Coffee for passengers on the way to the platform. Keep a little
// clear worktop between the pastry case and the espresso machine.
const counterDrinks=[];
function coffeeMark(c){
  c.strokeStyle='#ffcf73';c.lineWidth=12;
  for(let i=0;i<3;i++){
    const x=75+i*39;
    c.beginPath();c.moveTo(x,74);c.bezierCurveTo(x+33,50,x-22,39,x+6,10);c.stroke();
  }
  c.strokeStyle='#fff0c8';c.lineWidth=17;
  c.beginPath();c.arc(194,118,30,0,TAU);c.stroke();
  c.fillStyle='#fff0c8';
  c.fill(new Path2D('M31 87 H189 Q189 173 110 173 Q31 173 31 87 Z'));
  c.fillRect(22,180,185,10);
}

function coffeeMenu(){
  return sheet(768,464,c=>{
    c.fillStyle='#382431';c.fillRect(0,0,768,464);
    c.fillStyle='#ffb736';c.font='italic bold 60px serif';c.fillText('Today at the counter',33,71);
    c.fillRect(34,91,700,5);
    const lines=[
      ['Espresso','Nyeri, Kenya',3],['Filter coffee','Kodagu, India',2],
      ['Tea','Nuwara Eliya, Sri Lanka',2],['Pastéis de nata','Baked here',3],
      ['Orange marmalade','Vaporum garden',6]
    ];
    lines.forEach(([item,origin,credits],i)=>{
      const y=156+65*i;
      c.textAlign='left';c.fillStyle='#fff5cb';c.font='bold 41px sans-serif';
      const width=Math.min(c.measureText(item).width,326);
      c.fillText(item,34,y,width);
      c.textAlign='right';c.fillStyle='#ffc067';c.font='34px sans-serif';
      c.fillText(origin,606,y,548-width);
      c.fillStyle='#ffdc78';c.font='bold 41px sans-serif';c.fillText(credits+' Cr',734,y,100);
    });
  });
}

function espressoMachine(){
  const burgundy=0x9e2422;
  panel(burgundy,0,.378,-.123,1.083,.742,.338,.098);
  panel(red,0,.598,.034,1.124,.373,.442,.084);
  panel(sand,0,.596,.254,1.058,.29,.032,.058,1);
  panel(burgundy,0,.596,.276,1.012,.253,.023,.049);
  panel(alloy,0,.044,.036,1.079,.088,.582,.029,1);
  for(let i=-9;i<=9;i++)box(ink,i*.048,.091,.143,.024,.01,.278);
  // Two group heads, locking handles, wands and selectors.
  for(const s of [-1,1]){
    const x=.235*s;
    drum(chrome,x,.401,.143,.121,.133,.105,1,0,0,14);
    drum(navy,x,.338,.143,.111,.045,.112,0,0,0,14);
    drum(sand,x,.292,.143,.033,.062,.047,1,0,0,10);
    rod(alloy,[x,.331,.172],[x+s*.084,.319,.313],.016,1);
    rod(rubber,[x+s*.084,.319,.313],[x+s*.118,.313,.403],.021,0,.027);
    drum(ink,s*.419,.595,.313,.06,.076,.059,0,PI/2,0,10);
    box(gold,s*.419,.613,.353,.011,.05,.006);
    rod(chrome,[s*.442,.407,.132],[s*.496,.215,.242],.012,1);
    rod(navy,[s*.496,.215,.242],[s*.49,.134,.275],.015);
    for(let i=0;i<3;i++)box([gold,bone,teal][i],s*(.179+.065*i),.6,.303,.05,.062,.044,i===0?2:0);
  }
  drum(chrome,0,.598,.306,.122,.054,.12,1,PI/2);
  const gauge=sheet(160,160,c=>{
    c.fillStyle='#fff6df';c.fillRect(0,0,160,160);
    for(let j=0;j<=16;j++){
      c.save();c.translate(80,80);c.rotate(-2.2+.275*j);
      c.fillStyle=j>=13?'#c83213':'#212638';c.fillRect(-2,-72,5,j%4?10:21);c.restore();
    }
    c.fillStyle='#d33417';c.translate(80,80);c.rotate(.56);c.fillRect(-4,-56,8,66);
  });
  const dial=new THREE.Mesh(new THREE.CircleGeometry(.106,24),new THREE.MeshBasicMaterial({map:gauge}));
  dial.applyMatrix4(frameMatrix.clone().multiply(pose(0,.598,.336,0,0,0)));
  scene.add(dial);
  // Warm cups on the top rail.
  for(const z of [-.09,.106])for(let i=-2;i<=2;i++){
    const x=i*.178;
    drum(ivory,x,.838,z,.074,.108,.054,0,0,0,10);
    hoop(ivory,x+.075,.835,z,.026,.008,0,0,0,8);
  }
  for(const x of [-.484,.484])rod(sand,[x,.78,.203],[x,.88,.203],.009,1);
  rod(sand,[-.49,.868,.203],[.49,.868,.203],.011,1);
}

// The custard blisters under the grill. Paint a whole batch in one
// sheet, from pale gold through amber to the scorched centres.
function custardTops(){
  return sheet(320,256,(c,w,h)=>{
    const batch=c.createImageData(w,h),p=batch.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const r2=((x%64-31.5)**2+(y%64-31.5)**2)/900;
      if(r2>1)continue;
      const heat=ripple(x*.15,y*.15)+.53*ripple(y*.34,-x*.34)+.25*ripple(x*.83,y*.83);
      const amber=easeRange(-.15,.42,heat+.36*r2**4),burn=easeRange(.24,.76,heat);
      const i=4*(y*w+x);
      p[i]=255-31*amber-159*burn;
      p[i+1]=211-100*amber-89*burn;
      p[i+2]=92-66*amber-13*burn;
      p[i+3]=255;
    }
    c.putImageData(batch,0,0);
  });
}

function pastryCase(){
  const brass=0xc99343;
  for(const x of [-.478,.478])for(const z of [-.235,.235])
    box(brass,x,.28,z,.023,.552,.023,1);
  for(const y of [.022,.278,.542]){
    box(brass,0,y,0,.998,.039,.505,1);
    box(y>.5?0x734127:ivory,0,y+.024,0,.958,.012,.474);
  }
  const glass=card(sheen,0,.286,.249,.947,.51,0,0,true);
  glass.material.side=THREE.DoubleSide;
  box(0xffeda4,0,.514,.137,.88,.018,.077,2);
  const tops=printedFaces(256);
  for(let row=0;row<2;row++)for(let j=0;j<2;j++)for(let i=0;i<5;i++){
    const x=(i-2)*.184,z=(j-.5)*.216;
    local(x,.052+row*.256,z,i*3+j*.71+row,()=>{
      drum(0xb46121,0,.026,0,.055,.052,.082,0,0,0,12);
      profile(0xe89534,[[.048,.081,.081],[.056,.082,.082],[.059,.078,.078],[.054,.068,.068]],0,12);
      tops.label(0,.055,0,.15,.15,64*(2*row+j),64,-PI/2,i/5,(i+1)/5);
    });
  }
  tops.finish('Caramelised custard',custardTops()).alphaTest=.5;
}

function coffeeCounter(){
  const brown=0x652d23,ochre=0xe18523;
  kiosk(ochre,brown);
  shopSign('Coffee','#603025',coffeeMark);
  // Walnut flutes and an orange, yellow and cream band around the sill.
  for(let j=-22;j<=22;j++)box(brown,j*.082,.514,-.024,.071,.752,.053);
  for(const [j,col] of [red,gold,ivory].entries())box(col,0,.27+j*.066,.01,3.717,.064,.03);
  const tiles=sheet(384,384,c=>{
    for(let j=0;j<6;j++)for(let i=0;i<6;i++){
      c.save();c.translate(32+i*64,32+j*64);c.rotate(PI/2*((i+j)%4));
      c.fillStyle='#f6d5a5';c.fillRect(-32,-32,64,64);
      c.beginPath();c.rect(-31,-31,62,62);c.clip();
      for(const [r,col] of [[92,'#863629'],[62,'#e56c19'],[43,'#ffb631'],[25,'#fee4ac']]){
        c.fillStyle=col;c.beginPath();c.arc(-32,-32,r,0,TAU);c.fill();
      }
      c.restore();
    }
  });
  tiles.wrapS=THREE.RepeatWrapping;tiles.repeat.x=2.6;
  card(tiles,0,1.685,-1.175,3.64,1.418);
  panel(brown,-.963,1.933,-1.094,1.511,.923,.12,.046);
  card(coffeeMenu(),-.963,1.933,-1.026,1.424,.86);
  // Tins beside the menu, above the grinder.
  for(let j=0;j<2;j++){
    const y=1.702+j*.333;
    box(brown,.826,y,-.974,1.865,.052,.379);
    for(let i=0;i<7;i++){
      const x=.051+i*.259,h=.213+.034*(i%3);
      drum([teal,red,ivory][(i+j)%3],x,y+.026+h/2,-.979,.102,h,.102,0,0,0,12);
      drum(gold,x,y+h+.034,-.979,.108,.022,.108,1,0,0,12);
      box(ivory,x,y+.151,-.875,.113,.07,.017);
    }
  }
  local(1.015,.978,-.487,0,espressoMachine);
  local(-1.184,.978,-.376,0,pastryCase);
  // Grinder with a tapered hopper and a little chute.
  local(.205,.978,-.671,0,()=>{
    drum(teal,0,.247,0,.161,.494,.129,0,0,0,14);
    drum(chrome,0,.505,0,.143,.039,.143,1);
    drum(0x48212a,0,.67,0,.073,.309,.184,0,0,0,16);
    drum(alloy,0,.831,0,.191,.025,.184,1);
    drum(brown,0,.852,0,.05,.03);
    rod(ink,[0,.372,.088],[0,.267,.218],.042,0,.031);
  });
  for(let i=0;i<3;i++){
    const x=-.55+i*.164;
    drum(0xd05c0e,x,1.065,-.59,.071,.174,.071,0,0,0,12);
    drum(ivory,x,1.071,-.59,.072,.077,.072,0,0,0,12);
    drum(gold,x,1.156,-.59,.074,.025,.074,1,0,0,12);
    drum(ochre,x,1.07,-.516,.03,.008,.03,0,PI/2,0,10);
    box(teal,x+.014,1.096,-.511,.023,.011,.008,0,0,0,.37);
  }
  // Two cups waiting on a tray. The shared steam is added last so
  // each older drink in the hall and lounge keeps its original phase.
  local(-.097,.979,-.222,-.035,()=>{
    box(brown,0,.014,0,.788,.028,.363);
    box(sand,0,.032,0,.749,.012,.327);
    for(const s of [-1,1]){
      const x=s*.175,c=s===1?teal:red;
      drum(bone,x,.051,0,.124,.026,.131,0,0,0,16);
      drum(c,x,.125,0,.056,.122,.073,0,0,0,14);
      hoop(c,x+s*.079,.128,0,.029,.009,0,0,0,8);
      drum(0x462128,x,.187,0,.064,.005,.064,0,0,0,16);
      counterDrinks.push(V(x,.19,0).applyMatrix4(frameMatrix));
    }
  });
}
