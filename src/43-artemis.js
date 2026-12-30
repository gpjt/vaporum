// Plan C lounge on the northern tower. The plan angles run clockwise
// from east. All heights and offsets below are relative to the +15 m deck.
function onLoungeDeck(x,y,z){
  return y>=14.54 && Math.hypot(x-towerX,z-towerZ)>=3.41;
}
function artemis(cx,cz,hole){
  const level=15, radius=15, px=-9.67,pz=1.1,pitRadius=3.3;
  const deg=PI/180, point=(a,r)=>[r*Math.cos(a*deg),r*Math.sin(a*deg)];
  const apricot=0xf68530, paprika=0xd6441c, claret=0x862d24, brass=0xcb8136,
        walnut=0x663431, honey=0xe7b56e, light=0xffe6a3;
  const oldSeed=seed;
  seed=197907;
  function postAt(x,z,r,top=1,bottom=0){
    roundSolid(cx+x,cz+z,r,level+top,level+bottom);
  }
  function stopArc(x,z,r,start,end,thick,top,bottom=0){
    const count=Math.ceil((end-start)*deg*r/.34);
    for(let i=0;i<=count;i++){
      const [dx,dz]=point(start+(end-start)*i/count,r);
      postAt(x+dx,z+dz,thick,top,bottom);
    }
  }
  // Sweep a section round part of a circle. Each pair is [radius,
  // height], ordered up the outside and down the inside. Two points
  // give a single surface, e.g. a tread or a riser.
  function curve(c,a,b,section,f=0,steps=Math.ceil((b-a)/4)){
    const pos=[],ix=[],m=section.length;
    for(let i=0;i<=steps;i++){
      const [u,v]=point(a+(b-a)*i/steps,1);
      for(const [r,h] of section)pos.push(r*u,h,r*v);
      if(i)for(let j=0;j<(m===2?1:m);j++){
        const k=(i-1)*m+j,l=(i-1)*m+(j+1)%m;
        ix.push(k,l,k+m,l,l+m,k+m);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setIndex(ix);geo.computeVertexNormals();
    stamp(geo,c,new THREE.Matrix4(),f);
    if(b-a<360 && m>2){
      const shape=section.map(p=>new THREE.Vector2(...p));
      const cap=new THREE.BufferGeometry();
      cap.setAttribute('position',new THREE.Float32BufferAttribute(
        pos.slice(0,3*m).concat(pos.slice(-3*m)),3));
      const ends=[];
      for(const [i,j,k] of THREE.ShapeUtils.triangulateShape(shape,[])){
        const t=m;
        ends.push(k,j,i,t+i,t+j,t+k);
      }
      cap.setIndex(ends);cap.computeVertexNormals();
      stamp(cap,c,new THREE.Matrix4(),f);
    }
  }
  function band(c,a,b,near,far,lo,hi,f=0,steps){
    curve(c,a,b,[[far,lo],[far,hi],[near,hi],[near,lo]],f,steps);
  }
  function arcAt(a,r,fn){
    const [x,z]=point(a,r);
    local(x,0,z,PI/2-a*deg,fn);
  }

  // All the pedestal shadows share one transparent draw call.
  const contacts=[];
  function contact(x,z,w,d){
    contacts.push(frameMatrix.clone().multiply(pose(x,.012,z,-PI/2,0,0)).scale(V(w,d,1)));
  }
  function deck(){
    const x0=cx-radius,z0=cz-radius;
    // The annular deck has a second opening for the conversation pit.
    // The steps decrease in radius towards its centre.
    floors.push({x0,x1:cx+radius,z0,z1:cz+radius,
      in:(x,z)=>{const d=Math.hypot(x-cx,z-cz);return d>=hole && d<=radius;},
      y:(x,z)=>{
        const d=Math.hypot(x-cx-px,z-cz-pz);
        return level-(d>=pitRadius?0:d>=2.94?.15:d>=2.58?.30:.45);
      }});
    const pos=[],ix=[];
    function circle(x,z,r,count){
      return Array.from({length:count},(_,i)=>{
        const [u,v]=point(360*i/count,r);
        pos.push(x+u,0,z+v);return new THREE.Vector2(x+u,z+v);
      });
    }
    const outer=circle(0,0,radius,96);
    for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(outer,[circle(0,0,hole,80),circle(px,pz,pitRadius,96)]))ix.push(a,c,b);
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(ix);
    geo.computeVertexNormals();
    stamp(geo,honey,new THREE.Matrix4());
    // Dye the stripes into the carpet. Average over the width of a
    // pixel so the narrow bands fade smoothly across the far side.
    const carpet=pigments.clone();
    // Stagger the gold links across a 5.76 m repeat. The last row
    // and column finish the loops cut by the edges of the tile.
    const links=sheet(512,512,(c,w,h)=>{
      c.fillStyle='#'+honey.toString(16);
      c.fillRect(0,0,w,h);
      for(let i=0;i<=4;i++)for(let j=i%2;j<=4;j+=2){
        c.beginPath();
        c.roundRect(i*128-85,j*128-85,170,170,49);
        for(const [width,colour] of [[21,'#cd9450'],[12,'#efbd76'],[7,'#d59d58']]){
          c.lineWidth=width;c.strokeStyle=colour;c.stroke();
        }
      }
    });
    links.wrapS=links.wrapT=THREE.RepeatWrapping;
    carpet.onBeforeCompile=shader=>{
      pigments.onBeforeCompile(shader);
      shader.uniforms.deckCentre={value:new THREE.Vector2(cx,cz)};
      shader.uniforms.links={value:links};
      shader.uniforms.stripes={value:[claret,ivory,brass].map(c=>new THREE.Color(c))};
      shader.fragmentShader='uniform vec2 deckCentre; uniform vec3 stripes[3]; uniform sampler2D links;\n'+
        shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          float r=length(worldP.xz-deckCentre);
          vec3 yarn=texture2D(links,(worldP.xz-deckCentre)/5.76).rgb;
          diffuseColor.rgb=mix(yarn,diffuseColor.rgb,smoothstep(13.02,13.07,r));
          float width=max(.002,fwidth(r));
          vec3 start=vec3(13.03,13.17,13.25);
          vec3 end=start+vec3(.095,.052,.04);
          vec3 coverage=max(vec3(0.),min(end,vec3(r+.5*width))-max(start,vec3(r-.5*width)))/width;
          vec3 dye=diffuseColor.rgb;
          for(int i=0;i<3;i++) diffuseColor.rgb+=coverage[i]*(stripes[i]-dye);
        `);
    };
    flush(true).material=carpet;
    local(px,0,pz,0,()=>{
      // Join each tread, nosing and riser edge to edge.
      for(let j=0;j<3;j++){
        const r=pitRadius-j*.36,y=-.15*(j+1);
        curve(walnut,0,360,[[r,y+.15],[r,y]],0,96);
        if(j===2)break;
        curve(j?0xdf8c43:0xeeaa5f,0,360,[[r,y],[r-.31,y]],0,96);
        curve(ivory,0,360,[[r-.31,y],[r-.36,y]],0,96);
      }
      drum(0xcd7435,0,-.51,0,2.58,.12,2.58,0,0,0,96);
    });
  }

  function shell(){
    // A hollow flared underside leaves the spiral and its headroom clear.
    curve(ivory,0,360,[[3.58,-2.61],[13.8,-1.03],[14.93,-.62],[15,-.38],[14.6,-.26],[3.58,-2.12]],0,96);
    band(red,0,360,14.74,15.03,-.43,-.11,0,96);
    band(teal,0,360,14.77,15.06,-.13,-.045,0,96);
    band(ivory,0,360,14.69,15,-.075,.42,0,96);
    band(sand,0,360,14.52,14.99,.41,.486,1,96);
    stopArc(0,0,14.78,0,360,.15,4.2);
    // Offset mullions by half a bay to leave the four cardinal views open.
    const bays=32, pitch=360/bays, span=2*14.77*Math.tan(PI/bays);
    const glass=sheen.clone();
    glass.wrapS=THREE.RepeatWrapping;glass.repeat.x=bays;
    const windows=new THREE.Mesh(
      new THREE.CylinderGeometry(14.77/Math.cos(PI/bays),14.77/Math.cos(PI/bays),2.88,bays,1,true,PI/bays),
      new THREE.MeshBasicMaterial({map:glass,side:THREE.DoubleSide,transparent:true,depthWrite:false}));
    windows.position.set(cx,level+1.88,cz);scene.add(windows);
    for(let i=0;i<bays;i++){
      arcAt(i*pitch,14.77,()=>{
        box(ivory,span/2,1.89,0,.141,3.04,.23);
        box(brass,span/2,1.92,-.118,.052,2.97,.016,1);
      });
      const a=(i+.5)*pitch;
      const rib=(r,h)=>{const [x,z]=point(a,r);return [x,h,z]};
      rod(ivory,rib(14.86,3.19),rib(12.65,4.03),.095,0,.107,7);
      rod(ivory,rib(12.65,4.03),rib(7,4.97),.108,0,.089,7);
      rod(ivory,rib(7,4.97),rib(2.8,5.21),.09,0,.068,7);
    }
    band(ivory,0,360,14.53,15.04,3.24,3.51);
    band(teal,0,360,14.49,15.07,3.43,3.56);
    hoop(ivory,0,4.03,0,12.65,.098,PI/2,0,0,96);
    hoop(sand,0,4.97,0,7,.082,PI/2,0,0,64);
    drum(ivory,0,5.26,0,2.88,.27,2.55,0,0,0,64);
    drum(teal,0,5.13,0,2.49,.12,2.56,0,0,0,64);
    drum(light,0,5.03,0,1.78,.14,1.98,2,0,0,48);
    // One transparent roof skin. Earth remains visible between the ribs.
    const roof=new THREE.Mesh(new THREE.LatheGeometry(
      [[14.84,3.38],[12.65,4.03],[7,4.97],[2.8,5.21]].map(p=>new THREE.Vector2(...p)),96),
      new THREE.MeshBasicMaterial({side:THREE.BackSide,color:0x87c9d8,transparent:true,opacity:.042,depthWrite:false}));
    roof.position.set(cx,level,cz);scene.add(roof);
    flush();
  }

  function pedestalAt(h,r){
    profile(bone,[[0,r,r],[.047,r,r],[.091,r*.74,r*.74],[.15,.095,.095],[h-.15,.063,.063],[h,.16,.16]],0,12);
    drum(brass,0,.067,0,r*.91,.026,r*.86,1,0,0,12);
  }
  const drinks=[];
  function coffee(x,y,z,c){
    drum(bone,x,y+.012,z,.113,.024,.126,0,0,0,12);
    drum(c,x,y+.08,z,.055,.12,.074,0,0,0,12);
    drum(walnut,x,y+.141,z,.062,.007,.062,0,0,0,12);
    drinks.push(V(x,y+.1445,z).applyMatrix4(frameMatrix));
    hoop(c,x+.077,y+.084,z,.029,.01,0,0,0,8);
  }
  function tulip(x,z,r,h,y=0,style=0){
    postAt(x,z,r,h+y,y);
    local(x,y,z,style*.72,()=>{
      contact(0,0,2.8*r,2.8*r);
      pedestalAt(h-.062,r*.62);
      drum(brass,0,h-.039,0,r,.051,r,1,0,0,24);
      drum(bone,0,h-.011,0,r,.024,r-.012,0,0,0,24);
      if(style%3!==2)coffee(-.16,h,0,style%2?teal:red);
      if(style%3===0)coffee(.16,h,.065,teal);
      if(style%3===1){
        box(teal,.135,h+.017,.04,.22,.031,.30,0,0,.17);
        box(gold,.131,h+.036,.025,.13,.01,.105,0,0,.17);
      }
      if(style%3===2){
        drum(teal,0,h+.1,0,.114,.2,.073,1,0,0,12);
        for(let j=-1;j<2;j++){
          const a=j*.086,b=h+.32+.1*rand();
          rod(0x387040,[j*.022,h+.18,0],[a,b,0],.009,0,.008,5);
          drum(j?apricot:red,a,b,0,.034,.084,.064,0,0,0,7);
        }
      }
    });
  }
  // The pit has a single continuous cushion. The shorter window
  // benches have individual pads. Stagger the ends of the nested
  // sections so the upholstery and the frame never share an end face.
  function bench(a,b,r,parts){
    const inset=1/(r*deg);
    band(walnut,a+.025*inset,b-.025*inset,r-.43,r+.42,0,.36);
    band(ivory,a,b,r+.285,r+.498,.046,.846);
    for(let i=0;i<parts;i++){
      const u=a+i*(b-a)/parts+.012*inset, v=a+(i+1)*(b-a)/parts-.012*inset;
      const n=Math.max(5,Math.ceil((v-u)/3));
      curve(paprika,u,v,[[r+.38,.276],[r+.38,.46],[r+.3,.51],[r-.40,.51],
        [r-.49,.46],[r-.49,.34],[r-.4,.285]],0,n);
      curve(i%3?paprika:0xe7561b,u+.02*inset,v-.02*inset,[[r+.46,.43],[r+.47,.89],[r+.404,.96],
        [r+.29,.96],[r+.21,.89],[r+.126,.5],[r+.15,.44]],0,n);
    }
    band(apricot,a,b,r+.415,r+.49,.916,.948);
  }
  function conversationPit(){
    local(px,-.45,pz,0,()=>{
      bench(-31,281,2.39,1);
      band(walnut,-30.6,280.6,2.86,3.3,.446,.519);
      band(brass,-31,281,2.94,3.31,.51,.54,1);
      for(const a of [-31,281])arcAt(a,2.64,()=>{
        box(ivory,0,.64,0,.135,.636,1.13);
        box(brass,0,.968,0,.16,.047,1.14,1);
      });
    });
    // Keep the full visitor radius clear between the ends. One line
    // of posts follows the cushions, the other follows the outer trim.
    stopArc(px,pz,2.42,-31,281,.49,.56,-.45);
    stopArc(px,pz,3.04,-31,281,.25,.54,-.45);
    for(const [i,a] of [18.5,125,231.5].entries()){
      const [x,z]=point(a,1.21);
      tulip(px+x,pz+z,.397,.51,-.45,i);
    }
    flush(false);
  }

  function chairs(){
    for(const [j,a] of [-116,-18,24,84,140].entries()){
      const [x,z]=point(a,10.15);
      tulip(x,z,.58,.735,0,j);
      for(let i=0;i<4;i++){
        const t=a+36+i*90,[u,v]=point(t,1.46);
        clubChair(x+u,z+v,-PI/2-t*deg,j%3===1?teal:paprika);
      }
      flush(false);
    }
    for(const [j,a] of [-140,-41,48,117].entries()){
      bench(a-7,a+7,11.85,4);
      stopArc(0,0,11.85,a-7,a+7,.48,1);
      tulip(...point(a,10.52),.45,.64,0,j+2);
      flush(false);
    }
    for(const [j,a] of [-100,-86,-72].entries())tulip(...point(a,12.06),.41,1.1,0,j);
    flush(false);
    for(const [j,a] of [-153,-61,2,65,103].entries()){
      const [x,z]=point(a,9.95);
      const size=1.26+(j%3)*.17;
      plant(x,z,0,size);contact(x,z,1.63*size,1.63*size);
      postAt(x,z,size*.32,size);
      flush(false);
    }
  }
  function clubChair(x,z,a,c){
    postAt(x,z,.494,.99);
    local(x,0,z,a,()=>{
      contact(0,0,1.54,1.54);
      pedestalAt(.38,.31);
      profile(ivory,[[.27,.1,.1],[.32,.42,.42],[.4,.51,.48],[.54,.51,.48],[.57,.48,.45]],0,16);
      profile(c,[[.49,.444,.443],[.574,.485,.44],[.613,.414,.42],[.627,0,0]],0,16);
      curve(ivory,157,383,[[.54,.43],[.547,.65],[.512,.96],[.473,1],[.41,.97],[.40,.41]],0,22);
      curve(c,158,382,[[.474,.5],[.482,.923],[.424,.965],[.366,.915],[.322,.55]],0,22);
    });
  }

  local(cx,level,cz,0,shell);
  interior=true;
  local(cx,level,cz,0,()=>{
    deck();flush(true);
    conversationPit();
    artemisBar({band,curve,arcAt,point,postAt,stopArc,pedestalAt,coffee,contact});
    chairs();
    earthTelescope(contact,postAt);
    flightBoard();
  });
  steamingDrinks(drinks,.062,.64);
  const patches=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}),contacts.length);
  contacts.forEach((m,i)=>patches.setMatrixAt(i,m));
  scene.add(patches);
  interior=false;
  seed=oldSeed;
}

// The crescent over the bar also marks the outside of the tower.
const artemisLettering=sheet(1024,176,(c,w,h)=>{
  c.fillStyle='#422439';c.fillRect(0,0,w,h);
  c.fillStyle='#ffbd48';c.beginPath();c.arc(94,88,69,0,TAU);c.fill();
  c.fillStyle='#422439';c.beginPath();c.arc(121,69,64,0,TAU);c.fill();
  c.fillStyle='#fff4c4';
  c.font='italic 900 133px Arial,sans-serif';
  c.letterSpacing='23px';
  c.fillText('ARTEMIS',194,136,821);
  c.fillStyle='#f65e2c';c.beginPath();c.arc(128,87,15,0,TAU);c.fill();
});

// A continuous back bar around the closed side of the spiral.
// The opening from the stair is on the north-west side of the room.
function artemisBar({band,curve,arcAt,point,postAt,stopArc,pedestalAt,coffee,contact}){
  const plum=0x472536,wood=0x843d29,brass=0xe49938,lamp=0xffe6a3;
  const front=-65,end=127;
  // Close off the stair, and keep enough headroom for the last turn.
  band(teal,-90,201,3.41,3.58,0,1.03);
  band(sand,-90.35,201.35,3.37,3.61,1.024,1.106,1);
  stopArc(0,0,3.50,-90,201,.126,1.13);
  // The cut ends are in full view from the landing. Recess each
  // layer a little from the next, including the trim on the canopy.
  band(navy,front+.35,end-.35,3.42,3.67,1,3.04);
  band(wood,front,end,3.67,3.99,.012,1.02);
  artemisMural(front,end);
  for(const h of [1.124,2.42])band(brass,front+.7,end-.7,3.36,3.43,h,h+.045,1);
  // Swept white canopy with a backlit navy fascia and three bands.
  curve(ivory,front,end,[[6.04,2.52],[6.06,3.07],[5.98,3.16],[3.43,3.16],
    [3.36,3.06],[3.37,2.61],[3.48,2.49],[5.97,2.49]]);
  band(plum,front+.3,end-.3,6.035,6.078,2.59,3.07);
  for(const [j,c] of [red,0xfc8224,gold].entries()){
    for(const [a,b] of [[front+.6,-46],[-11,13],[49,79],[115,end-.6]])
      band(c,a,b,6.069,6.097,2.701+j*.092,2.776+j*.092);
  }
  band(lamp,front+.4,end-.4,5.62,5.91,2.448,2.51,2);
  band(brass,front+.3,end-.3,5.96,6.08,2.50,2.56,1);
  // Polished bullnose, ribbed front and a brass rail at foot level.
  band(plum,front+.25,end-.25,5.19,5.68,0,.98);
  band(teal,front+.5,end-.5,5.58,5.74,.17,1);
  for(let i=0;i<96;i++)arcAt(front+1+i*2,5.743,()=>box(0x075055,0,.54,0,.037,.77,.037));
  band(brass,front,end,5.84,5.91,.198,.257,1);
  band(lamp,front+.85,end-.85,5.68,5.767,.885,.944,2);
  curve(bone,front,end,[[5.96,.955],[6.017,1.002],[6.017,1.066],[5.96,1.115],
    [5.14,1.115],[5.095,1.088],[5.095,.995],[5.15,.955]]);
  band(brass,front+.3,end-.3,6.012,6.03,1.01,1.045,1);
  stopArc(0,0,5.56,front,end,.456,1.12);
  stopArc(0,0,3.84,front,end,.22,1.1);
  // Two short returns leave an open walk to the stair. Public circulation
  // is outside the bar, with standing room between the groups of stools.
  for(const a of [front,end]){
    arcAt(a,4.59,()=>{
      box(wood,0,.466,0,.13,.956,1.21);
      box(sand,0,.964,0,.174,.059,1.25,1);
    });
    for(const r of [4.1,4.4,4.7,5])postAt(...point(a,r),.115,1);
  }
  flush(false);

  for(const a of [-28.5,31,97])arcAt(a,6.101,()=>{
    box(plum,0,2.83,-.13,3.41,.56,.27);
    card(artemisLettering,0,2.83,.009,3.29,.544);
  });
  const enamel=[0x26847a,0xe34921,0xf2a120,0x542d4c,0x36799a,0xe7d59b];
  // Bands of coloured glass in warm pools of light. Three shelf heights.
  for(let j=0;j<3;j++){
    const y=1.04+j*.465;
    band(sand,front+.18,end-.18,3.64,4.03,y-.074,y,.8);
    band(lamp,front+.6,end-.6,3.67,3.7,y+.033,y+.361,2);
    band(lamp,front+.45,end-.45,3.87,4.016,y-.099,y-.072,2);
    for(let i=0;i<48;i++){
      if(i%6===5||rand()<.11)continue;
      arcAt(front+2+i*4,3.864,()=>{
        const h=.218+.16*rand(),r=.057+.036*rand(),c=enamel[Math.floor(rand()*6)];
        profile(c,[[y,r,r],[y+h*.61,r,r],[y+h*.77,r*.42,r*.42],[y+h,r*.42,r*.42]],.74,8);
        drum(i%2?ivory:gold,0,y+h*.32,0,r+.004,h*.26,r+.004,0,0,0,8);
        drum(i%3?brass:red,0,y+h,0,.044,.038,.044,1,0,0,8);
      });
    }
  }
  for(let j=0;j<=8;j++)arcAt(front+j*24,3.87,()=>{
    box(wood,0,1.73,0,.089,1.54,.48);
    box(brass,0,1.73,.247,.057,1.51,.02,1);
  });
  flush(false);
  for(let i=0;i<18;i++){
    const a=-61+10.8*i;
    if(i===5||i===11||i===12)continue;
    const r=6.59+(i%3)*.059;
    postAt(...point(a,r),.31,.84);
    arcAt(a,r,()=>{
      contact(0,0,1.27,1.27);
      pedestalAt(.675,.30);
      hoop(brass,0,.31,0,.235,.024,PI/2,0,1,16);
      box(brass,0,.31,0,.47,.02,.031,1);
      profile(bone,[[.62,.11,.11],[.68,.301,.301],[.73,.319,.319],[.764,.311,.311]],0,18);
      profile(red,[[.735,.306,.306],[.79,.315,.315],[.86,.283,.283],[.875,0,0]],0,18);
    });
    if(i%4===0)flush(false);
  }
  // Halfway from the stair wall to the lip of the counter, on the pit
  // side of the return. The glass is a little wider than the foot.
  const lampScale=2.4, [lampX,lampZ]=point(end+10,4.875);
  postAt(lampX,lampZ,.294*.48*lampScale,.764*lampScale);
  local(lampX,0,lampZ,0,()=>{
    frameMatrix.scale(V(lampScale,lampScale,lampScale));
    artemisLavaLamp();
  });
  for(const a of [-52,-12,24,57,79,115])arcAt(a,5.73,()=>coffee(0,1.116,0,a%2?teal:red));
  for(const a of [-36,9,65,108])arcAt(a,5.37,()=>{
    drum(teal,0,1.245,0,.143,.26,.104,1,0,0,12);
    for(let j=-2;j<3;j++){
      const x=j*.086,h=1.55+rand()*.235,z=Math.cos(j*2)*.108;
      rod(0x436a32,[0,1.335,0],[x,h,z],.011,0,.007,5);
      drum(j%2?red:gold,x,h,z,.047,.117,.091,0,0,0,8);
    }
  });
  flush(false);
}

// A continuous enamel panorama inside the curve of the stair wall.
// The band of colour from the canopy becomes an orbit over the mare.
function artemisMural(front,end){
  const map=sheet(2048,256,(c,w,h)=>{
    const sunset=['#e05229','#ff872d','#ffcb50'];
    c.fillStyle='#283244';c.fillRect(0,0,w,h);
    const disc=(x,y,r,fill)=>{
      c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    };
    for(let i=0;i<3;i++){
      c.strokeStyle=sunset[i];c.lineWidth=12;
      c.beginPath();c.moveTo(0,92+12*i);
      c.bezierCurveTo(320,92+12*i,310,222+12*i,650,222+12*i);
      c.bezierCurveTo(1200,222+12*i,1140,40+12*i,1570,40+12*i);
      c.lineTo(w,40+12*i);c.stroke();
    }
    disc(571,94,58,'#ffb033');disc(598,76,56,'#283244');disc(598,94,12,'#f15626');
    c.fillStyle='#fff0c8';c.font='italic 900 103px Arial,sans-serif';
    c.letterSpacing='15px';c.fillText('ARTEMIS',666,127,582);
    for(let j=0;j<3;j++){
      c.fillStyle=['#7b9b9b','#317076','#174659'][j];
      c.beginPath();c.moveTo(0,h);
      for(let x=0;x<=w;x+=8){
        const ridge=176+22*j+17*Math.sin(x*.013+2*j)+8*Math.sin(x*.037-j)+rand()*6;
        c.lineTo(x,ridge);
      }
      c.lineTo(w,h);c.fill();
    }
    // A little city on the horizon, linked by a single pale line.
    c.fillStyle='#e6b35b';c.fillRect(1000,192,1030,4);
    for(const [x,r] of [[1218,23],[1312,12],[1400,28],[1458,16],[1542,39],[1628,14],[1880,29]]){
      disc(x,177,r,'#fff0c5');
      c.fillStyle='#f9d991';c.fillRect(x-r,177,r*2,22);
      c.fillStyle='#285264';c.fillRect(x-r,178,r*2,9);
      c.fillStyle='#e66320';c.fillRect(x-r,193,r*2,5);
    }
    c.fillStyle='#ffcb55';c.fillRect(1769,109,8,90);
    disc(1773,105,6,'#ff5e22');
    for(let i=0;i<55;i++)disc(1000+rand()*1035,206+rand()*21,1.85,'#ffc549');
  });
  const skin=new THREE.CylinderGeometry(3.393,3.393,1.24,64,1,true,
    PI/2-end*PI/180,(end-front)*PI/180);
  // Read the lettering from inside the cylinder.
  const uv=skin.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
  const mural=new THREE.Mesh(skin,new THREE.MeshBasicMaterial({map,side:THREE.BackSide}));
  mural.applyMatrix4(frameMatrix.clone().multiply(pose(0,1.79,0,0,0,0)));
  scene.add(mural);
}
