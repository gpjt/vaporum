// Plan C is a drawing only. The size switch, places and distance tool
// have no connection to the live site or its voice controls.
let view='district', selected=-1, compare=false, listening=false, focusAt=null;
let asBuilt=false;
const tableGap=Math.hypot(fernTable[0]-orchardTable[0],fernTable[1]-orchardTable[1]);
const sheets=['district','lounge','garden','surface'];
const pressed=(button,on)=>button.setAttribute('aria-pressed',String(on));
const metres=v=>v.toFixed(1)+' m';
const heading=(cap,h)=>'<div class="cap">'+cap+'</div><h2>'+h+'</h2>';
// Pin coordinates are in the 400-unit paper frame. The leaders end at
// real positions measured from the drawing's origin, in metres.
function plate(){
  const r=loungeR, orbit=r-4.85;
  const gap=Math.hypot(gardenAt[0]-towerAt[0],gardenAt[1]-towerAt[1])-r-gardenR;
  const floor=Math.round(Math.PI*(r*r-shaft*shaft));
  if(view==='lounge')return {
    cap:'02 / Artemis Lounge',title:'Meet me at the bar',
    intro:'Come off the last turn of the stair into the light. Turn left for the conversation pit or right for the curved bar. Leave the outside of the room free for a stroll from window to window.',
    dimension:2*r+' m across · '+floor+' m² around the stair · floor +15 m',
    scale:167/r,unit:5,draw:lounge,old:7.5,
    hint:'Switch diameters to try the same chairs, pit and bar in a larger room.',
    pins:[
      ['The pit',-142,82,pitCentre(),'Three steps down','A wraparound bank of low orange seats faces three little tables. Come in from the stair side. People walking round the windows pass behind the seats.','6.6 m across · 45 cm below the deck'],
      ['Bar',148,-55,[5.45,-.5],'The long curve','The counter follows the enclosed side of the staircase. Leave two gaps between the stools so standing visitors can lean on it together. The raised shelves face the room.','About 19 m of counter · 15 stools'],
      ['Stair',-146,-60,[-2,-2],'The last turn','Leave a broad opening to the north-west. Someone waiting by the landing can see a friend coming up the last few treads without standing in the way.','Existing spiral · 11 m climb'],
      ['North glass',62,-180,polar(-86,r-3),'Room for two','Three tall tables by the glass, just inside the clear outer walk. Stand side by side and follow the train towards the solar field.','Window walk about 1.7 m wide'],
      ['Club chairs',-95,166,polar(140,orbit),'A table for four','Turn inwards here. Two people can face one another and leave space for a friend to join. Try the distance circle from here and from the far side of the bar.','2.9 m between opposite chairs'],
      ['South bay',119,144,polar(48,r-3.15),'Looking back home','A curved sofa and a single table beside the southern windows. Look back along the promenade to Arrivals. Keep the low sill clear of tall plants.','Table for two · south-east view']
    ],
    cut:['West side · section through the pit','A room within the room',[-6.3,-2.62,12.6,4.36],sectionPit,
      'Three 15 cm risers bring you down to the carpet. A low backrest separates the group from the window walk. The table leaves room to stand and talk while sitting remains a future possibility.']
  };
  if(view==='garden')return {
    cap:'03 / Botanical garden · '+(asBuilt?'Fig only':'First walk'),
    title:asBuilt?'Room beneath the branches':'A walk round the fig',
    intro:asBuilt?'Five aerial roots have reached the lawn. Follow the dotted circle between them and the trunk. The rust dashes mark the edges where walkers stop.':
      'From the promenade, take the left fork under the wisteria and past the holly to the lily pool. Come back through the orchard and follow the pipe to the water gallery. Or step onto the grass and walk between the roots.',
    dimension:'42 m across · 1,385 m² · deck +4 m',
    scale:7.92,unit:5,draw:()=>asBuilt?builtGarden:gardenArt,old:10,
    hint:'Green dashes trace the canopy overhead. Dots mark the walk on grass.'+(asBuilt?'':' Choose Fig only to lift off the proposed planting, paths and furniture.'),
    pins:asBuilt?[
      ['Fig',-152,-71,[0,0],'Where the branches meet','The trunk sits under the oculus. Its flared buttresses run out across the soil. The drawing shows their tips inside the circular walking limit.','8.6 m across the walking limit'],
      ['Air roots',139,63,figFeet[0],'Five living columns','These are the positions and widths used for walking in the model. The thickest column is west of the trunk. The widest opening faces both doors.','About 1 to 2.4 m across'],
      ['Canopy',55,-171,[3.61,-13.47],'A roof of leaves','The outline follows the outer reach of the foliage in the model. Look for pockets of open lawn between the leaves and the glass.','Roughly 28 m across · 18.4 m high'],
      ['Promenade',-143,140,[-15.7,11],'The way in','The traveller with his tea turns north here, then stops to look back towards the promenade. Keep that short walk clear.','West door · 4 m opening'],
      ['Water',-22,176,[-11,15.7],'Back by the tanks','Step through the south door and turn right into the water gallery. The two entrances share the same patch of lawn.','South door · 4 m opening']
    ]:[
      ['Fig',-157,-16,[0,0],'Among the roots','Keep the centre as open lawn. Five aerial roots frame the walk around the buttresses. The dotted circuit is already walkable.','About 34 m round on the grass'],
      ['Flowers',-146,-94,[-13.85,-9.41],'The country garden','Leave the paving by the holly and walk through poppies and foxgloves. The mown path curls back towards the fern table.','West side · beyond the tea stop'],
      ['Fern table',-45,-178,fernTable,'Tea beneath the ferns','A short spur leads off the north walk. Four chairs face inwards, with a glimpse of the pool through the fronds.','About '+metres(tableGap)+' from the orchard table'],
      ['Lily pool',126,-144,poolBench,'By the water','Watch the koi surface in the gap between the lilies. Across the pool, a red maple and two white azaleas frame the raked sand and mossy rocks.','Bench on the south-west bank'],
      ['East glass',146,-23,eastBench,'The edge of the garden','The east bench faces the lunar surface. Walk south through four roses to the orchard table.','About 3 m from the glass'],
      ['Orchard table',135,118,orchardTable,'Tea by the orchard','The two tables sit on opposite sides of the garden. Step off the path here for a view back towards the tree, with the orchard at your shoulder.','Four chairs · 4.6 m clearing'],
      ['Fruit trees',64,172,[8.2,16],'Under the fruit trees','Try two short rows along the curve of the glass, within picking distance of the return path. Leave room to get between the trees.','Six small trees · south-east'],
      ['Food beds',-58,180,[-3.6,15.22],'Lunch for the station','Mint, rosemary, jalapeños, tomatoes, raspberries, runner beans and potatoes grow in four beds. Follow the gold pipe west to the water gallery.','Four beds · 4.5 m long']
    ],
    cut:['West to east · garden elevation','The fig under glass',[-22.4,-24.5,44.8,31],sectionGarden,
      'The tallest leaves reach 18.4 m above the lawn, about 2.6 m below the top of the dome. The glasshouse overhangs its root chamber by 5 m on either side. The figures give the scale of the space beneath the branches.']
  };
  if(view==='surface')return {
    cap:'04 / Surface excursions', title:'A walk in company',
    intro:'Two walks start at the outer door. Follow the red marks beneath the railway to the western plain or the green ones under the promenade and out past the rover. The roofs are translucent here.',
    dimension:'150 m of level ground · low Sun from the south-west',
    scale:2,unit:20,draw:()=>district(true),old:42,
    hint:'Blue-grey marks estimated ground shadow. The dotted lines are suggested walks.',
    pins:[
      ['Airlock',-137,8,[-12,-14],'Step outside','The outer door opens towards the promenade. Keep the open ground outside it clear enough for a group to gather while the next cycle finishes.','Chamber 6 × 6 m'],
      ['Underpass',-126,-128,[-25,-32],'Beneath the track','The existing fences cut off the whole western side. Try an open ramp on each side and a short covered passage below the rails. Keep the approaches visible from the surface.','Two 10 m ramps · 3.6 m wide · drop 3.3 m'],
      ['West plain',-137,-85,[-54,-30],'Beyond the train','Look back across the flat dust at the station and tower. Keep a wide open patch all round, with low stones and small impacts nearer the edge.','About 13 m from the foot of the wall'],
      ['South walk',-72,147,[11,52],'The way back','From here the whole district is in front of you. Stand shoulder to shoulder facing the windows. The nearest bend in the road is over 20 m away.','About 22 m from the foot of the wall'],
      ['Rover',143,69,[25,15.1],'The familiar bend','Keep the parked rover in the sightline from the information desk. Bend the road east around the garden and finish north of the dome.','Road about 6 m wide'],
      ['North rim',65,-158,[-8,crestZ],'Beyond the ridge','The solar field has to move north with the rim. Use the cut below to check that the panels stay out of sight from the floor.','Nominal crest +12 m · first row at z = −128 m']
    ],
    cut:['North window · section across the rim','Can we still see the solar field?',[-158,-26,144,37],sectionNorth,
      'With a '+2*r+' m lounge, the line from a standing eye one metre inside the glass to the foot of the first row clears the proposed crest by '+clearance()+' m. The dashed line from the surface hits rock. Check again against the irregular crest in 3D.']
  };
  return {
    cap:'01 / District plan C',title:'Somewhere to stay',
    intro:'Keep Arrivals and the station together. Extend the promenade north to Artemis and take a new branch east to the garden. The red line leads to the stair. The green route loops back through the water gallery.',
    dimension:'150 m floor · 178 m across the crest · 10 m grid',
    scale:2,unit:20,draw:()=>district(false),old:42,
    hint:'Tap a place for details. Switch the lounge between 30 m and 45 m across.',
    pins:[
      ['Artemis',-96,-160,towerAt,'Above the promenade','Move the tower 17 m north along the same axis. The larger option keeps the same stair and bar. At this diameter there is '+metres(gap)+' between the outlines of the lounge and garden.','Diameter '+2*r+' m · floor +15 m','lounge'],
      ['Garden',123,-121,gardenAt,'Two ways through','A 42 m glasshouse replaces the little test garden. Walk in from the promenade, walk under the fig and come back past the reclamation tanks.','Diameter 42 m · crown +25 m','garden'],
      ['Arrivals',-97,107,[-6,20],'Keep the first view','Leave the gate, information desk and parked rover in place. The garden grows away from the view through the east window. Check what still breaks the skyline when the rim moves.','Hall 30 × 14 m · deck +4 m'],
      ['Station',-144,34,[-21,7],'A longer view of the line','Run the rails north and south through the new floor. Keep the existing platform and glazed link to the promenade. Cross beneath the fenced line on the western walk.','Track centre x = −25 m','surface'],
      ['Airlock',-140,-37,[-15,-14],'The way out','Leave the airlock and the ramp in place. There is now room outside for a walk well away from the buildings. Try the western plain or the southern bend.','Surface at 0 m','surface'],
      ['Water',93,85,[13,4],'The return route','Connect the second door in the garden to the east end of the water gallery. Follow the water from the beds to the tanks. The gallery leads straight back to the promenade.','Gallery floor +4 m','garden'],
      ['Open ground',28,157,[11,52],'Out on the dust','Keep the southern ground open. Two friends can look back at the city together and see people approaching from a long way off.','About 25 m south of Arrivals','surface']
    ],
    cut:['North to south · section at x = −8 m','From the stair to Arrivals',[-73,-26,110,36],sectionDistrict,
      'Keep the promenade at +4 m and extend it 17 m north to the spiral stair. Even the wider lounge clears the walkway roof below. Test the supports, the garden skyline and the long shadows in a walkable model.']
  };
}

function label([name,x,y,target],i,k){
  const w=Math.ceil(name.length*6.65)+30, a=target[0]*k-x,b=target[1]*k-y;
  const start=[Math.max(-w/2,Math.min(w/2,a)),Math.max(-11,Math.min(11,b))];
  return at(x,y,group(line([start,[a,b]],white,3)+line([start,[a,b]],ink,1.3,'class="leader"')+
    dot(a,b,2.4,ink,'stroke="#fff2c9" stroke-width="1"')+
    rect(-w/2,-19,w,38,'transparent',0,'style="fill:transparent;stroke:none"')+
    rect(-w/2,-12,w,24,cream,4)+dot(-w/2+12,0,9.3,dark)+text(-w/2+12,4.4,i+1,13.2,'middle','class="num"')+
    text(10,4.3,name,13.2),'','class="pin" tabindex="0" role="button" aria-pressed="false" aria-label="'+
    (i+1)+' '+name+'" data-id="'+i+'"'));
}
function ruler(unit,k){
  const w=unit*k;
  return at(-177,-171,text(0,-11,'N',13)+poly([[0,-8],[-6,12],[0,8],[6,12]],cream,ink,1.2)+poly([[0,-8],[0,8],[-6,12]],ink))+
    at(186-w,183,rect(-7,-21,w+14,31,cream,4,'fill-opacity=".93"')+
      seq(4,i=>rect(i*w/4,0,w/4,5,i%2?white:ink,0,'stroke="'+ink+'" stroke-width=".8"'))+
      text(w/2,-5,unit+' m',11.7));
}
function note(){
  const info=plate(), pin=info.pins[selected];
  $('aside').classList.toggle('detail',!!pin);
  document.querySelectorAll('[data-id]').forEach(node=>pressed(node,Number(node.dataset.id)===selected));
  const [,,,,title,txt,dim,jump]=pin||[];
  const advice={
    district:['Reading the plan','Try the old footprint','B outline puts the original floor, lounge and garden back in their old positions to show where the extra room goes.'],
    lounge:['A place to meet','How close is the bar?','The pit centre is '+metres(Math.hypot(pitCentre()[0]-5.45,pitCentre()[1]+.5))+' from the middle of the counter. Choose The pit and switch on the 12 m radius to see which tables fall inside it.'],
    garden:asBuilt?['On the lawn','Where would you plant?','The five small brown islands are the rooted columns. Choose Fig only again to put the proposed garden back around them.']:
      ['Two quiet tables','Where would you stop?','The tables are '+metres(tableGap)+' apart. Select either table and try the 12 m radius to see how close the paths and benches come.'],
    surface:['Space to talk','Beyond the station','Choose West plain and try the 12 m circle. The whole circle fits between the ramp and the start of the slope.']
  }[view];
  $('#note').innerHTML=pin?'<small>'+dim+'</small><h3>'+(selected+1)+' · '+title+'</h3><p>'+txt+'</p>'+
    (jump?'<a href="#'+jump+'">Open '+(jump==='surface'?'surface walks':jump==='garden'?'the garden':'the lounge')+' →</a>':''):
    '<small>'+advice[0]+'</small><h3>'+advice[1]+'</h3><p>'+advice[2]+'</p>';
}
function tools(){
  const info=plate(),k=info.scale;
  pressed($('#range'),listening);pressed($('#old'),compare);
  map.classList.toggle('listening',listening);
  let outline=oldMark(0,0,info.old*k);
  if(view==='district'||view==='surface')outline+=oldMark(-8*k,-24*k,7.5*k)+oldMark(13*k,-10*k,10*k);
  $('#comparison').innerHTML=compare?outline:'';
  const [x,y]=focusAt||info.pins[Math.max(0,selected)][3];
  $('#distance').innerHTML=listening?at(x*k,y*k,dot(0,0,rayRadius*k,'#1edec4','fill-opacity=".18" stroke="#fffde7" stroke-width="4"')+
    dot(0,0,rayRadius*k,'none','stroke="#00666a" stroke-width="2.2" stroke-dasharray="6 3"')+
    dot(0,0,4.8,sea,'stroke="white" stroke-width="2"')):'';
  $('#hints').innerHTML=(compare?'<strong>Red dashes</strong> show '+(info.old===42?'the old floor and both rooms. ':'the old room centred here. '):'')+
    (listening?'<b>Tap the plan or choose a place</b> to move the 12 m circle. It shows horizontal distance only. It cannot tell you who receives speech or guarantee privacy.':info.hint);
}
function show(){
  const info=plate(),k=info.scale;
  document.querySelectorAll('[data-view]').forEach(btn=>pressed(btn,btn.dataset.view===view));
  document.querySelectorAll('[data-size]').forEach(btn=>pressed(btn,+btn.dataset.size===loungeR*2));
  $('.sizes').hidden=view==='garden';
  $('#built').hidden=view!=='garden';
  pressed($('#built'),asBuilt);
  const [cap,title,box,cut,caption]=info.cut;
  $('#sectionTitle').innerHTML=heading(cap,title);
  $('#sectionText').textContent=caption;
  $('#cut').setAttribute('viewBox',box.join(' '));
  $('#cut').setAttribute('aria-label',caption);
  $('#cut').innerHTML=cut();
  $('#caption').innerHTML=heading(info.cap,info.title)+'<p>'+info.intro+'</p><p class="measure">'+info.dimension+'</p>';
  const grid=info.old===42?'':rect(-200,-200,400,400,'#f1e4c4')+
    scale(k/2,rect(-400/k,-400/k,800/k,800/k,'url(#grid)',0,'opacity=".66"'));
  $('#drawing').innerHTML=grid+scale(k,info.draw())+ruler(info.unit,k);
  map.setAttribute('aria-label',info.cap+'. North is up. Choose a numbered place.');
  $('#labels').innerHTML=info.pins.map((p,i)=>label(p,i,k)).join('');
  $('.key').innerHTML=info.pins.map(([name],i)=>'<button data-id="'+i+'"><b>'+(i+1)+'</b>'+name+'</button>').join('');
  document.querySelectorAll('[data-id]').forEach(el=>{
    el.onclick=()=>{
      const i=+el.dataset.id;
      selected=selected===i&&!listening?-1:i;focusAt=null;
      note();tools();
      if(selected>=0){
        if(listening)map.scrollIntoView({block:'nearest'});
        else $('#note').scrollIntoView({block:'nearest'});
      }
    };
    if(el.classList.contains('pin'))el.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}
    };
  });
  note();tools();
}
map.onclick=e=>{
  if(!listening)return;
  const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse());
  const k=plate().scale;
  focusAt=[x/k,y/k];selected=-1;note();tools();
};
$('#built').onclick=()=>{
  asBuilt=!asBuilt;selected=-1;focusAt=null;show();
};
$('#range').onclick=()=>{listening=!listening;tools()};
$('#old').onclick=()=>{compare=!compare;tools()};
document.querySelectorAll('[data-size]').forEach(el=>el.onclick=()=>{
  loungeR=+el.dataset.size/2;focusAt=null;show();
});
function navigate(){
  const key=location.hash.slice(1);
  view=sheets.includes(key)?key:'district';
  selected=-1;focusAt=null;listening=false;asBuilt=false;
  show();window.scrollTo(0,0);
}
document.querySelectorAll('nav button').forEach(el=>el.onclick=()=>{location.hash=el.dataset.view});
window.addEventListener('hashchange',navigate);
navigate();
