// The two scales of the directory share the same red and yellow locator.
function locator(c,x,y){
  c.save();c.translate(x,y);
  c.fillStyle='#ffcb3d';c.strokeStyle='#6a2330';c.lineWidth=7;
  c.beginPath();c.arc(0,0,31,0,TAU);c.fill();c.stroke();
  c.fillStyle='#bd2317';c.beginPath();c.arc(0,0,16,0,TAU);c.fill();
  c.restore();
}

// Pick up the same mark under the directory. Bend the two stripes
// around the open hall to meet their counterparts on the promenade.
function directoryStripes(){
  for(const [colour,d] of [[red,0],[gold,.18]]){
    function bend(x,z,r,start){
      const arc=new THREE.RingGeometry(r-.0425,r+.0425,18,1,start,PI/2);
      stamp(arc,colour,pose(x,4.008,z,-PI/2,0,0));
    }
    box(colour,2-d,4.005,22.9,.085,.006,4.2);
    bend(1.2,20.8,.8-d,0);
    box(colour,-3,4.005,20+d,8.4,.006,.085);
    bend(-7.2,19.2,.8+d,PI);
    box(colour,-8-d,4.005,16.1,.085,.006,6.2);
  }
  const mark=sheet(80,80,c=>locator(c,40,40));
  card(mark,1.91,4.016,25,.68,.68,0,-PI/2,true);
}

function vaporumChart(){
  const chart=sheet(1238,1008,(c,w,h)=>{
    // A locator on the near side until the geological sheet arrives.
    c.fillStyle='#173855';c.fillRect(0,0,w,h);
    c.save();c.translate(619,448);
    c.fillStyle='#f9e4b7';c.beginPath();c.arc(0,0,371,0,TAU);c.fill();
    c.strokeStyle='#b59471';c.lineWidth=4;
    for(const n of [.26,.5,.707,.866,.966]){
      for(let j=0;j<2;j++){
        c.beginPath();c.ellipse(0,0,371*n,371,PI*j/2,0,TAU);c.stroke();
      }
    }
    c.fillStyle='#aa8979';
    for(const [x,y,a,b,r] of [[-111,-156,114,106,0],[-259,-19,63,164,.42],
      [-98,120,87,73,-.6],[116,-161,73,71,0],[201,-56,98,72,.5],[295,-126,39,45,0],[31,-85,34,29,0]]){
      c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill();
    }
    locator(c,26,-85);c.restore();
    c.fillStyle='#fff0c8';c.font='bold 59px sans-serif';c.textAlign='center';
    c.fillText('Mare Vaporum   /   Near side',619,937);
  });
  picture('mare-vaporum.jpg').then(map=>{
    const c=chart.image.getContext('2d');
    c.drawImage(map.image,0,0);map.dispose();
    // Read from the graticule on Wilhelms' plate, 13.20 N, 4.09 E.
    c.strokeStyle='#702030';c.lineWidth=10;
    c.beginPath();c.moveTo(861,191);c.lineTo(688,364);c.lineTo(589,364);c.stroke();
    c.fillStyle='#892533';c.fillRect(130,311,480,106);
    c.textAlign='left';c.fillStyle='#ffecc3';c.font='italic bold 66px sans-serif';c.fillText('You are here',156,388,424);
    locator(c,861,191);
    chart.name='USGS I-548';chart.needsUpdate=true;
  },()=>{});
  return chart;
}

// North up, with the same x and z in metres as the walk. Show the
// lounge from above, with the route underneath it dashed to the stair.
function promenadeGuide(){
  return sheet(1238,1008,(c,w,h)=>{
    const navy='#23374b',green='#00645d',cream='#fff0c8',rust='#a43325';
    const white='#fffae5',aqua='#8ed2c7',gold='#ffbc2c',red='#cb3921';
    const scale=10.65;
    c.fillStyle=cream;c.fillRect(0,0,w,h);
    c.lineJoin='round';c.lineCap='round';
    function paint(path,colour,width=0){
      const p=typeof path==='string'?new Path2D(path):path;
      if(width){c.strokeStyle=colour;c.lineWidth=width;c.stroke(p)}
      else{c.fillStyle=colour;c.fill(p)}
    }
    function box(x,z,w,d,col){c.fillStyle=col;c.fillRect(x,z,w,d)}
    function circle(x,z,r,col,width=0,start=0,end=360){
      const path=new Path2D();path.arc(x,z,r,start*PI/180,end*PI/180);
      paint(path,col,width);
    }
    c.save();c.translate(550,636);c.scale(scale,scale);

    // Permanent way and the two cars alongside Platform 02.
    box(-27.2,-61,4.4,97,'#e1c399');
    for(let z=-60;z<36;z+=1.5)box(-26.7,z,3.4,.32,'#a68a72');
    for(const x of [-26,-24])box(x,-61,.36,97,'#725c53');
    for(const z of [-2,6.2]){
      const car=new Path2D();car.roundRect(-26.6,z,3.2,7.8,1);
      paint(car,white);paint(car,navy,.42);
      box(-26.3,z+1,.5,5.8,red);
      for(const dz of [1,5.6])box(-25.5,z+dz,1.55,1.25,green);
    }

    // Outline the decks together, leaving the passage mouths open.
    const decks=new Path2D();
    for(const rect of [[-11,-37.46,6,50.46],[-21,13,30,14],[-22.3,-2,4.3,16],
      [-18,5.2,7,3.6],[-17,-11,4,14],[-13,0,2,3],[-18,-17,6,6],
      [-5,-8,21.3,4],[-5,2,28,3.2],[19,-1.3,4,3.3]])decks.rect(...rect);
    paint(decks,navy,1.2);paint(decks,white);
    box(-22.3,-2,4.3,15,aqua);box(-22.3,-2,.55,15,gold);
    box(-21,13,30,14,'#f8cb86');
    paint('M-21 13H-18',navy,.6);
    for(const [i,col] of [green,red,'#d77728',navy].entries())box(-20.4+i*4.15,24.1,3.8,2.52,col);
    box(-20.8,18.16,1.7,4.2,rust); // Parcels
    for(const x of [-18.6,-16,-4.1,-1.5])circle(x,16.4,1.06,rust);
    circle(5.38,17.44,1.46,green);circle(5.38,17.44,.88,white);
    box(-3.2,26,3.1,.9,'#66749e');box(5.2,25.54,1.52,1.16,red);
    // Airlock ramp and the two pressure doors.
    for(let z=-9;z<0;z+=2.5)paint('M-16.4 '+z+'l1.4 -1 1.4 1',rust,.53);
    box(-18,-17,6,6,'#eb8957');box(-16.5,-11.45,3,.8,rust);box(-12.52,-15.5,.9,3,rust);
    // Water gallery and its tanks.
    for(const x of [6.8,11,15.2]){
      circle(x,7.36,1.84,green);circle(x,7.36,1.38,aqua);circle(x,7.36,.74,green);
    }
    paint('M6.8 7.36H15.2V5.5',gold,.52);

    // Upstairs, the bar, sunken seating and window tables surround the core.
    c.save();c.translate(towerX,towerZ);
    circle(0,0,15,navy);circle(0,0,14.4,aqua);circle(0,0,13.4,'#f2ae60');
    circle(-9.67,1.1,3.3,white);circle(-9.67,1.1,2.39,rust,1.28,-31,281);
    circle(0,0,5.56,navy,1.55,-65,127);circle(0,0,5.56,white,.78,-65,127);
    for(const a of [-140,-41,48,117])circle(0,0,11.85,rust,1.1,a-7,a+7);
    for(const a of [-116,-18,24,84,140]){
      const x=10.15*Math.cos(a*PI/180),z=10.15*Math.sin(a*PI/180);
      circle(x,z,.85,white);
      for(const s of [-1,1]){circle(x+s*1.6,z,.57,rust);circle(x,z+s*1.6,.57,rust)}
    }
    circle(0,0,3.56,navy);circle(0,0,2.32,white,1.96,100,415);
    for(let i=0;i<12;i++){c.rotate(PI/6);box(-.15,1,.3,2.4,navy)}
    c.restore();
    const stripe='M1.91 25V20.8Q1.91 20.09 1.2 20.09H-7.2Q-8.09 20.09 -8.09 19.2V-26';
    paint(stripe,red,1.55);paint(stripe,gold,.57);
    c.setLineDash([1.2,1.2]);paint('M-8.09 -26V-37.46',rust,.76);c.setLineDash([]);

    // Trace the actual garden paths, planting beds and koi pond.
    c.save();c.translate(32,-17);
    circle(0,0,21,navy);circle(0,0,20.4,aqua);circle(0,0,19.65,'#b1ce77');
    for(const [i,path] of gardenPaths.entries())paint(path,white,i<2?mainWidth:spurWidth);
    paint(lilyPool,'#238ca2');
    for(const [x,z,r] of greatPads)circle(x,z,r,'#c7e670');
    for(const [x,z] of gardenTables)circle(x,z,1.25,white);
    for(const [x,z] of fruitTrees)circle(x,z,1.18,green);
    for(const x of foodRows)box(x-.65,13.33,1.3,4.5,'#488843');
    for(const [x,z] of roses)circle(x,z,.88,red);
    circle(...hollyCentre,3,green);circle(...laurelCentre,2.1,'#558937');
    for(const [x,z,r] of [[-4,-3,4.3],[1,-4.5,4.7],[5,-1,4],[4,4,4.1],[-1,4,5],[-5,2,4.4]])
      circle(x,z,r,green);
    circle(-2,-1.5,5.7,'#378455');
    c.restore();c.restore();

    // Typography and leader lines stay at print size.
    function word(text,x,y,size,limit,col=navy){
      c.fillStyle=col;c.font='bold '+size+'px sans-serif';c.fillText(text,x,y,limit);
    }
    function lead(path,col=navy){paint(path,cream,12);paint(path,col,5)}
    word('Artemis Lounge',666,92,61,535);
    word('Up the spiral stair',667,147,42,502);
    lead('M664 167H622L586 120');
    word('Garden',908,224,55,255,green);
    lead('M896 207H867L848 250',green);
    word('Promenade',24,347,49,222);
    lead('M235 362H402L433 394');
    word('Airlock',32,480,53,225,rust);
    word('Down the ramp',33,531,36,220,rust);
    lead('M222 466H330L356 487',rust);
    word('Station',32,686,52,214);
    word('Platform 02',33,739,39,217);
    lead('M221 697H258');
    word('Arrivals',32,878,52,218);
    lead('M245 864H321');
    word('Water gallery',820,750,50,383,green);
    lead('M807 733H769L745 696',green);
    lead('M571 902H657L699 865',rust);
    locator(c,550+1.91*scale,636+25*scale);
    word('You are here',716,878,57,478,rust);
    word('Follow the floor stripes',717,937,39,478);
    box(42,112,10*scale,9,navy);
    for(const x of [42,42+5*scale,42+10*scale])box(x-3,98,6,23,navy);
    word('10 m',44,82,40,143);
  });
}

function visitorDirectory(){
  const x=2.32,z=26.655;
  barrier(x,z,4.85,.29,4,7.18);
  local(x,4,z,PI,()=>{
    panel(navy,0,1.77,0,4.85,2.77,.25,.19);
    panel(sand,0,1.77,.126,4.765,2.683,.038,.16,1);
    panel(ivory,0,1.77,.145,4.7,2.619,.028,.13);
    const head=sheet(1536,150,(c,w,h)=>{
      c.fillStyle='#135f60';c.fillRect(0,0,w,h);emblem(c,83,75,60);
      c.fillStyle='#fff1ca';c.font='italic bold 107px sans-serif';c.fillText('Directory',179,113);
      c.font='bold 54px monospace';c.fillText('VAPORUM BASE',1062,96);
      for(const [i,col] of ['#ffcc39','#ff8b16','#e84121'].entries()){
        c.fillStyle=col;c.fillRect(766,43+i*25,232,19);
      }
    });
    card(head,0,2.793,.165,4.47,.437);
    for(const s of [-1,1]){
      const dx=s*1.14;
      panel(navy,dx,1.633,.162,2.204,1.816,.033,.036);
      card(s<0?vaporumChart():promenadeGuide(),dx,1.633,.185,2.16,1.759).name=s<0?'Mare Vaporum chart':'Promenade guide';
    }
    const foot=sheet(1536,72,c=>{
      c.fillStyle='#23374b';c.fillRect(0,0,1536,72);
      c.fillStyle='#fff2ca';c.font='bold 42px sans-serif';
      c.fillText('Mare Vaporum',22,52);
      c.font='36px monospace';c.fillText('13.20° N   4.09° E',362,50,373);
      c.font='bold 42px sans-serif';c.fillText('Visitor district',810,52);
      c.font='36px monospace';c.fillText('NORTH  ↑',1325,50);
    });
    card(foot,0,.597,.166,4.47,.21);
  });
}
