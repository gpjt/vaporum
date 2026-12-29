// Painted station graphics. The railway indicators share one timetable.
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
  // From the south walk the back of the terminal is the first
  // landmark. Use the same insignia as the desk and station signs.
  const name=sheet(1536,256,(c,w,h)=>{
    emblem(c,133,128,114);
    c.fillStyle='#283244';
    c.font='italic 900 160px Arial, sans-serif';
    c.letterSpacing='8px';
    c.fillText('VAPORUM BASE',292,183,w-310);
  });
  card(name,-5.7,6.52,27.21,16.2,2.7,0,0,true);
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
  drum(teal,5.38,4.47,17.44,1.11,.94,1.23);
  drum(gold,5.38,4.68,17.44,1.21,.085);
  drum(bone,5.38,4.985,17.44,1.32,.1);
  roundSolid(5.38,17.44,1.25,5.035,4);
  shadow(5.38,17.44,4,4,4.014);
  informationTerminal();
  legend('Information','ARRIVALS   /   VAPORUM',5.38,6.6,18.12,-PI/2,2.6,'#146664');
  pot(7.84,17.12,1.27);pot(8,25.62,1.5);
  const editions=newsIllustrations();
  local(6.6,4,23.44,-1.7,()=>{
    pedestal(.78,.37);panel(ivory,0,1.26,0,.84,1.04,.21,.08);
    card(sign('Postcards','MARE VAPORUM','#b73e21'),0,1.66,.111,.79,.18);
    for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
      const y=.89+j*.175,x=i*.25;
      box(bone,x,y,.13,.24,.16,.02);
      editions.postcard(i+1+3*j,x,y,.144,.226);
      if(i===0)box(sand,0,y-.066,.161,.8,.018,.02);
    }
  });
  roundSolid(6.6,23.44,.42,5.8,4);
  legend('Artemis Lounge  ↑','STATION  /  SURFACE  /  GARDEN',-8,7.36,13.4,0,4.8);
  flush(false);
  const shops=[modelShop,()=>newsagent(editions),coffeeCounter];
  for(const [i,build] of shops.entries()){
    const x=-18.3+i*4.12;
    barrier(x,25.46,4,2.72);
    local(x,4,24.12,PI,build);
    flush(false).name=['Model shop','Newsagent','Coffee counter'][i];
  }
  ticketOffice(-5.94);
  const board=railIndicator();
  panel(ink,-15.86,6.26,13.4,7.63,2.68,.22,.21);
  card(board,-15.86,6.26,13.53,7.47,2.55).name='Concourse departures';
  for(const x of [-18.6,-4.1]){
    seat(x,16.4,.15,red);table(x+1.3,17);seat(x+2.6,16.4,-.4,teal);
  }
  flush(false);informationDeskTraveller(3.84,17.78,1.45);robot(-5.4,17.1);
  interior=false;
}
function promenade(){
  const north=towerZ+3.54,length=13.02-north,mid=north+length/2;
  deck(-8,mid,6,length);roof(-8,mid,6.06,length+.02);
  for(const x of [-11,-5])for(let i=0;i<3;i++)bay(x,north+.06+(i+.5)*17/3,17/3,PI/2);
  for(const x of [-10.26,-5.74])for(const z of [-35,-26,-18,-10,-1,9])leg(x,z);
  for(const [x,a,b] of [[-11,-20.4,-11],[-11,-11,0],[-11,3,5.2],[-11,8.8,13],
    [-5,-20.4,-14],[-5,-14,-8],[-5,-4,2],[-5,5.2,8],[-5,8,13]])bay(x,(a+b)/2,b-a,PI/2);
  for(const x of [-10,-6])strip(x,mid,.19,length-.16);
  for(let i=0;i<13;i++){
    const z=11.77-i*4;
    box(sand,-8,7.19,z,6,.17,.16);
    for(const x of [-10.91,-5.09]){
      if((x<-8&&z>-.95&&z<8.8)||(x>-8&&((z>-8&&z<-4)||(z>2&&z<5.2))))continue;
      box(ivory,x,5.6,z,.26,3.2,.23);
    }
  }
  for(const [a,b,z,w] of [[-18,-11,7,3.6],[-13,-11,1.5,3]]){
    const x=(a+b)/2;
    deck(x,z,b-a,w);roof(x,z,b-a,w);
    bay(x,z-w/2,b-a);
    bay(x,z+w/2,b-a);strip(x,z,b-a-.2,.2);
  }
  flush();
  interior=true;
  for(const x of [-8,-8.18])box(x===-8?red:gold,x,4.006,mid,.085,.009,length-.08);
  legend('←  Station','OVERLOOK   /   PLATFORM 02',-8,6.85,9.43,0,3.06);
  legend('←  Surface','RAMP   /   AIRLOCK',-8,6.87,3.6,0,3.17,'#973523');
  legend('Water  →','RECLAMATION   /   03',-8,6.87,5.65,0,3.04,'#166756');
  legend('Garden  →','BOTANICAL GARDEN',-8,6.87,-3.4,0,3.26,'#166756');
  legend('Artemis  ↑','OBSERVATION LOUNGE',-8,6.87,-13,0,3.52);
  legend('Arrivals  ↑','CONCOURSE   /   INTERSTICE',-8,6.79,-3.55,PI,3.32);
  pot(-9.97,-9.6,1.2);pot(-6.07,6.32,1.23);
  flush(false);
  promenadeTraveller();interior=false;
}
const tunnelMouth=69.97,tunnelEnd=86;
function railway(){
  deck(-20.15,6,4.3,16);roof(-20.15,6,4.45,16);
  bay(-22.3,6,16,PI/2);bay(-20.15,-2,4.3);bay(-20.15,14,4.3);
  bay(-18,1.6,7.2,PI/2);bay(-18,11.4,5.2,PI/2);
  box(teal,-20.12,1.57,6,4.2,3.17,15.9);barrier(-20.12,6,4.2,15.9,0,3.2);
  flush();
  box(ink,-25,.07,0,4.47,.15,2*tunnelEnd);
  for(let z=1-tunnelEnd;z<tunnelEnd;z++)box(0x736570,-25,.16,z,3.54,.07,.29);
  for(const s of [-1,1])box(sand,-25+s*1.93,.19,0,.19,.16,2*tunnelEnd);
  for(const x of [-26,-24])box(alloy,x,.19,0,.14,.24,2*tunnelEnd,1);
  // Push a covered way into each hillside. The portal must be
  // entirely in front of the foot of the slope, even at x = -28.
  for(const s of [-1,1]){
    railTunnel(s*tunnelMouth,0,s,tunnelEnd-tunnelMouth);
    box(ivory,-25,4.83,s*77,6.46,.6,14.4);
    box(red,-25,4.81,s*69.76,6.48,.28,.14);
    for(const x of [-28, -22]){
      box(ivory,x,2.3,s*77,.92,4.6,14.4);
      box(0xffaf38,x,3.72,s*69.75,.22,.52,.15,2);
    }
    barrier(-25,72*s,6.46,4.4,0,5);
  }
  for(const x of [-27.77,-22.62]){
    // The sealed wall under the gallery takes the place of the fence
    // at the two docking collars. Keep the whole track out of bounds.
    function fence(lo,hi){
      box(sand,x,.7,(lo+hi)/2,.22,1.4,hi-lo);
      box(red,x,1.42,(lo+hi)/2,.26,.1,hi-lo);
    }
    if(x<-25)fence(-70,70);
    else {fence(-70,-2);fence(14,70);}
    barrier(x,0,.24,152,0,2);
  }
  flush().name='Station track';
  railwayCrossing();
  stationPlatform();
}

// Two ten-metre ramps descend to an eight-metre passage under the rails.
// Use one continuous height for the walker, paving and edge lights.
const crossingZ=-32;
function crossingHeight(x){
  return -.33*clamp(14-Math.abs(x+25),0,10);
}
function railwayCrossing(){
  const z=crossingZ, angle=Math.atan(.33), length=Math.hypot(10,3.3);
  box(alloy,-25,-3.39,z,8,.18,3.6);
  box(navy,-25,-.2,z,8,.36,3.66);
  for(const s of [-1,1]){
    const edge=z+s*1.91;
    // The retaining wall continues under the deck. Only the two
    // open ramps need a kerb, posts and handrails above ground.
    barrier(-25,edge,8,.22,-3.5,-.02);
    box(sand,-25,-1.73,edge,8,3.42,.24);
    for(const x of [-34,-16]){
      barrier(x,edge,10,.22,-3.5,1.03);
      box(sand,x,-1.7,edge,10,3.48,.24);
      box(ivory,x,.108,edge,10,.18,.29);
      for(const y of [.56,1])box(red,x,y,edge,10.08,.063,.078);
    }
    for(let i=-7;i<=7;i++){
      const x=-25+2*i;
      if(Math.abs(i)>=2){
        box(ivory,x,.58,edge,.083,.92,.089);
        box(0xffcb52,x,1.055,edge,.105,.1,.11,2);
      }
      box(teal,x,crossingHeight(x)+.29,edge-s*.135,.72,.205,.048);
      box(0xffe6a3,x,crossingHeight(x)+.315,edge-s*.163,.54,.083,.02,2);
    }
    // Recessed strip lights run along the soffit of the bridge.
    box(0xfff0b5,-25,-.4,z+s*1.26,7.85,.055,.16,2);
    local(-25+9*s,-1.65,z,0,()=>{
      box(alloy,0,-.09,0,length,.18,3.6);
      for(const side of [-1,1])box(gold,0,.005,side*1.54,length,.012,.095);
      for(let i=-4;i<=4;i++)box(0x697077,i,.005,0,.06,.012,2.93);
    },0,s*angle);
    const x=-25+s*4;
    local(x,-1.84,z,s*PI/2,()=>frameOpening(0,0,0,3.72,3.12,.21,.53,.26,ivory));
    legend(s>0?'West plain':'Station', 'PEDESTRIAN   /   01',x+s*.16,-.48,z,s*PI/2,2.75,'#953728');
  }
  flush().name='Railway crossing';
}

function ticketOffice(x){
  barrier(x,25.46,4,2.72);
  box(ivory,x,5.57,25.58,4,3.14,2.4);
  box(navy,x,5.51,24.34,3.76,2.6,.11);
  box(ink,x,5.6,24.26,3.42,1.62,.08);
  for(let j=0;j<4;j++)box([gold,ivory,red,teal][j],x-1.23+j*.79,5.21,24.15,.59,.63,.24);
  legend('Tickets','VAPORUM   /   CONCOURSE',x,6.91,24.22,PI,3.6);
}
