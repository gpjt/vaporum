// Northbound services leave to the left on the diagram, southbound to
// the right. Show destinations, without inventing intermediate stops.
function railwayDiagram(stops){
  return sheet(1280,1200,(c,w,h)=>{
    const blue='#163654',cream='#fff0c8',north='#087d7b',south='#dc4523';
    c.fillStyle=cream;c.fillRect(0,0,w,h);
    emblem(c,90,83,60);
    c.fillStyle=blue;c.font='italic 900 78px sans-serif';
    c.fillText('Mare Vaporum Railway',176,111,1056);
    c.fillRect(42,160,1196,6);
    c.lineWidth=28;c.lineJoin='round';
    c.textAlign='center';
    for(const [i,name] of stops.entries()){
      const left=i%2===0,s=left?-1:1,dy=i<2?-1:1;
      const end=640+s*424,y=483+dy*146;
      c.strokeStyle=left?north:south;
      c.beginPath();c.moveTo(640,483);c.lineTo(640+s*113,483);
      c.lineTo(640+s*259,y);c.lineTo(end,y);c.stroke();
      c.fillStyle=blue;c.beginPath();c.arc(end,y,29,0,TAU);c.fill();
      c.fillStyle=cream;c.beginPath();c.arc(end,y,15,0,TAU);c.fill();
      c.fillStyle=blue;c.font='bold 58px sans-serif';c.fillText(name,end,y+(dy<0?-55:103),385);
    }
    c.fillStyle=blue;c.beginPath();c.arc(640,483,60,0,TAU);c.fill();
    c.fillStyle='#ffbb2a';c.beginPath();c.arc(640,483,45,0,TAU);c.fill();
    c.fillStyle=blue;c.font='bold 58px sans-serif';c.fillText('Vaporum Base',640,370,440);
    c.font='bold 49px monospace';c.fillText('02',640,500);
    c.font='bold 41px monospace';c.fillText('PLATFORM',640,615);
    c.fillStyle=north;c.fillText('NORTH',216,498);
    c.fillStyle=south;c.fillText('SOUTH',1064,498);
    c.fillStyle=blue;c.fillRect(0,790,w,h-790);
    c.fillStyle='#ffbf3e';c.font='bold 68px sans-serif';
    c.fillText('Ferries from Shuttle Apron',640,892,1180);
    c.font='bold 55px sans-serif';
    for(const [i,route] of ferryRoutes.entries()){
      const x=88+i%2*604,y=i<2?1016:1132;
      c.fillStyle=route.orbit?'#ffc249':'#6cd7c3';
      c.beginPath();c.arc(x,y-20,20,0,TAU);c.fill();
      if(route.orbit){
        c.strokeStyle=c.fillStyle;c.lineWidth=6;
        c.beginPath();c.ellipse(x,y-20,44,12,-.54,0,TAU);c.stroke();
      }
      c.fillStyle=cream;c.textAlign='left';c.fillText(route.name,x+58,y,460);
    }
  });
}

// A strip of coloured enamel beneath the sill. The two cars of the
// local run out of the sun and across the full width of the counter.
function railwayFrieze(){
  return sheet(1536,256,(c,w,h)=>{
    function paint(col,path){c.fillStyle=col;c.fill(new Path2D(path))}
    const blue='#162f50',cream='#fff1c6',stripe='#ee4421';
    c.fillStyle=blue;c.fillRect(0,0,w,h);
    c.fillStyle='#ffbc2e';c.beginPath();c.arc(1302,124,84,0,TAU);c.fill();
    paint('#d1542a','M0 158L113 95 158 107 249 63 310 83 430 13 557 82 791 154 995 92 1050 104 1220 82 1310 132 1476 24 1536 45V256H0Z');
    paint('#9a3340','M0 192L169 142 246 153 300 138 430 13 392 118 504 99 696 159 888 130 1068 177 1200 137 1273 141 1476 24 1441 81 1536 71V256H0Z');
    paint(blue,'M0 194Q340 33 780 165T1536 94V256H0Z');
    c.save();c.translate(0,225);c.rotate(-.048);
    for(const [i,col] of [cream,'#ffb733',stripe].entries()){
      c.fillStyle=col;c.fillRect(0,12*i,1560,8);
    }
    c.fillStyle=cream;c.fillRect(720,-44,50,12);
    for(const s of [-1,1]){
      c.save();c.translate(745,-9);c.scale(s,1);
      paint(cream,'M14 -12V-70Q14 -94 43 -94H411Q465 -94 497 -46Q522 0 468 0H43Q14 0 14 -12');
      paint(stripe,'M14 -37H502L504 -19H14Z');
      paint(blue,'M405 -80H445Q466 -71 484 -48H405Z');
      c.fillStyle=blue;
      for(let j=0;j<7;j++)c.fillRect(90+j*44,-78,33,30);
      c.fillStyle='#ff9225';c.fillRect(38,-81,35,76);
      c.fillStyle=blue;c.fillRect(43,-75,25,29);
      c.restore();
    }
    c.restore();
  });
}

// Both dispensers have a fixed selection, independent of the timetable.
function ticketMachine(stops,selected,fare,ferry){
  const destination=stops[selected],origin=ferry?'SHUTTLE APRON':'VAPORUM BASE';
  const heading=ferry?'Ferries':'Railway',trim=ferry?0x087b84:0xf15b1d;
  panel(trim,0,1.535,-.25,1.224,.229,.614,.049);
  const plate=sheet(640,96,c=>{
    c.fillStyle=ferry?'#086477':'#a6381c';c.fillRect(0,0,640,96);
    c.fillStyle='#fff0c8';c.font='italic 900 78px sans-serif';c.textAlign='center';
    c.fillText(heading,320,75);
    for(const x of [38,523])for(let i=0;i<3;i++)c.fillRect(x,27+19*i,79,10);
  });
  card(plate,0,1.535,.062,1.147,.172);
  panel(trim,0,.699,-.25,1.224,1.395,.614,.115);
  panel(ivory,0,.708,.049,1.096,1.284,.103,.08);
  panel(ink,0,1.066,.118,.966,.408,.072,.062);
  panel(0x342335,0,1.066,.155,.895,.346,.019,.04);
  const display=sheet(640,224,c=>{
    c.fillStyle=ferry?'#0c353d':'#302031';c.fillRect(0,0,640,224);
    c.fillStyle=c.shadowColor=ferry?'#95ffdb':'#ffbf42';c.shadowBlur=6;c.font='bold 44px monospace';
    c.fillText(origin,12,48);
    c.font='bold 74px monospace';c.fillText(destination.toUpperCase(),12,131,615);
    c.font='bold 46px monospace';c.fillText('SINGLE',14,199);c.textAlign='right';c.fillText(fare,614,199);
    c.shadowBlur=0;c.fillStyle='#250a2644';
    for(let i=0;i<224;i+=4)c.fillRect(0,i,640,1);
  });
  card(display,0,1.066,.167,.837,.292);
  panel(navy,-.128,.596,.116,.721,.434,.06,.035);
  const legends=printedFaces(320);
  const names=sheet(448,320,c=>{
    c.font='bold 45px sans-serif';c.textAlign='center';
    for(const [i,name] of stops.entries()){
      c.fillStyle=i===selected?(ferry?'#9fffd6':'#ffe485'):'#fff3d4';c.fillRect(0,i*80,448,80);
      c.fillStyle='#1b2945';c.fillText(name,224,i*80+56,412);
    }
  });
  for(let i=0;i<4;i++){
    const y=.745-.1*i,d=i===selected?.164:.188;
    const colour=ferry?(ferryRoutes[i].orbit?gold:teal):(i%2?red:teal);
    box(colour,-.411,y,.166,.094,.084,.047);
    box(sand,-.076,y,d-.024,.544,.083,.05);
    legends.label(-.076,y,d+.003,.526,.075,i*80,80);
  }
  legends.finish(heading+' destination keys',names);
  // Coin slot, return lever and speaker grille.
  panel(alloy,.364,.596,.12,.233,.434,.052,.025,1);
  drum(ink,.364,.708,.151,.078,.023,.078,0,PI/2);
  drum(chrome,.364,.708,.17,.066,.021,.066,1,PI/2);
  box(ink,.364,.708,.183,.017,.106,.008);
  box(ink,.364,.578,.149,.153,.045,.009);
  box(red,.364,.571,.174,.122,.043,.063,0,.28);
  for(let i=-3;i<=3;i++)box(navy,.364+i*.023,.465,.148,.012,.08,.008);
  panel(navy,0,.216,.118,.96,.234,.065,.038);
  box(0x120f1b,-.128,.245,.154,.514,.059,.012);
  for(const s of [-1,1])box(sand,-.128+s*.243,.151,.21,.023,.081,.169,1);
  box(alloy,-.128,.12,.21,.477,.02,.169,1);
  for(let i=-2;i<=2;i++)box(alloy,.342,.216+i*.027,.158,.147,.009,.017,1);
  const stub=sheet(640,272,c=>{
    c.fillStyle='#fff0be';c.fillRect(0,0,640,272);
    c.fillStyle=ferry?'#086477':'#d64625';c.fillRect(0,0,640,58);
    c.fillStyle='#fff1d2';c.font='bold 40px monospace';c.fillText('MARE VAPORUM '+heading.toUpperCase(),20,42);
    c.fillStyle='#222343';c.font='bold 38px monospace';c.fillText(origin,20,106);
    c.font='bold 65px sans-serif';c.fillText(destination,17,179,465);
    c.font='bold 44px monospace';c.fillText('SINGLE   '+fare,20,240);
    c.save();c.translate(603,245);c.rotate(-PI/2);c.fillText(ferry?'F 00179':'B 02416',0,0);c.restore();
    for(let i=0;i<272;i+=18)c.fillRect(507,i,5,10);
  });
  local(-.128,.206,.224,0,()=>{
    box(ivory,0,0,0,.378,.16,.005);
    card(stub,0,0,.004,.377,.159).name=destination+' single';
  },-1.09);
}

function ticketOffice(){
  kiosk(0x285078,navy);
  shopSign('Tickets','#163654',c=>{
    c.save();c.translate(125,96);c.rotate(-.36);
    c.fillStyle='#ffbc2e';c.fillRect(-94,-37,203,114);
    c.fillStyle='#fff0cb';c.fillRect(-111,-63,204,113);
    c.fillStyle='#163654';
    for(let i=0;i<6;i++)c.fillRect(37,-63+i*20,7,12);
    c.fillRect(-87,-39,99,16);c.fillRect(-87,-9,74,13);c.restore();
  });
  const stops=localServices.map(s=>s.name.toLowerCase().replace(/\b[a-z]/g,ch=>ch.toUpperCase()));
  panel(0x163654,0,1.676,-.531,1.466,1.399,.486,.075);
  panel(sand,0,1.676,-.285,1.422,1.337,.045,.056,1);
  card(railwayDiagram(stops),0,1.676,-.258,1.36,1.272).name='Railway diagram';
  for(const side of [-1,1])local(side*1.268,.978,-.296,0,()=>{
    frameMatrix.scale(V(.84,.84,.84));
    if(side<0)ticketMachine(ferryRoutes.map(r=>r.name),ferryRoutes.findIndex(r=>r.orbit),'120 Cr',true);
    else ticketMachine(stops,1,'2 Cr',false);
  });
  card(railwayFrieze(),0,.51,-.034,3.728,.621);
}
