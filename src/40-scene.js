// Plan C. The promenade and the lounge share the tower centre.
const towerX=-8,towerZ=-41;
// Mark the interior finishes explicitly so a tube can have sun on its roof
// and warm reflected light inside, with a second route in shadow beneath.
function buildScene(){
  palette(); surface(); rover(); railway();
  arrivals(); parcelsOffice(); promenade(); garden(); tower(); excursion();
  startRailway();
  steamingDrinks(counterDrinks,.064,.86);
  ferryService(); // The ferry shadow shares ground with the railway and tanker.
}
function groundAt(x,z,y){
  if(z>300)ensureSquare();
  return walker.floorAt(x,z,y);
}
function barrier(x,z,w,d,y=4,top=y+3.4){
  colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:y,y1:top});
}
function deck(x,z,w,d,y=4){
  standOn(x-w/2,x+w/2,z-d/2,z+d/2,y);
  box(ivory,x,y-.41,z,w,.78,d);
  interior=true;
  box(0xe5ca9d,x,y-.017,z,w,.034,d);
  interior=false;
}
function leg(x,z){
  drum(rubber,x,.12,z,.68,.26,.56);
  drum(alloy,x,1.45,z,.38,2.7,.32);
  drum(red,x,1.05,z,.4,.32);
  drum(ivory,x,2.94,z,.35,.68,.94);
  roundSolid(x,z,.49,3.2);
}
function legend(label,sub,x,y,z,yaw=0,w=3,colour='#23374b'){
  const h=w*176/768;
  local(x,y,z,yaw,()=>{
    panel(ink,0,0,0,w+.12,h+.12,.13,.09);
    card(sign(label,sub,colour),0,0,.071,w,h);
  });
}
function pot(x,z,h,y=4){
  plant(x,z,y,h);shadow(x,z,1.63*h,1.63*h,y+.018);
  roundSolid(x,z,h*.32,y+h,y);
}
const sheen=sheet(256,128,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#e6b77513');g.addColorStop(.55,'#95dce905');g.addColorStop(1,'#e7915615');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.transform(1,0,-.55,1,0,0);c.fillStyle='#ffffe20c';
  c.fillRect(102,0,8,h);c.fillRect(115,0,2,h);c.fillRect(228,0,22,h);
});
// Straight glazed bays. Posts overlap at joints, never across a doorway.
function bay(x,z,w,yaw=0,y=4,h=3.45){
  const sideways=Math.abs(Math.sin(yaw))>.5;
  barrier(x,z,sideways?.26:w,sideways?w:.26,y,y+h);
  local(x,y,z,yaw,()=>{
    box(ivory,0,.1,0,w,.2,.29);
    box(red,0,-.18,0,w,.24,.31);
    box(sand,0,.205,0,w,.045,.36,1);
    box(ivory,0,h-.14,0,w,.28,.3);
    for(const s of [-1,1])box(ivory,s*(w/2-.078),h/2,0,.16,h,.31);
    frameOpening(0,h/2-.03,0,w-.12,h-.24,.11,.41,.19,sand,1);
    card(sheen,0,h/2,0,w-.24,h-.42,0,0,true).material.side=THREE.DoubleSide;
  });
}
function roof(x,z,w,d,y=7.5){
  box(ivory,x,y+.17,z,w,.38,d);
  interior=true;
  box(0xe3c18d,x,y-.07,z,w-.1,.13,d-.1);
  interior=false;
}
function strip(x,z,w,d,y=7.3){
  box(sand,x,y,z,w+.14,.12,d+.14);
  box(0xffffdc,x,y-.069,z,w,.047,d,2);
}
