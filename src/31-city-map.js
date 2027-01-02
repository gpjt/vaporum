// Enamel route map for the south end of the gallery. Look across the
// city from the west so trains go left and right as on the ticket map.
// The landmarks are enlarged and the curves opened out for the lettering.
function cityRailMap(){
  return sheet(2048,1152,c=>{
    const blue='#16364b',sea='#007672',red='#d84020',gold='#ffb523',
          milk='#fff7da',line='#49445a',glass='#24445b',shade='#65526352';
    c.lineJoin=c.lineCap='round';
    function paint(fill,edge,w){
      if(fill){c.fillStyle=fill;c.fill()}
      if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
    }
    function oval(x,y,a,b,fill,edge,w=2){
      c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);paint(fill,edge,w);
    }
    function rect(x,y,w,h,r,fill,edge,weight=2){
      c.beginPath();c.roundRect(x,y,w,h,r);paint(fill,edge,weight);
    }
    function path(d,fill,edge,w=2){
      const shape=new Path2D(d);
      if(fill){c.fillStyle=fill;c.fill(shape)}
      if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(shape)}
    }
    function label(s,x,y,size,colour,max,halo=false){
      c.textAlign='center';c.font='bold '+size+'px sans-serif';
      if(halo){c.lineWidth=11;c.strokeStyle=milk;c.strokeText(s,x,y,max)}
      c.fillStyle=colour;c.fillText(s,x,y,max);
    }
    function wash(x,y,u,v,...tones){
      const gradient=c.createLinearGradient(x,y,u,v);
      tones.forEach((tone,i)=>gradient.addColorStop(i/(tones.length-1),tone));
      return gradient;
    }
    function at(x,y,s,fn){
      c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();
    }
    // A few washes of colour for the highlands and impact bowls.
    rect(0,0,2048,1152,0,wash(0,125,0,1152,'#ead3ae','#fff1cf','#eed8b7'));
    function crater(x,y,r){
      oval(x,y,r,r*.44,'#c7aa9466');
      oval(x-r*.04,y-r*.05,r*.94,r*.41,'#fff5d5');
      oval(x,y,r*.79,r*.31,wash(x-r,y-r*.25,x+r,y+r*.25,'#8e7880','#d3b69e','#fff2c9'));
    }
    for(const a of [[39,220,149],[210,277,49],[545,464,61],[1598,187,115],
      [2000,366,104],[151,812,55],[1149,1070,141],[1291,998,48],[1989,1087,80]])crater(...a);
    for(let i=0;i<195;i++)crater(1024+1020*Math.sin(i*42),652+490*Math.sin(i*74),3+12*(.5+.5*Math.cos(i*13)));
    function ridge(x,y,s){
      at(x,y,s,()=>{
        path('M-209 2L-116 -46L-92 -45L-49 -76L-30 -73L-7 -91L41 -63L75 -57L120 -34L212 -5L91 12L-70 15Z',
          wash(0,-95,0,18,'#b59280','#dfbe9e','#efdbb500'));
        path('M-194 0L-92 -45L-51 -73L-97 -24L-7 -91L-38 -37L-14 -45L-83 4Z',
          wash(0,-90,0,8,'#836c76','#ae8b87','#bca09300'));
        path('M-7 -91L42 -61L69 -29L6 -62L-29 -28Z','#fff2c6');
        for(let i=0;i<7;i++)path(`M${-35+i*6} ${-60+i*6}l-24 22`,null,'#705a6f70',1.8);
      });
    }
    ridge(372,388,1.3);ridge(591,390,.55);ridge(1752,375,1.56);
    ridge(1366,530,1.06);ridge(1480,582,.61);ridge(230,1106,1.36);
    ridge(1014,1011,.77);ridge(1874,1075,1.17);
    // Sunlit cream pressure hulls, with the underside in mauve shadow.
    const porcelain=(x,r)=>wash(x-r,0,x+r,0,'#9b8586','#edc790',milk,'#fffef0','#f5cd95');
    function rotunda(x,y,r,h,band){
      oval(x-16,y+6,r+16,r*.19,shade);
      rect(x-r,y-h,2*r,h,r*.16,porcelain(x,r),line);
      rect(x-r,y-h+5,2*r,h*.31,2,glass);
      for(let j=-4;j<=4;j++)rect(x+r*j/5,y-h+5,2,h*.31,0,milk);
      rect(x-r,y-h*.39,2*r,h*.18,1,band);
      oval(x,y-h,r,r*.135,milk,line);
    }
    function dome(x,y,r){
      at(x,y,r/100,()=>{
        path('M-100 0A100 77 0 0 1 100 0Q0 24 -100 0',
          wash(-85,8,90,-48,'#185264','#008a90','#60c8bb','#e3f9ce'),line,3);
        for(let i=-2;i<=2;i++)path(`M0 -77Q${i*35} -65 ${i*33} ${10-i*i}`,null,milk,2.6);
        path('M-91 -32Q0 -11 91 -32',null,milk,2);
        oval(0,-77,14,4,gold,line);
      });
    }
    function court(x,y,s,colour){
      at(x,y,s,()=>{
        rotunda(0,0,77,64,colour);
        for(let i=0;i<2;i++)rect(-73,-30+i*15,146,7,0,glass);
        dome(0,-65,46);
        rect(-80,-68,160,8,3,colour,line);
      });
    }
    // Mare Central. Two oval towers, covered market and the library.
    for(const [x,count] of [[255,14],[362,11]]){
      const top=545-18*count;
      path(`M${x} ${top}v-53`,null,blue,3);oval(x,top-53,6,6,red);
      rect(x-49,top,98,548-top,9,porcelain(x,49),line,3);
      for(let k=0;k<count;k++){
        const y=top+9+18*k;
        rect(x-48,y,96,11,3,k===1?sea:glass);
        rect(x+12,y,18,11,0,k%3===0?gold:'#668185');
        rect(x-33,y,5,11,0,'#b7b3a5');
      }
      oval(x,top,49,10,sea,line);oval(x,top-4,38,7,milk,line);
    }
    court(124,569,.88,red);court(460,560,.73,sea);
    rotunda(179,598,94,46,gold);dome(179,552,94);
    rotunda(362,608,100,61,gold);rotunda(362,548,62,28,gold);
    oval(362,514,41,9,milk,line);
    // The hoist, striped hoppers and curved north lights of East Works.
    for(const x of [710,764]){
      rect(x-22,176,44,106,16,porcelain(x,22),line);
      rect(x-22,200,44,12,0,red);rect(x-9,170,18,9,3,sea,line);
      path(`M${x} 211l21 54`,null,line,11);path(`M${x} 211l21 54`,null,milk,6);
    }
    for(const x of [829,1046])rect(x,187,12,100,0,gold,line);
    rect(814,164,258,25,0,gold,line);
    for(let j=0;j<10;j++)path(`M${818+25*j} 167l11 18 10 -18Z`,blue);
    rect(887,154,40,19,3,red,line);rect(905,187,27,21,2,glass,gold,5);
    for(const x of [890,898])path('M'+x+' 189v34',null,line,3);
    rect(884,223,21,8,0,red);
    for(let i=0;i<9;i++){
      const x=661+56*i;
      path(`M${x} 285v-29l14 -24q32 1 42 24v29Z`,milk,line);
      path(`M${x} 256l14 -24 5 1 -11 23Z`,sea);
      rect(x+3,259,52,15,0,glass);rect(x+5,262,24,10,0,i%3?gold:sea);
      rect(x,278,56,6,0,red);
    }
    // South Ridge rises in terraces around the round station.
    for(let j=0;j<3;j++){
      const scale=.57+j*.16;
      for(let i=-2;i<=2;i++)court(1691+i*(100+j*21),393+91*j,scale,[red,sea,gold][(i+j+3)%3]);
    }
    rotunda(1691,610,99,66,red);oval(1691,543,99,24,'#fff5cb',line);
    oval(1691,520,30,7,sea,line);path('M1691 516V477',null,blue,3);
    // At the interchange, the garden and the saucer of Artemis.
    crater(971,560,224);
    rect(868,557,221,35,11,porcelain(900,91),line);
    rect(913,493,38,103,7,porcelain(932,19),line);
    path('M895 501L917 535M971 501L947 535',null,line,11);
    path('M895 501L917 535M971 501L947 535',null,milk,6);
    rotunda(932,505,78,43,red);
    rotunda(1045,589,68,31,sea);dome(1045,555,68);
    rect(847,577,129,25,6,milk,line);rect(853,582,117,11,1,glass);
    // Shuttle apron and the ferry's four splayed feet.
    at(465,980,1.14,()=>{
      oval(0,0,130,21,shade);oval(0,0,106,14,null,milk,4);
      rect(-14,-71,28,59,2,line);
      for(const s of [-1,1])for(const a of [42,88]){
        const x=s*a;
        path(`M${x} 0L${s*26} -60`,null,line,9);
        path(`M${x} 0L${s*26} -60`,null,milk,4);
        path(`M${x} -5L0 -47`,null,'#c97a28',4);
        rect(x-12,-6,24,9,2,blue);
      }
      rect(-39,-113,78,64,3,glass,line);
      for(const x of [-43,0,43]){
        oval(x,-82,20,37,porcelain(x,20),line);rect(x-20,-89,40,9,1,red);
      }
      rotunda(0,-112,48,54,red);
      rect(-14,-183,28,13,3,blue);
      path('M-26 -168V-201',null,blue,2);oval(-26,-201,4,4,gold);
    });
    // Ink both routes after their borders so the points stay connected.
    const north='M273 655H982M657 655C537 655 537 865 657 865H735';
    const south='M982 655H1691M1230 655Q1300 655 1300 590V405Q1300 311 1206 311H930';
    path(north+south,null,milk,38);
    path(north,null,sea,24);path(south,null,red,24);
    function stop(x,y,r=26,colour=milk){
      oval(x,y,r,r,blue,milk,4);oval(x,y,r*.57,r*.57,colour);
    }
    stop(273,655);stop(1691,655);stop(735,865);stop(930,311);stop(982,655,44,gold);
    label('Mare Central',273,743,64,blue,486,true);
    label('East Works',930,392,62,blue,430,true);
    label('Shuttle Apron',788,964,62,blue,430,true);
    label('South Ridge',1655,743,64,blue,480,true);
    label('Vaporum Base',982,765,60,blue,457,true);
    rect(813,786,338,59,6,red);
    label('YOU ARE HERE',982,831,43,milk,301);
    // A new extension on a pasted slip, as announced on the news tube.
    at(1754,654,1,()=>{
      c.rotate(-.033);
      rect(-8,-43,277,91,0,'#fff8df');
      c.setLineDash([17,17]);path('M-37 0H212',null,red,15);c.setLineDash([]);
      stop(212,0,20);
      path('M212 26V154H-24V184',null,blue,4);
      rect(-332,192,581,221,1,'#674b475c');
      rect(-338,184,581,221,0,'#fffbe6');
      rect(-318,202,541,181,0,null,sea,4);
      label('FROM MONDAY',-48,248,35,red,340);
      label('Nursery',-48,313,72,sea,382);
      label('First South Ridge local only',-48,362,39,blue,498);
      for(const x of [-316,151])rect(x,158,76,51,0,'#c89d5180');
    });
    // The north arrow also tells you which way to look along the line.
    path('M56 931L253 907L213 931L253 955Z',blue);
    path('M56 931H213L253 955Z',red);
    label('N',287,949,49,blue,55);
    rect(0,0,2048,128,0,'#145e60');rect(0,128,2048,10,0,gold);
    emblem(c,82,64,51);
    label('Mare Vaporum Railway',695,95,86,milk,1020);
    label('CITY SERVICES',1708,84,54,milk,582);
  });
}
