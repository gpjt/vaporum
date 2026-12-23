// Plan coordinates are metres (x, z) with north at the top. The crater
// centre is the origin. All levels are relative to the dust, y = 0.
const $=s=>document.querySelector(s), map=$('#map');
const ink='#302c39', cream='#fff1cc', white='#fffbe6', sand='#c89258',
      red='#d74823', gold='#ffc23c', sea='#16767a', dark='#163f51';
const n=x=>+x.toFixed(2), pts=a=>a.map(([x,z])=>n(x)+','+n(z)).join(' ');
const group=(s,transform='',attr='')=>'<g transform="'+transform+'" '+attr+'>'+s+'</g>';
const at=(x,z,s,a=0)=>group(s,'translate('+x+' '+z+') rotate('+a+')');
const rect=(x,z,w,h,fill,r=0,style='')=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${style}/>`;
const dot=(x,z,r,fill,style='')=>`<circle cx="${n(x)}" cy="${n(z)}" r="${n(r)}" fill="${fill}" ${style}/>`;
const path=(d,fill='none',stroke=ink,w=.18,style='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${style}/>`;
const line=(a,c=ink,w=.18,style='')=>path('M'+pts(a),'none',c,w,style);
const poly=(a,c,stroke='none',w=.15)=>path('M'+pts(a)+'Z',c,stroke,w);
const text=(x,z,s,size=2.7,a='middle',extra='')=>`<text x="${x}" y="${z}" text-anchor="${a}" font-size="${size}" font-weight="bold" ${extra}>${s}</text>`;
const seq=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const rad=d=>d*Math.PI/180;
function polar(d,r){return [Math.cos(rad(d))*r,Math.sin(rad(d))*r];}
let seed=1979;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
const pick=list=>list[Math.floor(rand()*list.length)];

// Broken rim. Reuse the same sectors for the lip, rock facets and contours.
function basin(){
  const m=136;
  const ring=(r,k)=>Array.from({length:m},(_,i)=>{
    const a=360*i/m;
    return polar(a,r+.88*Math.sin(rad(a*7))+.86*Math.cos(rad(a*4))+k*(rand()-.5));
  });
  const outer=ring(54,4), crest=ring(49.8,2.4), ledge=ring(46,3.8), base=ring(41.8,3);
  let s=rect(-57,-57,114,114,'#f1e4c4')+poly(outer,'#d7c4a4')+poly(crest,'#bbaa95')+poly(base,'#e1d3b8');
  function crag(a,b,x,z,r){
    const c=['#fff2cd','#e5cdaa','#c5af91','#a39688','#827982','#675f70'];
    const rank=Math.min(5,Math.max(0,Math.floor(r)));
    return poly([a,b,x],c[rank],'#6c5960',.075)+poly([x,b,z],c[Math.max(0,rank-1)],'#6c5960',.06);
  }
  for(let i=0;i<m;i++){
    const j=(i+1)%m,l=Math.cos(i*2*Math.PI/m);
    s+=crag(outer[i],outer[j],crest[i],crest[j],2.2+1.4*l+rand()*1.5);
    s+=crag(crest[i],crest[j],ledge[i],ledge[j],2.2-1.6*l+rand()*2);
    s+=crag(ledge[i],ledge[j],base[i],base[j],2.-1.4*l+rand()*2);
  }
  for(const [a,w] of [[base,.16],[crest,.35],[outer,.13]])s+=poly(a,'none','#65525a',w);
  for(let i=0;i<46;i++){
    const [x,z]=polar(rand()*360,33+rand()*20);
    const r=.34+1.48*rand();
    s+=dot(x,z,r,'#c7b498','stroke="#f6edce" stroke-width=".28"')+dot(x+.17*r,z,.67*r,'#e2d2b1','stroke="none"');
  }
  s+=group(seq(1160,()=>{
    const [x,z]=polar(rand()*360,Math.sqrt(rand())*55),r=.04+rand()**5*(x*x+z*z>1350?.52:.25);
    return dot(x,z,r,pick(['#fff9df','#8e7c70','#b59874']));
  }),'','stroke="none" opacity=".8"');
  return s+rect(-56,-56,112,112,'url(#grid)',0,'opacity=".65"');
}

// The track lies in a cutting. A train points north past the platform.
function railway(){
  let s=rect(-27.8,-39,5.6,78,'#736d72')+rect(-27,-39,4,78,'#ad9c84');
  s+=seq(94,i=>rect(-26.65,i*.82-38.2,3.3,.23,'#685651',0,'stroke="none"'));
  for(const x of [-25.9,-24.1])s+=rect(x,-39,.22,78,white);
  for(const side of [-1,1]){
    s+=at(-25,side*36.5,rect(-3.9,-3.3,7.8,5.7,'#907966',1)+rect(-3.2,-2.5,6.4,4.7,ink,.5)
      +rect(-4,1.3,8,1,cream,.17)+rect(-4,1.54,8,.35,red),side===-1?0:180);
  }
  s+=rect(-23.3,-2,5.3,16,'url(#tube)',.8)+rect(-22.8,-1.7,.45,15.4,gold);
  s+=seq(5,i=>rect(-21.8,-1.3+i*3,3.35,2.5,'url(#glass)',.35));
  s+=rect(-25.65,-12,1.3,7,ink)+seq(2,i=>at(-25,-11.5+7*i,
    rect(-1.6,-3.4,3.2,6.8,cream,1)+rect(-1.46,-2.7,.52,5.4,red,.2)+rect(.94,-2.7,.52,5.4,red,.2)
    +rect(-.75,-1.75,1.5,3.4,'#c2af93',.25)+rect(-1,-3,2,.95,dark,.4)));
  return s;
}

function tube(x,z,length,w,angle=0){
  const half=w/2, ribs=Math.max(2,Math.round(length/2.5));
  return at(x,z,rect(-half,0,w,length,'url(#tube)',.26)+rect(-half+.5,0,w-1,length,'url(#glass)',.25)
    +rect(-half+.98,0,.4,length,'#abdacc',0,'stroke="none"')
    +seq(ribs+1,i=>rect(-half-.1,i*length/ribs-.18,w+.2,.36,(i===0||i===ribs)?red:cream,.08)),angle);
}
function tower(){
  let s=dot(0,0,7.5,'url(#roof)')+dot(0,0,7,red)+dot(0,0,6.5,cream)+dot(0,0,5.9,'url(#glass)');
  s+=seq(16,i=>at(0,0,line([[0,1.8],[0,6.5]],cream,.24),i*22.5));
  s+=dot(0,0,3.9,'url(#roof)')+dot(0,0,3.1,cream);
  s+=seq(14,i=>at(0,0,line([[0,.95],[0,2.9]],'#805249',.17),i*23));
  s+=dot(0,0,1.35,red)+dot(0,0,.83,white);
  return at(-8,-24,s);
}
function garden(){
  let s=dot(0,0,10,cream)+dot(0,0,9.5,'#54926b')+dot(0,0,7.4,'#e7d59b');
  s+=seq(7,i=>rect(-4.7+i*1.35,-4.8,1,9.6,'#286344',.4)+seq(9,j=>
    dot(-4.2+i*1.35,-4+j,.4,pick(['#aabf46','#45884a','#7f9832']),'stroke="none"')));
  s+=seq(54,i=>{
    const [x,z]=polar(i*360/54,8.25+rand()*.65);
    return dot(x,z,.49+rand()*.57,pick(['#376038','#aac154','#708b2e','#325746']))+
      dot(x-.3,z-.24,.34,'#c3d660','stroke="none"');
  });
  s+=dot(0,0,9.5,'url(#dome)')+seq(12,i=>at(0,0,line([[0,1],[0,9.6]],white,.17),i*30));
  s+=dot(0,0,1.4,cream)+dot(0,0,.87,'#b9dbe3')+rect(6,-1,.85,2.2,red,.15);
  return at(13,-10,s);
}
function water(){
  return rect(4,2,14,8,'url(#tube)',1.3)+rect(4.5,2.5,13,2.1,dark,.5)
    +seq(3,i=>dot(6.88+4.1*i,7,1.96,white)+dot(6.88+4.1*i,7,1.58,sea)+dot(6.5+4.1*i,6.68,.78,'#89c7bc'))
    +path('M6.9 6.8V3.5H15V6.8M11 3.5V6.8M13 3.5V-1','none',gold,.42);
}
function hall(){
  let s=rect(-21,13,30,14,'url(#tube)',4)+rect(-20.45,13.55,28.9,12.9,red,3.6)
    +rect(-19.96,14,27.92,12,cream,3.28)+rect(-19.1,14.7,26.2,10.6,'#e8c992',2.92)
    +rect(6.7,16,1.26,8,'url(#glass)',.6);
  s+=rect(2.4,20.5,2.1,4.5,dark,.7)+rect(3.43,21, .71,3.4,white,.25);
  s+=seq(4,i=>rect(-15+i*4.1,22.64,3.54,2.42,[sea,gold,red,dark][i],.44));
  s+=rect(-15,15.26,8,1.86,dark,.3)+seq(7,i=>rect(-14.62+i,15.6,.6,1.15,gold,.12));
  s+=path('M2 18.8Q5 16 6.2 20.9L5.35 21Q4.6 18 2.3 19.6Z',white)
    +rect(5.2,23.2,1.2,.7,red,.12);
  return s;
}
function lock(){
  return tube(-15,-12,13,4)+tube(-15,1,6,4,-90)+rect(-18,-17,6,6,'url(#tube)',1)
    +rect(-17.54,-16.55,5.08,5.08,red,.7)+rect(-16.96,-16,3.92,4,cream,.45)
    +rect(-13,-15.65,1.25,3.3,dark,.25)+seq(3,i=>rect(-16.4,-15.05+i*.88,2.2,.42,ink));
}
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
const terrain=basin(), shade=shadeMap();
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
