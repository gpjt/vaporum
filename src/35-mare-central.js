// North over the solar field. The line under the civic avenue is the
// centre line of the station on the plan. All heights above the mare.
function mareCentral(courts){
  const town=new THREE.Group(),base=8.5;
  town.name='Mare Central';
  const court=courts(town,12);
  // The eastern streets descend into a hollow behind the impact ridge.
  // Leave the camp on the rim silhouetted against the open sky.
  box(0xbab4af,-37,base-1,-345,133,1,278,3.4);
  box(0xbab4af,-165,base-11,-345,201,1,296,3.4);
  box(0xbab4af,120,base-28,-345,186,1,296,3.4);
  for(const side of [-1,1]){
    let last=[-25,base+6,-345];
    for(let i=0;i<2;i++){
      const x=-25+side*(95+i*85),z=-345+i*27;
      const y=base+(side<0?(i?-4:5):(i?-22:-4)),rise=i?5:7;
      rod(ivory,last,[x,y+6,z],3);
      last=[x,y+6,z];
      rod(ivory,[x,y+6+rise,z-84],[x,y+6-rise,z+84],2.5);
      for(let j=-1;j<=1;j++)court(x,y-rise*j,z+j*84,i?gold:teal);
    }
  }

  // Inset the lit panes into the same flat facets as the glazing.
  function pane(a,b,y,h,colour){
    const dx=b[0]-a[0],dz=b[1]-a[1];
    box(colour,(a[0]+b[0])/2,y,(a[1]+b[1])/2,.84*Math.hypot(dx,dz),h,.35,2,0,-Math.atan2(dz,dx));
  }
  // The reading rooms project above the entrance. Deep yellow sun
  // shades and a low, broad lantern distinguish them from the flats.
  local(-25,base,-274,0,()=>{
    drum(ivory,0,4,0,24,8,27);
    drum(navy,0,11,0,29,6,29,0,0,0,36);
    for(let i=0;i<36;i++)local(0,0,0,i*PI/18,()=>{
      box(ivory,0,11,29,1,6,1);
      if(i%5===1 || i%7===0)pane([0,29],[29*Math.sin(PI/18),29*Math.cos(PI/18)],11,3.8,0xffcb78);
    });
    drum(ivory,0,8,0,26,2,31);
    drum(gold,0,14,0,32,1.8,31.5,0,0,0,36);
    drum(ivory,0,16,0,31.5,2.5,24,0,0,0,36);
    drum(navy,0,18,0,14,2.5);
    for(let i=0;i<16;i++)local(0,0,0,i*PI/8,()=>box(ivory,0,18,14,.62,2.6,.64));
    drum(gold,0,19.5,0,14.9,1,14);
    tank(bone,0,19.7,0,14,1.8,14);
  });

  // The market hall at the far end of the avenue. A fan of arches
  // over blue-green glass, with an open strip of windows below.
  local(-25,base,-410,0,()=>{
    drum(ivory,0,7,0,32,14);
    drum(navy,0,15,0,32,3);
    drum(ivory,0,17,0,34,2);
    const roof=pose(0,18,0,0,0,0).scale(V(1,.88,1));
    stamp(new THREE.SphereGeometry(33,32,10,0,TAU,0,PI/2),0x51b9be,roof.clone(),.6);
    const arch=new THREE.TorusGeometry(33,.81,5,16,PI);
    for(let i=0;i<8;i++)stamp(arch,ivory,roof.clone().multiply(new THREE.Matrix4().makeRotationY(i*PI/8)));
    drum(gold,0,47,0,6,1.4);
  });

  // Two oval office towers. The concrete-coloured cores carry the
  // service lifts up past continuous runs of tinted ribbon windows.
  const course=new THREE.CylinderGeometry(1,1,1,16);
  for(const side of [-1,1])local(-25+side*41,base,-308,0,()=>{
    const floors=side<0?14:11,h=8+floors*3.65;
    const ring=(c,y,dy,r=1)=>stamp(course,c,pose(0,y,0,0,0,0).scale(V(12*r,dy,19*r)));
    ring(ivory,4,8,.93);
    ring(0x244456,(h+8)/2,h-8);
    const edge=j=>[12*Math.sin(j*PI/8),19*Math.cos(j*PI/8)];
    for(let i=0;i<floors;i++){
      const y=8+i*3.65;
      ring(i===floors-2?teal:ivory,y,1.36,1.04);
      for(let j=-2;j<2;j++){
        const a=edge(j),b=edge(j+1),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        if(ripple(i*3.1+side,j*8.6)>.31)pane(a,mid,y+1.83,1.6,0xffd18c);
        if(ripple(j*4.3,i*2.7+side)>.38)pane(mid,b,y+1.83,1.6,0xffe6ac);
      }
    }
    for(const s of [-1,1]){
      box(ivory,s*10.4,h*.5,0,4.4,h,21);
      box(teal,s*10.5,h*.5,10.6,1.6,h-3,.6);
    }
    ring(ivory,h,2,1.08);
    ring(teal,h+1.7,1.6,.95);
    tank(ivory,0,h+2,0,11.8,3,18.3);
    drum(ivory,0,h+5,-4,5,4,4,0,0,0,12);
    drum(red,0,h+7,-4,4.1,1);
    drum(ivory,0,h+12.75,-4,.65,11.5,.32,0,0,0,6);
    // About three times as far from the glass as the ferry gantry.
    town.add(gantryMast(0,h+18.5,-4,.5,side<0?1.63:.46,1.5));
    if(side<0)drum(alloy,2,h+9,-4,.32,7,.25,0,0,0,6);
  });
  local(-25,base,-345,0,()=>{
    box(ivory,0,6,0,106,12,38);
    box(red,0,12,0,104,2,36);
    rod(ivory,[0,8,-65],[0,8,71],6);
    rod(ivory,[-41,8,37],[41,8,37],3);
    rod(ivory,[-44,8,-36],[44,8,-36],3);
    for(const x of [-44,44]){
      drum(ivory,x,10,-36,13,20);
      drum(red,x,19,-36,13.3,1.6);
      tank(ivory,x,20,-36,13,4,13);
    }
  });
  town.add(flush(false));
  scene.add(town);
}
