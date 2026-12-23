function sky(){
  const stars=[];
  for(let i=0;i<3400;i++){
    const a=TAU*rand(), b=rand(), r=136*Math.sqrt(1-b*b);
    stars.push(r*Math.cos(a),b*136,r*Math.sin(a));
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
  scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xe9e9ff,size:1.15,sizeAttenuation:false})));
  // A small painted Earth seen steeply overhead from the mare.
  const earth=sheet(512,512,(c,w,h)=>{
    c.beginPath();c.arc(256,256,247,0,TAU);c.clip();
    const g=c.createRadialGradient(90,160,20,256,256,253);
    g.addColorStop(0,'#83deec');g.addColorStop(.71,'#16498f');g.addColorStop(.94,'#4678b4');g.addColorStop(1,'#e1fbff');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const pts of [[[63,143],[128,132],[176,154],[202,195],[189,225],[140,242],[132,318],[71,282],[44,217]],
      [[198,84],[214,110],[229,108],[260,59],[314,73],[365,122],[430,104],[445,167],[380,237],[314,199],[303,231],[272,182],[223,186],[204,146],[183,129]],
      [[186,175],[265,197],[302,245],[346,258],[299,314],[259,404],[223,405],[197,319],[141,280],[123,239]]]){
      c.fillStyle='#a8a876';c.beginPath();for(const p of pts)c.lineTo(...p);c.fill();
    }
    for(let i=0;i<550;i++){
      const x=rand()*512,y=rand()*512;
      c.strokeStyle='rgba(255,255,255,'+rand()*.84+')';c.lineWidth=rand()*10;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+28,y-27,x+rand()*74,y-34*Math.cos(x*.014));c.stroke();
    }
    c.fillStyle='#f9fff9';c.fillRect(0,0,w,52);c.fillRect(0,461,w,55);
    c.fillStyle='#080720cf';c.beginPath();c.ellipse(493,201,245,325,-.37,0,TAU);c.fill();
  });
  const e=card(earth,37,138,-10,5.4,5.4,0,0,true);
  e.lookAt(0,0,0);
}
function surface(){
  sky();
  standOn(-19,19,-29,10,0);
  // One continuous, broken crest, including the ridge that occludes the sun.
  const geo=new THREE.PlaneGeometry(104,104,116,116).rotateX(-PI/2).translate(0,0,-10);
  const pts=geo.attributes.position;
  const colors=[];
  for(let i=0;i<pts.count;i++){
    const x=pts.getX(i),z=pts.getZ(i);
    const dist=Math.max(Math.abs(x)-19,Math.abs(z+9.5)-19.5);
    const u=Math.sin(x*.48+z*.67)+Math.sin(z*1.04-x*.34)*.56;
    let h=-.028;
    if(dist>0){
      const crest=10+2.6*Math.sin(z*.39)+1.62*Math.sin(z*.85+x*.22)+u;
      const t=clamp(dist/(8.5+u*.88),0,1);
      h=t*(x<-19?crest:6+u+Math.sin(x*.55)*1.74+1.23*Math.cos(z*.75))+.58*rand()*t;
      if(dist>12) h+=.245*(dist-12)*(1+Math.sin(x*.27+z*.16)*.47)+1.26*rand();
      pts.setX(i,x+rand()*.48);pts.setZ(i,z+rand()*.48);
    }
    pts.setY(i,h);
    const pigment=new THREE.Color(h>0?0xa1979c:0xc9bdaf);
    pigment.multiplyScalar(.94+u*.05+rand()*.09+Math.sin(h*3.1+x*.61)*.088);
    colors.push(...pigment.toArray());
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();stamp(geo,bone,new THREE.Matrix4(),3);flush();
  const rock=new THREE.DodecahedronGeometry(1,0);
  rock.setIndex(Array.from({length:rock.attributes.position.count},(_,i)=>i));
  for(let i=0;i<820;i++){
    const x=rand()*40-20,z=-30+rand()*40;
    if(z>-2.4 && Math.abs(x)<10.3) continue;
    const edge=Math.max(Math.abs(x)-18,Math.abs(z+9.5)-18.5);
    const r=edge>0?.27+rand()*1.08:.015+rand()**5*.158;
    stamp(rock,[0x948594,0xb6aca6,0x897f83][i%3],pose(x,-.025,z,rand(),rand()*6,rand()).scale(V(r,r*.62,r*.86)),3);
  }
  flush();
  const tracks=sheet(256,1024,(c,w,h)=>{
    for(let i=0;i<30;i++){
      c.fillStyle='#2d213e76';c.fillRect(14,i*34,228,22);
      c.fillStyle='#ece1cb99';c.fillRect(13,i*34,226,5);
      c.fillStyle='#4637494a';c.fillRect(5,i*34+12,244,10);
    }
  });
  for(const s of [-1,1]) for(let j=0;j<4;j++) card(tracks,3.8+s*1.06,.005,-10.65-j*5.13,.37,5.11,0,-PI/2,true);
}
function cabin(x,z,r,number){
  // Pressure vessel and its smaller glazed observation deck
  local(x,0,z,0,()=>{
    shadow(0,0,2.85*r,2.85*r);
    for(let i=0;i<8;i++) local(0,0,0,i*PI/4,()=>{
      drum(alloy,0,.92,r*.76,.18,1.76,.29,1);
      drum(rubber,0,.15,r*.76,.52,.28,.36);
      drum(gold,0,.63,r*.76,.222,.18);
      rod(alloy,[0,.35,r*.76],[r*.39,1.77,r*.51],.086,1);
    });
    drum(ink,0,1.53,0,r*.78,.53,r*.91,0,0,0,48);
    drum(bone,0,1.93,0,r*.91,.4,r,0,0,0,48);
    drum(ivory,0,3.83,0,r,3.43,r,0,0,0,48);
    for(const [y,h,c] of [[2.24,.15,sand],[2.67,.43,red],[3,.08,gold],[4.32,.08,alloy],[5.35,.27,red]])
      drum(c,0,y,0,r+.025,h,r+.025,0,0,0,48);
    for(let i=0;i<20;i++) local(0,0,0,i*PI/10,()=>{
      box(0xb88c6a,0,3.87,r,.023,3.45,.06);
      if(i%5!==0){
        panel(rubber,.54,3.8,r,.73,.68,.085,.19);
        panel(i%3?0xffce68:0x25566b,.54,3.8,r+.03,.61,.54,.06,.142,i%3?2:0);
        box(ink,.54,3.8,r+.076,.036,.55,.036);
      }
    });
    drum(bone,0,5.81,0,r,.63,r*.84,0,0,0,48);
    drum(alloy,0,6.14,0,r*.84,.09);
    drum(navy,0,6.28,0,r*.66,.23);
    drum(bone,0,6.68,0,r*.57,.76,r*.81,0,0,0,40);
    drum(teal,0,7.63,0,r*.81,1.15,r*.72,1,0,0,40);
    for(let i=0;i<24;i++)local(0,0,0,i*PI/12,()=>{
      rod(ivory,[0,7,r*.82],[0,8.2,r*.72],.066);
    });
    drum(red,0,8.24,0,r*.74,.16);
    oval(ivory,0,8.34,0,r*.75,.55,r*.75);
    for(const s of [-1,1]){
      drum(alloy,s,9.73,0,.04,2.45,.022,1);
      drum(red,s,10.96,0,.066,.15,.06,2);
    }
    drum(sand,0,9.19,0,.165,.9);
    local(0,10,0,-.6,()=>{
      drum(chrome,0,0,0,.21,.65,1.04,1,PI/2);
      drum(ivory,0,0,.333,1.03,.024,1.03,0,PI/2);
      for(const s of [-1,1]) rod(navy,[.78*s,0,.36],[0,0,1],.023);
      oval(red,0,0,1,.13,.13,.16);
    },-.73);
    panel(ivory,0,4,r+.04,2.76,1.05,.32,.16);
    card(sign('VAPORUM  '+number,'RESEARCH   /   LABORATORIES','#f7edce','#343445'),0,4,r+.21,2.57,.598);
  });
  roundSolid(x,z,r+.07);flush();
}
function bridge(){
  for(const [r,len,c,f] of [[1.46,18,ivory,0],[1.475,15.2,0x32707a,1]])
    drum(c,0,4,-16,r,len,r,f,0,PI/2,36);
  for(let j=-8;j<=8;j++){
    const x=j*1.07;
    drum(j%4===0?red:ivory,x,4,-16,1.526,j%4===0?.34:.105,1.526,0,0,PI/2);
    if(j%4===0) for(const offset of [-.23,.23]) drum(navy,x+offset,4,-16,1.494,.05,1.494,0,0,PI/2);
  }
  for(const s of [-1,1]){
    box(ivory,0,3.28,-16+s*1.28,17,.42,.29);
    box(gold,0,3.44,-16+s*1.43,17,.058,.035);
    box(ivory,0,4.76,-16+s*1.24,17,.44,.33);
    box(ink,0,2.64,-16+s*.49,17,.145,.16);
  }
  flush();
}
function panels(){
  const cells=sheet(512,256,(c,w,h)=>{
    c.fillStyle='#c3a9a8';c.fillRect(0,0,w,h);
    for(let i=0;i<16;i++)for(let j=0;j<8;j++){
      c.fillStyle=['#354274','#3b588e','#443778','#304377'][Math.floor(rand()*4)];
      c.fillRect(i*32,j*32,31,31);
      c.fillStyle='#a8c8ed';c.fillRect(i*32,j*32+15,31,1);
    }
  });
  for(let i=0;i<3;i++){
    const x=-6.8-i*4;
    solid(x,-7.55,3.73,1.28);
    local(x,0,-7.55,0,()=>{
      drum(alloy,0,.86,0,.12,1.71,.12,1);
      drum(rubber,0,.14,0,.55,.28,.39);
      local(0,1.64,0,0,()=>{
        box(alloy,0,0,0,3.74,2,.15);
        card(cells,0,0,.082,3.64,1.9);
        box(navy,0,0,-.1,3.76,.14,.12);
      },-.61);
    });
  }
  flush();
}
