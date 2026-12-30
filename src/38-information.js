// A repeatable close view for reviewing the movement on a phone. Ordinary
// visits share the same choreography by wall clock, including late arrivals.
const deskView = new Map([
  ['1',[3.69,19.5,343,-19]],
  ['2',[3.78,18.55,315,-23]],
  ['tea',[4.06,18.58,4,-17]]
]).get(new URLSearchParams(location.search).get('desk'));

const headPivot=1.535;
function travellerRig(x,z,yaw) {
  // Attach each painted batch in its original pose. All the moving joints
  // are measured from the floor, in metres, with +z in the direction they face.
  function joint(parent,x,y,z) {
    const node=new THREE.Group();
    node.position.set(x,y,z);
    parent.add(node);
    return node;
  }
  const root=joint(scene,x,4,z);
  root.rotation.y=yaw;
  const pelvis=joint(root,0,1.02,0), hips=joint(pelvis,0,-1.02,0);
  const waist=joint(root,0,1.02,0), body=joint(waist,0,-1.02,0);
  const head=joint(body,0,headPivot,0), eyes=joint(head,0,.070,0);
  const free=joint(body,-.197,1.35,0);
  const upper=joint(body,0,0,0), lower=joint(body,0,0,0);
  const cup=joint(body,.046,1.261,.265); // near edge of the rim

  return {root,pelvis,hips,waist,body,head,eyes,free,upper,lower,cup};
}

// The cup and hand travel together. Find an elbow on the circle of
// possible bends, keeping both lengths of the sleeve constant.
function cupArm({upper,lower,cup},shoulder,elbow,wrist) {
  const grip=wrist.clone().sub(cup.position);
  const arm=elbow.clone().sub(shoulder), forearm=wrist.clone().sub(elbow);
  const a2=arm.lengthSq(), b2=forearm.lengthSq();
  arm.normalize(); forearm.normalize();
  const hand=V(), axis=V(), pole=V(), dir=V();
  return flare=>{
    hand.copy(grip).applyQuaternion(cup.quaternion).add(cup.position);
    axis.subVectors(hand,shoulder);
    const d=axis.length(), along=(a2-b2+d*d)/(2*d);
    axis.normalize();
    // Project the relaxed elbow direction onto the circle of possible
    // bends. Lead a little outwards to keep the elbow clear of the ribs.
    pole.copy(arm); pole.x+=flare;
    pole.addScaledVector(axis,-pole.dot(axis)).normalize();
    lower.position.copy(shoulder).addScaledVector(axis,along)
      .addScaledVector(pole,Math.sqrt(Math.max(0,a2-along*along)));
    upper.quaternion.setFromUnitVectors(arm,dir.subVectors(lower.position,shoulder).normalize());
    lower.quaternion.setFromUnitVectors(forearm,dir.subVectors(hand,lower.position).normalize());
  };
}

function informationDeskTraveller(x,z,yaw) {
  const rig=travellerRig(x,z,yaw);
  const {pelvis,waist,head,eyes,free,cup}=rig;
  teaSteam(cup);
  // Only the two trouser panels flex. Keep the cuffs pinned to the boots,
  // carry the waistband with the hips and soften the unloaded knee.
  const ranges=[];
  let trousers, bind;
  function leg(side,start,end){ ranges.push({side,start,end}); }
  function legs(mesh){
    trousers=mesh.geometry;
    const pos=trousers.attributes.position;
    pos.setUsage(THREE.DynamicDrawUsage);
    bind=pos.array.slice();
  }
  const sin=Math.sin(yaw), cos=Math.cos(yaw);
  let lastWeight;
  function settle(weight){
    if(weight===lastWeight) return;
    lastWeight=weight;
    const dx=.061*weight, dy=-.013*(1-weight*weight), dz=.013*weight;
    pelvis.position.set(dx,1.02+dy,dz);
    pelvis.rotation.z=.067*weight;
    waist.position.copy(pelvis.position);
    const pos=trousers.attributes.position;
    for(const {side,start,end} of ranges){
      const bend=.028*(1-side*weight)-.023;
      for(let i=start;i<end;i++){
        const j=3*i, h=bind[j+1]-4;
        const u=clamp((h-.25)/.61,0,1);
        const knee=Math.max(0,1-Math.abs(h-.5)/.29);
        const forward=u*dz+knee*bend;
        pos.setXYZ(i,bind[j]+cos*u*dx+sin*forward,
          bind[j+1]+u*(dy+side*.006*weight),
          bind[j+2]-sin*u*dx+cos*forward);
      }
    }
    pos.needsUpdate=true;
    trousers.computeVertexNormals();
  }

  function animate(shoulder,elbow,wrist) {
    // The hand holds the cup. Solve the elbow from the shoulder and
    // moving wrist so the sleeve keeps its length even as she tips it.
    const rest=cup.position.clone(), lip=V();
    const solve=cupArm(rig,shoulder,elbow,wrist);
    function liftCup(lift,tilt) {
      lip.set(0,.006,.117).applyQuaternion(head.quaternion).add(head.position);
      cup.position.lerpVectors(rest,lip,lift);
      cup.position.x+=(1-lift)*.056;
      cup.position.z+=.052*Math.sin(PI*lift)-.026*(1-lift);
      cup.rotation.set(-.39*tilt,head.rotation.y*lift,0,'YXZ');
      solve(.38*lift);
    }

    // Stagger the looks, shifts and sips. A sip takes precedence over a
    // look across the hall. Her shoulders follow her gaze a little late.
    const ramp=u=>{ u=clamp(u,0,1); return u*u*(3-2*u); };
    const hold=(t,inTime,outTime,end)=>ramp(t/inTime)*ramp((end-t)/(end-outTime));
    function move(t){
      const chat=deskVisit(t);
      const tea=t%53.7-1.6;
      const lookDown=hold(tea,.64,1.22,2.1);
      const lift=hold(tea-.54,1.42,3.06,4.62)*(1-chat);
      const tilt=hold(tea-1.96,.68,1.09,1.64)*(1-chat);
      const available=1-hold(tea+.9,.86,6.2,7.5);
      const hall=(t+16)%23.7, windowTime=(t+17)%34.2;
      const turn=hold(hall,1.03,4.25,5.63)*available;
      const view=hold(windowTime,1.37,6.1,7.33)*available*(1-turn);
      const follow=hold(hall-.21,1.06,4.12,5.65)*available;
      const weight=.78-1.51*hold((t+9.4)%28.3,1.92,16.75,19.1);
      settle(weight);
      // A slight forward lean to read the tube. Let the shoulders slope
      // against the hip line and the free arm hang under its own weight.
      const breath=REDUCED?0:.006*Math.sin(1.34*t+.33*Math.sin(.63*t));
      waist.rotation.set(.078+breath-.05*lift-.066*follow-.043*view,
        -.29*follow+.075*view,-.087*weight,'YXZ');
      waist.rotation.x+=(.025+breath-waist.rotation.x)*chat;
      waist.rotation.y+=(-.58-waist.rotation.y)*chat;
      free.rotation.set(-waist.rotation.x+.038,.11*weight,-waist.rotation.z-.035*weight);
      head.rotation.set(
        .21+.20*lookDown-.16*lift-.17*tilt-.26*view-.19*turn,
        .03-1.02*turn+.49*view+.09*lift+.046*weight,
        -.053*turn-.034*view+.048*weight,'YXZ');
      const nod=hold((t+3.1)%9.73,.34,.41,.92);
      const aside=hold((t+.68)%14.1,.71,2.4,3.1);
      head.rotation.x+=(.08*nod+.135*aside-head.rotation.x)*chat;
      head.rotation.y+=(-.79+.56*aside+.036*weight-head.rotation.y)*chat;
      const blink=Math.max(hold((t+2)%5.63,.081,.096,.226),hold(hall,.09,.11,.24));
      eyes.scale.y=1-.93*blink;
      liftCup(lift,tilt);
    }
    move(0);
    if(!REDUCED) animated.push(seconds=>move(teaClock(seconds)));
  }
  traveller(x,z,yaw,false,{...rig,animate,leg,legs});
}
