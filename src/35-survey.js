// Temporary solo review of the crater and lounge.
// The arrows are local camera bookmarks, never network arrivals.
const artemisView=TEST?.artemis ?? new URLSearchParams(location.search).get('artemis');
const surveyName=TEST?.survey ?? new URLSearchParams(location.search).get('survey');
function openSurvey(){
  const windowAt=(degrees,pitch=-6,heading=degrees)=>{
    const a=degrees*PI/180;
    return [-8-13.85*Math.sin(a),-24-13.85*Math.cos(a),heading,pitch];
  };
  const views=artemisView ? [
    ['bar','Artemis Lounge',...PLACES[9].slice(1)],
    ['counter','At the bar',.43,-23.9,90,-9],
    ['landing','Top of the stair',-11.26,-27.5,124,-9],
    ['pit','Conversation pit',-14.3,-27.8,146,-18],
    ['inside','In the pit',-17.67,-22.9,83,-12],
    ['ferry','Ferry window',...windowAt(54,-4)],
    ['glass','North windows',...PLACES[10].slice(1)],
    ['earth','Earth',...PLACES[11].slice(1)],
    ['south','South windows',...windowAt(180,-18)]
  ] : [
    ['window','Arrivals window',6.55,21.94,280,-6],
    ['road','Service road',18,25,318,-2],
    ['rim','East wall',65,6,249,10],
    ['dust','Underfoot',36,6,262,-37],
    ['south','South walk',11,52,24,7],
    ['crossing','West passage',-10,crossingZ,90,-15,0],
    ['west','West plain',-54,-30,camera.aspect<1?257:237,9],
    ['shade','West wall',-65,7,88,9],
    ['ferry','Lunar ferry',...windowAt(55,-2)],
    ['rail','Freight line',...windowAt(10)],
    ['solar','Solar field',...windowAt(0)],
    ['power','Fusion station',...windowAt(303.75,-5,308)],
    ['crane','Garden extension',...windowAt(258.75)],
    ['town','South district',...windowAt(180)],
    ['works','Separation plant',...windowAt(101.25,-5,107)]
  ];
  document.body.classList.add('survey');
  let i=Math.max(0,views.findIndex(([key])=>key===(artemisView||surveyName)));
  function visit(delta){
    i=(i+views.length+delta)%views.length;
    const [,name,...at]=views[i];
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
