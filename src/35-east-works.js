// The town makes its own streets. From Artemis, the northern end of
// the works rises behind the flats. The near sheds face the glasshouse.
// Plan coordinates are metres east and south of the visitor crater.
function eastWorks(courts){
  const town=new THREE.Group(),base=8.5;
  town.name='East Works';
  const court=courts(town,4);
  box(0xbab4af,345,base-.72,-57,302,1,374,3.4);
  for(const x of [263,351]){
    court(x,base,-191,teal);
    court(x,base,-106,teal);
    rod(ivory,[x,base+6,-191],[x,base+6,-15],2.7);
  }
  rod(ivory,[263,base+6,-191],[433,base+6,-191],2.7);
  rod(ivory,[433,base+6,-198],[433,base+6,-66],2.7);
  rod(ivory,[263,base+6,-15],[450,base+6,-15],2.7);
  town.add(flush(false));

  // West is local +Z, facing the lounge. The long glazed slopes
  // face north. Round the back of each roof into the next light.
  function hall(x,z,h,width,depth,bays){
    local(x,base,z,-PI/2,()=>{
      const front=depth/2,pitch=width/bays;
      const rise=6.5,r=pitch-2.8;
      // Extend the end caps of each quarter cylinder to meet the
      // foot of the sloping glass by moving each fan's centre to it.
      const vault=new THREE.CylinderGeometry(r,r,depth+1,6,1,false,0,PI/2);
      const p=vault.attributes.position;
      for(let i=0;i<p.count;i++)if(p.getX(i)===0 && p.getZ(i)===0)p.setX(i,-2.8);
      box(0xe4c89e,0,h/2-1,0,width,h+2,depth);
      box(navy,0,h-4,front,width-.8,4.6,.6);
      box(red,0,h-7.5,front,width,1.1,.8);
      for(let j=0;j<bays;j++){
        const u=j*pitch-width/2,lit=(j*7+x)%5<2;
        box(ivory,u+.5,h-3,front,1.1,8.5,1.2);
        // Lit panes in the long gallery above the loading doors.
        for(let i=0;i<3;i++){
          const pane=(pitch-1.6)/3;
          if(lit || (i+j+x)%7===0)
            box(i===1?0xffd69a:0xf79a4c,u+1.35+(i+.5)*pane,h-4,front+.36,pane-.44,3.15,.22,2);
        }
        stamp(vault,ivory,pose(u+2.8,h,0,-PI/2,0,0).scale(V(1,1,rise/r)));
        box(teal,u+1.4,h+rise/2,0,1.2,Math.hypot(rise,2.8),depth+1.5,0,0,0,-Math.atan2(2.8,rise));
        box(alloy,u+3,h+rise,0,2,.7,depth+1.8);
        box(0x446776,u+pitch*.45,h+1.45,front+.59,pitch*.45,1.9,.45);
        box(ivory,u+pitch*.45,h+1.45,front+.85,.48,2,.25);
        box(teal,u+pitch*.5,h-.65,front+.72,pitch,1,.4);
        box(0x565060,u+pitch*.5,h-12,front+.12,pitch-3,7,.46);
      }
    });
  }
  for(const [x,h] of [[257,15],[305,21],[402,18],[450,24]])hall(x,11,h,113,39,8);
  for(const [z,h] of [[-198,21],[-132,24],[-66,18]])hall(433,z,h,z===-66?38:48,59,5);
  // Station set across the northbound approach, and the three low
  // tanks at the southern end of the assembly lines.
  local(355,base,-15,0,()=>{
    box(ivory,0,6,0,50,13,31);
    box(red,0,12,0,51,2,32);
    tank(ivory,0,13,0,24,5,15);
  });
  for(const x of [263,296,329]){
    drum(ivory,x,base+6,93,13,13,13,0,0,0,16);
    drum(gold,x,base+10,93,13.2,2,13.2,0,0,0,16);
    tank(ivory,x,base+12,93,13,6,13);
    drum(teal,x,base+18,93,3,1,3,0,0,0,8);
  }
  // The travelling beam spans the transfer yard between the melting
  // shop and the moulds. Its open web shows against the black sky.
  local(397,base,-124,-PI/2,()=>{
    for(const x of [-38,38]){
      for(const s of [-1,1]){
        box(navy,x,1,s*4,9,3,3);
        rod(gold,[x,1,s*4],[x,42,s*2],1.6,0,1.15,6);
      }
      for(let j=0;j<4;j++){
        const side=j%2?1:-1;
        rod(gold,[x,3+9*j,side*(4-.5*j)],[x,12+9*j,-side*(3.5-.5*j)],.57,0,.57,5);
      }
    }
    for(const y of [42,48])box(gold,0,y,0,94,1.65,7);
    for(let i=0;i<16;i++){
      const side=i%2?1:-1;
      rod(gold,[-46+i*5.75,45+side*3,3],[-46+(i+1)*5.75,45-side*3,3],.65,0,.65,5);
    }
    // A pressure cab beside the hoist. Keep the two lifting lines
    // and the hook block clear of the ridge seen from Artemis.
    local(-14,0,0,0,()=>{
      box(ink,0,49,0,15,1,7.7);
      box(ivory,0,51,0,13,3.5,8);
      box(red,0,52.7,0,13.4,1.3,8.4);
      box(gold,5,41,4,7,7,5);
      box(navy,5,41.8,6.6,6.25,2.4,.4);
      for(const x of [-3,1])rod(alloy,[x,41.8,0],[x,34,0],.35);
      box(red,-1,34,0,8,2.3,4);
      drum(navy,-1,32,0,1.4,2,1.6,0,0,0,8);
    });
    town.add(gantryMast(44,48,0,3,.85,1.85));
  });
  // Closed hoppers feed the works. Short necks with dished caps,
  // flared shoulders and a pair of pipes leading into the melt shop.
  local(430,base,-196,-PI/2,()=>{
    for(const [x,h] of [[-14,44],[7,38]]){
      drum(ivory,x,h/2,0,8,h,8,0,0,0,14);
      drum(red,x,h-5,0,8.15,3,8.15,0,0,0,14);
      drum(ivory,x,h+2,0,8,4,4,0,0,0,14);
      drum(teal,x,h+4.4,0,4.2,1.4,4.2,0,0,0,12);
      tank(ivory,x,h+5,0,4,1.7,4);
      rod(alloy,[x,h-2,5],[x+13,18,12],1.7);
      box(sand,x-3,h/2,7.2,1.4,h,1.4);
    }
    town.add(gantryMast(-14,50,0,4,2.58,2));
  });
  town.add(flush(false));
  scene.add(town);
}
