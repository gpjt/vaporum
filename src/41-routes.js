// Plan B garden, water gallery and the tower. Sampling a circular wall
// with small overlapping posts keeps the walking boundary round.
function roundDeck(x,z,r,y,hole=0){
  floors.push({x0:x-r,x1:x+r,z0:z-r,z1:z+r,y,
    in:(a,b)=>{const d=Math.hypot(a-x,b-z);return d<=r && d>=hole;}});
  interior=true;
  if(!hole)drum(0xe5ca9d,x,y-.09,z,r,.18,r,0,0,0,64);
  else stamp(new THREE.RingGeometry(hole,r,80),0xe5ca9d,pose(x,y,z,-PI/2,0,0));
  interior=false;
}
function circularWall(x,z,r,y,h,open){
  for(let i=0;i<128;i++){
    const a=TAU*i/128,dx=r*Math.sin(a),dz=r*Math.cos(a);
    if(!open(dx,dz))roundSolid(x+dx,z+dz,.12,y+h,y);
  }
}
function garden(){
  roundDeck(13,-10,10,4);
  drum(ivory,13,3.54,-10,9.56,.72,10,0,0,0,64);
  drum(teal,13,3.5,-10,9.9,.26,10,0,0,0,64);
  for(let i=0;i<8;i++)leg(13+8*Math.cos(i*PI/4),-10+8*Math.sin(i*PI/4));
  circularWall(13,-10,10,4,4,(dx,dz)=>(dx<-7.8&&dz>2&&dz<6)||(dz>9&&Math.abs(dx)<2));
  // Clear ribs and very lightly green glass.
  const dome=new THREE.Mesh(new THREE.SphereGeometry(10,48,18,0,TAU,0,PI/2),
    new THREE.MeshBasicMaterial({color:0x9fe5bb,transparent:true,opacity:.105,side:THREE.DoubleSide,depthWrite:false}));
  dome.position.set(13,4,-10);scene.add(dome);
  for(let i=0;i<16;i++){
    const a=(i+.5)*PI/8;
    const point=t=>[13+10*Math.cos(t)*Math.cos(a),4+10*Math.sin(t),-10+10*Math.cos(t)*Math.sin(a)];
    for(let j=0;j<10;j++){
      const [x,,z]=point(0);
      if(j<3&&((x<6&&z>=-8.3&&z<=-3.7)||(z>-.5&&Math.abs(x-13)<2.2)))continue;
      rod(ivory,point(j*PI/20),point((j+1)*PI/20),.086);
    }
  }
  hoop(ivory,13,8,-10,Math.sqrt(84),.11,PI/2,0,0,64);
  drum(teal,13,13.97,-10,1.3,.24);
  deck(13,1,4,3);roof(13,1,4,3);
  for(const x of [11,15])bay(x,1,3,PI/2);
  deck(11,3.6,14,3.2);roof(11,3.6,14,3.2);
  bay(7.5,2,7);bay(16.5,2,3);bay(11,5.2,14);
  for(const x of [4,18])bay(x,3.6,3.2,PI/2);
  for(const x of [6.8,11,15.2]){
    drum(teal,x,1.93,7.36,1.84,3.76);
    oval(alloy,x,3.73,7.36,1.84,.62,1.84,1);
    drum(ivory,x,3.61,7.36,1.88,.29);
    roundSolid(x,7.36,1.86,4.2);
    rod(gold,[x,4.3,7.36],[x,4.84,7.36],.17);
  }
  rod(gold,[6.8,4.84,7.36],[15.2,4.84,7.36],.17);
  rod(gold,[13,3.22,-4],[13,3.22,7.36],.23);
  leg(5,3.6);leg(17,3.6);
  flush();
  interior=true;
  for(const x of [10.4,13,15.6]){
    box(teal,x,4.34,-10,1.6,.68,8.6);
    box(bone,x,4.72,-10,1.7,.12,8.7);
    barrier(x,-10,1.68,8.6);
    for(let j=0;j<6;j++)plant(x,-13.6+1.43*j,4.77,.67+.49*rand());
  }
  for(const [x,z] of [[6,-12],[8,-15.8],[14,-17.5],[18,-15],[19,-5.7],[9,-4.5]])pot(x,z,1.6);
  box(red,19.36,4.48,-10,.8,.24,2.52);
  box(red,19.03,4.83,-10,.21,.65,2.52);
  for(const z of [-11,-9])drum(ivory,19.36,4.21,z,.24,.42);
  barrier(19.36,-10,.8,2.52);
  legend('Water gallery','RECLAMATION   /   03',13,6.83,.41,PI,3.03,'#156965');
  flush(false);interior=false;
}

function tower(){
  const cx=-8,cz=-24,angle=(x,z)=>Math.atan2(x-cx,z-cz);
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
  standOn(-10,-6,-21,-20.4,4);
  // Join the flat end of the promenade to the curved stair enclosure.
  box(ivory,cx,3.83,-20.81,4.2,.32,.82);
  box(ivory,cx,7.62,-20.81,4.2,.32,.82);
  for(const s of [-1,1]){
    box(ivory,cx+s*2.45,5.73,-20.43,1.12,3.56,.22);
    box(teal,cx+s*2,5.73,-20.8,.3,3.56,.85);
    barrier(cx+s*2.45,-20.43,1.12,.22);
    barrier(cx+s*2,-20.8,.22,.85);
  }
  for(let i=0;i<48;i++){
    const a=i*TAU/48,door=Math.cos(a)>.8 && Math.abs(Math.sin(a))<.55;
    const bottom=door?7.46:3.2;
    box(ivory,cx+r*Math.sin(a),(bottom+14.87)/2,cz+r*Math.cos(a),.5,14.87-bottom,.16,0,0,a);
  }
  for(const y of [3.47,8.25,12.76])hoop(red,cx,y,cz,r,.16,PI/2);
  drum(sand,cx,9.46,cz,1,11.02);
  flush(); // The entire shaft casts a shadow, including the entrance.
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
  roundDeck(cx,cz,7.5,15,hole);
  // Conical skirt is hollow so it never cuts across the steps.
  stamp(new THREE.CylinderGeometry(7.5,3.58,1.66,56,1,true),ivory,pose(cx,14.12,cz,0,0,0));
  hoop(red,cx,14.82,cz,7.38,.22,PI/2,0,0,64);
  circularWall(cx,cz,7.38,15,4,()=>false);
  for(let i=0;i<20;i++){
    const a=i*PI/10;
    local(cx,15,cz,a,()=>{
      box(ivory,0,.24,7.36,2.4,.48,.18);
      box(sand,0,.51,7.36,2.4,.08,.28,1);
      box(ivory,-1.16,1.78,7.32,.11,3.3,.19);
      card(sheen,0,1.83,7.34,2.34,2.61,0,0,true).material.side=THREE.DoubleSide;
      rod(ivory,[0,3.12,7.37],[0,4.56,2],.094);
      if(i<10||i>13){
        box(teal,0,.54,3.56,1.17,1.08,.12);
        box(gold,0,1.1,3.56,1.17,.08,.16);
        for(let j=-1;j<=1;j++){
          const t=a+j*.104;roundSolid(cx+3.56*Math.sin(t),cz+3.56*Math.cos(t),.13,16.14,15);
        }
      }
    });
  }
  hoop(ivory,cx,18.13,cz,7.36,.18,PI/2,0,0,64);
  drum(bone,cx,19.52,cz,2.15,.18);
  flush();
  interior=true;
  for(const x of [-13,-3]){
    seat(x,-25.15,.24,red,15);table(x,-24,15);seat(x,-22.85,PI,red,15);
  }
  legend('Artemis','LOUNGE   /   +15 M',-8,17.65,-20.39,0,2.25);
  flush(false);interior=false;
}

function excursion(){
  // Ramp falls north, 4 m in 12. During the blockout both thresholds
  // are open, with fixed low jambs that never impede the through route.
  const slope=Math.atan(1/3);
  floors.push({x0:-17,x1:-13,z0:-11,z1:1,y:(x,z)=>(z+11)/3});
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
  for(const x of [-17.5,-12.5]){
    box(ivory,x,1.7,-11,1,3.4,.22);barrier(x,-11,1,.22,0);
  }
  for(const z of [-16.22,-11.78]){
    box(gold,-12,1.7,z,.29,3.4,1.56);barrier(-12,z,.29,1.56,0);
  }
  box(teal,-15,.004,-14,6,.008,6);
  legend('Surface','AIRLOCK   /   01',-12,3,-14,-PI/2,2.91);
  legend('Arrivals','AIRLOCK   /   01',-11.84,3,-14,PI/2,2.91);
  flush();
}
