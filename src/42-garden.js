// Plan C. Both doors meet the hemisphere obliquely. The two tubes
// intersect the same arc, reflected about the south-west diagonal.
function garden(){
  const cx=32,cz=-17,r=21;
  const door=(dx,dz)=>dx<0 && dz>0 && ((dz>9 && dz<13)||(-dx>9 && -dx<13));
  floors.push({x0:cx-r,x1:cx+r,z0:cz-r,z1:cz+r,y:4,
    in:(x,z)=>Math.hypot(x-cx,z-cz)<=r});
  // Keep a narrow service strip under the glazing. The lawn meets
  // its inner edge and the two ochre thresholds cover the joins.
  const lawnRadius=20.25;
  interior=true;
  let inner=lawnRadius;
  for(const [outer,c] of [[20.33,teal],[20.41,gold],[r,0xe5ca9d]]){
    stamp(new THREE.RingGeometry(inner,outer,96),c,pose(cx,4,cz,-PI/2,0,0));
    inner=outer;
  }
  interior=false;
  stamp(new THREE.CylinderGeometry(r,r,.18,96,1,true),ivory,pose(cx,3.91,cz));
  circularWall(cx,cz,r,4,4,door);
  drum(ivory,cx,3.53,cz,19.92,.74,r,0,0,0,96);
  drum(teal,cx,3.56,cz,20.78,.28,21.04,0,0,0,96);
  drum(red,cx,3.79,cz,21.02,.12,21.06,0,0,0,96);
  gardenFoundation(cx,cz);
  flush();

  // The lower panels finish exactly against each side of the passages.
  // Leave their two openings out of both the glass and the sill.
  const positions=[],indices=[];
  const point=(a,t)=>[cx+r*Math.cos(t)*Math.cos(a),4+r*Math.sin(t),cz+r*Math.cos(t)*Math.sin(a)];
  const low=Math.asin(9/r),high=Math.asin(13/r);
  const angles=Array.from({length:97},(_,i)=>TAU*i/96);
  angles[30]=PI/2+low;angles[34]=PI/2+high;
  angles[38]=PI-high;angles[42]=PI-low;
  for(const a of angles)for(let j=0;j<=18;j++)positions.push(...point(a,j*PI/36));
  for(let i=0;i<96;i++){
    const a=angles[i],b=angles[i+1];
    const [x,,z]=point((a+b)/2,0),open=door(x-cx,z-cz);
    for(let j=0;j<18;j++){
      if(open && j<2)continue;
      const k=i*19+j;
      indices.push(k,k+1,k+19,k+19,k+1,k+20);
    }
    if(!open){
      const p=point(a,0),q=point(b,0);
      local((p[0]+q[0])/2,4,(p[2]+q[2])/2,PI/2-(a+b)/2,()=>{
        const w=2*r*Math.sin((b-a)/2);
        box(ivory,0,.14,0,w+.011,.31,.39);
        box(teal,0,.292,0,w+.01,.055,.41);
      });
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setIndex(indices);
  const glass=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({
    color:0x9fe5cd,transparent:true,opacity:.115,side:THREE.DoubleSide,depthWrite:false
  }));
  glass.name='Garden glass';scene.add(glass);

  // Taper the rafters up to a glazed oculus. The principal ones have
  // larger feet, with a colour band just below the first ring.
  for(let i=0;i<24;i++){
    const a=angles[2+i*4],main=i%2===0;
    const width=j=>(main?.153:.108)*(1-j*.029);
    for(let j=0;j<17;j++)
      rod(ivory,point(a,j*PI/36),point(a,(j+1)*PI/36),width(j),0,width(j+1),6);
    const [x,,z]=point(a,0);
    drum(ivory,x,4.52,z,.255,1.04,.17,0,0,0,10);
    drum(main?teal:gold,x,4.83,z,.205,.135,.2,0,0,0,10);
  }
  for(const j of [2,5,8,11,14,17]){
    const t=j*PI/36;
    hoop(ivory,cx,4+r*Math.sin(t),cz,r*Math.cos(t),j===2?.143:.072,PI/2,0,0,96);
  }
  hoop(teal,cx,24.8,cz,1.82,.18,PI/2,0,0,48);
  hoop(gold,cx,24.96,cz,1.78,.069,PI/2,0,0,48);
  flush();
  gardenLinks();
  moretonBayFig(cx,cz,lawnRadius);
  const savedSeed=seed;
  interior=true;
  gardenSeats(cx,cz);
  gardenPool(cx,cz);
  gardenPlanting(cx,cz);
  gardenHolly(cx,cz);
  interior=false;
  seed=savedSeed;
}

// A 32 m root chamber beneath the 42 m deck. Keep the whole shaded
// circuit clear at head height, including the link to water reclamation.
function gardenFoundation(cx,cz){
  const badge=sheet(640,192,c=>{
    c.fillStyle='#175955';c.fillRect(0,0,640,192);
    c.fillStyle='#ffbf38';c.beginPath();c.arc(94,71,47,0,TAU);c.fill();
    c.fillStyle='#fff4cb';
    for(const side of [-1,1]){
      c.save();c.translate(94,157);c.scale(side,1);c.beginPath();
      c.moveTo(3,0);c.bezierCurveTo(3,-47,30,-77,77,-80);
      c.bezierCurveTo(72,-30,49,-7,3,0);c.fill();c.restore();
    }
    c.font='bold 84px sans-serif';c.fillText('Biosystems',192,100,426);
    c.font='bold 36px monospace';c.fillText('GARDEN LIFE SUPPORT',196,155,420);
  });
  local(cx,0,cz,0,()=>{
    // Turn the wall out into the underside of the overhanging deck.
    profile(ivory,[[-.08,16,16],[2.65,16,16],[2.86,16.09,16.09],
      [3.04,16.33,16.33],[3.18,16.94,16.94]],0,96);
    for(const [colour,y0,y1,r] of [
      [navy,-.06,.29,16.13],[alloy,.29,.43,16.08],[teal,.58,.86,16.03],
      [gold,.93,.99,16.03],[teal,2.52,2.64,16.03]
    ])profile(colour,[[y0,r,r],[y1,r,r]],0,96);

    // Twenty-four ribs pick up the dome above. Alternate access panels
    // and enamel nameplates, with the remaining bays left plain.
    for(let i=0;i<24;i++)local(0,0,0,i*TAU/24,()=>{
      box(alloy,0,1.52,16,.077,2.48,.105);
      box(ivory,0,3,16.93,.36,.39,1.94);
      box(ivory,0,3.09,18.86,.34,.23,2.18);
      if(i%3===0){
        box(navy,0,2.94,18.8,.51,.12,.87);
        box(0xffe6aa,0,2.87,18.8,.38,.04,.68,2);
      }
    });
    for(let i=0;i<8;i++)local(0,0,0,(i*3+.5)*TAU/24,()=>{
      if(i%2===0){
        panel(teal,0,1.73,15.99,2.94,1.02,.21,.17);
        card(badge,0,1.73,16.104,2.78,.834);
      }else{
        panel(navy,0,1.54,16,1.86,1.53,.1,.23);
        panel(alloy,0,1.54,16.058,1.72,1.41,.054,.19);
        panel(ivory,0,1.54,16.084,1.57,1.26,.042,.15);
        for(let j=0;j<5;j++)box(navy,0,1.53+.105*j,16.11,1.09,.049,.025);
        for(const s of [-1,1]){
          box(teal,s*.55,1.15,16.13,.24,.14,.08);
          box(gold,s*.55,1.15,16.18,.16,.042,.04);
        }
      }
    });
  });
  roundSolid(cx,cz,16.14,3.14);
}

function gardenLinks(){
  // Stop each flat deck just short of the round one. A coloured sill
  // spans the wedge between them, above both floor finishes.
  deck(3.75,-6,17.5,4);roof(5.65,-6,21.3,4);
  standOn(12.5,16.3,-8,-4,4);
  box(ivory,14.4,3.64,-6,3.8,.7,4);
  for(const z of [-8,-4])for(let i=0;i<4;i++)bay(-5+(i+.5)*5.325,z,5.325);
  strip(5.55,-6,20.82,.2);
  leg(3,-6);leg(11,-6);

  deck(9,3.6,28,3.2);roof(9,3.6,28,3.2);
  standOn(19,23,-1.3,2,4);
  box(ivory,21,3.64,.35,4,.7,3.3);
  roof(21,.35,4,3.3);
  for(let i=0;i<4;i++)bay(-2+i*6,2,6);
  for(let i=0;i<5;i++)bay(-2.2+i*5.6,5.2,5.6);
  bay(19,.35,3.3,PI/2);bay(23,1.95,6.5,PI/2);
  strip(8.95,3.6,27.56,.18);
  strip(21,1.1,.18,4.23);
  leg(5,3.6);leg(17,3.6);
  for(const x of [6.8,11,15.2]){
    drum(teal,x,1.93,7.36,1.84,3.76);
    oval(alloy,x,3.73,7.36,1.84,.62,1.84,1);
    drum(ivory,x,3.61,7.36,1.88,.29);
    roundSolid(x,7.36,1.86,4.2);
    rod(gold,[x,4.3,7.36],[x,4.84,7.36],.17);
  }
  rod(gold,[6.8,4.84,7.36],[15.2,4.84,7.36],.17);
  rod(gold,[15.2,3.04,7.36],[15.2,3.04,3.6],.23);
  rod(gold,[15.2,3.04,3.6],[21,3.04,3.6],.23);
  rod(gold,[21,3.04,3.6],[21,3.04,-6],.23);
  for(const z of [-4.3,-1,2.3])drum(alloy,21,3.04,z,.268,.14,.268,0,PI/2);
  flush();

  interior=true;
  box(0xe3b56c,14.4,4,-6,3.8,.025,4);
  box(0xe3b56c,21,4,.35,4,.025,3.3);
  for(const [x,z,a,label,sub] of [[16.3,-6,PI/2,'Promenade','ARRIVALS   /   ARTEMIS'],
    [21,-1.3,PI,'Water gallery','RECLAMATION   /   03']]){
    local(x,4,z,a,()=>{
      frameOpening(0,1.69,0,4.19,3.66,.18,.52,.52,teal,1);
      panel(ink,0,2.95,0,3.04,.78,.46,.085);
      legend(label,sub,0,2.95,.27,0,2.94,'#156965');
      legend('Garden','BOTANICAL COLLECTION',0,2.95,-.27,PI,2.94,'#156965');
    });
  }
  flush(false);interior=false;
}
