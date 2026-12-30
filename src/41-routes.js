// Tower, ramp and the shared round walls.
function circularWall(x,z,r,y,h,open){
  // Keep the gap between posts smaller than a visitor at any radius.
  const count=Math.max(128,Math.ceil(TAU*r/.28));
  for(let i=0;i<count;i++){
    const a=TAU*i/count,dx=r*Math.sin(a),dz=r*Math.cos(a);
    if(!open(dx,dz))roundSolid(x+dx,z+dz,.12,y+h,y);
  }
}
function tower(){
  const cx=towerX,cz=towerZ,angle=(x,z)=>Math.atan2(x-cx,z-cz);
  // From the south landing walk east round the core, gaining 4.4 m
  // per revolution. Each lap is a separate floor in the same footprint.
  const r=3.56,turns=2.5,rise=11/(turns*TAU),steps=80;
  drum(alloy,cx,1.66,cz,r,3.32);roundSolid(cx,cz,r,3.27);
  roundSolid(cx,cz,.99,15.2,4);
  circularWall(cx,cz,r,4,3.5,(dx,dz)=>dz>2.8&&Math.abs(dx)<1.9);
  circularWall(cx,cz,r,7.5,7.1,()=>false);
  for(let lap=0;lap<=2;lap++){
    const offset=lap*TAU;
    floors.push({x0:cx-r,x1:cx+r,z0:cz-r,z1:cz+r,
      in:(x,z)=>{
        const t=angle(x,z)+offset;
        return Math.hypot(x-cx,z-cz)<=r+.06 && t>=-1.08 && t<=5*PI;
      },
      y:(x,z)=>4+Math.max(0,angle(x,z)+offset)*rise});
  }
  // Flat threshold at the top, then the annulus around the stairwell.
  floors.push({x0:cx-r,x1:cx+.12,z0:cz-r,z1:cz,y:15,
    in:(x,z)=>Math.hypot(x-cx,z-cz)<r+.1 && angle(x,z)<-2.05});
  // Fill the small crescents either side of the entrance.
  standOn(-10,-6,cz+3,cz+3.6,4);
  // Join the flat end of the promenade to the curved stair enclosure.
  box(ivory,cx,3.83,cz+3.19,4.2,.32,.82);
  box(ivory,cx,7.62,cz+3.19,4.2,.32,.82);
  for(const s of [-1,1]){
    box(ivory,cx+s*2.45,5.73,cz+3.57,1.12,3.56,.22);
    box(teal,cx+s*2,5.73,cz+3.2,.3,3.56,.85);
    barrier(cx+s*2.45,cz+3.57,1.12,.22);
    barrier(cx+s*2,cz+3.2,.22,.85);
  }
  for(let i=0;i<48;i++){
    const a=i*TAU/48,door=Math.cos(a)>.8 && Math.abs(Math.sin(a))<.55;
    const bottom=door?7.46:3.2;
    box(ivory,cx+r*Math.sin(a),(bottom+14.87)/2,cz+r*Math.cos(a),.5,14.87-bottom,.16,0,0,a);
  }
  for(const y of [3.47,8.25,12.76])hoop(red,cx,y,cz,r,.16,PI/2);
  drum(sand,cx,9.46,cz,1,11.02);
  flush(); // The entire shaft casts a shadow, including the entrance.
  towerStructure(cx,cz);
  glazingDock(cx,cz);
  interior=true;
  legend('Artemis  →','LOUNGE   /   +15 M',cx,5.87,cz+1.03,0,1.65);
  // One continuous landing at each end. Match the upper ring's radius
  // and angular divisions exactly, with no stack of coplanar treads.
  const hole=3.41;
  for(const [y,start,radius] of [[4,-1.1,3.55],[15,PI,hole]]){
    const arc=new THREE.RingGeometry(.98,radius,14,1,start-PI/2,14*TAU/80);
    stamp(arc,ivory,pose(cx,y,cz,-PI/2,0,0));
  }
  for(let i=0;i<steps;i++){
    const a=(i+.5)*5*PI/steps, y=4+(i+.5)*11/steps;
    local(cx,y,cz,a,()=>{
      box(i%8===0?gold:ivory,0,-.116,2.28,.72,.23,2.68);
      box(teal,-.29,.004,3,.058,.018,.92);
      box(bone,0,.62,1.04,.22,.115,.08,2);
    });
  }
  flush(false);interior=false;
  artemis(cx,cz,hole);
}

const lockRamp={x0:-17,x1:-13,z0:-11,z1:1,y:(x,z)=>(z+11)/3};
function onLockRamp(x,z){
  return x>=lockRamp.x0 && x<=lockRamp.x1 && z>=lockRamp.z0 && z<=lockRamp.z1;
}
function excursion(){
  // Ramp falls north, 4 m in 12. The inner threshold is at the foot of the ramp.
  const slope=Math.atan(1/3);
  floors.push(lockRamp);
  standOn(-17,-13,1,3,4);
  box(ivory,-15,1.84,-5,4,.3,Math.hypot(4,12),0,-slope);
  box(ivory,-15,3.83,2,4,.34,2);
  box(ivory,-15,5.51,-5,4,.23,Math.hypot(4,12),0,-slope);
  roof(-15,2,4,2);
  for(const x of [-17,-13]){
    const end=x===-17?1:0;
    box(ivory,x,1.75+(11+end)/6,-5.5+end/2,.21,3.8,(11+end)/Math.cos(slope),0,-slope);
    box(teal,x+(x===-17?.12:-.12),1.05+(11+end)/6,-5.5+end/2,.11,.24,(11+end)/Math.cos(slope),0,-slope);
    barrier(x,-5.5+end/2,.21,11+end,0,8);
  }
  // Close the west and south sides of the upper landing.
  bay(-17,2,2,PI/2);bay(-15,3,4);
  // Enclose the wedge below the descending floor.
  for(let i=1;i<12;i++){
    box(sand,-15,i/6,-10.5+i,3.93,i/3,.999);
    barrier(-15,-10.5+i,3.94,1,0,i/3);
  }
  box(ivory,-15,1.7,-17,6,3.4,.24);barrier(-15,-17,6,.24,0);
  box(ivory,-18,1.7,-14,.24,3.4,6);barrier(-18,-14,.24,6,0);
  box(ivory,-15,3.53,-14,6,.27,6);
  for(const side of [-1,1]){
    barrier(-15+side*2.14,-11,1.72,.38,0,3.4);
    barrier(-12,-14+side*2.14,.38,1.72,0,3.4);
  }
  box(teal,-15,.004,-14,6,.008,6);
  flush();
  buildLock();
}
