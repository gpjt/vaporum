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
const gardenPaths=[
  'M-20 0 Q-16 0 -13 -3 C-10 -7 -12 -13 -5 -14 S9 -15 12 -9 Q15 -5 14 0 C13 7 11 12 4 14 S-8 12 -11 9 Q-16 5 -13 -3Z',
  'M-13 -3 C-8 -3 -9 3 -5 5 S0 4 4 4 Q10 4 14 0 H19.18',
  'M-5 -14 Q-4 -9 2 -7 T10 -3 L14 0',
  'M-15.35 13.1 L-11 9 M4 4 Q1 9 4 14'
];
const lilyPool='M-6 -5 C-9 -2 -5 3 -2 2 Q0 1 3 2 C8 3 9 -3 5 -4 Q2 -4 0 -6 Q-3 -8 -6 -5 Z';
function greenhouse(){
  seed=2000;
  let s=dot(0,0,21,cream)+dot(0,0,20.72,'#285c4b')+dot(0,0,20.37,'#aaba66');
  s+=seq(200,i=>shrub(...polar(i*1.8,16.9+rand()*2.38),.53+rand()*.83));
  s+=seq(82,i=>shrub(...polar(i*4.4,6.8+rand()*6.6),.5+rand()*1.08));
  for(const d of gardenPaths)s+=path(d,'none','#937844',2.98);
  for(const d of gardenPaths)s+=path(d,'none','#ffedbc',2.65);
  s+=path(lilyPool,'#56aaa3',cream,.48)+path('M-6 -3 Q-4 -6 -2 -5 M0 0 Q4 3 6 -1','none','#afe0c4',.16);
  for(const [x,y] of [[-4,-3],[-3,-4],[-5,-2],[4,-1],[5,0],[3,1]])s+=dot(x,y,.49,'#87b644')+disk(x+.2,y,.13,white);
  // Working hydroponics on the south side. A clear path runs past the rows.
  for(let i=0;i<4;i++){
    s+=at(-6.07+i*1.96,9.17,rect(-.65,-2.25,1.3,4.5,cream,.21)+
      seq(7,j=>disk(0,-1.86+j*.61,.35,i%2?sea:'#679040')),0);
  }
  s+=path('M-6.2 11.46 H-.14 M-4.11 11.46 L-8 14 L-14 15.1','none','#be7a26',.34);
  // Different silhouettes break up the canopy. Keep both gates clear.
  for(const [i,[x,y,r]] of [[-10,-11,3.1],[-13,-9,3.9],[-8,-7,3.6],[-15,-4,2.3],
    [0,-11,2.9],[5,-10,3.4],[9,-7,2.5],[10,0,2.2],[-9,4,3.1],[-11,1,2.2],
    [-17,5,3.1],[12,11,3.3],[5,15,2.25],[16,-6,2.63],[16,5,2.57]].entries())s+=palms(x,y,r,i%3);
  for(let i=0;i<6;i++){
    const x=6+3*(i%2),y=6+2.52*Math.floor(i/2);
    s+=shrub(x,y,1.39)+seq(6,j=>at(x,y,disk(...polar(j*60,.78),.18,gold)));
  }
  for(const [x,y,a] of [[-2,4.2,0],[17,0,90],[-1,-14,180],[-11,8,35]]){
    s+=at(x,y,disk(0,0,2.21,'#ffedbc')+rect(-1.36,.74,2.72,.71,red,.19)+
      rect(-1.35,1.27,2.7,.21,sand,.07)+person(-.55,-.26,sea,90)+person(.7,.12,red,240),a);
  }
  s+=dot(0,0,20.78,'none','stroke-width=".23"');
  s+=seq(32,i=>at(0,0,rect(-.12,19.94,.24,.9,white),i*11.25));
  for(const a of [180,139.53]){
    s+=at(0,0,rect(19.2,-1.73,2.1,3.46,cream,.21)+rect(20.3,-1.67,.66,3.34,sea)+
      poly([[20.73,0],[19.71,-.66],[19.71,.66]],a===180?red:gold),a);
  }
  return face(s,.099);
}
const gardenArt=greenhouse();
function gardenRoof(){
  return gardenArt+dot(0,0,20.8,'url(#dome)')+
    seq(18,i=>at(0,0,line([[0,1],[0,20.72]],white,.24),i*20))+dot(0,0,2.14,'url(#roof)');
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
  let s=path('M-21 0 A21 21 0 0 1 21 0Z','#acd4c6')+
    seq(7,i=>path('M-'+(3*i+2)+' 0 Q-'+(i*2)+' -21 0 -21 Q'+(i*2)+' -21 '+(3*i+2)+' 0','none',cream,.16));
  for(const [x,h] of [[-15.6,6],[-11.8,12],[-9,8],[-5,14],[7,10],[10,7],[14,9]]){
    const crown=x-Math.sign(x)*.68;
    s+=line([[x,0],[crown,-h]],'#88623e',.38)+at(crown,-h,seq(9,i=>
      at(0,0,path('M0 0 Q-1 -3 0 -4 Q1 -2 0 0Z',i%2?'#376635':'#6f9334'),i*31-120)));
  }
  return face(s+rect(-21,0,42,.86,cream)+rect(-3.5,0,7,.51,sea)+standing(-4.1,0,red)+standing(16,0)+standing(17,0,red)+
    text(0,-22.23,'Crown +25 m',1.55)+text(0,2.85,'Pool',1.56)+text(16,2.85,'East glass',1.56),.083);
}
