// Plan C is measured in metres. Only the overview uses crater coordinates.
// N is up throughout. Detail drawings have an origin at the room centre.
const towerAt=[-8,-41], gardenAt=[32,-17], gardenR=21, floorR=75, crest=89;
const shaft=3.56, pitR=3.3, rayRadius=12;
let loungeR=15;
const scale=(k,s)=>group(s,'scale('+k+')');
const face=(s,w=.1)=>group(s,'','stroke="'+ink+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"');
const oldMark=(x,y,r)=>dot(x,y,r,'none','stroke="#fff9ee" stroke-width="4"')+
  dot(x,y,r,'none','stroke="#ab2c14" stroke-width="2.4" stroke-dasharray="6 4"');
// The same floor and light for either size of lounge.
const groundArt=scale(floorR/41.8,basin())+rect(-100,-100,200,200,'url(#grid)',0,'opacity=".72"');
const station=railway(32)+lock()+tube(-19,7,11,3.6,-90)+
  tube(-5,-6,21.3,4,-90)+tube(-5,3.6,28,3.2,-90)+tube(21,-1.3,3.3,4)+tube(-8,-38,52,6)+hall()+water();
const road='M-12 29 H16 A9 9 0 0 0 25 20 V15 A5 5 0 0 1 30 10 H32 A27 27 0 0 0 32 -44 H5';
function service(){
  const cart=seq(3,i=>rect(-1.83,-2.14+1.67*i,3.66,1,ink,.29))+
    rect(-1.35,-2.72,2.7,5.44,cream,1)+rect(-1.35,-.3,2.7,.68,red)+
    dot(0,-1.7,1.32,'url(#glass)')+rect(-.98,.77,1.95,1.54,'url(#tube)');
  return path(road,'none','#998b80',5.9)+path(road,'none','#efc075',5.5)+
    path(road,'none','#756d70',5.12)+path(road,'none',cream,.22,'stroke-dasharray="1 3"')+
    at(25,15.1,cart)+at(53,-34,cart,135);
}
function subway(){
  const ramp=rect(-5,-1.8,10,3.6,'url(#tube)')+
    seq(6,i=>line([[i*1.6-4.3,-1.7],[i*1.6-4.3,1.7]],ink,.2))+
    rect(4.5,-2,1.2,4,ink)+rect(4.45,-1.95,.36,3.9,gold);
  return at(-25,-32,rect(-4.2,-1.8,8.4,3.6,'none',0,'stroke-dasharray=".7 .55" stroke-width=".34"')+
    at(-9,0,ramp)+at(9,0,ramp,180));
}
function loungeRoof(){
  const r=loungeR;
  return dot(0,0,r,cream)+dot(0,0,r-.5,red)+dot(0,0,r-1,cream)+dot(0,0,r-1.6,'url(#glass)')+
    seq(24,i=>at(0,0,line([[0,3.3],[0,r-1.5]],cream,.4),i*15))+
    dot(0,0,4.2,'url(#roof)')+dot(0,0,3.4,white)+dot(0,0,2.8,tealGlass);
}
const tealGlass='#67a4a0';
function disk(x,y,r,c){return dot(x,y,r,c,'stroke="none"')}
function trail(d,c=red){
  return path(d,'none',cream,2.24)+path(d,'none',c,1.26,'stroke-dasharray="2.4 2"');
}
function littleImpact(x,z,r){
  return at(x,z,dot(0,0,r,'#c4b197','stroke="#fcedcb" stroke-width=".8"')+
    disk(.16*r,-.12*r,.83*r,'#a19284')+disk(-.08*r,.09*r,.7*r,'#d7c6aa')+
    seq(8,i=>{const [a,b]=polar(i*35,r*(1.12+rand()*.32));return disk(a,b,.2+rand()*.51,'#847365')}));
}
const lowGround=littleImpact(38,42,6)+littleImpact(34,48,2.2)+littleImpact(-53,-8,4.7)+
  littleImpact(-44,28,2.9)+littleImpact(-3,62,3)+littleImpact(-10,65,1.1)+littleImpact(-27,-55,3.4);

// A section of a ray from the ground intersects the near rim or a
// simplified volume. Leave the space below raised floors open to light.
function inShadow(x,z){
  const u=-Math.cos(rad(35)),v=Math.sin(rad(35)),rise=Math.tan(rad(12));
  const b=x*u+z*v, rim=Math.sqrt(b*b+crest*crest-x*x-z*z)-b;
  if(12-Math.min(5,Math.max(0,(z+rim*v-65)*.6))>rise*rim)return true;
  for(let i=0;i<rim;i+=.75){
    const a=x+i*u,c=z+i*v,h=i*rise;
    const d=(a-towerAt[0])**2+(c-towerAt[1])**2;
    if((d<shaft**2&&h<15)||(d<loungeR**2&&h>13.4&&h<19.5))return true;
    if(h<3.2 || h>25)continue;
    if((a-gardenAt[0])**2+(c-gardenAt[1])**2+Math.max(0,h-4)**2<gardenR**2)return true;
    if((a>=-21 && a<=9 && c>=13 && c<=27 && h<9) ||
       (a>=4 && a<=18 && c>=2 && c<=10 && h<7) ||
       (h<7.5 && ((a>=-11 && a<=-5 && c>=-41 && c<=13) ||
         (a>=-5 && a<=16.3 && c>=-8 && c<=-4) ||
         (a>=19 && a<=23 && c>=-1.3 && c<=2) ||
         (a>=-5 && a<=23 && c>=2 && c<=5.2))))return true;
  }
  return false;
}
const shadeCache=new Map();
function shade(){
  if(!shadeCache.has(loungeR)){
    let marks='';
    for(let z=-75;z<75;z+=.75){
      const edge=Math.floor(Math.sqrt(75**2-z*z));
      let start=null;
      for(let x=-edge;x<=edge+1;x+=.75){
        if(x<edge && inShadow(x,z)){if(start===null)start=x;}
        else if(start!==null){ marks+='M'+start+' '+z+'H'+x+'v.75H'+start+'Z'; start=null; }
      }
    }
    shadeCache.set(loungeR,path(marks,'#202544','none',0,'opacity=".38"'));
  }
  return shadeCache.get(loungeR);
}
const walks=['M-12 -14 L-10 -20 V-32 H-49 L-54 -30','M-12 -14 H0 V11.5 H12 L14 24 L16 36 L11 52'];
function district(surface){
  const roofs=at(...gardenAt,gardenRoof())+at(...towerAt,loungeRoof());
  let s=groundArt+lowGround+service()+station+subway()+group(roofs,'',surface?'opacity=".38"':'');
  if(surface){
    s+=shade()+at(...towerAt,dot(0,0,shaft,'url(#tube)'))+trail(walks[0])+trail(walks[1],sea);
    for(const [x,z,c] of [[-54,-30,red],[11,52,sea]]){
      s+=dot(x,z,2,c,'stroke="#fff2cd" stroke-width=".7"')+dot(x,z,.63,white);
    }
    for(let i=0;i<3;i++)s+=at(-60+6*i,50+5*i,
      line([[-9,0],[6,0]],red,.92)+poly([[9,0],[5,-1.7],[5,1.7]],red),-35);
  }else{
    s+=trail('M-1.65 22.35 V20 H-8 V-41')+trail('M-8 -6 H21 V3.6 H-8',sea);
    s+=line([[6.55,21.94],[25,15.1]],red,.56,'stroke-dasharray="1 .94"')+dot(6.55,21.94,.85,gold);
  }
  return face(s,.26);
}

// A true-scale long section at x=-8. A 12 m crest on the northern
// radius has z=-sqrt(89²-8²). Move the panels beyond the new rim.
const crestZ=-Math.sqrt(crest**2-8**2), firstRow=-128;
function clearance(){
  const eye=towerAt[1]-loungeR+1;
  return (16.68+(8.5-16.68)*(crestZ-eye)/(firstRow-eye)-12).toFixed(2);
}
function towerCut(){
  const r=loungeR;
  const lift=rect(-shaft,-15,2*shaft,15,'url(#tube)')+rect(-2.87,-15,5.74,11,dark)+
    seq(48,i=>rect(-.44+Math.cos(i*Math.PI/9.6)*2.12,-4-i*11/48,.89,.16,cream))+
    rect(-.42,-15,.84,11,sand);
  return at(-41,0,lift+poly([[-r,-15],[r,-15],[3.56,-12.5],[-3.56,-12.5]],cream,ink)+
    rect(-r,-18.54,r*2,3.54,'url(#glass)')+path('M-'+r+' -18.54 Q0 -23 '+r+' -18.54Z',cream)+
    seq(12,i=>rect(-r+i*r/6,-18.54,.18,3.54,white))+rect(-r,-15.13,r*2,.71,red));
}
function sectionDistrict(){
  const link=rect(-38,-7.5,51,4.3,cream,.32)+rect(-38,-7.2,51,3.1,tealGlass)+
    seq(18,i=>rect(-38+i*2.83,-7.2,.26,3.2,cream))+
    seq(6,i=>rect(-34+8*i,-3.2,.86,3.2,cream));
  return face(path('M-72 0H35V3H-72Z','#cdb799')+link+towerCut()+
    rect(13,-9,14,5.8,cream,1.25)+rect(13.45,-8.25,13.1,2.8,'url(#glass)',.64)+rect(13,-5,14,.62,red)+
    text(-41,-22.3,'Artemis · +15 m',3.65)+text(-7,-10,'Promenade',3.68)+text(21,-11,'Arrivals',3.68)+
    text(-68,-1.42,'N',3.3)+text(32,-1.42,'S',3.3)+text(-6,7.22,'Deck +4 m',3.28),.17);
}
function sectionNorth(){
  const eye=-41-loungeR+1;
  const s=path('M-157 -8.5H-102L-95 -9L-91 -11L'+crestZ+' -12L-84 -9L-81 -7L-75 0H-16V5H-157Z','#ceba99')+
    path('M-157 -5H-101L-89 -10L-76 2H-16V5H-157Z','url(#hatch)','none')+
    seq(3,i=>at(firstRow-9*i,-8.5,poly([[0,0],[-.65,-1.7],[.55,0]],dark)+line([[-1,-1.8],[.8,-.4]],sea,.74)));
  return face(line([[-71,-1.68],[firstRow,-10.28]],red,.51,'stroke-dasharray="1 .8"')+
    s+towerCut()+line([[eye,-16.68],[firstRow,-8.5]],sea,.52)+dot(eye,-16.68,.74,white)+dot(-71,-1.68,.81,red)+
    text(-137,-14,'Solar field',4.4)+text(-92,-19,'Crest +12 m',4.25)+text(-41,-23,'Artemis',4.54)+
    text(-68,9.3,'Floor',4)+text(-151,2.5,'N',4),.2);
}
