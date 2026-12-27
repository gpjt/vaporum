// Original district study, plan B. The drawing tools are in drawing.js.
function equipment(){
  const tracks='M39 -17C28 -24 25 -15 25 -6S25 20 21 25S5 30 1 36';
  let s=path(tracks,'none','#8b7967',2.45,'stroke-dasharray=".19 .25"')+path(tracks,'none','#e1d3b8',1.64);
  s+=at(25,6.5,seq(3,i=>rect(-1.82,-2.15+1.67*i,3.64,1,ink,.3))+
    rect(-1.35,-2.72,2.7,5.44,cream,.4)+rect(-1.27,-2.22,2.54,1.3,dark,.4)+rect(-1.35,-.3,2.7,.68,red)
    +rect(-1,1,2,1.5,'url(#tube)'),8);
  return s+at(2,-32,dot(0,0,2.45,'url(#roof)')+dot(.1,0,1.92,cream)+line([[0,1.95],[-1,-1.2],[1.84,0]],ink,.2)+dot(-1,-1.2,.25,red));
}

// Sun at azimuth 235°, altitude 12°. Cast towards the Sun from a
// half-metre grid. Use a round rim with a low southern saddle and
// simple roof envelopes, keeping this estimate separate from the art.
function shaded(x,z){
  const u=-Math.cos(rad(35)), v=Math.sin(rad(35)), rise=Math.tan(rad(12));
  const b=x*u+z*v, rim=Math.sqrt(b*b+2500-x*x-z*z)-b;
  const height=12-Math.min(5,Math.max(0,(z+rim*v-40)*.82));
  if(height>rise*rim)return true;
  for(let i=1;i<rim;i+=.5){
    const a=x+i*u,c=z+i*v,h=i*rise;
    if((a>=-21 && a<=9 && c>=13 && c<=27 && h<9) ||
       (a>=4 && a<=18 && c>=2 && c<=10 && h<7) ||
       ((a-13)**2+(c+10)**2+Math.max(0,h-4)**2<100) ||
       ((a+8)**2+(c+24)**2<7.5**2 && h<19) ||
       (h>3.2 && h<7.5 && ((a>=-11 && a<=-5 && c>=-22 && c<=13) ||
         (a>=-8 && a<=6 && c>=-8 && c<=-4))))return true;
  }
  return false;
}
function shadeMap(){
  let marks='';
  for(let z=-42;z<42;z+=.5){
    const edge=Math.floor(Math.sqrt(42**2-z*z)*2)/2;
    let start=null;
    for(let x=-edge;x<=edge;x+=.5){
      if(x<edge && shaded(x,z)){if(start===null)start=x;}
      else if(start!==null){ marks+='M'+start+' '+z+'H'+x+'v.5H'+start+'Z'; start=null; }
    }
  }
  return path(marks,'#262749','none',0,'opacity=".37"');
}
const inRoute=[[5,22],[5,21],[4,20],[0,20],[-8,20],[-8,-24]];
const branch=[[-8,-6],[7,-6],[9,-4],[13,-4],[13,3.5]];
const descent=[[-8,1],[-15,1],[-15,-14],[-12,-14]];
const outRoute=[[-12,-14],[-2,-14],[4,-22],[14,-24],[22,-21],[26,-14],[26,-2],[22,4],[22,13],[24,18],[22,22],[16,23],[12,20],[12,11.5],[-2,11.5],[-2,-14],[-12,-14]];
function lengthOf(a){
  return Math.round(a.slice(1).reduce((sum,[x,z],i)=>sum+Math.hypot(x-a[i][0],z-a[i][1]),0));
}
function route(a,col,dash=false){
  return line(a,white,1.56)+line(a,col,.95,dash?'stroke-dasharray="1.85 1.4"':'')+
    [a[0],a.at(-1)].map(p=>dot(...p,1.04,col,'stroke="#fff6da" stroke-width=".34"')).join('');
}
function tag(x,z,label,width,colour=ink){
  return at(x,z,rect(-width/2,-2.23,width,4.46,cream,.6,'stroke="'+colour+'" stroke-width=".23"')+
    text(0,1.04,label,3,'middle','stroke="none"'));
}
function arrow(x,z,a,c){
  return at(x,z,poly([[-1,-1.35],[1.3,0],[-1,1.35]],c,white,.24),a);
}
function layers(){
  const sunLines=seq(3,i=>at(-39+i*5,30+i*3,
    path('M-6 0H6', 'none', white,1.08)+path('M-6 0H6','none',red,.53)+arrow(6,0,0,red),-35));
  const firstView=line([[5,22],[23.6,20]],red,.55,'stroke-dasharray="1 .8"')+
    dot(23.6,20,.96,gold)+dot(5,22,.75,red)+arrow(15,20.92,-6,red);
  return group(firstView+tag(36,24,'First view',19)+line([[27,22],[24.6,20]],ink,.26),'','id="arrival"')
    +group(route(inRoute,red)+route(branch,sea)+route(descent,dark,true)
    +arrow(-8,-11,-90,red)+arrow(-8,9,-90,red)+arrow(0,-6,0,sea)+arrow(13,-1,90,sea)
    +tag(7,31,'Gate',12)+line([[7,28.8],[5,23]],ink,.28)
    +tag(7,-26,'+15 m',14)+tag(-33,4,'Rail',10)+line([[-28,4],[-25,4]],ink,.22),'','id="inside"')
    +group(route(outRoute,red,true)+arrow(1,-18,-52,red)+arrow(26,-9,90,red)+arrow(8,11.5,180,red)+arrow(-2,3,-90,red)
    +tag(6,-40,'Under the tube',25)+line([[-1,-37.8],[-1,-23],[-8,-14]],ink,.26)+dot(-8,-14,.6,ink)
    +line([[26,-10],[19.4,-10]],sea,.6,'stroke-dasharray=".8 .65"')+dot(19.4,-10,.7,red)
    +tag(13,30,'Sunlit tracks',22)+line([[21,27.8],[23,21]],ink,.32),'','id="outside"')
    +group(sunLines+tag(-37,37,'Sun · 12°',20)+tag(-27,-24,'Rim shadow',23)+tag(29,31,'Direct sun',21)
    +tag(-2,45,'Low saddle · 7 m',30)+tag(10,-40,'Crest · 12 m',24)
    +firstView
    +tag(2,31,'First view',18)+line([[2,28.6],[5,22]],ink,.3),'','id="light"');
}
function furniture(){
  return at(-48,-46,text(0,-4.7,'N',3.4,'middle','stroke="none"')+
    poly([[0,-3.6],[-2.25,4],[0,2.4],[2.25,4]],white,ink,.25)+poly([[0,-3.6],[0,2.4],[-2.25,4]],ink))
    +at(30,49,rect(-2,-4.7,26,8.5,cream,.6,'fill-opacity=".93"')+
      seq(4,i=>rect(5*i,-.75,5,1.5,i%2?white:ink))+
      text(0,-1.5,'0',2.45)+text(10,-1.5,'10',2.45)+text(20,-1.5,'20 m',2.45));
}
const terrain=basin()+rect(-56,-56,112,112,'url(#grid)',0,'opacity=".65"'), shade=shadeMap();
const district=railway()+equipment()+lock()+tube(-19,7,11,3.6,-90)+tube(-8,-6,15,4,-90)
  +tube(13,-2,6,4)+tube(-8,-21,36,6)+hall()+water()+garden()+tower();
$('#drawing').innerHTML=terrain+group(shade,'','id="shadow" opacity=".29"')+district+
  rect(-56,-56,112,112,'#888',0,'filter="url(#paper)" opacity=".15" stroke="none" pointer-events="none"')+layers()+furniture();

const places=[
  ['Arrivals',-10,39,22,[[-10,36],[-6,27]],'30 × 14 m · deck +4 m',
   'Step through the gate into the arrivals hall facing east. The first thing you see through the glass is the Moon. The desk and postcards frame the view. Turn back for the model shop and departures board.','inside'],
  ['Promenade',-40,-6,28,[[-26,-6],[-10,-6]],'6 m wide · deck +4 m',
   'Walk north along the glass. Take the first left for a view down into the station or the second for the airlock. Turn right beyond that for the garden. Keep going for the tower.','inside'],
  ['Garden',32,-31,20,[[29,-28],[19,-17]],'20 m across · crown +14 m',
   'Follow the curved path round the hydroponic beds. The red bench faces east through the glass. From outside, look back for it just before you reach the rover.','inside outside'],
  ['Water plant',41,0,27,[[28,0],[18,6]],'14 × 8 m · gallery +4 m',
   'Follow the yellow pipe south from the garden to the gallery. The three tanks below the windows match the diagram on the rail. The return pipe runs under the floor.','inside'],
  ['Artemis',6,-43,21,[[3,-40],[-6,-31]],'15 m across · deck +15 m',
   'An enclosed stair conceals the horizon until the last turn. Look south over the station to follow the railway into the city. At the north windows the solar field comes into view for the first time. See the section below.','inside'],
  ['Airlock',-41,-16,20,[[-31,-16],[-18,-14]],'6 × 6 m · sill at 0 m',
   'A ramp drops 4 m in 12 m alongside the promenade. The outer door opens east, straight into the shadow under the walkway. Leave the door timing and the change into suits for a separate trial.','inside outside'],
  ['Station',-41,15,21,[[-30.5,15],[-21,9]],'16 m platform · rail at 0 m',
   'A two-car train comes out of the northern tunnel and stops below the glazed gallery. A low retaining wall keeps the track separate from the surface walk. The train is scenery for now.',''],
  ['Rover',41,13,18,[[32,13],[25,7]],'Surface · level 0',
   'Walk past the parked rover into sunlight. Where the tyre tracks bend, turn west. Through the low window you can see someone arriving at the gate, standing where you started.','outside']
];
function callout([name,x,z,w,a,,,layers],i){
  const id=i+1;
  return group(line(a,white,.73)+line(a,ink,.29,'class="leader"')+dot(...a.at(-1),.6,ink,'stroke="#fff0cb" stroke-width=".2"')
    +at(x,z,rect(-w/2,-3.15,w,6.3,cream,1)+dot(-w/2+3.15,0,2.62,ink)+text(-w/2+3.15,1.21,id,3.7,'middle','class="num"')
    +text(2.85,1.1,name,3.25)),
    '',`class="pin" role="button" aria-label="${id} ${name}" aria-pressed="false" tabindex="0" data-id="${i}" ${layers.split(' ').filter(Boolean).map(s=>'data-'+s).join(' ')}`);
}
$('#labels').innerHTML=places.map(callout).join('');
$('.key').innerHTML=places.map(([name],i)=>`<button data-id="${i}" aria-pressed="false"><b>${i+1}</b>${name}</button>`).join('');
const views={
  plan:['01 / District plan','A first glimpse of the Moon','You arrive indoors, facing the sunlit rover tracks under a black sky. Turn into the station and follow the promenade north. Only from the Artemis Lounge can you see the solar field beyond the rim.','100 m rim to rim · about 84 m of level ground'],
  inside:['02 / Pressurised route','All the way indoors','Follow the red line from the gate to the spiral stair. The green branch goes through the garden to the water gallery. The dashed spur leads down to the airlock.',lengthOf(inRoute)+' m to the stair · '+lengthOf(branch)+' m from the junction to the gallery'],
  outside:['03 / Surface excursion','Out under the glass','Head east under the promenade, circle the garden clockwise and find the bench through the glass. Pass the rover on its west side. Return along the narrow lane north of arrivals.',lengthOf(outRoute)+' m suggested walk · '+lengthOf(descent)+' m from the promenade to the outer door'],
  light:['04 / Low Sun','A break in the rim','The Sun shines from the south-west. A dip in the southern crest lets a shaft of light reach the rover tracks in the first view from the gate. The airlock stays in shade.','Sun 12° high · bearing 235° · crest 7–12 m']
};
const notes={
  plan:['Reading the plan','Choose a numbered place','Tap a label on the drawing or choose a place above for its dimensions and the view to look for. Switch layers to trace the two walks.'],
  inside:['First check','Can you find the tower?','From the gate, the framed view of the Moon should draw you forward. Give the stair a strong landmark at the turn so that you can find it without a map.'],
  outside:['First check','Will the two walks meet?','Leave a clear bay between the promenade supports opposite the airlock. A visitor on the surface should be able to wave to a friend at the garden bench.'],
  light:['Ground shadow estimate','What the colours mean','Blue-grey ground is in shade. Buff ground receives direct sun. The estimate uses simplified roofs and a circular rim. Check the real ridgeline, supports and roof shadows in the 3D study.']
};
function note([k,h,p]){$('#note').innerHTML=`<small>${k}</small><h3>${h}</h3><p>${p}</p>`;}
function select(i){
  $('aside').classList.toggle('detail',i>=0);
  document.querySelectorAll('[data-id]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.id===i));
  if(i<0){note(notes[map.dataset.layer]);return;}
  const [name,,,,,k,p]=places[i];
  note([k,(i+1)+' · '+name,p]);
}
function layer(id){
  map.dataset.layer=id;
  $('#shadow').setAttribute('opacity',id==='light'?1:.29);
  document.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===id));
  const [k,h,p,m]=views[id];
  $('#caption').innerHTML=`<div class="cap">${k}</div><h2>${h}</h2><p>${p}</p><p class="measure">${m}</p>`;
  select(-1);
}
document.querySelectorAll('[data-view]').forEach(el=>el.onclick=()=>layer(el.dataset.view));
document.querySelectorAll('[data-id]').forEach(el=>{
  el.onclick=()=>{
    if(el.getAttribute('aria-pressed')==='true'){select(-1); return;}
    const i=+el.dataset.id;
    if(!$('.pin[data-id="'+i+'"]').getClientRects().length)layer('plan');
    select(i);
    if(innerWidth<=850)map.scrollIntoView({block:'nearest'});
    else if($('#note').getBoundingClientRect().bottom>innerHeight)$('#note').scrollIntoView({block:'nearest'});
  };
  if(el.classList.contains('pin'))el.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault(); el.onclick();}
  };
});
layer('plan');

// Long section along x = -8. North is at the left. The glass tube is
// cut open so that the floor, supports and stair are all visible.
function towerSection(){
  let s=rect(-27.6,-15,7.2,15,'url(#tube)')+rect(-26.7,-15,5.4,11,dark)+rect(-24.4,-15,.8,11,sand);
  for(let i=0;i<64;i++){
    const dx=Math.cos(i*Math.PI/12)*2.1;
    s+=rect(-24.44+dx,-4-i*11/64,.88,.13,cream,0,'stroke-width=".035"');
  }
  s+=path('M-31.5 -15V-16Q-31 -20 -24 -20Q-17 -20 -16.5 -16V-15Z','#70afb5')
    +path('M-31.5 -15H-16.5L-20.4 -13H-27.6Z',cream)+rect(-31.5,-15.5,15,1,red);
  s+=seq(7,i=>line([[-30+i*2,-15.5],[-29+i*1.67,-18.7]],cream,.32));
  return s;
}
function section(){
  let s=path('M-55 -8L-52 -10L-49 -12L-48 -10L-46 -9L-43 -2L-41 0H41L44 -2L46 -4L49 -7L52 -5L55 -6V5H-55Z','#bca789')
    +path('M-55 -5L-49 -10L-42 1H43L49 -5L55 -4V5H-55Z','url(#hatch)','none');
  s+=towerSection();
  for(let i=-18;i<=22;i+=8)s+=path(`M${i-1.6} 0l1 -3.4h1.2l1 3.4Z`,cream);
  s+=rect(-20.4,-7.5,34,4.3,cream,.32)+rect(-20.4,-7.1,34,2.95,sea)+rect(-20.4,-4.1,34,.45,red);
  s+=seq(13,i=>rect(-20+i*2.6,-7.2,.26,3.2,cream));
  s+=rect(13,-9,14,5.8,cream,1.35)+rect(13.45,-8.25,13.1,2.8,'url(#glass)',.64)+rect(13,-5,14,.62,red);
  s+=line([[-33,-15],[-44,-15]],ink,.2)+text(-44,-16.3,'+15 m',3.3,'start')
    +text(-23,-21.3,'Artemis',3.3)+text(-4,-10,'Promenade',3.25)
    +text(20,-11.5,'Arrivals',3.25)+text(34,-5.5,'+4 m',3.1)
    +line([[27,-4],[38,-4]],ink,.2)+text(35,-.65,'0 m',2.8)
    +text(-49,4,'N',3)+text(49,4,'S',3);
  return group(s,'','stroke-linejoin="round" stroke="'+ink+'" stroke-width=".15"');
}
$('#cut').innerHTML=section();

// Continue the same cut north along x = -8. SVG y is negative height.
function northSection(){
  const panels=seq(3,i=>at(-82-i*9,-8.5,
    line([[0,0],[-.65,-1.45],[.64,0]],ink,.24)
    +poly([[-2,-1.15],[-1.85,-1.5],[1,-.8],[.9,-.44]],'#315d87',ink,.14)));
  const ground=path('M-110 -8.5H-62L-58 -9L-55 -8L-52 -10L-49 -12L-48 -10L-46 -9L-43 -2L-41 0H0V4H-110Z','#bca789')
    +path('M-110 -7H-60L-55 -6L-49 -10L-42 1H0V4H-110Z','url(#hatch)','none');
  // The lower ray is deliberately hidden behind the rock.
  const lowRay=line([[-38,-1.68],[-83.85,-10]],red,.47,'stroke-dasharray=".9 .52"');
  return group(lowRay+ground+panels+towerSection()
    +line([[-30,-16.68],[-82,-8.5]],sea,.49)+dot(-30,-16.68,.56,white)
    +dot(-38,-1.68,.45,red)+line([[-38,-1.68],[-38,0]],ink,.25)
    +text(-91,-15,'Solar field',3.65)+text(-91,-11.5,'+8.5 m',2.9)
    +text(-50,-18.2,'Crest +12 m',3.15)+text(-24,-21.6,'Artemis',3.65)
    +text(-107,1,'N',3)+text(-4,1,'S',3),
    '','stroke-linejoin="round" stroke="'+ink+'" stroke-width=".15"');
}
$('#north').innerHTML=northSection();
