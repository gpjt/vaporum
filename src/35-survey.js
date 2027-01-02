// Solo review of the crater, garden and lounge.
// The arrows are local camera bookmarks, never network arrivals.
const artemisView=TEST?.artemis ?? new URLSearchParams(location.search).get('artemis');
const surveyName=TEST?.survey ?? new URLSearchParams(location.search).get('survey');
let fieldStart=null;
let followFlight=false;
let earthStudy=false;
function fitEarth(){
  // Keep the entire disc in the short side of the screen on rotation.
  camera.zoom=.76*Math.min(1,camera.aspect)*Math.tan(camera.fov*PI/360)*2*384400/12756;
}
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
    ['timetable','Departures',86,-20.15,3.8,0,4],
    ['tunnel','South tunnel',132,-21.4,12.6,176.4,-3.3],
    ['guards','West passage',73,-21.2,1.1,6.55,-8.5]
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
  const flights=ferryRoutes.flatMap(({id,name},n)=>[
    [id+'-out',name+' ↑',n*flightPeriod+600-7],
    [id+'-in',name+' ↓',((n+2)%4)*flightPeriod+900-33]
  ]);
  flights.push(['boarding','Boarding bridge',600-55],['flights','Flight times',4200-70]);
  const flightTour=flights.some(([key])=>key===surveyName);
  const lampViews=[
    ['lava','Lava lamp',-13.84,-39.38,233.1,-14],
    ['wax','From the stair',-12.3,-43.05,188,-8],
    ['barend','Facing the bar',-13.6,-33,329,-8]
  ];
  const earthAt=[-9.26,-29.77,Math.atan2(-toEarth.x,-toEarth.z)*180/PI,Math.asin(toEarth.y)*180/PI];
  const shopViews=[
    ['models','Model shop',-18.3,camera.aspect<1?19.44:20.22,180,-1],
    ['bench','On the bench',-18.29,camera.aspect<1?22.82:23.22,180,-10],
    ['sprue','Cabin parts',-17.96,23.69,187,-26],
    ['instructions','Assembly sheet',-18.73,23.69,176,-35],
    ['kitboxes','Harvester',-17.08,23.04,180,0],
    ['tankerkit','Gas tanker',-19.48,23.04,180,0],
    ['news','News',-14.18,camera.aspect<1?19.44:20.22,180,-1],
    ['post','The Vaporum Post',-13.27,camera.aspect<1?22.64:23.02,180,1],
    ['magazines','On the shelves',-15.09,camera.aspect<1?22.34:23.04,180,0],
    ['postcards','By the window',5.49,23.30,262,-20],
    ['cafe','Coffee',-10.06,camera.aspect<1?19.44:20.22,180,-1],
    ['espresso','Espresso',-11.02,23.04,180,-8],
    ['cuppa','Coffee for two',-9.97,23.55,180,-30],
    ['pastry','Pastéis de nata',-9.01,23.12,180,-11],
    ['tickets','Tickets',-5.94,camera.aspect<1?19.44:20.22,180,-1],
    ['railmap','Connecting services',-5.94,camera.aspect<1?22.82:23.12,180,0],
    ['ferrytickets','Ferry tickets',-4.96,23.08,193,-4],
    ['orbital','Clarke Station single',-4.565,23.74,180,-42],
    ['machine','Railway tickets',-7.21,23.08,180,-4],
    ['single','South Ridge single',-7.1,23.74,180,-42],
    ['shopfronts','Across Arrivals',...(camera.aspect<1?[1.5,14.27,132,0]:[-8,14.4,161,0])],
    ['shoppers','From the gate',-1.65,22.35,99,0]
  ];
  const hallViews=[
    ['hall','Arrivals',...PLACES[0].slice(1)],
    ['bags','Just arrived',1.11,19.59,349,-30],
    ['directory','Directory',2.32,camera.aspect<1?20.99:22.42,180,1],
    ['chart','Mare Vaporum',3.46,camera.aspect<1?24.05:24.48,180,-2],
    ['guide','Visitor district',1.18,camera.aspect<1?24.05:24.48,180,-2],
    ['videophone','Videophone',...(camera.aspect<1?[5.64,23.26,187,-2]:[5.96,22.44,180,-4])],
    ['relay','Earth relay',5.94,24.65,180,-7],
    ['trolleys','By departures',-11.98,17.4,0,-22],
    ['tycho','By the seats',-13.86,19.5,17,-23],
    ['letter','Lunar mail',-17.3,18.57,0,-29],
    ['jumpjet','The jump jet',-17.3,17.94,0,-47],
    ['hallgate','From the promenade',-8,11,180,0]
  ];
  const platformViews=[
    ['platform','Platform 02',-14.15,7,90,3],
    ['platformnorth','Departures',-20.38,8.29,349,0],
    ['cutaway','Inside the lunar local',-21.5,1.53,270,0],
    ['southridge','South Ridge',-20.62,.78,270,0],
    ['sleeves','Boarding sleeves',-20.12,3.37,270,0],
    ['stationclock','Station clock',-20.63,4.7,196,3],
    ['bluecase','The blue case',-21.58,10.93,270,-11],
    ['local','From the gallery',-21.68,11.8,28,-23]
  ];
  const platformTour=platformViews.some(([name])=>name===surveyName);
  const mapViews=[
    ['citymap','City services',camera.aspect<1?-21.1:-19.91,10.17,270,camera.aspect<1?6:10],
    ['northbound','Northbound',-19.64,9.63,270,11],
    ['junction','You are here',-19.4,10.13,270,16],
    ['southbound','Southbound',-19.4,10.84,270,9],
    ['waiting','From the gallery',-21.55,9.86,264,-2]
  ];
  const waterViews=[
    ['reclamation','From the garden',20.77,1.7,180,0],
    ['gallery','Water gallery',20.91,3.55,96,-7],
    ['strainers','Garden return',15.2,3.25,180,-9],
    ['circuit','Garden circuit',9,2.53,180,-18],
    ['boiler','Still',11,3.25,180,1],
    ['condenser','Condenser',7.05,3,179,-9],
    ['meters','Control desk',4.23,2.61,180,-12],
    ['trace','Flow recorder',4.23,3.65,180,-16],
    ['vessels','Outside',11,12.32,0,16,0]
  ];
  const towerViews=[
    ['tower','Road to Artemis',17,-44,97,17,0],
    ['footing','Deck services',-.5,-42.5,101,2,0],
    ['braces','Under the lounge',0,-51,141,39,0],
    ['collar','The sunlit side',-13,-47,220,51,0],
    ['underdeck','From the north',-4,-59,167,25,0]
  ];
  const dockViews=[
    ['gondola','Artemis service road',24,-44,93,12,0],
    ['basket','Glazing cradle',12.6,-48.52,98,-6,0],
    ['gateplate','Cradle gate',3.3,-44.15,313,-8,0],
    ['davits','The travelling rail',14,-46,76,53,0],
    ['panes','Spare glazing',12,-44,141,0,0]
  ];
  const portrait=camera.aspect<1;
  const inspectionViews=[
    ['workshop','Workshop',566.5,-1.15,-46.58,124,-1,0],
    ['crewtrail','Across the apron',578,1,-52,174,-6,0],
    ['crewgate','Climbing aboard',588,4.91,-43.27,343,-5,0],
    ['inspection','Glazing crew',598,...(portrait?[13,-48.52,98,4]:[11.7,-48.52,100,-3]),0],
    ['hoist','Up the tower',6,24,-44,80,24,0],
    ['firstpane','At the window',21,...windowAt(292.5,0)],
    ['alongside','Next pane',41,...windowAt(281.25,1)],
    ['gauge','Checking the seal',69,...windowAt(270,6)],
    ['homeward','Back along the rail',108,-.5,-43,281,-4],
    ['chocks','Touchdown',142,3.3,-44.15,313,portrait?10:-3,0],
    ['crewdown','Back on the Moon',152,5.63,-43.66,352,-6,0],
    ['spares','Spare pane',168,12,-43.1,130,-5,0],
    ['crewin','End of the round',191,-.45,-44.32,88,-2,0]
  ];
  const inspectionTour=inspectionViews.some(([name])=>name===surveyName);
  // Start at the quiet lead-in. Each visit rewinds both the railway
  // and the paper, including the previous seconds already on the roll.
  const seismicViews=[
    ['seismology','West plain',486,-54,6,139,0],
    ['pickup','Sensor 01',485,-62.37,14.46,270,-31],
    ['telemetry','Telemetry',486,-68.58,15.2,239,6],
    ['rumble','Gas freight',487,...(portrait?[-67.63,19.06,277,-2]:[-66.85,19.5,282,-4])],
    ['seismogram','On the drum',487,...(portrait?[-65.62,17.92,270,-7]:[-65.54,17.91,270,-8])],
    ['localtrain','South Ridge local',119,...(portrait?[-65.3,17.8,270,-10]:[-65.14,17.84,270,-11])]
  ];
  const seismicTour=seismicViews.some(([name])=>name===surveyName);
  const freightViews=[
    ['freight','Service road',...(portrait?[-6,40,43,6]:[-8,36,43,4]),0],
    ['postaltug','Postal tug',...(portrait?[-9.61,34.58,46,-6]:[-10.5,33.2,58,-10]),0],
    ['consignment','From Lisbon',-16.265,portrait?33.8:32.64,0,-10,0],
    ['goodsin','Goods in',...(portrait?[-15,28.96,22,-2]:[-14.4,28.83,33,-2]),0],
    ['sorting','Sorting room',portrait?-4.44:-8.5,19.25,90,0,0],
    ['railmail','Through the glass',-11.58,19.25,90,0,0],
    ['parcels','Parcels & Enquiries',portrait?-13.79:-14.5,20.26,90,0],
    ['weighing','On the scales',-18.21,21.5,90,-13],
    ['cuttings','Awaiting collection',-18.15,18.97,90,-3]
  ];
  const shops=shopViews.some(([name])=>name===surveyName);
  const paperPages={library:3,mint:4,nursery:2};
  const tube=[-13.27,portrait?22.6:23.36,180,portrait?6:11];
  const views=surveyName==='square'?[
    ['square','Off the train',...squareArrival.slice(1)],
    ['clock','Meet me under the clock',-29,345.6,338,17],
    ['homes','Flats to let',-33,335.5,46,0],
    ['advert','Open house',-36.34,332.16,45,-2],
    ['west','The way home',-40,343.6,83,3],
    ['lemons','On loan from the nursery',-35.64,348.6,235,5],
    ['seats','Under the lemons',-25,356,0,6],
    ['school','My journey to school',-16.56,348.2,234,-5],
    ['drawing','An ingenious solution',-11.19,352.12,235,-10],
    ['train','Back to Vaporum Base',-15,347,15,5],
    ['north','Looking back',-25,321.8,0,3]
  ]:surveyName==='localpaper'?[
    ['localpaper','Which train?',portrait?-14.2:-16.18,7,90,portrait?14:26],
    ['board','From Arrivals',-14.52,portrait?21.7:17.65,0,portrait?6:12],
    ['library','Mare Central',...tube],
    ['mint','East Works',...tube],
    ['nursery','South Ridge',...tube]
  ]:inspectionTour?inspectionViews.map(([key,title,,...at])=>[key,title,...at]):
    seismicTour?seismicViews.map(([key,title,,...at])=>[key,title,...at,0]):
    freightViews.some(([key])=>key===surveyName)?freightViews:
    dockViews.some(([name])=>name===surveyName)?dockViews:
    towerViews.some(([name])=>name===surveyName)?towerViews:
    surveyName==='citymap'?mapViews:
    platformTour?platformViews:waterViews.some(([name])=>name===surveyName)?waterViews:
    hallViews.some(([name])=>name===surveyName)?hallViews:shops ? shopViews : flightTour ? flights.map(([key,title])=>
    [key,title,...(key==='flights'?[-15.87,-48.87,45,19]:windowAt(56.25,0,63))])
    : surveyName==='telescope' ? [
    ['telescope','Earth telescope',-11.4,-27.9,325,-10],
    ['ocular','Eyepiece',-10.43,-28.60,341,-10],
    ['side','From the windows',-8.12,-28.21,49,-12],
    ['sky','Unaided eye',...earthAt]
  ] : surveyName==='earth' ? [
    ['earth','Eyepiece',...earthAt],
    ['roof','Unaided eye',...earthAt],
    ['floor','South windows',-11.4,-27.9,325,-19]
  ] : surveyName==='sun' ? [
    ['sun','Dome ribs',65.9,-17.9,122,0,0],
    ['canopy','Through the fig',55,-42,125,12,0],
    ['clear','Open sky',34.2,12.9,125,12,0]
  ] : surveyName==='fronds' ? [
    ['fronds','By the fern table',26.5,-29.47,325,-19],
    ['leaflets','From the path',29.24,-30.04,59,-22]
  ] : surveyName==='roses' ? [
    ['roses','Four roses',43.66,-13.7,251,-11],
    ['crimson','Crimson',45.13,-14,238,-17],
    ['white','White',47.33,-12.58,315,-21],
    ['pink','Pink',47.77,-11.55,283,-29],
    ['yellow','Yellow',46.74,-12.06,161,-26]
  ] : surveyName==='kitchen' ? [
    ['kitchen','Kitchen garden',29.5,-6.52,180,-10],
    ['herbs','Mint and rosemary',27.2,-4.8,146,-27],
    ['jalapenos','Jalapeños',27.2,-2.14,235,-24],
    ['tomatoes','Tomatoes',29.4,-1.34,135,2],
    ['raspberries','Raspberries',29.4,-3.66,220,-12],
    ['beans','Runner beans',31.6,-1.47,127,7],
    ['potatoes','Potatoes',31.6,-4.7,210,-28],
    ['lawnedge','Along the lawn',23.32,-6.57,338,-19],
    ['westedge','By the trellis',17.04,-14.5,171,-12]
  ] : surveyName==='japan' ? [
    ['japan','Japanese garden',40.66,-26.85,328,1],
    ['pads','Giant water lilies',37.52,-28.43,356,-22],
    ['bamboo','Through the bamboo',35.26,-34.24,255,-6],
    ['maple','Beneath the maple',41.74,-33.5,238,25],
    ['stones','Sand and stone',42.46,-25.13,319,-10],
    ['azalea','White azaleas',49.05,-25.03,35,-22],
    ['across','Along the pool',43.44,-22.87,340,-4]
  ] : surveyName==='laurel' ? [
    ['laurel','Cherry laurel',24.32,-27.3,343,9],
    ['spikes','New leaves',23.69,-31.44,302,9],
    ['ivy','Devil’s ivy',29.24,-31.32,9,1],
    ['trail','Trailing stems',30.05,-34.53,71,10],
    ['across','Across the table',32.22,-32.96,74,1]
  ] : surveyName==='country' ? [
    ['country','Country garden',23.25,-25.72,47,-10],
    ['join','Beside the holly',19.75,-21.6,56,-11],
    ['mown','The mown path',17.81,-25.47,325,-13],
    ['bells','Foxgloves',21.5,-29.65,66,-12],
    ['fernend','Looking back',24.8,-30.46,92,-7],
    ['oxeyes','Towards the fig',18.08,-25.55,229,-19]
  ] : surveyName==='holly' ? [
    ['holly','Past the holly',19.75,-20.3,96,-10],
    ['behind','By the glass',14.12,-20.32,165,-11],
    ['curl','Round the trunk',13.28,-17.24,238,-13],
    ['inside','Into the hollow',14.34,-16.02,325,-7],
    ['glimpse','Through the leaves',15.65,-17.8,263,22],
    ['fork','The fork',16.32,-17.72,96,-12],
    ['tree','From the lawn',23.6,-17,84,15]
  ] : surveyName==='wisteria' ? [
    ['wisteria','West walk',20.94,-4.55,9,5],
    ['canopy','Under the flowers',19.85,-11.2,0,45],
    ['trunk','Flowering shoots',22.25,-9.05,17,3],
    ['back','Towards the entrance',19.6,-17.4,182,6]
  ] : surveyName==='koi' ? [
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
  ) : surveyName==='eastworks' ? [
    ['eastworks','East window',...windowAt(270,-3,276)],
    ['foundry','Foundry',...windowAt(292.5,3.6,285.5)],
    ['halls','Assembly halls',...windowAt(281.25,1,265)],
    ['shift','Garden courts',...windowAt(303.75,1,298)],
    ['glasshouse','Over the garden',...windowAt(247.5,-8,257)]
  ] : surveyName==='central' ? [
    ['central','North window',...windowAt(0,-2,3)],
    ['avenue','Civic avenue',...windowAt(0,4.7,3.5)],
    ['market','Market & library',...windowAt(0,2.5,4)],
    ['apron','Towards the ferry',...windowAt(33.75,0,32)],
    ['below','From the plain',-47,15,356,7,0]
  ] : surveyName==='city' ? [
    ['city','South window',...windowAt(180)],
    ['gardens','Winter gardens',...windowAt(157.5,-1,154)],
    ['station','Station roof',...windowAt(180,0,178)],
    ['flats','Eastern courts',...windowAt(213.75,-1,213)],
    ['spur','Across the ridge',...windowAt(157.5,-4,154)],
    ['outcrop','Eastern outcrop',...windowAt(213.75,1,206.5)],
    ['west','Western outcrop',...windowAt(157.5,1,149)]
  ] : surveyName==='ridge' ? [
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
  // Keep the original entry point. "bench" in the garden and "bench" in
  // the model shop are different stops, as are the two "crossing" views.
  const entry=Math.max(0,views.findIndex(([key])=>key===(artemisView||surveyName)));
  const stop=new URLSearchParams(location.search).get('stop');
  let i=views.findIndex(([key])=>key===stop);
  if(i<0)i=entry;
  function bookmark(key){
    const url=new URL(location.href);
    // A file opened from disk cannot always rewrite its query string.
    if(url.protocol!=='http:' && url.protocol!=='https:')return;
    if(!url.searchParams.has('survey') && !url.searchParams.has('artemis'))return;
    if(i===entry)url.searchParams.delete('stop');
    else url.searchParams.set('stop',key);
    if(url.href!==location.href)history.replaceState(history.state,'',url);
    for(const param of ['survey','artemis','stop'])url.searchParams.delete(param);
    $('surveyChoice').querySelector('a').href=url.href;
  }
  function visit(delta){
    leaveScope();
    i=(i+views.length+delta)%views.length;
    const [key,name,...at]=views[i];
    camera.zoom=key==='nearer'?3:key==='harvest' && closeHarvest?2:1;
    if(surveyName==='localpaper'){
      postPreview=paperPages[key]??null;
      // Leave both ends of the indicator in frame on a folded-out phone.
      camera.zoom=Math.min(1,camera.aspect/(portrait?.49:1.55));
    }
    if(surveyName==='citymap'){
      if(portrait)camera.zoom=Math.min(1,camera.aspect*2)*(key==='waiting'?.74:1);
      else if(key==='citymap')camera.zoom=Math.min(1,camera.aspect/1.35);
      else if(key==='junction')camera.zoom=1.6;
      else if(key==='southbound')camera.zoom=1.21;
    }
    if(surveyName==='eastworks'){
      // Start during a break in the glazing round so the basket
      // doesn't arrive between the viewer and the foundry.
      inspectionStart=210-clock;
      if(key==='foundry')camera.zoom=portrait?2.25:4.7;
      if(key==='halls')camera.zoom=portrait?1.62:3.6;
      if(key==='shift')camera.zoom=portrait?2:4.5;
      if(key==='glasshouse' && portrait)camera.zoom=.78;
    }
    if(surveyName==='central'){
      if(key==='avenue')camera.zoom=portrait?1.32:2.7;
      if(key==='market')camera.zoom=portrait?2.45:5;
      if(key==='apron' && portrait)camera.zoom=.47;
    }
    if(surveyName==='city'){
      if(key==='station')camera.zoom=portrait?2.85:4;
      if(key==='gardens'||key==='flats')camera.zoom=2.5;
      if(key==='spur' && portrait)camera.zoom=.78;
      if(key==='outcrop'||key==='west')camera.zoom=portrait?1.65:4;
    }
    earthStudy=surveyName==='earth' && key==='earth';
    if(earthStudy)fitEarth();
    if(inspectionTour){
      inspectionStart=inspectionViews[i][2]-clock;
      if(key==='firstpane'||key==='alongside')camera.zoom=portrait?.74:.83;
      if(key==='gauge')camera.zoom=portrait?1.4:1.75;
      if(key==='homeward')camera.zoom=portrait?1:1.4;
      if(key==='hoist')camera.zoom=portrait?1:1.14;
    }else if(views===dockViews)inspectionStart=360-clock;
    if(key==='lava')camera.zoom=camera.aspect>=1?1.32:1.75;
    if(key==='jumpjet')camera.zoom=camera.aspect>=1?2.85:1.78;
    if(camera.aspect<1){
      if(key==='goodsin')camera.zoom=.80;
      if(key==='railmail')camera.zoom=.712;
      if(key==='circuit')camera.zoom=.74;
      if(key==='meters')camera.zoom=.61;
      if(key==='trace')camera.zoom=.81;
    }
    if(surveyName==='koi'){
      koiStart=(i===3?1:0)-clock;
      if(i===0)camera.zoom=camera.aspect>=1?1.6:1.9;
    }
    if(liftTour){
      craneStart=liftViews[i][2]-clock;
      if(key!=='extension')camera.zoom=camera.aspect>=1?5.6:key==='skyline'?3.65:4.65;
    }
    if(platformTour && camera.aspect<1){
      if(key==='cutaway')camera.zoom=.55;
      if(key==='southridge')camera.zoom=.58;
      if(key==='sleeves')camera.zoom=.90;
      if(key==='bluecase')camera.zoom=.68;
    }
    if(railTour || seismicTour){
      railReview=8*3600+40*60+(seismicTour?seismicViews:railViews)[i][2]-clock;
      if(key==='rimtrain' || key==='inbound')camera.zoom=2.6;
      if(key==='tunnel')camera.zoom=camera.aspect<1?5.8:4.7;
      if(key==='guards')camera.zoom=camera.aspect<1?2.75:2.1;
    }
    if(fieldTour){
      fieldStart=tankerViews[i][2]-clock;
      camera.zoom=tankerViews[i][3];
    }
    if(flightTour){
      flightReview=8*3600+flights[i][2]-clock;
      railReview=flightReview;
      followFlight=key!=='flights' && !REDUCED && !new URLSearchParams(location.search).has('window');
      if(key==='flights')camera.zoom=camera.aspect<1?1.12:1.55;
    }
    camera.updateProjectionMatrix();
    $('surveyHere').textContent=(i+1)+' / '+views.length+'   '+name;
    bookmark(key);
    closePlaces();
    placeAt(...at);
    canvas.focus({preventScroll:true});
  }
  $('surveyPrev').onclick=()=>visit(-1);
  $('surveyHere').onclick=()=>visit(0);
  $('surveyNext').onclick=()=>visit(1);
  if(TEST)TEST.visitSurvey=key=>{
    const index=views.findIndex(([name])=>name===key);
    if(index<0)throw new Error('No such stop on this tour: '+key);
    visit(index-i);
  };
  if(flightTour){
    canvas.addEventListener('pointerdown',stopFollowing);
    addEventListener('keydown',e=>{
      if(/^(Arrow|Key[WASD])/.test(e.code))stopFollowing();
    });
  }
  visit(0);
}

function stopFollowing(){
  if(!followFlight)return;
  followFlight=false;
  camera.zoom=1;camera.updateProjectionMatrix();
}

// Solo replays alone use a tracking shot just above the window so
// the roof ribs cannot swallow the ferry. Resume walking on first input.
function trackFerry(){
  const a=56.25*PI/180;
  const eye=camera.position.set(towerX-15.5*Math.sin(a),21,towerZ-15.5*Math.cos(a));
  const {dt,out,inbound}=ferrySlot(ferryTime(clock));
  const landing=dt>150,route=landing?inbound:out;
  const t=clamp(landing?(300-dt)*.88:dt,0,42);
  const dx=flightCentre.x-eye.x,dz=flightCentre.z-eye.z;
  const pitch=Math.atan2(flightCentre.y-eye.y,Math.hypot(dx,dz));
  // Spread the near-zenith turn over several seconds instead of
  // whipping the view through half a circle at the point of passage.
  const over=route.id==='tranquillity';
  const yaw=over?(63+175.43*easeRange(13.45,21.5,t))*PI/180:Math.atan2(-dx,-dz);
  const wide=easeRange(6,14,t);
  P.pitch=pitch*(1-(over?.18:.38)*wide);
  P.yaw=over?yaw:yaw-.18*Math.sin(yaw-63*PI/180);
  camera.rotation.set(P.pitch,P.yaw,0);
  camera.zoom=2.65-(over?1.68:1.4)*wide;
  camera.updateProjectionMatrix();
}
