// Temporary solo review. Only this link loads both sets of scenery.
// The arrows are local camera bookmarks, never network arrivals.
const artemisView=TEST?.artemis ?? new URLSearchParams(location.search).get('artemis');
const surveyName=TEST?.survey ?? new URLSearchParams(location.search).get('survey');
const survey={before:[],after:[],enabled:!!surveyName};
const showMare={value:true};
function compareMoon(before){
  for(const mesh of survey.before)mesh.visible=before;
  for(const mesh of survey.after)mesh.visible=!before;
  showMare.value=!before;
  renderer.shadowMap.needsUpdate=true;
  clearSun=null;
  lastEye.set(Infinity,0,0);
  $('beforeMoon').setAttribute('aria-pressed',before);
  $('afterMoon').setAttribute('aria-pressed',!before);
}
function openSurvey(){
  const windowAt=(degrees,pitch=-6)=>{
    const a=degrees*PI/180;
    return [-8-13.85*Math.sin(a),-24-13.85*Math.cos(a),degrees,pitch];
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
    ['rim','East wall',32,6,254,9],
    ['dust','Underfoot',34,6,270,-33],
    ['shade','West wall',-32,7,86,8],
    ['ferry','Lunar ferry',...windowAt(54,-2)],
    ['rail','Freight line',...windowAt(18)],
    ['solar','Solar field',...windowAt(0)],
    ['power','Fusion station',...windowAt(306)],
    ['crane','Garden extension',...windowAt(252)],
    ['town','South district',...windowAt(180)],
    ['works','Separation plant',...windowAt(108)]
  ];
  document.body.classList.add('survey');
  if(artemisView)$('surveyChoice').style.display='none';
  let i=Math.max(0,views.findIndex(([key])=>key===(artemisView||surveyName)));
  function visit(delta){
    i=(i+views.length+delta)%views.length;
    const [,name,...at]=views[i];
    $('surveyHere').textContent=(i+1)+' / '+views.length+'   '+name;
    closePlaces();
    placeAt(...at);
    canvas.focus({preventScroll:true});
  }
  $('beforeMoon').onclick=()=>compareMoon(true);
  $('afterMoon').onclick=()=>compareMoon(false);
  $('surveyPrev').onclick=()=>visit(-1);
  $('surveyHere').onclick=()=>visit(0);
  $('surveyNext').onclick=()=>visit(1);
  visit(0);
}
