// North is up. One drawing unit is one metre, +x east, +z south.
// The visitor crater and all three districts share the scene's coordinates.
const $=id=>document.getElementById(id);
const ink='#193849',milk='#fff2c9',red='#d94825',sea='#087b79',gold='#ffb42c';
const tower=[-8,-41],garden=[32,-17],station=[-25,6];
const path=(d,stroke,width,fill='none',extra='')=>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" ${extra}/>`;
const dot=(x,y,r,fill,stroke=ink,w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const box=(x,y,w,h,fill,r=0,stroke=ink,s=1.5)=>
  `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${s}"/>`;
const at=(x,y,a,art)=>`<g transform="translate(${x} ${y}) rotate(${a})">${art}</g>`;
const tube=d=>path(d,ink,8)+path(d,milk,4.8);
const road=d=>path(d,'#a89884',10)+path(d,'#f8e9ba',1.8,'none','stroke-dasharray="8 5"');
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
function dome(x,z,r){
  return at(x,z,0,dot(3,4,r,'#807364','none')+dot(0,0,r,'url(#glass)')+
    repeat(4,i=>at(0,0,i*45,path('M0 '+(-r)+'V'+r,milk,.9)))+dot(0,0,.19*r,milk));
}
function drum(x,z,r,c=red){
  return dot(x+3,z+4,r,'#847365','none')+dot(x,z,r,milk)+dot(x,z,r*.65,c)+dot(x-1,z-1,r*.33,milk,ink,1);
}
function hall(x,z,w,h,c=gold){
  return box(x+3,z+4,w,h,'#8e7c68',h*.38,'none')+box(x,z,w,h,milk,h*.38)+
    box(x,z,w*.76,h*.48,c,h*.22,ink,1);
}

// Tinted relief is illustrative outside the surveyed landmarks.
function terrain(){
  let seed=79;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  let s=box(0,0,1200,1300,'#e7dabe',0,'none');
  for(const [x,z,r] of [[-528,-325,148],[244,-492,133],[533,305,142],[-490,269,114],
    [-133,88,52],[122,-163,68],[-325,-188,66],[323,220,68],[518,-185,60]]){
    const p=random()*6;
    for(let i=0;i<7;i++){
      const d='M'+Array.from({length:84},(_,j)=>{
        const a=j*Math.PI/42,b=r*(1.17-.116*i+.11*Math.cos(3*a+p)+.055*Math.cos(7*a+p)+.025*Math.cos(15*a+i*.2));
        return [Math.round(x+Math.cos(a)*b),Math.round(z+Math.sin(a)*b)];
      }).join('L')+'Z';
      s+=path(d,'#b1a28e',1.4,'#c7b294','opacity=".28"');
    }
  }
  function impact(x,z,r){
    return dot(x,z,r,'url(#pit)','#b9ac94',r*.09)+dot(x,z,r*.84,'none','#fff1ce',r*.055);
  }
  s+=repeat(260,()=>impact(Math.round(random()*1080-540),Math.round(random()*1080-540),1+Math.floor(random()**4*9)));
  for(const c of [[-486,80,40],[-467,56,11],[459,383,44],[477,356,12],[493,241,16],
    [367,-384,41],[-305,-355,46],[-276,-386,15],[185,-164,23],[91,82,12],[-59,-102,12],
    [-108,65,19],[-125,112,21],[46,-147,18],[144,83,18],[121,-51,19]])s+=impact(...c);
  s+=box(0,50,1100,1200,'url(#paper)',0,'none');
  for(let i=-500;i<=500;i+=100)s+=path(`M${i} -530v1150M-520 ${i}h1040`,ink,1,'none','opacity=".13"');
  return s;
}

function existing(){
  let s='';
  // The two harvesting strips and the separation plant are west of the crater.
  for(const [x,z,h] of [[-396,-162,112],[-262,-28,80]]){
    s+=box(x,z,81,h+54,'url(#furrows)',5,'none');
    s+=at(x,z,-2,box(3,4,19,43,'#827b6a')+box(0,0,16,42,gold,4)+
      box(0,0,24,17,milk,4)+box(0,-7,14,9,sea,1)+box(0,20,23,5,ink));
  }
  s+=road('M-397 -106Q-344 -53 -269 -33L-144 -22L-132 15L-73 16');
  s+=drum(-128,0,10)+hall(-118,20,26,13,sea)+box(-114,-6,9,18,milk,2);
  // Ferry and gantry, solar rows, torus and radiator bank.
  s+=dot(-103,-91,28,'#b9aa92',milk,2)+dot(-103,-91,21,'none',gold,2);
  s+=at(-103,-91,30,repeat(4,i=>at(0,0,i*90,box(0,10,7,9,milk,3)))+
    drum(0,0,9)+box(17,0,6,24,red,1));
  s+=tube('M-106 -109L-99 -131L-83 -140')+drum(-99,-131,10,sea);
  for(const z of [-128,-137,-146])s+=box(-8,z,23,6,'#396281',0);
  s+=dot(83,-96,22,'#bbad93',milk,2)+dot(83,-96,15,milk)+dot(83,-96,10,red)+dot(83,-96,5,ink);
  s+=at(83,-96,38,repeat(5,i=>box(25,i*6-12,11,4,sea)));
  s+=tube('M118 -9V4L122 19')+dome(118,4,10)+drum(122,19,6);
  s+=tube('M-55 118L-46 124L-34 134M-16 132L1 118L14 120')+
    drum(-55,118,6)+drum(-46,124,9)+drum(1,118,9,sea)+drum(14,120,6);
  // The familiar little walk, including both mouths of the railway.
  s+=dot(0,0,77,'#c7b59d','#978373',3)+dot(0,0,70,'#e5d6b7',milk,3);
  s+=path('M-14 -59C-76 -53 -72 48 -12 54S66 29 60 -10', '#ae9f89',6);
  s+=tube('M-8 -41L-8 0L32 -17M-25 6L-8 0L0 21M-8 0L-8 -13');
  s+=hall(0,21,30,20,red)+drum(-8,0,9,gold)+dome(...garden,21)+drum(...tower,15,sea);
  s+=box(-18,6,8,35,milk,3);
  for(const z of [-136,-100,100,136])s+=box(-25,z,16,13,'#c0ab8c',2);
  return s;
}

// A court has four five-storey wings, a winter garden and covered ways
// to the neighbours. Vary the roof stripes to give each street its colour.
function court(x,z,c,recent){
  const wing=hall(0,-27,48,15,c)+repeat(4,i=>box(i*8-12,-27,1,7,milk,0,'none'));
  const plot=recent?'<rect class="new" x="-38" y="-38" width="76" height="76" rx="14" fill="none"/>':'';
  return at(x,z,0,plot+'<g class="court '+(recent?'late':'old')+'">'+
    box(2,2,68,68,'#b2a288',15,'none')+box(0,0,58,58,'#ecd9a7',12,ink,2)+
    tube('M-28 0H28M0 -28V28')+repeat(4,i=>at(0,0,90*i,wing))+dome(0,0,13)+'</g>');
}

// Two remnants of crater wall separate the streets in the view from
// Artemis. The outer contours follow the feet of the 3D spurs.
function spur(x,z,side){
  return at(x,z,0,repeat(6,i=>{
    const d='M'+Array.from({length:48},(_,j)=>{
      const a=j*Math.PI/24,r=1+.09*Math.sin(5*a+side)+.04*Math.cos(8*a);
      return [Math.round(side*((73-10*i)*r*Math.cos(a)+i*2)),Math.round((36-5*i)*r*Math.sin(a)-i)];
    }).join('L')+'Z';
    return path(d,'#918271',1.5,'#c4b099','opacity=".65"');
  }));
}
function south(){
  // Clear the ends of the longer streets and loop behind the nursery.
  let s=spur(-132,172,-1)+spur(91,164,1);
  s+=road('M-132 15Q-178 100 -229 134H-412Q-450 134 -450 172V424Q-450 461 -412 461H-192Q-154 461 -154 499V553Q-154 591 -116 591H66Q104 591 104 553V499Q104 461 142 461H362Q400 461 400 424V257');
  // Keep the 24 court centres and cross-links in step with src/35-south-ridge.js.
  for(const side of [-1,1]){
    let last=[-25,342],pipes='',blocks='';
    for(let i=0;i<4;i++){
      const x=-25+side*(64+i*84+(i?51:0)),z=[342,326,314,298][i];
      const end=[2,0,1,1][i],street=j=>z+j*84+(j===2?18:0);
      const offset=i===1?84:0;
      pipes+=tube(`M${last[0]} ${last[1]-offset}L${x} ${z-offset}`);
      pipes+=tube('M'+x+' '+street(-1)+'V'+street(end));
      for(let j=-1;j<=end;j++)blocks+=court(x,street(j),[red,gold,sea,red][i],i>=2);
      last=[x,z];
    }
    s+=pipes+blocks;
  }
  // The school and the nursery halt are proposals on the drawing.
  s+=tube('M-43 288L-25 258H6M-25 342H-48M-25 528H-9V470');
  s+=drum(-25,342,24,red)+dome(-25,342,10)+drum(-43,288,11,gold);
  s+=repeat(3,i=>dome(-9,470+i*29,12));
  return '<g id="south-ridge">'+s+'</g>';
}
function central(){
  let s=road('M-132 15Q-196 -35 -196 -169Q-196 -223 -243 -258V-398');
  s+=tube('M-25 -345V-419M-25 -345V-261M-205 -318L-120 -345H70L155 -318M-66 -308H16M-69 -381H19');
  for(const side of [-1,1]){
    for(let i=0;i<2;i++){
      const x=-25+side*(95+i*85),z=-345+i*27;
      s+=tube(`M${x} ${z-84}v168`);
      for(let j=-1;j<2;j++)s+=court(x,z+j*84,i?gold:sea,i===1&&j!==0);
    }
  }
  // Civic buildings either side of a covered avenue and its market.
  s+=hall(-25,-345,106,38,red)+dome(-25,-410,34)+drum(-25,-274,32,gold);
  for(const side of [-1,1])s+=hall(-25+side*41,-308,25,40,sea)+drum(-25+side*44,-381,13);
  return s;
}
function works(){
  let s=road('M400 257L481 148V-248H240Q200 -248 200 -318H191M481 126H250Q191 126 123 20');
  s+=tube('M263 -191H433V-66M263 -191V-15H450M351 -191V-15');
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)s+=court(263+i*88,-191+j*85,sea,j===0);
  for(let j=0;j<3;j++){
    const z=-198+66*j;
    s+=hall(433,z,59,j===2?38:48,gold)+repeat(5,i=>box(433,z+i*7-14,51,4,milk,1,ink,1));
  }
  s+=drum(430,-210,8)+drum(430,-189,8);
  s+=box(397,-124,7,94,gold,1)+box(397,-138,8,13,red,1);
  for(const x of [257,305,402,450]){
    s+=box(x+4,15,39,113,'#918370',5,'none')+box(x,11,39,113,milk,5)+
       repeat(8,i=>box(x,i*13-34,30,7,i%3?sea:gold,2));
  }
  s+=hall(355,-15,50,31,red)+repeat(3,i=>drum(263+33*i,93,13,gold));
  s+=tube('M450 62V88')+repeat(4,i=>dot(450,97+i*9,3,milk));
  return s;
}
$('drawing').innerHTML=terrain()+central()+south()+works()+existing();

// Routes follow the departures board. The curve to the apron turns back
// on itself after clearing the north portal. The nursery is a future call.
const stops=[
  {id:'base',name:'Vaporum Base',label:[-241,109,282],point:station,detail:[0,0,320],
   growth:'Imagine arriving here in 1998 and coming back today. There are 9,000 more people to find room for. The gold outlines show one way to fit them in, building outwards along streets already served by the railway.',
   stat:'20,000 residents · 40 garden courts',
   story:'This little crater is where you change trains. Most of the people you pass in Arrivals are on their way home to one of the long streets of gardens beyond the southern rim.',
   caption:'Inside the crater, find the green dome of the glasshouse and the round roof of Artemis. Each of the little squares across the city houses about 500 people in four wings around a garden.',
   rail:'The indicator in the gallery gives the whole city away. Four destinations, all from Platform 02. After the East Works local leaves, a northbound gas train slips through before the pattern repeats.',
   view:'Start at the gold dot on the lounge roof. The fan marks the width of the glasshouse on plan. The height of the ridges and roofs will decide what you can actually see. Follow the other lines round the windows to find the town.'},
  {id:'south',name:'South Ridge',label:[-310,525,248],point:[-25,342],detail:[-25,357,910],
   growth:'In 1998 there were twelve courts here. Two more streets on each side have doubled the population in two years. Look for the saplings in the newest gardens.',
   stat:'12,000 residents · 24 courts',
   story:'Meet me under the station clock. We can walk along the covered street, past the school, and choose a lemon tree at the nursery. From Monday the first local will take the gardeners right to the door.',
   caption:'Eight courts step up behind the round station. Follow the covered bridges to find eight more on each side. The three little glasshouses at the end of the line belong to the nursery.',
   depart:2,route:'M-25 6V342',
   rail:'The line runs straight on from the southern tunnel. The short dotted extension would bring the first train of the morning to the nursery, just beyond the last flats.',
   view:'Look south over Arrivals. Find the red band on the round station, then follow the garden roofs past the sunlit crags on the left and the long ridge in shadow on the right.'},
  {id:'central',name:'Mare Central',label:[-25,-486,250],point:[-25,-345],detail:[-25,-351,370],
   growth:'The four newest courts occupy the corners, furthest from the market. The original civic buildings still stand on the same axis as the station.',
   stat:'6,000 residents · 12 courts',
   story:'The last few stalls are still open in the covered market when the offices empty. It’s a short walk home, unless you stop at the library on the way.',
   caption:'Follow the covered avenue from the round library to the vaulted market, past the two office towers. The eastern streets of flats step down into a hollow.',
   depart:0,route:'M-25 6V-345',
   rail:'Straight through the north tunnel, past the turn for the ferry. The platforms sit beneath a covered avenue so you can cross town without going outside.',
   view:'Look over the solar field for two red lights flashing in turn. Between the towers, the turquoise market roof rises behind the gold rim of the library.'},
  {id:'east',name:'East Works',label:[306,-287,232],point:[355,-15],detail:[350,-66,425],
   growth:'As work on South Ridge gathers pace, the works take on a second shift. Two more courts go up behind the first pair.',
   stat:'2,000 residents · 4 courts',
   story:'Here they make the next street. A whole section of promenade comes out of the assembly hall with its windows fitted, ready for the trip round to South Ridge.',
   caption:'Long roof lights pick out the assembly halls. Shift workers live across the line from the foundry. The helium separation plant stays on the other side of town, beside the harvesting strips.',
   depart:7,route:'M-25 6V146Q-25 169 -2 169H253Q355 169 355 67V-15',
   rail:'Take the southbound local. It swings east beneath the sunlit spur, runs along the foot of the terraces and turns north into the works.',
   view:'Look between the glasshouse and the fusion plant. Two striped hoppers and a yellow gantry clear the ridge. Follow the row of curved roofs behind the garden crane.'},
  {id:'apron',name:'Shuttle Apron',label:[-374,-276,268],point:[-83,-140],detail:[-87,-129,240],
   growth:'Two fifty-seat ships a week could barely keep up with the new residents alone. Imagine the departure boards filling up before the first holidaymaker even sets foot here.',
   stat:'Ferries to Clarke Station and lunar ports',
   story:'On the way to catch the ferry the train turns back towards the crater. Look out of the right-hand window as you arrive and you’ll see your ship waiting by the gantry.',
   caption:'The ferry already stands here. Try a small terminal behind the gantry with a short enclosed walk to the ship. Keep the land beyond it clear.',
   depart:5,route:'M-25 6V-164C-25 -201 -83 -201 -83 -164V-140',
   rail:'A tight return curve puts the platform behind the gantry. The train can reverse here. Long journeys still begin with a flight.',
   view:'Keep the ferry clear against the sky. From the middle of the lounge you’re looking past the gantry towards open country. The terminus can stay low.'},
  {id:'west',name:'West plain',label:[-387,26,220],point:[-262,-28],detail:[-259,-89,495],
   growth:'Keep the streets off this part of the plain. The next strip of ground to be harvested is worth more to the city than a row of houses out here.',
   stat:'Two harvesting strips · Separation plant',
   story:'Leave the western horizon open. From your seat in the lounge you can watch the harvesters turn at the ends of their strips and follow the tanker back to the works.',
   caption:'The strips and the separation plant are already here. A service road would take supplies round the crater without threading the town through the harvesting ground.',
   rail:'There’s no passenger stop out here. The collection tanker runs between the two harvesters and the separation plant. The gas train passes through Vaporum Base heading north.',
   view:'A quarter turn from the crowded southern window, the moving dust and the little points of light have the plain to themselves.'}
];
const routes=stops.filter(s=>s.route);
const north=s=>s.depart===0||s.depart===5;
function railway(selected,layer){
  const focus=layer==='rail'&&selected.route;
  const lines=focus?routes.filter(s=>s!==selected).concat(selected):routes;
  let art='';
  for(const s of lines){
    const c=north(s)?sea:red;
    const w=layer==='rail'?13:8;
    art+=path(s.route,milk,w+5)+path(s.route,focus&&s!==selected?'#9e8d76':c,w);
  }
  // Mark the tunnel under the eastern spur and the proposed nursery branch.
  const tunnel=focus&&selected.id!=='east'?'#9e8d76':red;
  art+=path('M7 169H175','#dbc9ab',layer==='rail'?18:13)+
    path('M7 169H175',tunnel,6,'none','stroke-dasharray="9 6"')+
    path('M7 157v24M175 157v24',ink,4);
  art+=path('M-25 355V528',focus&&selected.id!=='south'?'#9e8d76':red,6,'none','stroke-dasharray="9 7"');
  for(const s of [stops[0],...routes]){
    const r=layer==='rail'?15:11;
    art+=dot(...s.point,r,s===selected||s===stops[0]?gold:milk,ink,5);
  }
  return art;
}
function direction([x,z]){
  const dx=x-tower[0],dz=z-tower[1];
  return {bearing:(Math.atan2(dx,-dz)*180/Math.PI+360)%360,range:Math.hypot(dx,dz)};
}
function windows(selected){
  const {bearing,range}=direction(garden),half=Math.asin(21/range)*180/Math.PI;
  const edge=a=>[tower[0]+Math.sin(a*Math.PI/180)*1000,tower[1]-Math.cos(a*Math.PI/180)*1000];
  let art=path(`M${tower}L${edge(bearing-half)}L${edge(bearing+half)}Z`,ink,2,'#ee9d20','opacity=".45"');
  for(const s of selected===stops[0]?stops.slice(1):[selected]){
    const d=`M${tower}L${s.point}`;
    art+=path(d,milk,11)+path(d,ink,6,'none','stroke-dasharray="14 5"')+dot(...s.point,11,red,ink,3);
  }
  return art+dot(...tower,14,gold,ink,4);
}
function pin(s){
  const [x,z,w]=s.label;
  const [px,pz]=s.point;
  const tx=Math.max(x-w*.4,Math.min(x+w*.4,px));
  const leader={apron:'M-330 -276L-288 -169L-83 -140',east:'M306 -287V-58L355 -15',
    central:'M-25 -486V-446',south:'M-194 525L-154 425L-46 357'}[s.id]||`M${tx} ${z}L${px} ${pz}`;
  return `<g class="pin" id="pin-${s.id}" role="button" aria-label="${s.name}" tabindex="0">
    ${path(leader,ink,4)}
    ${box(x,z,w,59,milk,10)}<text x="${x}" y="${z+12}">${s.name}</text>
    <rect x="${x-w/2}" y="${z-55}" width="${w}" height="110" style="fill:transparent;stroke:none"/>
  </g>`;
}
$('pins').innerHTML=stops.map(pin).join('');
for(const s of stops){
  const button=$('pin-'+s.id);
  button.onclick=()=>go(s.id);
  button.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();button.onclick()}
  };
}
$('targets').onclick=e=>go(e.target.dataset.stop);
const buttons=Array.from(document.querySelectorAll('[data-layer]'));
let current,layer;
function go(id,mode=layer){
  location.hash=id+(mode==='city'?'':'/'+mode);
}
buttons.forEach(b=>b.onclick=()=>go(current.id,b.dataset.layer));
function step(n){go(stops[(stops.indexOf(current)+n+stops.length)%stops.length].id)}
$('prev').onclick=()=>step(-1);
$('next').onclick=()=>step(1);
function show(){
  const [id,mode]=location.hash.slice(1).split('/');
  current=stops.find(s=>s.id===id)||stops[0];
  layer=buttons.some(b=>b.dataset.layer===mode)?mode:'city';
  for(const b of buttons)b.setAttribute('aria-pressed',b.dataset.layer===layer);
  for(const s of stops)$('pin-'+s.id).setAttribute('aria-pressed',s===current);
  const {name,stat,story,caption,detail,point,route,depart,rail,view}=current;
  const [x,z,w]=detail;
  $('lines').innerHTML=railway(current,layer);
  $('windows').innerHTML=layer==='artemis'?windows(current):'';
  $('detail').setAttribute('viewBox',[x-w/2,z-w*.29,w,w*.58].join(' '));
  $('count').textContent='Plate '+(stops.indexOf(current)+1)+' of '+stops.length;
  $('title').textContent=name;
  let info=stat,description=story,key=[[sea,'Northbound'],[red,'Southbound'],['#ad9b83','Service road']];
  $('drawing').classList.toggle('growth',layer==='growth');
  if(layer==='growth'){
    info='1998 to 2000 · 11,000 to 20,000';
    description=current.growth;
    key=[['#ae9b7e','22 earlier courts'],[gold,'18 new courts']];
  }
  if(layer==='artemis'){
    const {bearing,range}=direction(point);
    info=current===stops[0]?'Sightlines from the lounge centre':
      Math.round(bearing)+'° clockwise from north · '+Math.round(range)+' m';
    description=view;
    key=[[ink,'Sightline'],['#edae45','Glasshouse sector']];
  }
  if(layer==='rail'){
    info=route?'Platform 02 · '+(north(current)?'North':'South')+' · 08:4'+depart:
      current===stops[0]?'Platform 02 · Every ten minutes':'Gas freight · 08:48:15 northbound';
    description=rail;
    if(route)key=[[north(current)?sea:red,'Selected line'],['#9e8d76','Other lines']];
  }
  $('legend').innerHTML=key.map(([c,text])=>`<span><b style="--colour:${c}"></b>${text}</span>`).join('');
  $('stat').textContent=info;
  $('story').textContent=description;
  $('caption').textContent=caption;
  $('ridge').hidden=current.id!=='south';
}
window.addEventListener('hashchange',show);
show();
