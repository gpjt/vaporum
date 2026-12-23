// Painted station graphics. All the legends are fixed text.
function emblem(c,x,y,r) {
  c.save(); c.translate(x,y); c.scale(r,r);
  c.fillStyle='#ed4924'; c.beginPath(); c.arc(0,0,1,0,TAU); c.fill();
  c.fillStyle='#ffcb4b'; c.beginPath(); c.arc(.34,-.43,.27,0,TAU); c.fill();
  c.fillStyle='#fff3cf'; c.beginPath();
  c.moveTo(-1,-.38);c.lineTo(-.5,-.38);c.lineTo(0,.37);
  c.lineTo(.64,-.07);c.lineTo(1,-.07);c.lineTo(0,.9);c.fill();
  c.restore();
}
function sign(title,sub,back='#273447',front='#fff2ca',logo=true){
  return sheet(768,176,(c,w,h)=>{
    c.fillStyle=back;c.fillRect(0,0,w,h);
    if(logo) emblem(c,88,88,68);
    c.textAlign=logo?'left':'center';
    c.fillStyle=front;c.font='bold 86px sans-serif';
    c.fillText(title,logo?180:384,98,logo?562:708);
    c.font='bold 32px monospace';c.fillText(sub,logo?184:384,149,logo?552:706);
  });
}
function frameOpening(x,y,z,w,h,b,r,d,c,f=0){
  function outline(a,t){
    const l=w/2-t, u=h/2-t, k=r-t;
    a.moveTo(-l+k,-u);a.lineTo(l-k,-u);a.quadraticCurveTo(l,-u,l,-u+k);
    a.lineTo(l,u-k);a.quadraticCurveTo(l,u,l-k,u);
    a.lineTo(-l+k,u);a.quadraticCurveTo(-l,u,-l,u-k);
    a.lineTo(-l,-u+k);a.quadraticCurveTo(-l,-u,-l+k,-u);
    return a;
  }
  const shape=outline(new THREE.Shape(),0);
  shape.holes.push(outline(new THREE.Path(),b));
  const geom=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:7});
  geom.setIndex(Array.from({length:geom.attributes.position.count},(_,i)=>i));
  stamp(geom,c,pose(x,y,z-d/2,0,0,0),f);
}
function glazing(){
  const glint=sheet(512,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#ffe9b530');g.addColorStop(.42,'#71bdb606');g.addColorStop(1,'#ffb15615');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.transform(1,0,-.6,1,0,0);
    for(const [x,b] of [[121,10],[142,3],[481,47],[536,4]]){
      c.fillStyle='#fffbdd10';c.fillRect(x,0,b,h);
    }
  });
  const jambDepth=.74;
  for(const s of [-1,1]){
    const x=s*5.73;
    solid(x,-2,8.54,.48);
    box(ivory,x,.31,-2,8.55,.62,.48);
    box(ivory,x,3.8,-2,8.55,.55,.48);
    box(red,x,.32,-2.25,8.55,.26,.04);
    box(sand,x,.51,-1.69,8.55,.1,.25,1);
    frameOpening(x,2.03,-2,8.64,3.52,.38,.9,.51,ivory);
    frameOpening(x,2.03,-1.75,8.18,3.06,.115,.67,.085,sand,1);
    frameOpening(x,2.03,-1.79,7.99,2.87,.06,.58,.04,ink);
    frameOpening(x,2.03,-2.26,8.10,2.98,.16,.63,.07,rubber);
    for(const j of [-1,1]) box(sand,x+j*1.63,2.03,-1.84,.045,2.88,.085,1);
    const pane=card(glint,x,2.03,-1.91,7.86,2.72,0,0,true);
    pane.material.side=THREE.DoubleSide;
    box(ivory,s*1.51,2,-2,.34,4,.65);
    box(ink,s*1.334,1.56,-2,.025,3.12,.69);
    box(red,s*1.44,1.58,-1.66,.08,3.15,.04);
    // Centre each casing on the frame surface so its face stands 2 cm proud.
    for(const side of [-1,1]){
      const z=-2+side*jambDepth/2;
      box(gold,s*1.48,1.68,z,.14,.26,.04);
      box(teal,s*1.48,1.72,z,.102,.049,.05,2);
    }
  }
  box(ivory,0,3.55,-2,3.05,.95,.68);
  frameOpening(0,1.24,-2,3.14,4.2,.23,.55,jambDepth,sand,1);
  panel(ink,0,3.47,-1.61,2.94,.72,.10,.10);
  card(sign('Surface   ↑','01  /  MARE VAPORUM'),0,3.47,-1.55,2.78,.635);
  card(sign('Promenade','01  /  VAPORUM BASE'),0,3.47,-2.36,2.78,.635,PI);
  for(let i=-6;i<=6;i++) box(gold,i*.2,.016,-2,.115,.008,.38,0,0,.4);
}
function hall(){
  // Longitudinal light coves and wall returns.
  box(ivory,0,4.27,4,20.72,.54,12.76);
  box(0xe3c18d,0,4.04,4,20.8,.14,12.85);
  box(teal,0,4.26,4,20.8,.18,12.85);
  box(ivory,0,2,10.17,20.7,4,.34);
  solid(0,10.17,20.7,.34);
  for(const s of [-1,1]){
    for(const [z,d] of s<0?[[4,12.1]]:[[-1.45,1.1],[5.45,9.1]]){
      box(ivory,s*10.17,2,z,.34,4,d);
      solid(s*10.17,z,.34,d);
    }
    for(const x of [1.71,5.75,9.72]){
      box(sand,s*x,3.96,4,.52,.11,12,1);
      box(0xffffd6,s*x,3.892,4,.335,.04,12,2);
    }
    for(let i=0;i<5;i++){
      const z=4+i*.25;
      box([sand,gold,red,0x973b26,teal][i],s*9.98,1.45,z,.05,2.95,.25);
    }
    box(sand,s*9.97,3.28,4,.11,.08,12,1);
    for(const z of [1.95,6.03,9.82]){
      box(0xe5ca94,s*9.08,3.59,z,2.25,.25,.35,0,0,0,-s*.59);
      box(ivory,s*9.9,1.61,z,.35,3.24,.35);
    }
  }
  box(ivory,10.17,3.3,0,.34,1.42,1.81);
  box(0xb9a57c,10.47,1.27,0,.1,2.56,1.82);
  for(let i=-4;i<=4;i++) box(0xd0b084,i*2.15,3.963,4,.023,.02,12);
  for(let i=0;i<=6;i++) box(0xcaac87,0,3.964,-2+i*2,20,.02,.025);
  for(const y of [.18,3.35]) box(sand,0,y,9.94,20,.12,.17,1);
  flush();
  glazing();
  flush();
  // Ceramic floor, with a pair of guidance stripes and light from the windows.
  box(0xdcc392,0,-.09,4,20,.18,12.56);
  const tiles=sheet(1536,1024,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#fff5cd');g.addColorStop(.55,'#eedbb6');g.addColorStop(1,'#c7a47f');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<20;i++) for(let j=0;j<12;j++){
      c.fillStyle='rgba(151,95,67,'+rand()*.07+')';c.fillRect(w*i/20,h*j/12,w/20,h/12);
      c.strokeStyle='#64433852'; c.strokeRect(w*i/20,h*j/12,w/20,h/12);
      c.strokeStyle='#fffbea9c'; c.strokeRect(w*i/20+1,h*j/12+1,w/20-2,h/12-2);
    }
    for(const s of [-1,1]){
      c.fillStyle='#bb4e24';c.fillRect(w/2+s*124,0,5,h);
      c.fillStyle='#e99a2e';c.fillRect(w/2+s*134,0,3,h);
    }
    for(const x of [0,w/2,w]){
      const glow=c.createRadialGradient(x,0,5,x,0,470);
      glow.addColorStop(0,'#ffffecc2');glow.addColorStop(1,'#fff5c800');
      c.fillStyle=glow;c.fillRect(0,0,w,h);
    }
    for(const x of [0,w]){
      const g=c.createLinearGradient(x,0,x===0?102:w-102,0);
      g.addColorStop(0,'#62251599');g.addColorStop(1,'#62251500');
      c.fillStyle=g;c.fillRect(0,0,w,h);
    }
  });
  card(tiles,0,.004,4,20,12,0,-PI/2);
  flush();
}

// Service elevations. The repeated segments help the pressure shell read at
// rover scale. Lateral equipment is inset between the ribs.
function utilities(){
  for(const s of [-1,1]){
    solid(10.43*s,4,.2,12.2);
    local(10.34*s,0,4,s*PI/2,()=>{
      box(rubber,0,.2,.04,12,.37,.11);
      box(red,0,2.964,.025,12,.31,.09);
      box(gold,0,3.21,.025,12,.11,.09);
      for(let j=0;j<=4;j++){
        const x=-6+3*j;
        box(sand,x,2.06,0,.205,4.14,.278,1);
        for(const y of [.42,3.8])box(alloy,x,y,.07,.29,.2,.22,1);
      }
      for(const x of [-4.5,-1.5,1.5,4.5]){
        if(s===1 && x===4.5) continue;
        panel(ink,x,1.76,.05,2.4,1.56,.09,.16);
        panel(0x887879,x,1.76,.10,2.33,1.48,.06,.12);
        for(let i=0;i<9;i++)box(alloy,x,1.14+i*.148,.145,2.21,.069,.118,1,-.28);
      }
      card(sign('VB   01','HABITAT   •   01'),s*1.5,3.42,.09,2.26,.52);
    });
    local(6.14*s,4.55,3,0,()=>{
      drum(ivory,0,0,0,1.52,.38,1.32);
      drum(teal,0,.27,0,1.23,.22);
      drum(chrome,0,.52,0,.92,.3,.74,1);
      for(let j=-1;j<=1;j++){
        const h=j===0?2.45:1.04;
        drum(navy,j*.53,.66+h/2,0,.045,h,.022);
        oval(red,j*.53,h+.66,0,.041,.067,.041,2);
      }
    });
  }
  flush();
}

// Original lithograph for the west wall, with a star chart and the first
// solar harvesters. Draw directly on canvas so it is available offline.
function travelPoster(){
  const map=sheet(640,880,(c,w,h)=>{
    const circle=(x,y,r,col)=>{
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    };
    c.fillStyle='#ffedc5';c.fillRect(0,0,w,h);
    c.fillStyle='#142e46';c.fillRect(18,18,604,604);
    for(let i=0;i<145;i++)circle(18+rand()*604,18+rand()*410,1.45*rand(),'#fff5ce');
    circle(423,231,174,'#ed5022');
    circle(423,231,148,'#fc8125');
    circle(423,231,124,'#ffb524');
    circle(423,231,107,'#ffdb68');
    c.save();c.beginPath();c.rect(18,18,604,604);c.clip();
    for(let i=0;i<3;i++)circle([0,630,74][i],1170+i*86,827,['#dc9056','#275971','#77b6b3'][i]);
    for(let i=0;i<5;i++){
      const x=88+i*133,y=522-i*6;
      c.strokeStyle='#143047';c.lineWidth=7;
      c.beginPath();c.moveTo(x,y);c.lineTo(x,y-92);c.stroke();
      c.save();c.translate(x,y-98);c.rotate(-.43);
      c.fillStyle='#fff0ce';c.beginPath();c.ellipse(0,0,64,35,0,0,PI);c.fill();
      c.beginPath();c.ellipse(0,0,64,10,0,0,TAU);c.fillStyle='#fdbc34';c.fill();
      c.restore();circle(x,y,15,'#142d44');
    }
    c.restore();
    c.fillStyle='#152a3a';c.font='bold 92px sans-serif';c.fillText('VAPORUM',35,733,566);
    c.font='bold 30px monospace';c.fillText('POWER FROM THE MOON',39,802,480);
    emblem(c,554,798,45);
    for(let i=0;i<28000;i++) {
      c.fillStyle=i%2?'#ffffff24':'#54203319';c.fillRect(rand()*w,rand()*h,2,2);
    }
  });
  local(-9.95,1.94,.04,PI/2,()=>{
    panel(sand,0,0,0,1.94,2.63,.068,.07,1);
    card(map,0,0,.04,1.84,2.53);
  });
  flush(false);
}
