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

// A low east window looking along the arriving visitor's heading.
function arrivals(){
  deck(-6,20,30,14); roof(-6,20,30.4,14.4,8.65);
  for(const x of [-19,-11,-3,6])for(const z of [14.5,25.5])leg(x,z);
  for(const [z,w] of [[15.65,5.3],[21.5,6.4],[25.65,2.7]])bay(9,z,w,PI/2,4,4.6);
  bay(-21,20,14,PI/2,4,4.6);
  for(const [x,w] of [[-16,10],[2,14]])bay(x,13,w,0,4,4.6);
  box(ivory,-6,6.3,27,30,4.6,.38);barrier(-6,27,30,.38);
  box(red,-6,4.52,27,30,.39,.42);
  box(ivory,-8,8.06,13,6,1.18,.49);
  for(const z of [15,19,23,26])strip(-6,z,29.8,.29,8.4);
  flush();
  interior=true;
  for(let i=-20;i<=8;i++)box(0xc5ac86,i,4.001,20,.012,.002,14);
  for(let i=14;i<27;i++)box(0xc5ac86,-6,4.001,i,30,.002,.012);
  for(const [c,dx] of [[red,0],[gold,.18]]){
    box(c,-3,4.005,20+dx,10,.006,.085);
    box(c,-8-dx,4.005,16.5+dx/2,.085,.006,7+dx);
  }
  // The desk, gate and postcard stand frame three sides of the first view.
  drum(teal,5.38,4.55,17.44,1.11,1.1,1.23);
  drum(gold,5.38,4.77,17.44,1.21,.09);
  drum(bone,5.38,5.12,17.44,1.32,.1);
  roundSolid(5.38,17.44,1.25,5.2,4);
  shadow(5.38,17.44,4,4,4.014);
  local(5.68,5.49,17.85,.24,()=>{
    panel(ivory,0,0,0,.68,.57,.46,.12);
    panel(ink,0,0,.24,.56,.45,.04,.08);
    panel(0x439a91,0,.02,.267,.49,.32,.018,.062,2);
  });
  legend('Information','ARRIVALS   /   VAPORUM',5.38,6.6,18.12,-PI/2,2.6,'#146664');
  pot(7.84,17.12,1.27);pot(8,25.62,1.5);
  local(6.6,4,23.44,-1.7,()=>{
    pedestal(.89,.37);panel(ivory,0,1.26,0,.84,1.04,.21,.08);
    card(sign('Postcards','MARE VAPORUM','#b73e21'),0,1.66,.111,.79,.18);
    for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
      const y=.89+j*.175,x=i*.25;
      box(bone,x,y,.13,.24,.16,.02);
      box([navy,teal,red][(i+j+1)%3],x,y,.144,.223,.142,.01);
      oval(j%2?gold:bone,x+.04,y+.02,.153,.045,.045,.008);
      box(sand,0,y-.06,.161,.8,.025,.02);
    }
  });
  roundSolid(6.6,23.44,.42,5.8,4);
  legend('Artemis Lounge  ↑','STATION  /  SURFACE  /  GARDEN',-8,7.36,13.4,0,4.8);
  for(const [i,name] of ['Model shop','News','Coffee','Tickets'].entries()){
    const x=-18.3+i*4.12;
    box(ivory,x,5.57,25.58,4,3.14,2.4);
    box([teal,red,gold,navy][i],x,5.51,24.34,3.76,2.6,.11);
    box(ink,x,5.6,24.26,3.42,1.62,.08);
    for(let j=0;j<4;j++)box([gold,ivory,red,teal][j],x-1.23+j*.79,5.21,24.15,.59,.63,.24);
    legend(name,'VAPORUM   /   CONCOURSE',x,6.91,24.22,PI,3.6);
    barrier(x,25.46,4,2.72);
  }
  const board=sheet(1024,352,c=>{
    c.fillStyle='#182437';c.fillRect(0,0,1024,352);
    c.font='bold 44px monospace';c.fillStyle='#ffbd43';c.fillText('DEPARTURES     VAPORUM    14 32',42,65);
    c.font='38px monospace';
    for(const [i,s] of ['14 36   MARE CENTRAL       02   BOARD','14 48   SHUTTLE APRON      01   ON TIME','15 12   EAST WORKS         02   ON TIME','15 25   SOUTH RIDGE        01   ON TIME'].entries()){
      c.fillStyle=i?'#fff5ce':'#95ddd5';c.fillText(s,42,134+i*58);
    }
  });
  panel(ink,-15.86,6.26,13.4,7.63,2.68,.22,.21);
  card(board,-15.86,6.26,13.53,7.47,2.55);
  for(const x of [-18.6,-4.1]){
    seat(x,16.4,.15,red);table(x+1.3,17);seat(x+2.6,16.4,-.4,teal);
  }
  flush(false);traveller(3.7,17.16,1.1,false);robot(-5.4,17.1);
  interior=false;
}
function promenade(){
  deck(-8, -3.72,6,33.48);roof(-8,-3.72,6.06,33.5);
  for(const x of [-10.26,-5.74])for(const z of [-18,-10,-1,9])leg(x,z);
  for(const [x,a,b] of [[-11,-20.4,-11],[-11,-11,0],[-11,3,5.2],[-11,8.8,13],
    [-5,-20.4,-14],[-5,-14,-8],[-5,-4,2],[-5,2,8],[-5,8,13]])bay(x,(a+b)/2,b-a,PI/2);
  for(const x of [-10,-6])strip(x,-3.7,.19,33.32);
  for(let i=0;i<8;i++){
    const z=11.77-i*4;
    box(sand,-8,7.19,z,6,.17,.16);
    for(const x of [-10.91,-5.09]){
      if((x<-8&&z>-.95&&z<8.8)||(x>-8&&z>-8&&z<-4))continue;
      box(ivory,x,5.6,z,.26,3.2,.23);
    }
  }
  for(const [a,b,z,w] of [[-18,-11,7,3.6],[-13,-11,1.5,3],[-5,5,-6,4]]){
    const x=(a+b)/2;
    deck(x,z,b-a,w);roof(x,z,b-a,w);
    bay(x,z-w/2,b-a);
    bay(x,z+w/2,b-a);strip(x,z,b-a-.2,.2);
  }
  flush();
  interior=true;
  for(const x of [-8,-8.18])box(x===-8?red:gold,x,4.006,-3.7,.085,.009,33.4);
  legend('←  Station','OVERLOOK   /   PLATFORM 02',-8,6.85,9.43,0,3.06);
  legend('←  Surface','RAMP   /   AIRLOCK',-8,6.87,3.6,0,3.17,'#973523');
  legend('Garden  →','HYDROPONICS   /   WATER',-8,6.87,-3.4,0,3.26,'#166756');
  legend('Artemis  ↑','OBSERVATION LOUNGE',-8,6.87,-13,0,3.52);
  legend('Arrivals  ↑','CONCOURSE   /   INTERSTICE',-8,6.79,-3.55,PI,3.32);
  pot(-9.97,-9.6,1.2);pot(-6.07,5,1.23);
  flush(false);
  traveller(-6.44,-12.24,PI/2,true);interior=false;
}
function railway(){
  deck(-20.15,6,4.3,16);roof(-20.15,6,4.45,16);
  bay(-22.3,6,16,PI/2);bay(-20.15,-2,4.3);bay(-20.15,14,4.3);
  bay(-18,1.6,7.2,PI/2);bay(-18,11.4,5.2,PI/2);
  box(teal,-20.12,1.57,6,4.2,3.17,15.9);barrier(-20.12,6,4.2,15.9,0,3.2);
  box(ink,-25,.07,0,4.47,.15,81);
  for(const x of [-26,-24])box(alloy,x,.19,0,.14,.24,81,1);
  for(const z of [-40,40]){
    box(rubber,-25,2.34,z,5.97,4.7,3);
    box(ivory,-25,4.83,z,6.28,.6,3.12);
    for(const x of [-28, -22])box(ivory,x,2.3,z,.4,4.6,3.1);
  }
  for(const z of [2.4,9.6]){
    box(ivory,-25,1.88,z,3.57,2.98,7);
    box(red,-25,1.3,z,3.64,.42,7.08);
    box(teal,-25,3.38,z,2.18,.24,5.2);
    for(let i=-2;i<=2;i++)box(navy,-25,2.34,z+1.3*i,3.66,1.12,1.12);
  }
  for(const x of [-27.77,-22.62]){
    box(sand,x,.7,0,.22,1.4,78);
    box(red,x,1.42,0,.26,.1,78);
    barrier(x,0,.24,84,0,2);
  }
  flush();
}
