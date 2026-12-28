// Floor plates and cuts, in metres relative to each room's centre.
// A table, chair or person stays the same size in both lounge studies.
const arc=(r,a,b)=>'M'+pts([polar(a,r)])+' A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+pts([polar(b,r)]);
function band(r,a,b,w,fill,border=ink){
  const d=arc(r,a,b);
  return path(d,'none',border,w+.11)+path(d,'none',fill,w);
}
function tableAt(x,y,r=.48){
  return at(x,y,dot(.06,.09,r,'#986342')+dot(0,0,r,white)+disk(-.14,-.12,.105,red)+disk(.12,.06,.085,sea));
}
function chair(x,y,a,tint=red){
  return at(x,y,rect(-.41,-.43,.82,.86,tint,.28)+rect(-.41,-.41,.82,.23,'#f3984f',.1)+
    rect(-.3,-.13,.6,.51,'#f2632d',.13),a);
}
function person(x,y,c=sea,a=0){
  return at(x,y,rect(-.32,-.17,.64,.34,c,.14)+dot(0,0,.155,ink)+disk(.02,.07,.111,'#de9d69'),a);
}
function club(x,y,a){
  return at(x,y,tableAt(0,0,.6)+seq(4,i=>chair(...polar(i*90-90,1.44),i*90))+
    person(.92,.9,sea,124),a);
}
function palms(x,y,r,colour=0){
  const tones=[['#174f3d','#81ae44'],['#12625a','#9bc24f'],['#395829','#d1d94e']];
  const [base,tip]=tones[colour];
  const plant=seq(10,i=>at(0,0,scale(.66+.31*rand(),
    path('M0 0 Q-.28 -.65 0 -1 Q.34 -.47 0 0Z',base,'#374f32',.022)+
    path('M0 0 Q.31 -.43 0 -1 Q.09 -.5 0 0',tip,'none')),36*i+rand()*12));
  return at(x,y,scale(r,plant+disk(0,0,.073,gold)),rand()*180);
}
function planter(x,y,r){
  return dot(x,y,r,cream)+disk(x,y,r*.84,'#5d553e')+palms(x,y,1.36*r);
}
function pitCentre(){return [-loungeR+5.33,1.1]}
function pit(){
  const entrance=-55;
  let p=dot(0,0,pitR,'#9b4626')+dot(0,0,3.11,'#dd8047')+dot(0,0,2.77,'#f8bc6d');
  p+=at(0,0,rect(2.27,-.88,1.17,1.76,cream,.08)+seq(3,i=>rect(2.27+i*.34,-.88,.34,1.76,i%2?sand:'#e8bd7d')),entrance);
  p+=band(2.36,-31,281,.85,red)+band(2.71,-31,281,.23,'#ff9348');
  for(const a of [18.5,125,231.5])p+=tableAt(...polar(a,1.21),.397);
  return at(...pitCentre(),p+person(.13,.5,dark)+person(1.37,-.81,red,140)+person(-.19,-1.42,sea,30));
}
function counter(){
  let s=band(4.79,-65,127,2.25,'#c08853')+band(3.84,-65,127,.51,sea)+
    band(5.58,-65,127,.82,white)+band(5.95,-65,127,.09,gold);
  for(let i=0;i<36;i++)s+=dot(...polar(-62+i*5.25,3.85),.13,[red,gold,white][i%3]);
  for(let i=0;i<18;i++){
    const a=-61+i*10.8;
    if(i===5||i===11||i===12)continue;
    s+=dot(...polar(a,6.51),.31,ink)+dot(...polar(a,6.51),.25,red);
    if(i%3===0)s+=dot(...polar(a,5.66),.124,tealGlass);
  }
  return s+person(4.51,-.08,dark,90)+person(3.56,2.91,red,121)+person(6.76,-3.09,sea,55)+person(7.14,-1.86,red,36);
}
function lounge(){
  seed=1979;
  const r=loungeR,orbit=r-4.85;
  let s=dot(0,0,r,cream)+dot(0,0,r-.16,tealGlass)+dot(0,0,r-.41,'#f6dda0')+
    dot(0,0,r-2.11,'#edd097','stroke="#ca905a" stroke-width=".08"')+
    dot(0,0,7.48,'#ecba73','stroke="#c28953" stroke-width=".09"');
  s+=seq(r>15?48:32,i=>at(0,0,rect(-.07,r-.53,.14,.53,white),i*(r>15?7.5:11.25)));
  // North-west is the open landing. The bar faces east and south.
  s+=dot(0,0,shaft,dark)+band(2.22,-88,201,2.2,cream);
  s+=seq(26,i=>line([polar(-88+i*11,1.08),polar(-88+i*11,3.38)],ink,.058))+
    band(2.24,201,270,2.61,'#f6daa1')+dot(0,0,1.04,'url(#roof)')+band(3.5,-90,201,.15,sea);
  s+=path('M-1.6 -1.6 Q-2.6 -2.6 -4.7 -5','none',sea,.15)+
    poly([[-4.7,-5],[-4.41,-4.06],[-3.79,-4.61]],sea);
  s+=counter()+pit();
  for(const a of [-116,-18,24,84,140]){
    const [x,y]=polar(a,orbit);
    s+=club(x,y,a+36);
  }
  for(const a of [-153,-61,2,65,103])s+=planter(...polar(a,orbit-.2),.73);
  // Upright tables for standing groups in the gap near the north windows.
  for(const a of [-100,-86,-72]){
    s+=tableAt(...polar(a,r-2.94),.41);
    s+=person(...polar(a+3.1,r-3.57),sea,173);
  }
  for(const a of [-140,-41,48,117]){
    s+=band(r-3.15,a-7,a+7,.8,red)+band(r-2.81,a-7,a+7,.18,'#ff9859')+
      tableAt(...polar(a,r-4.44));
  }
  if(r>15){
    for(let i=0;i<9;i++){
      const a=i*37-58;
      s+=club(...polar(a,11.38),a+12)+planter(...polar(a+15,12.5),1.16);
    }
  }
  return face(s,.073);
}

function shrub(x,y,r){
  const c=pick(['#3e7235','#3e8752','#257458','#699535','#7d9e3f']);
  return at(x,y,dot(0,0,r,'#305838','stroke-width=".045"')+seq(7,i=>{
    const [a,b]=polar(i*51,r*.41);
    return disk(a-.12*r,b-.08*r,r*.48,c)+disk(a-.19*r,b-.23*r,r*.22,'#acbe50');
  }));
}
// Plan coordinates relative to the fig. The five roundSolid footprints
// and eleven buttress tips come from moretonBayFig in src/42-fig.js.
// The dotted walk at r=5.45 is the route exercised in test/walk.json.
const figFeet=[[7.57,1.67,.55],[3.70,8.07,.83],[-7.59,1.12,1.19],[-5.54,-4.07,.48],[1.31,-7.08,.86]];
const buttresses=[[4.08,-.48],[2.8,2.51],[-.29,2.7],[-.43,3.09],[-2.93,.91],[-2.63,-.69],
  [-2.71,-1.16],[-1.67,-2.63],[-.61,-3.29],[1.08,-4.11],[4,-1.48]];
// Approximate edge of the overhead foliage, sampled in 15° sectors
// from the furthest corners of the painted sprays at rest.
const crownRadii=[13.55,14.41,14.36,15.37,15.52,14.48,14.15,13.5,12.85,12.26,15.39,15.48,
  14.49,13.75,13.06,14.15,13.42,12.28,13.83,13.95,13.42,12.76,13.22,12.89];
const crownEdge='M'+pts(crownRadii.map((r,i)=>polar(i*15,r)))+'Z';
const fernTable=[-.8,-16.6],orchardTable=[14.2,9.1];
const poolBench=[7.42,-9.46],eastBench=[17.65,0];
const mainWidth=2.45,spurWidth=1.75;
const gardenPaths=[
  'M-11 11 C-11 8 -12.45 7 -12.45 3 C-12.45 -6 -9.5 -11.9 -1 -11.9 C4.3 -11.9 10.6 -4.1 11.6 0 S10 10.9 3 11.65 Q-1 12 -5 11 Q-8 10.3 -11 11 Z',
  'M-15.7 11 H-11 V15.7',
  'M-3.8 -11.62 Q-2 -13.1 -2.7 -14.3 L-.8 -16.6',
  'M11.6 0 Q14.3 1 17.65 0',
  'M10.45 6.54 Q11.45 8.6 14.2 9.1'
];
const lilyPool='M2.4 -14.5 C3 -18.3 8.8 -17 12 -13.4 S17.85 -6 15.6 -4.5 C12.3 -2.3 12.8 -6.6 10.7 -8.7 Q8.55 -12.18 4.8 -12.45 Q2.1 -13 2.4 -14.5Z';
function gardenIdeas(){
  seed=2000;
  let s='';
  // Leave the central lawn open. The south-west corner also carries
  // the tea drinker's walk from the promenade to (-12.45,6.35).
  for(const [a,b] of [[164,258],[276,341],[9,18],[39,43]]){
    for(let i=a;i<=b;i+=3.8)s+=shrub(...polar(i,17.1+rand()*1.75),.7+rand()*.63);
  }
  for(const [x,y,r] of [[-16,3,3.2],[-17,-2,2.6],[-14,-7,3.1],[-11,-11,2.8],
    [-7.8,-14.5,3.05],[-8,-5.7,1.62],[-15,6.1,1.78],[16.4,4.8,1.84]]){
    s+=palms(x,y,r,1);
  }
  for(const [x,y] of [[-5,-16.1],[-4.8,-14.2],[1.9,-17.8],[1.76,-15.7],[10,13.4],[14,12.1],[16.8,7.3]])
    s+=palms(x,y,1.43,0);
  // A generous through route and narrower spurs to the two tables.
  for(const edge of [true,false])gardenPaths.forEach((d,i)=>{
    s+=path(d,'none',edge?'#98763d':'#ffe6ac',(i<2?mainWidth:spurWidth)+(edge?.28:0));
  });
  s+=path(lilyPool,'#389895',cream,.38)+path('M3.3 -14.6 Q5 -17 8 -15.5 M11 -12.9 Q14.7 -9.7 15 -7','none','#95dbbf',.22);
  for(const [x,y] of [[4,-14.4],[5.3,-13.7],[6.3,-14.2],[11,-11.3],[13.2,-9.6],[14,-8.6],[14.5,-6.8]])
    s+=dot(x,y,.58,'#86b147')+disk(x-.15,y-.13,.19,white)+disk(x-.15,y-.13,.09,gold);
  // The paths pass behind both benches.
  for(const [x,y,a] of [[...poolBench,40],[...eastBench,90]]){
    s+=at(x,y,disk(0,0,1.98,'#ffe6ac')+rect(-1.36,-.31,2.72,.71,red,.19)+
      rect(-1.35,.17,2.7,.21,sand,.07)+person(-.55,-.84,sea,90)+person(.7,-.85,red,240),a);
  }
  for(const [x,y] of [fernTable,orchardTable]){
    s+=dot(x,y,2.32,'#ffe6ac','stroke="#c29055" stroke-width=".11"')+club(x,y,-13);
  }
  for(const [x,y] of [[4.5,14.1],[7.2,13.4],[9.9,12.25],[5.2,16.9],[8.2,16],[11,14.66]])
    s+=shrub(x,y,1.36)+seq(6,j=>at(x,y,disk(...polar(j*60,.78),.18,gold)));
  for(let i=0;i<4;i++){
    s+=at(-5.9+i*2.2,15.58,rect(-.65,-2.25,1.3,4.5,cream,.21)+
      seq(7,j=>disk(0,-1.86+j*.61,.35,i%2?sea:'#679040')));
  }
  s+=path('M.7 17.83 H-5.9 Q-8.3 17.83 -9 15.7','none','#be7a26',.34);
  return s;
}
function figPlan(built){
  let s=disk(0,0,3.3,'#92704d');
  for(const [x,z] of buttresses){
    const l=Math.hypot(x,z);
    s+=at(0,0,path('M1 -.73 Q2.3 -.45 '+l+' 0 Q2.1 .23 1 .64Z','#996948',ink,.09)+
      path('M1.1 -.51 Q2 -.27 '+l+' 0 L1.2 -.04Z','#e7ba77','none'),Math.atan2(z,x)*180/Math.PI);
  }
  s+=dot(0,0,1.91,'#b18558')+dot(0,0,1.48,'#d7ae77')+dot(.13,-.1,.91,'#c39663');
  for(const [x,z,r] of figFeet){
    s+=disk(x,z,r+.29,'#896849')+dot(x,z,r,'#634335')+
      seq(5,i=>at(x,z,dot(...polar(i*72,r*.5),r*.41,'#c89965','stroke-width=".06"')));
  }
  s+=dot(0,0,5.45,'none','stroke="#416d42" stroke-width=".17" stroke-dasharray=".1 .53"')+
    person(-3.7,4.1,red,40)+person(-4.4,3.23,sea,230);
  if(built){
    const limit='stroke="#9e391e" stroke-width=".15" stroke-dasharray=".29 .23"';
    s+=dot(0,0,4.3,'none',limit);
    for(const [x,z,r] of figFeet)s+=dot(x,z,r,'none',limit);
  }
  return s;
}
function greenhouse(built){
  seed=1979;
  let s=dot(0,0,21,cream)+dot(0,0,20.41,sea)+dot(0,0,20.25,'#c4cd75');
  s+=path(crownEdge,'#42764c','none',0,'opacity=".24"');
  s+=seq(110,i=>at(...polar(i*137,4.4+rand()*8),rect(0,0,.26,.11,pick(['#e3ac43','#899946','#b48332']),.05,'stroke="none"'),rand()*360));
  if(!built)s+=gardenIdeas();
  s+=path(crownEdge,'none','#215d4e',.17,'stroke-dasharray=".64 .38"')+figPlan(built);
  s+=seq(24,i=>at(0,0,rect(-.14,20.28,.28,.7,white),7.5+i*15));
  // Both openings are square to their passages, not radial to the dome.
  const gate=rect(-2,-.4,4,3.85,cream,.12)+rect(-2,0,4,.5,sea)+poly([[-.7,1.91],[0,.8],[.7,1.91]],red);
  s+=at(-15.7,11,gate,90)+at(-11,15.7,gate);
  return face(s,.099);
}
const gardenArt=greenhouse(false),builtGarden=greenhouse(true);
function gardenRoof(){
  return gardenArt+path(crownEdge,'#27634b','none',0,'opacity=".78"')+dot(0,0,20.8,'url(#dome)')+
    seq(24,i=>at(0,0,line([[0,1],[0,20.72]],white,.2),7.5+i*15))+dot(0,0,1.82,'url(#roof)');
}

// Human figures in section give the steps and trees their scale.
function standing(x,y,c=sea){
  return at(x,y,disk(0,-1.61,.14,ink)+rect(-.16,-1.44,.32,.72,c,.1)+
    path('M-.09 -.8 L-.12 0 M.09 -.8 L.18 0','none',ink,.13)+line([[-.1,-1.36],[-.25,-1]],c,.11));
}
function sectionPit(){
  let s=path('M-6 0H-3.3V.45H2.23V.3H2.59V.15H2.95V0H6V.9H-6Z','#d4ad74')+
    rect(-3.17,-.41,.29,.86,red,.07)+rect(-2.95,-.01,.71,.46,red,.09)+
    rect(-1.85,-.08,.96,.08,white,.04)+rect(-1.42,0,.1,.45,sand)+standing(.21,.45)+standing(4,0,red);
  s+=path('M-6 -2.35V0 H-5.62 M-5.94 -2.35H-5.76V-.55H-5.94Z',tealGlass)+
    path('M-5.1 -1.04H-3.32 M2.17 -.31L2.79 -.95H3.28','none',ink,.026)+
    text(-4.22,-1.2,'Window walk',.36)+text(2.86,-1.12,'3 steps',.37)+text(-.52,1.42,'−0.45 m',.39);
  return face(s,.031);
}
function sectionGarden(){
  // Project the fig onto a west–east elevation so off-axis roots show.
  seed=1869;
  let s=path('M-21 0 A21 21 0 0 1 21 0Z','#acd4c6')+
    seq(7,i=>path('M-'+(3*i+2)+' 0 Q-'+(i*2)+' -21 0 -21 Q'+(i*2)+' -21 '+(3*i+2)+' 0','none',cream,.16));
  for(const [x,h,r] of [[-11,-9,3.54],[-8,-10.9,4.1],[-5.7,-13.6,3.83],[-1,-14.5,3.9],
    [3.3,-13.4,4.1],[7.2,-11.6,3.75],[10.5,-8.8,3.32],[-5,-8,2.8],[5,-8.3,2.83]]){
    s+=at(x,h,disk(0,0,r*.89,'#24573d')+seq(13,i=>{
      const [a,b]=polar(i*28,r*.56);
      return disk(a,b,r*(.31+.13*rand()),pick(['#3c7642','#386539','#24573d']))+
        disk(a-.12,b-.41,r*.23,'#669342');
    }));
  }
  for(const [x,h] of [[-11.4,4.5],[11,5.6],[-9.8,6.6],[9.4,7.7],[-7,10],[6.4,12.2]]){
    const b='M0 -'+(h+.7)+' Q'+(x*.42)+' -'+(h-1.6)+' '+(x*.7)+' -'+h+' L'+x+' -'+(h+1.6);
    s+=path(b,'none',ink,.95)+path(b,'none','#a27c54',.74)+path(b,'none','#c99f65',.21);
    for(let i=0;i<5;i++){
      const u=x*(.65+.045*i);
      s+=line([[u,-h-.42],[u+.18,-h+.44+rand()*(h-3.1)]],'#5d4332',.081);
    }
  }
  for(const [x,z,r] of figFeet){
    const h=x<0?4.46:5.23;
    s+=at(x,0,scale(r,path('M-1 0 Q-.18 -1 -.68 -'+(h/r)+' H.6 Q.1 -1 1 0Z','#9a724e')+
      line([[0,-h/r],[-.12,-.7],[.32,0]],'#dbba82',.24)));
  }
  s+=path('M-4.3 0 Q-1 -1 -1.42 -5 Q-1 -7 -.61 -10 L-1 -14 L.03 -14 Q.77 -12 .71 -9 Q.3 -2 4.2 0Z','#99734f')+
    path('M-2.6 0 Q-.28 -3 -.39 -9 Q.7 -2 2.8 0 L0 -.85Z','#d4ab73')+
    path('M-1.6 0 Q-.44 -1.1 .29 -5 L1.15 -7.7 Q-.13 -5 .21 0Z','#b5885d',ink,.11)+
    path('M-1.27 -2.63 Q-1.3 -4.83 -3.1 -6.8 Q-.73 -5.15 -.49 -3.68Z','#b5885d',ink,.09)+
    path('M-1.5 -13.1 Q-2.86 -13.1 -2.55 -14.6 Q-1.68 -16.3 .26 -15.36 Q2.18 -15.79 2.31 -13.9 Q2.47 -12.1 .19 -12.72Z','#386539','none')+
    standing(-4.77,0,red)+standing(15.7,0)+standing(16.6,0,red);
  s+=rect(-21,0,42,.75,cream)+rect(-16,.75,32,3.25,'#b38959')+rect(-16,2.97,32,1,sea)+
    line([[-22,4],[22,4]],ink,.2)+line([[-20.25,0],[20.25,0]],'#829536',.26);
  return face(s+text(0,-22.3,'Crown +25 m',1.45)+text(0,2.46,'Biosystems',1.26)+
    text(0,5.74,'32 m root chamber',1.28),.083);
}
