// Temporary solo review of the crater, garden and lounge.
// The arrows are local camera bookmarks, never network arrivals.
const artemisView=TEST?.artemis ?? new URLSearchParams(location.search).get('artemis');
const surveyName=TEST?.survey ?? new URLSearchParams(location.search).get('survey');
let fieldStart=null;
function openSurvey(){
  const closeHarvest=(TEST?.zoom??new URLSearchParams(location.search).get('zoom'))==='2';
  const windowAt=(degrees,pitch=-6,heading=degrees)=>{
    const a=degrees*PI/180;
    return [towerX-13.85*Math.sin(a),towerZ-13.85*Math.cos(a),heading,pitch];
  };
  const collection=[
    ['collection','Garden walk',...PLACES[5].slice(1)],
    ['palms','Palm walk',19.6,-12.3,6,8],
    ['ferns','Fern table',27,-28,324,-9],
    ['pool','Lily pool',35,-28,274,-9],
    ['lilies','At the water',37,-28.45,300,-24],
    ['bench','East window',50.9,-14.5,35,-14],
    ['orchard','Orchard table',42.3,-10.2,241,-10],
    ['fruit','Fruit trees',40,-7.8,174,3],
    ['crops','Hydroponics',34,-5.7,124,-11],
    ['return','Water gallery path',23,-5.9,238,-11]
  ];
  // Solo review. Jump both harvesters and the tanker together, then
  // let the collection play out in real time. Tap the label to replay.
  const tankerViews=[
    ['tanker','Leaving the works',5,1.8,91],
    ['loading','Near harvester',51,3.8,90],
    ['home','Returning with gas',103,2,100],
    ['crossing','Crossing the plain',183,1.6,83],
    ['distant','Far harvester',246,4.2,72],
    ['unloading','Back at the works',372,2.4,99]
  ];
  // Seconds after 08:40 UTC. Each stop starts its own replay, with
  // the indicators, train and docking collars on the same clock.
  const railViews=[
    ['railway','Station gallery',80,-21.68,11.8,28,-23],
    ['saloon','Roof lights',96,-21.75,10.36,113,-38],
    ['westtrain','South Ridge local',81,-33,18,330,3,0],
    ['departure','Departure',115,-31,22,333,2,0],
    ['gastrain','Gas freight',489,-31,-22,199,3,0],
    ['rimtrain','Beyond the rim',16,...windowAt(10,-6,14)],
    ['inbound','From the shed',61,...windowAt(10,-6,14)],
    ['timetable','Departures',86,-20.15,3.8,0,4]
  ];
  const railTour=railViews.some(([name])=>name===surveyName);
  const fieldTour=surveyName==='tanker';
  const liftViews=[
    ['lift','Lifting the tube',1],
    ['slew','Across the piers',15],
    ['fit','Trial fit',44],
    ['lower','Back to the rack',99],
    ['skyline','From Arrivals',8],
    ['extension','Artemis window',10]
  ];
  const liftTour=liftViews.some(([name])=>name===surveyName);
  const lampViews=[
    ['lava','Lava lamp',-13.84,-39.38,233.1,-14],
    ['wax','From the stair',-12.3,-43.05,188,-8],
    ['barend','Facing the bar',-13.6,-33,329,-8]
  ];
  const views=surveyName==='koi' ? [
    ['koi','At the surface',38.9,-28.31,355,-39],
    ['lilies','Under the lilies',37,-28.45,300,-25],
    ['seat','By the bench',40,-27.65,22,-26],
    ['turn','Far end',44,-22,300,-32]
  ] : surveyName==='carpet' ? [
    ['carpet','Facing the bar',-.6,-34.2,47,-21],
    ['stairs','From the stair',-12.3,-43.05,188,-22],
    ['pit','Conversation pit',-14.3,-44.8,146,-27],
    ['carpetedge','Window border',-8,-54.85,180,-47],
    ['detail','By the lamp',-13.84,-39.38,233,-40]
  ] : lampViews.some(([name])=>name===surveyName) ? lampViews
    : liftTour ? liftViews.map(([key,title])=>
    [key,title,...(key==='skyline'?[6.55,21.94,289.5,5.25]:windowAt(326.25,0,252))])
    : railTour ? railViews.map(([key,title,,...at])=>[key,title,...at])
    : fieldTour ? tankerViews.map(([key,title,,,yaw])=>
    [key,title,...windowAt(90,-2,yaw)]
  ) : surveyName==='ridge' ? [
    ['ridge','North-east window',...windowAt(326.25,-2,323)],
    ['nearer','North-east ×3',...windowAt(326.25,-1,323)],
    ['power','Fusion station',...windowAt(303.75,-5,308)]
  ] : collection.some(([name])=>name===surveyName) ? collection : surveyName==='foundation' ? [
    ['foundation','Across the road',50,15,30,9,0],
    ['road','East side',58,-17,90,8,0],
    ['walk','Under the garden',13.6,-21,212,0,0],
    ['water','Reclaimed water',24,4,23,11,0],
    ['lock','From the airlock',-2,-14,275,13,0]
  ] : ['fig','lawn','roots','leaves','shadow'].includes(surveyName) ? [
    ['fig','Moreton Bay fig',...PLACES[5].slice(1)],
    ['lawn','Across the lawn',25,-9,319,-10],
    ['soil','Fallen leaves',28,-13,332,-36],
    ['roots','Between the roots',26.5,-12.1,312,12],
    ['leaves','Under the canopy',31,-11.6,308,63],
    ['east','From the east glass',49,-19,97,17],
    ['above','From Artemis',...windowAt(236.25,-6,240)],
    ['shadow','Fig shadow',50,-30,303,9,0]
  ] : artemisView ? [
    ['bar','Artemis Lounge',...PLACES[9].slice(1)],
    ['counter','At the bar',.43,-40.9,90,-9],
    ['landing','Top of the stair',-11.26,-44.5,124,-9],
    ['pit','Conversation pit',-14.3,-44.8,146,-18],
    ['inside','In the pit',-17.67,-39.9,83,-12],
    ['ferry','Ferry window',...windowAt(56.25,-4,62)],
    ['glass','North windows',...PLACES[10].slice(1)],
    ['earth','Earth',...PLACES[11].slice(1)],
    ['south','South windows',...windowAt(180,-18)],
    ['coffee','Coffee for two',-10.12,-51.97,0,-22]
  ] : [
    ['window','Arrivals window',6.55,21.94,280,-6],
    ['road','Service road',18,25,318,-2],
    ['garden','Garden from Artemis',...windowAt(236.25,-6,240)],
    ['glass','Glasshouse',47,50,18,8],
    ['dome','West entrance',...PLACES[5].slice(1)],
    ['doors','Garden exits',28,-13,131,-4],
    ['water','Water gallery',21,3.6,90,-5],
    ['rim','East wall',65,6,249,10],
    ['dust','Underfoot',36,15,262,-37],
    ['south','South walk',11,52,24,7],
    ['crossing','West passage',-10,crossingZ,90,-15,0],
    ['west','West plain',-54,-30,camera.aspect<1?257:237,9],
    ['shade','West wall',-65,7,88,9],
    ['ferry','Lunar ferry',...windowAt(56.25,-2,62)],
    ['rail','Mare Vaporum Railway',...windowAt(10)],
    ['solar','Solar field',...windowAt(0)],
    ['power','Fusion station',...windowAt(303.75,-5,308)],
    ['crane','Garden extension',...windowAt(326.25,0,246)],
    ['town','South district',...windowAt(180)],
    ['harvest',closeHarvest?'Harvester ×2':'Helium-3 harvesters',...windowAt(90,closeHarvest?0:-2,closeHarvest?92:85)],
    ['works','Separation plant',...windowAt(112.5,-4,115)]
  ];
  document.body.classList.add('survey');
  let i=Math.max(0,views.findIndex(([key])=>key===(artemisView||surveyName)));
  function visit(delta){
    i=(i+views.length+delta)%views.length;
    const [key,name,...at]=views[i];
    camera.zoom=key==='nearer'?3:key==='harvest' && closeHarvest?2:1;
    if(key==='lava')camera.zoom=camera.aspect>=1?1.32:1.75;
    if(surveyName==='koi'){
      koiStart=(i===3?1:0)-clock;
      if(i===0)camera.zoom=camera.aspect>=1?1.6:1.9;
    }
    if(liftTour){
      craneStart=liftViews[i][2]-clock;
      if(key!=='extension')camera.zoom=camera.aspect>=1?5.6:key==='skyline'?3.65:4.65;
    }
    if(railTour){
      railReview=8*3600+40*60+railViews[i][2]-clock;
      if(key==='rimtrain' || key==='inbound')camera.zoom=2.6;
    }
    if(fieldTour){
      fieldStart=tankerViews[i][2]-clock;
      camera.zoom=tankerViews[i][3];
    }
    camera.updateProjectionMatrix();
    $('surveyHere').textContent=(i+1)+' / '+views.length+'   '+name;
    closePlaces();
    placeAt(...at);
    canvas.focus({preventScroll:true});
  }
  $('surveyPrev').onclick=()=>visit(-1);
  $('surveyHere').onclick=()=>visit(0);
  $('surveyNext').onclick=()=>visit(1);
  visit(0);
}
