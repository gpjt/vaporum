// North is up. Figures are keyed to the existing South Ridge geometry.
// Cedar, Mimosa and the numbering are proposals. Section heights are
// metres above the visitor crater floor, as in src/35-south-ridge.js.
const station=[-25,342,14.5],cedar=[-89,342,19.1],mimosa=[-89,426,26.1];
const stops=[
  ['west','West doors','street',340,48,333,135,
    '“Out through the west doors and take the second left. If you get as far as the school you’ve gone too far.”',
    'Start under the clock. The station touches the base of the first court, so the first 40 metres run beneath the flats. Follow the green stripe past the milk trolley.'],
  ['cedar','First left','street',303,206,265,165,
    'Leave the first turning to the families going home to Cedar. The notice by the lift asks whoever borrowed the sack trolley to please bring it back.',
    'A short side hall leads to Cedar’s stairs and lift. Straight ahead there’s a little daylight at the far end of the street.'],
  ['turn','Second left','street',110,91,185,135,
    'Here’s the same red OPEN HOUSE board as the one in the letting agent’s window. Turn left and start climbing.',
    'The street turns south beneath Cedar’s garden. Four flights and a lift alongside bring you up 11.6 m to Mimosa’s level. The school route continues west.'],
  ['bridge','The bridge','street',255,283,185,288,
    'For a few steps the walls fall away. You can see the empty ground between the rows of flats, and beyond it the dark sky.',
    'The two rounded wings are 14 m apart. Glaze both sides of the link. At the far end you can see straight through the north wing into the garden.'],
  ['garden','Winter garden','court',225,205,272,278,
    'The residents have planted a mimosa. There’s a little trestle table underneath it with a row of cuttings in jam jars. A pencilled sign says “Help yourself”.',
    'The 26 m drum already rises above the roofs. A clear path runs through the middle. The two benches and the cuttings table sit off to the sides.'],
  ['lift','South landing','court',89,428,169,485,
    'Look for the row of pushchairs by the lift. One has a knitted octopus tied to the handle. Take the stairs to the top floor.',
    'Use the rounded west end of the south wing for the stair and lift. The other three wings stay closed for this first walk.'],
  ['door','The open door','home',460,36,413,148,
    'Four doors along, someone has propped the door open with a big tin of paint. “Come in and have a look round.”',
    'Flat 24 is on the outside of the top floor. The front doors are all alike, though the plants on the landings are beginning to give the neighbours away.'],
  ['earth','Earth at home','home',527,344,375,430,
    'Can you see Earth from the settee? Only if you remember to look up. There’s a much better view from here than there is standing at the window.',
    'Try two roof lights just inside the south eaves, clear of the red roof band. The ordinary windows still look out over South Ridge. The room layout can wait.']
];
const outline='stroke="#19394b" stroke-width="2.3"';
const box=(x,y,w,h,c,r=3)=>rect(x,y,w,h,c,r,outline);
const disc=(x,y,r,c)=>dot(x,y,r,c,outline);
const label=(x,y,t,size=18,c=dark)=>text(x,y,t,size,'middle','fill="'+c+'"');
const glass='#86c8c0',brick='#b5321a',grass='#aac574',shade='#59433444';
function site(){
  seed=1979;
  return seq(180,()=>dot(600*rand(),600*rand(),rand()**3*12+1,'url(#pit)'));
}
function north(x,y){
  return at(x,y,path('M0 -16L-13 25L0 17L13 25Z',dark,dark,1)+path('M0 -9V14L8 20Z',cream,cream,1)+label(0,-24,'N',20));
}
function scale(x,y,w,t){
  return at(x,y,box(0,0,w,9,dark,0)+rect(w/2,1.5,w/2-2,6,white)+label(w/2,-7,t,18));
}
function flower(x,y,r,colour=gold){
  return at(x,y,dot(3,4,r,shade)+dot(0,0,r*.88,'#366548')+
    seq(9,i=>at(0,0,dot(0,-r*.55,r*.42,i%2?'#60864b':'#438064')+
    dot(-r*.22,-r*.68,r*.21,colour)+dot(r*.11,-r*.75,r*.15,'#fada72'),40*i)));
}
function trail(d){
  return path(d,'none',white,10)+path(d,'none',brick,5,'stroke-dasharray="9 5" marker-end="url(#arrow)"');
}
function clock(x,y){
  return at(x,y,disc(0,0,20,gold)+disc(0,0,16,white)+
    seq(12,i=>at(0,0,rect(-1,-14,2,i%3?2:4,ink),i*30))+
    path('M-8 -4L0 0L10 -7','none',ink,2.4)+dot(0,0,2,red));
}
// Both drawings use the existing 48 × 15 m wings on 27.5 m centres.
// Change scale between the street map and the court plan.
function block(x,y,k,detail){
  const w=48*k,h=15*k,r=h/2,d=27.5*k;
  const windows=seq(12,i=>rect((i-6)*2.65*k,-r+2,2.3*k,k*.66,dark));
  const wing=box(-w/2,-r,w,h,white,r)+windows+at(0,0,windows,180)+
    (detail?rect(-16*k,-2.3*k,32*k,4.6*k,'#ebc8a0',2)+
      seq(9,i=>line([[(i-4)*3.95*k,-r+k],[(i-4)*3.95*k,-2.3*k]],'#b9865c',1.2)+
        line([[(i-4)*3.95*k,r-k],[(i-4)*3.95*k,2.3*k]],'#b9865c',1.2)):
      rect(-16*k,-2.3*k,32*k,4.6*k,red,2));
  return at(x,y,rect(-40*k+4,-40*k+7,80*k,80*k,shade,14)+
    box(-40*k,-40*k,80*k,80*k,'url(#hatch)',14)+
    seq(4,i=>at(0,0,box(-2.5*k,-21*k,5*k,11*k,cream)+at(0,-d,wing),i*90))+
    disc(0,0,13*k,detail?'url(#tile)':glass)+
    (detail?'':seq(12,i=>at(0,0,line([[0,0],[0,13*k]],'#468581',1.7),30*i))+disc(0,0,3*k,red)));
}
function streetPlan(){
  const k=3.65, x=185,y=135, far=y+(mimosa[1]-cedar[1])*k, sx=x+(station[0]-cedar[0])*k;
  const r=24*k;
  let s=site()+block(x,y,k,false)+block(x,far,k,false)+
    at(sx,y,dot(4,6,r,shade)+disc(0,0,r,white)+dot(0,0,r-4,red)+
    disc(0,0,r-9,'url(#tile)')+seq(24,i=>at(0,0,rect(-2,-r+7,4,8,dark),i*15))+
    box(-78,-10,156,20,'#ffd688')+clock(0,-34)+flower(-24,43,13)+flower(24,43,13)+flower(0,60,14));
  // Cut away the ground over the street. The branch at −67 is the
  // first turning on the left. The through route runs to −89.
  s+=box(49,123,292,24,sea,4)+rect(52,127,287,16,'#aff0d4')+
    box(253,143,24,42,cream)+box(245,176,40,22,white)+seq(6,i=>rect(248+i*3,179,2,16,sand))+rect(268,179,14,16,sea)+
    box(174,142,22,253,cream)+rect(178,143,14,251,'#fff6ca')+
    box(170,186,30,73,'#ffd890')+seq(16,i=>line([[172,190+i*4.2],[198,190+i*4.2]],'#965525',1.4))+
    box(175,263,20,51,glass)+seq(5,i=>rect(176,266+i*10,18,3,white))+
    flower(x,far,32)+label(98,141,'← School',16)+label(185,40,'CEDAR',16,white)+
    label(185,far+106,'MIMOSA',16,white)+label(432,261,'Station Square',23)+
    north(553,68)+scale(492,562,20*k,'20 m');
  // The card in the station window, including the handwritten change.
  s+=at(363,301,rect(5,6,211,196,shade)+box(0,0,211,196,white)+
    rect(0,0,211,39,red)+label(105,27,'MIMOSA • 24',22,white)+
    label(105,67,'Two bedrooms',20)+label(105,90,'Earth-facing windows',17)+
    label(105,110,'Station 5 min on foot',17)+label(105,150,'325 Cr / month',19)+
    line([[34,151],[71,136]],brick,2)+at(47,131,label(0,0,'340',16,brick),-9)+
    rect(0,158,211,38,red)+label(105,184,'OPEN HOUSE',21,white),-3);
  return [s,trail('M420 135H185V388')];
}
function stair(x,y){
  return at(x,y,box(-17,-34,34,68,cream)+
    seq(2,j=>seq(10,i=>rect(-15+j*16,-21+i*5,14,4.4,i%2?'#e1ac74':'#d18b52')))+
    path('M-8 17V-28H8V17M3 9L8 17L13 9','none',dark,2));
}
function bench(x,y,a){
  return at(x,y,box(-17,-5,34,10,white,4)+seq(4,i=>rect(-15+i*8,-3,6,6,red,2)),a);
}
function landing(x,y){
  return at(x,y,stair(0,0)+box(21,-34,26,26,sea)+
    path('M28 -13V-29M24 -24L28 -29L32 -24M40 -29V-13M36 -18L40 -13L44 -18','none',white,2));
}
function courtPlan(){
  const k=6.8;
  let s=site()+block(300,300,k,true)+north(59,82)+scale(489,550,10*k,'10 m');
  s+=box(287,-6,26,225,'url(#tile)')+label(401,59,'From Cedar',18)+
    box(286,379,28,119,'url(#tile)')+box(152,479,297,16,cream)+
    landing(169,487)+box(142,435,35,19,glass)+
    seq(3,i=>at(147+12*i,444,dot(0,0,4,i===1?red:dark)))+
    seq(6,i=>box(213+36*i,476,10,5,sea,0)+box(213+36*i,493,10,5,red,0)+flower(230+36*i,472,5))+
    label(385,463,'South wing',18)+label(189,560,'Stairs &amp; lift',18);
  // A path through the glasshouse, with the seating clear of the route.
  s+=at(300,300,seq(12,i=>at(0,0,rect(-2,-90,4,8,dark),i*30))+
    path('M-20 -71Q-78 -68 -76 3Q-69 69 -22 66Q-55 27 -17 5Z',grass,'#567339',2)+
    path('M23 -71Q80 -52 76 9Q74 55 18 70Q53 36 24 6Z',grass,'#567339',2)+
    flower(-42,-20,32)+flower(-58,23,14,'#de8168')+flower(-42,39,12)+
    flower(45,-38,17)+flower(61,-3,13)+flower(53,21,18,'#de8168')+
    bench(25,-20,100)+bench(29,28,65)+box(-37,1,16,30,white)+
    seq(4,i=>flower(-31,5+i*7,4))+
    line([[-10,-87],[-10,87]],'#cf8443',1.8)+line([[10,-87],[10,87]],'#cf8443',1.8));
  s+=at(111,300,label(0,6,'West wing',19),-90)+at(489,300,label(0,6,'East wing',19),90)+
    label(210,121,'North wing',18)+label(214,397,'Cuttings',17)+
    path('M214 378L270 319','none',dark,1.3);
  return [s,trail('M300 10V487H208')];
}
// The fourth bay faces south. Its outside wall is the straight part of
// the capsule, before the end begins to curve. The plan below enlarges it.
const flatWidth=33/4,depth=6.4,roofHeight=3.4,eye=1.15;
const latitude=rad(13.2),longitude=rad(4.09); // src/35-mare.js
const south=Math.tan(latitude), west=Math.tan(longitude)/Math.cos(latitude);
const elevation=90-Math.atan(Math.hypot(south,west))*180/Math.PI;
const seat=[5.5,3.5]; // metres from the north-west corner of the flat
const pane=[seat[0]-west*(roofHeight-eye),seat[1]+south*(roofHeight-eye)];
function homePlan(){
  const k=11,f=48,x=102,y=258;
  let s=rect(0,0,600,600,'#ebdfc4')+
    label(300,32,'SOUTH WING   /   TOP FLOOR',18)+north(45,54)+
    box(36,65,48*k,15*k,white,7.5*k)+
    seq(2,j=>seq(12,i=>rect(125+i*29,68+j*153,24,6,sea)))+
    box(95,135,410,24,'url(#tile)')+landing(69,147);
  for(let i=0;i<4;i++){
    const u=118.5+i*flatWidth*k;
    for(const dir of [-1,1]){
      s+=box(u,dir===1?159:75,flatWidth*k,60,dir===1&&i===3?'#ffc644':'#efd4ab',0)+
        rect(u+16,dir===1?157:131,14,6,dir===1&&i===3?red:dark)+
        flower(u+9,dir===1?151:139,5+i%2);
    }
    s+=label(u+45,198,21+i,22);
  }
  s+=rect(483,156,15,7,dark)+label(508,194,'25',22)+
    path('M390 220L102 258M481 220L498 258','none',dark,1.5,'stroke-dasharray="4 5"')+
    box(x,y,flatWidth*f,depth*f,'url(#tile)',0)+
    rect(x+1,y+1,flatWidth*f-2,1.2*f,'#d7482336')+
    label(348,294,'Roof band above',17,brick)+
    rect(x+65,y-3,46,6,cream)+path('M167 258V304A46 46 0 0 0 213 258','none',ink,2)+
    dot(162,299,7,red,outline)+label(212,348,'Mimosa 24',26)+label(212,375,'Two bedrooms',17)+
    seq(4,i=>box(115+i*95,558,85,11,glass,1))+
    label(301,590,'South windows',18)+scale(14,558,48,'1 m');
  // Roof lights are drawn over the floor like a reflected ceiling plan.
  const px=x+pane[0]*f,py=y+pane[1]*f;
  for(const u of [px-177,px])
    s+=box(u-44,py-29,88,58,glass,6)+rect(u-37,py-22,74,44,'#b7e5d7',4)+rect(u-26,py-25,3,50,white);
  s+=label(181,503,'Roof lights',18)+
    at(x+seat[0]*f,y+seat[1]*f,
      box(-56,-10,112,56,red,14)+seq(3,i=>box(-51+i*34,-4,33,40,'#f19549',6))+
      box(-62,-6,14,51,red,6)+box(48,-6,14,51,red,6)+dot(0,0,9,ink))+
    rect(px-44,py-29,88,58,'#86c8c036',6,'stroke="#12656c" stroke-width="3" stroke-dasharray="6 3"')+
    line([[x+seat[0]*f,y+seat[1]*f],[px,py]],dark,3)+disc(px,py,5,white);
  return [s,trail('M127 147H413V175')+trail('M191 268V314')];
}
function routeSection(){
  let s=rect(0,173,540,37,'#a59581')+
    path('M0 173V121H210V100H258V72H540V173Z','url(#hatch)',ink,2)+
    box(0,125,155,33,white)+rect(3,132,147,19,sea)+
    path('M142 158L171 138H189L218 118H236L265 98H283L312 78H540V39H302L273 60H255L226 80H208L179 100H161L132 120Z',cream,ink,2)+
    box(318,39,107,39,glass)+seq(5,i=>rect(324+23*i,41,4,35,white))+
    rect(318,78,108,97,'#193e51')+rect(318,162,108,13,'#c7af91')+
    line([[15,154],[142,154],[171,134],[189,134],[218,114],[236,114],[265,94],[283,94],[312,74],[525,74]],red,4)+
    label(72,113,'West street',21,white)+label(76,197,'+14.5 m',21)+label(473,197,'+26.1 m',21)+
    label(370,28,'Bridge',21,white)+label(374,135,'14 m',20,cream);
  return s;
}
function courtSection(){
  let s=rect(0,174,540,36,'#aa9480')+box(57,66,97,108,cream)+box(386,66,97,108,cream);
  for(const x of [57,386]){
    s+=rect(x+27,58,42,8,red);
    for(let i=0;i<5;i++)s+=rect(x+6,72+21*i,85,12,i===0&&x===386?gold:dark,2);
  }
  s+=path('M183 174V99A87 72 0 0 1 357 99V174Z',glass,cream,4)+
    path('M183 99H357M236 99Q240 27 270 27Q300 27 304 99','none',sea,4)+
    box(249,21,42,9,red)+rect(145,151,250,22,white)+
    line([[263,168],[263,103]],'#85462a',9)+flower(263,97,44)+
    bench(320,162,0)+label(270,201,'26 m winter garden',21)+label(435,42,'Flat 24',21,white);
  return s;
}
function windowSection(){
  // True angle projected in the north–south section. Earth enlarged.
  const k=37,ox=96,deck=190,top=deck-k*roofHeight;
  const ex=ox+seat[1]*k,ey=deck-eye*k,lamp=ox+pane[1]*k;
  return path('M82 190V'+top+'H'+(ox+5.9*k)+'L343 110V190Z',cream,white,6)+
    rect(82,top-8,59,9,red)+box(lamp-23,top-5,46,12,glass)+
    box(337,110,10,57,glass)+box(ex-42,163,60,27,'#ed8544',8)+box(ex+1,143,18,47,red,6)+
    at(ex,0,path('M-57 190L-52 162H-23L-11 152','none',dark,12,'stroke-linejoin="round"'))+
    dot(ex,ey+1,8,dark)+
    line([[ex,ey],[ex+south*(ey-21),21]],brick,3,'stroke-dasharray="6 4"')+
    at(ex+south*(ey-21),21,disc(0,0,17,'#4eafce')+
      path('M-8 -12L3 -5L-4 5L7 12M9 -11L7 -5L14 -2','none',white,4))+
    label(147,114,'Look up',19)+label(391,36,elevation.toFixed(1)+'° high',22,white)+
    label(433,142,'South →',22,white);
}
const plans={
  street:[streetPlan,routeSection,'On the way up · unfolded section','The street starts below Cedar Court. The climb ends at the glass bridge into Mimosa. Heights are above the crater floor.'],
  court:[courtPlan,courtSection,'Across the garden · looking east','The yellow window is on the top floor of the south wing. Each of the four wings is 48 m long and five storeys high.'],
  home:[homePlan,windowSection,'From the settee · looking east','Earth is enlarged here. At seated eye height it’s about 53 cm south and 17 cm west of the spot directly overhead.']
};
let current;
function choose(i){
  location.hash=stops[(i+stops.length)%stops.length][0];
}
function show(){
  const i=Math.max(0,stops.findIndex(s=>s[0]===location.hash.slice(1)));
  const [,title,plan,,,,,story,caption]=stops[i];
  if(current===undefined || stops[current][2]!==plan){
    const [draw,cut,section,legend]=plans[plan];
    const [drawing,route]=draw();
    $('#drawing').innerHTML=drawing;
    $('#trail').innerHTML=route;
    $('#section').textContent=section;
    $('#cut').innerHTML=cut();
    $('#cut').setAttribute('aria-label',section);
    $('figcaption').textContent=legend;
  }
  current=i;
  $('#count').textContent=(i+1)+' / '+stops.length+' · '+$('[data-plan='+plan+']').textContent;
  $('#title').textContent=title;
  $('#story').textContent=story;
  $('#caption').textContent=caption;
  for(const b of document.querySelectorAll('[data-plan]'))b.setAttribute('aria-pressed',b.dataset.plan===plan);
  for(const b of document.querySelectorAll('[data-index]')){
    const j=Number(b.dataset.index);
    b.setAttribute('aria-pressed',j===i);
    if(b.classList.contains('pin'))b.style.display=plan===stops[j][2]?'':'none';
  }
}
$('#pins').innerHTML=stops.map(([id,title,plan,x,y,u,v],i)=>
  '<g class="pin" data-index="'+i+'" role="button" aria-label="'+title+'" tabindex="0">'+
  line([[x,y],[u,v]],dark,2)+dot(x,y,20,cream,'class="badge"')+label(x,y+8,i+1,24)+
  dot(x,y,32,'transparent')+'</g>').join('');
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
for(const b of document.querySelectorAll('[data-plan]'))b.onclick=()=>choose(stops.findIndex(s=>s[2]===b.dataset.plan));
$('#prev').onclick=()=>choose(current-1);
$('#next').onclick=()=>choose(current+1);
$('#route').onclick=()=>$('#route').setAttribute('aria-pressed',!map.classList.toggle('hide-route'));
window.addEventListener('hashchange',show);
show();
