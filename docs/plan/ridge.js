// North is up. Ten drawing units per metre on both floors.
// Origin at the station axis (−25, 342), ground level 8.5 m above the crater.
const stops=[
  ['clock','Under the clock',-46,-65,0,-65,
    '“Meet me under the clock.” There’s a face towards each of the two streets, one for the stairs and one for the lemon grove.',
    'A brass clock hangs over a circle of blue tiles, 6½ m off the main crossing. Leave the centre free so a group can gather beneath it.'],
  ['steps','Up from the train',123,-130,81,-93,
    'Come up the last flight and the clock is on your right. Straight ahead, through the lemon leaves, you can see the lights in the flats.',
    'Two flights of sixteen steps climb 4.8 m from the platform. A lift alongside gives a level way out with a pushchair, a suitcase or a potted tree.'],
  ['homes','Flats to let',-179,-57,-132,-98,
    'Two bedrooms, Earth-facing windows, five minutes from the station. Someone has crossed out the rent on the card and written a slightly larger number.',
    'A curved estate agent’s window on the way home. Model just the shallow display behind the glass. Leave space to stand and read the cards.'],
  ['lemons','The lemon trees',-86,102,-57,143,
    'The nursery lent the station three lemon trees for opening day. Nobody has ever asked for them back.',
    'Two groups of seats face one another under the trees. The nearest is about 18 m from the clock, beyond ordinary voice range. A quieter place to sit and talk.'],
  ['school','On the way to school',154,57,161,111,
    'Every term the school takes over a stretch of wall. This term’s subject is “My journey to school”. Half the class appear to come by rocket.',
    'Hang the pictures at a child’s eye level. Set a hopscotch game into the paving nearby, clear of the main crossing.'],
  ['street','The covered street',-245,68,-222,0,
    'Follow the stripe home. A delivery trolley has been left outside the doors, with a neat line of empty milk bottles in its rack.',
    'Two 6 m tubes serve the garden courts. Keep a 4 m crossing clear through the square. For the first walk the doors at each end stay shut, with a view beyond.'],
  ['train','From Vaporum Base',-68,-93,0,-58,
    'The two-car local pulls in from the north, just under a minute after leaving Platform 02. The clock is one floor up.',
    'The line runs north to south beneath the square. Allow for the future nursery stop beyond the station. The track is in vacuum.'],
  ['sleeves','Across the sill',96,60,27,40,
    'The yellow rings on the platform mate with the two doors of the train. Wait for the green lamp before crossing.',
    'Put the pressure sleeves 8 m apart to match the local. Both open onto the same enclosed platform east of the line.'],
  ['landing','The way up',134,-125,80,-105,
    'You can just catch the smell of lemons as you reach the stairs. The lift beside them has room for a bicycle.',
    'Come off either car and turn left. The lower flight starts on the track side. Both stairs and lift emerge in the north-east quarter of the square.']
];
const railStart=6;
const outline='stroke="#19394b" stroke-width="2.4"';
const box=(x,y,w,h,c,r=3)=>rect(x,y,w,h,c,r,outline);
const label=(x,y,t,size=18,c=dark)=>text(x,y,t,size,'middle','fill="'+c+'"');
function clockFace(){
  return dot(2,3,21,'#674b4380')+dot(0,0,21,gold,outline)+dot(0,0,17,white,outline)+
    seq(12,i=>at(0,0,rect(-.9,-15,1.8,i%3?2.5:4,ink),i*30))+
    path('M-8 -5L0 0L10 -7','none',ink,2.4)+dot(0,0,2,red);
}
function lemon(x,y,r){
  return at(x,y,dot(4,5,r,'#71441c45')+dot(0,0,r*.76,'#366548',outline)+
    seq(9,i=>at(0,0,dot(0,-r*.55,r*.45,i%2?'#50844a':'#397353')+
      dot(-2,-r*.72,r*.22,'#95ae50')+(i%3?dot(4,-r*.52,3.8,'#ffdb3d'):''),40*i)));
}
function bench(x,z,a,colour=red){
  return at(x,z,box(-19,-5,38,10,white,4)+seq(4,i=>rect(-17+i*9,-3,8,6,colour,2)),a);
}
function people(x,z,a,c){
  return at(x,z,dot(1,1,3.3,'#49352255')+rect(-3.2,-1.7,6.4,3.6,c,1)+dot(0,0,1.6,ink),a);
}
function stair(){
  return box(44,-128,52,74,cream)+seq(2,j=>seq(16,i=>rect(46+j*25,-103+i*3,23,2.8,i%2?'#e7c194':'#d7a271',0,'stroke="#815d45" stroke-width=".6"')))+
    path('M57 -58V-114H82V-58M76 -67L82 -58L88 -67','none',ink,2)+
    box(108,-92,27,33,sea)+path('M116 -64V-85M112 -80L116 -85L120 -80M127 -85V-64M123 -69L127 -64L131 -69','none',cream,2);
}
function shell(){
  seed=1979;
  return seq(110,()=>dot(rand()*600-300,rand()*600-300,2+rand()**3*16,'url(#pit)'))+
    dot(6,7,241,'#786953')+dot(0,0,240,white,outline)+dot(0,0,234,red)+
    dot(0,0,228,'url(#tile)',outline)+
    seq(24,i=>at(0,0,box(-5,-233,10,13,cream,1),i*15))+
    at(-254,-240,path('M0 -16L-13 25L0 17L13 25Z',dark,dark,1)+path('M0 -9V14L8 20Z',cream,cream,1)+label(0,-23,'N',21))+
    rect(-275,253,101,10,dark)+rect(-225,255,49,6,cream)+label(-225,245,'10 m',20);
}
function square(){
  let s=shell();
  // North window over the approach, south window towards the nursery.
  for(const a of [0,180])s+=at(0,0,path('M-51 -228Q0 -240 51 -228','none',ink,12)+
    path('M-51 -228Q0 -240 51 -228','none','#8fcfc6',7),a);
  s+=label(0,-260,'Vaporum Base',20)+label(0,276,'Nursery',20);
  s+=rect(-300,-30,600,60,'#d7a75d')+rect(-300,-24,600,48,'#ffe6a4')+
    rect(-300,16,600,2.5,red)+rect(-300,20,600,2.5,gold);
  for(const x of [-238,238]){
    s+=box(x-8,-36,16,72,cream,3)+rect(x-4,-28,8,56,sea)+rect(x-5,-1,10,2,ink);
    for(const z of [-32,32])s+=line([[x,z],[Math.sign(x)*300,z]],ink,5);
  }
  s+=label(-146,11,'← West courts',19)+label(144,11,'East courts →',19);
  s+=stair()+label(90,-148,'Trains',18)+label(125,-42,'Lift',16);
  // A low arc of arched shop windows, seen from the walking side.
  s+=at(-128,-113,box(-53,-30,106,65,sea,12)+box(-48,-24,96,55,'#9ccdc0',8)+
    rect(-48,-24,96,27,sea,4)+label(0,-5,'Flats',19,cream)+
    seq(6,i=>box(-43+i*15,10,11,15,white,1)+rect(-41+i*15,12,7,5,i%2?red:gold)), -45);
  s+=dot(0,-65,32,sea,outline)+dot(0,-65,27,'#77b6ae')+at(0,-65,clockFace())+
    bench(-34,-179,0,sea)+bench(34,-179,0,sea)+lemon(0,-182,11);
  s+=label(0,-138,'Clock',19)+people(13,-38,130,red)+people(20,-41,20,sea);
  // Children's drawings on the long curved wall, hopscotch in the paving.
  s+=at(155,113,box(-53,-7,106,14,sea,5)+seq(7,i=>rect(-49+i*14,-5,12,9,[cream,gold,white][i%3],1)), -55);
  s+=at(94,83,seq(7,i=>seq(i%2+1,j=>box(-5-i%2*5+10*j,10*i,10,10,i%2?gold:'#f78048',1))),-15);
  s+=label(83,55,'School',18)+label(83,74,'pictures',18);
  s+=at(-143,104,box(-39,-17,78,34,white,15)+box(-35,-13,70,26,'#78944d',11)+
    seq(6,i=>dot(-26+10*i,i%2?3:-3,7,i%2?'#37674a':'#acc04d')),50);
  s+=label(-38,79,'Lemon grove',19);
  for(const sign of [-1,1]){
    s+=bench(27*sign,113,sign*26)+bench(27*sign,157,-sign*26,sea);
    s+=dot(27*sign,135,6,white,outline);
    s+=lemon(64*sign,139,23);
  }
  s+=lemon(0,177,22)+people(-18,137,19,red)+people(-17,130,92,sea);
  s+=label(0,211,'South window',16);
  return s;
}
function platformPlan(){
  let s=shell()+'<g clip-path="url(#inside)">'+dot(0,0,228,'url(#hatch)')+
    box(25,-130,142,250,'url(#tile)',12)+rect(29,-119,5,222,red)+rect(37,-119,3,222,gold)+
    stair()+label(103,7,'Platform',20)+label(112,91,'To square',17)+
    bench(154,-39,90)+bench(154,49,90)+
    label(-127,7,'Plant',20)+label(-127,29,'rooms',20)+'</g>';
  s+=rect(-26,-300,52,600,dark)+seq(60,i=>rect(-22,i*10-300,44,3,'#997c61'))+
    rect(-19,-300,3,600,'#ffb454')+rect(16,-300,3,600,'#ffb454');
  for(const z of [-40,40]){
    s+=box(-17,z-39,34,78,cream,9)+box(-13,z-26,26,52,sea,4)+rect(-5,z-22,10,44,sand,3)+
      box(17,z-10,15,20,gold)+rect(17,z-5,16,10,white);
  }
  return s+label(-105,-253,'From Base ↓',19)+label(130,254,'↓ Nursery',19)+
    label(130,276,'Proposed',16)+people(46,45,56,red)+people(61,-44,7,sea);
}
function route(lower){
  const d=lower?'M18 40H57V-49M18 -40H57':'M82 -53Q82 -14 40 -14H-217';
  const arrow=lower?'M50 -39L57 -49L64 -39':'M-205 -21L-217 -14L-205 -7';
  return path(d,'none',white,9)+path(d,'none',dark,5,'stroke-dasharray="9 5"')+
    path(arrow,'none',dark,5);
}
// Illustrative cross-section through the track, projecting the clock,
// seats and trees onto the same plane. The deck is 6 m above the dust.
function section(){
  let s=rect(0,0,560,302,dark)+rect(0,270,560,32,'#c4ae8d')+
    path('M40 270V90Q280 -25 520 90V270Z',cream,ink,3)+
    path('M50 210V95Q280 -11 510 95V210Z','#ebbf78',ink,2)+
    rect(50,90,460,40,'#448889')+seq(12,i=>rect(51+i*38.3,92,4,36,cream))+
    rect(37,131,486,19,red)+rect(200,20,160,20,sea,6)+
    path('M200 37H360L406 209H154Z','#ffedb3','none',0,'opacity=".58"')+
    rect(36,210,488,6,dark)+box(184,216,226,54,'#dfa457')+
    rect(253,216,54,54,dark)+box(262,230,36,33,cream,10)+
    rect(266,234,28,12,sea,4)+rect(262,248,36,5,red)+
    dot(270,265,4,dark)+dot(290,265,4,dark)+rect(298,238,10,21,gold)+
    rect(308,258,101,12,sea)+label(355,247,'Platform',20)+
    line([[280,39],[280,121]],dark,4)+at(280,124,clockFace())+
    label(280,175,'Square',23)+label(280,293,'48 m',21)+
    path('M40 278V287H237M323 287H520V278','none',ink,2);
  for(const x of [100,457]){
    s+=rect(x-3,173,6,36,'#88512b')+lemon(x,167,23)+box(x-15,200,30,9,red);
  }
  for(const x of [174,274,284,383]){
    s+=dot(x,195,2.4,ink)+rect(x-2.8,197,5.6,8,x%3?sea:red,2)+rect(x-2,205,4,5,ink);
  }
  return s;
}
$('#cut').innerHTML=section();
let current;
function choose(i){
  const id=stops[(i+stops.length)%stops.length][0];
  if(location.hash!=='#'+id)location.hash=id;
}
function show(){
  const i=Math.max(0,stops.findIndex(s=>s[0]===location.hash.slice(1)));
  const rail=i>=railStart;
  if(current===undefined || rail!==(current>=railStart)){
    $('#drawing').innerHTML=rail?platformPlan():square();
    $('#trail').innerHTML=route(rail);
  }
  current=i;
  const [,title,,,,,story,caption]=stops[i];
  $('#count').textContent=(i+1)+' / '+stops.length+' · '+(rail?'Platform':'Square');
  $('#title').textContent=title;
  $('#story').textContent=story;
  $('#caption').textContent=caption;
  for(const b of document.querySelectorAll('[data-floor]'))
    b.setAttribute('aria-pressed',b.dataset.floor===(rail?'rail':'square'));
  for(const b of document.querySelectorAll('[data-index]')){
    const j=Number(b.dataset.index);
    b.setAttribute('aria-pressed',j===i);
    if(b.classList.contains('pin'))b.style.display=rail===(j>=railStart)?'':'none';
  }
}
$('#pins').innerHTML=stops.map(([id,title,x,z,a,b],i)=>
  '<g class="pin" data-index="'+i+'" role="button" aria-label="'+title+'" tabindex="0">'+
  line([[x,z],[a,b]],dark,2)+dot(x,z,19,cream,'class="badge"')+label(x,z+8,i+1,23)+
  dot(x,z,32,'transparent')+'</g>').join('');
$('#key').innerHTML=stops.map(([id,title],i)=>
  '<button data-index="'+i+'"><b>'+(i+1)+'</b>'+title+'</button>').join('');
for(const b of document.querySelectorAll('[data-index]')){
  b.onclick=()=>{
    choose(Number(b.dataset.index));
    if(b.closest('#key'))map.scrollIntoView({block:'nearest'});
  };
  if(b.classList.contains('pin'))b.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}
  };
}
$('#prev').onclick=()=>choose(current-1);
$('#next').onclick=()=>choose(current+1);
$('[data-floor=square]').onclick=()=>choose(0);
$('[data-floor=rail]').onclick=()=>choose(railStart);
$('#route').onclick=()=>$('#route').setAttribute('aria-pressed',map.classList.toggle('show-route'));
window.addEventListener('hashchange',show);
show();
