// The promenade study. The links let a reviewer replay the same crossing
// on a phone, with the usual walking controls and no change to Places.
const walkRate=.8;
const strideView=new Map([
  ['garden',{at:[19.78,-12.67,180,-20],stop:'garden',start:0,rate:1}],
  ['station',{at:[-21.74,.35,189,-20],stop:'station',start:0,rate:1}],
  ['arrivals',{at:[6.55,19.51,74,-16],stop:'arrivals',start:0,rate:1}],
  ['front',{at:[-7.18,-1.52,346,-20],start:7.15,rate:1}],
  ['stop',{at:[-7.08,-1.23,348,-23],start:15.5,rate:1}],
  ['side',{at:[-9.17,-7.2,270,-17],start:9.55,rate:1}],
  ['slow',{at:[-9.17,-7.2,270,-17],start:9.85,rate:.4}]
]).get(TEST?.stride || new URLSearchParams(location.search).get('stride'));

function strideEase(t){
  t=clamp(t,0,1);
  return t*t*(3-2*t);
}

// Work in the figure's moving coordinate frame. The boot rotates around
// its toe at push-off and around the heel at landing. The contact patch
// has a fixed position in the hall throughout the supporting step.
function walkingLeg(root,side,style){
  const boot=new THREE.Group();
  root.add(boot);
  profile(rubber,[[0,0,0,.047],[0,.063,.14,.047],[.03,.065,.141,.047]]);
  profile(navy,[[.029,.067,.14,.045],[.068,.066,.132,.041],
    [.116,.055,.086],[.168,.052,.065],[.217,.045,.054],[.217,0,0]]);
  boot.add(flush(false));
  const contact=card(shade,0,.01,0,.37,.53,0,-PI/2,true);
  root.add(contact);
  const ankle=V(),knee=V(),hip=V(),axis=V(),bend=V(),up=V();
  const shin=new THREE.Quaternion(), thigh=new THREE.Quaternion();

  // A continuous trouser leg. Rotate the cross sections with the shin
  // and thigh, blending through the knee so that the cloth stays closed.
  const rings=[[.169,.073,.082],[.196,.074,.082],[.32,.074,.084],
    [.448,.066,.073],[.492,.071,.077],[.52,.072,.078],[.553,.078,.082],
    [.70,.094,.101],[.79,.098,.114],[.90,.094,.119],[.973,.079,.092]];
  profile(style?.cloth ?? 0x10888a,rings);
  for(const y of [.205,.231])profile(style?.band ?? ivory,[[y-.006,.076,.085],[y+.006,.076,.085]]);
  const cloth=flush(false);
  root.add(cloth);
  const geo=cloth.geometry, pos=geo.attributes.position, bind=pos.array.slice();
  pos.setUsage(THREE.DynamicDrawUsage);
  geo.boundingSphere=new THREE.Sphere(V(0,.56,0),1);
  const low=V(),high=V();

  function place(from,to,amount,yaw,z,pitch,lift,outward=0){
    let x=THREE.MathUtils.lerp(from.footX,to.footX,amount)-root.position.x;
    let dz=THREE.MathUtils.lerp(from.footZ,to.footZ,amount)-z;
    if(style){
      // Settle from the current stride into a slightly staggered stance.
      x=THREE.MathUtils.lerp(side*.115,x,step);
      dz=THREE.MathUtils.lerp(-side*.047,dz,step);
      pitch*=step; lift*=step; outward*=step;
    }
    const angle=THREE.MathUtils.lerp(from.yaw,to.yaw,amount)-yaw+side*.038;
    const pivot=pitch>0?.187:-.093, roll=pivot*(1-Math.cos(pitch));
    boot.rotation.set(pitch,angle,0,'YXZ');
    boot.position.set(side*outward+x*Math.cos(yaw)-dz*Math.sin(yaw)+roll*Math.sin(angle),
      .004+lift+pivot*Math.sin(pitch),
      x*Math.sin(yaw)+dz*Math.cos(yaw)+roll*Math.cos(angle));
    ankle.set(0,.116,0).applyQuaternion(boot.quaternion).add(boot.position);
    contact.position.set(boot.position.x,.009,boot.position.z);
    contact.rotation.set(-PI/2,angle,0,'YXZ');
    contact.material.opacity=1-7*lift;
  }
  function dress(pelvis){
    hip.set(side*.089,-.105,0).applyQuaternion(pelvis.quaternion).add(pelvis.position);
    axis.subVectors(hip,ankle);
    const d=axis.length(), along=(.4*.4-.415*.415+d*d)/(2*d);
    axis.normalize();
    bend.set(.018*side,0,1);
    bend.addScaledVector(axis,-bend.dot(axis)).normalize();
    knee.copy(ankle).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(Math.max(0,.4*.4-along*along)));
    shin.setFromUnitVectors(UP,up.subVectors(knee,ankle).normalize());
    thigh.setFromUnitVectors(UP,up.subVectors(hip,knee).normalize());
    for(let i=0;i<pos.count;i++){
      const j=3*i, y=bind[j+1];
      low.set(bind[j],y-.116,bind[j+2]).applyQuaternion(shin).add(ankle);
      high.set(bind[j],y-.516,bind[j+2]).applyQuaternion(thigh).add(knee);
      low.lerp(high,strideEase((y-.433)/.166));
      pos.setXYZ(i,low.x,low.y,low.z);
    }
    pos.needsUpdate=true;
    geo.computeVertexNormals();
  }
  let step=1;
  return {place,dress,setStep(amount){step=amount;}};
}

// Time in the original stride, before slowing the whole movement to 80%.
// Carry the arc through the turn, reducing the push with each step.
const crossingTime=1.08, flight=.205, pushOff=.024;
function flightAt(path,i){
  if(i===path.length-3) return .16;
  if(i===path.length-2) return .115;
  return i>=5 && i<=path.length-4 ? flight : 0;
}

// u = 0 is mid-flight. He rolls onto the ball of his trailing foot,
// so take-off is a little higher than touchdown.
function boundingRise(u){
  const gravity=.5*1.62*crossingTime**2;
  const slope=pushOff/(2*flight);
  if(u<flight || u>1-flight){
    const t=u<flight?u:u-1;
    return gravity*(flight*flight-t*t)+slope*(flight-t);
  }
  // Match the incoming velocity, absorb the landing once, then extend.
  const cushion=.075, down=clamp((u-flight)/cushion,0,1);
  const depth=(2*gravity*flight+slope)*cushion/2;
  const straighten=strideEase((u-flight-cushion)/(.5-flight-cushion));
  const push=Math.max(0,(u-.5)/(.5-flight));
  return -depth*down*(2-down)+(depth+.004)*straighten+(pushOff-.004)*push**5;
}

function stepSize(a,b){return Math.hypot(a.x-b.x,a.z-b.z)/.8;}

// A boot's swing can straddle two changes of supporting leg. Sample
// it as one uninterrupted motion, from toe-off to heel strike.
function swingBoot(leg,path,i,u,yaw,z){
  const from=path[i-1], to=path[i+1];
  const start=flightAt(path,i), end=flightAt(path,i+1);
  const a=clamp((u+start)/(1+start+end),0,1);
  const amount=a*a*a*(10+a*(6*a-15));
  const before=stepSize(from,path[i]), after=stepSize(path[i],to);
  const pitch=.29*before*(1-strideEase((a-.25)/.49))-.17*after*strideEase((a-.51)/.32)
    +.20*before*strideEase(a/.24)*(1-strideEase((a-.24)/.28));
  const arc=Math.sin(PI*a);
  const reach=.044*(end/flight)**2*strideEase((a-.59)/.22)*Math.sin(PI*clamp((1-a)/.30,0,1));
  const lift=.042*arc*arc+.081*(Math.max(start,end)/flight)**2*arc*(1.85-1.6*arc*arc)+reach;
  // The outside boot passes around the foot already turned towards
  // the glass. Cutting across the corner would clip the planted heel.
  const outward=i===path.length-3 ? .122 : .032+from.side*(path[i].bend || 0);
  leg.place(from,to,amount,yaw,z,pitch,lift,outward*arc*arc);
}

// Shared by the traveller's itinerary and a straight stride in a
// visitor's local coordinates.
function plantBoots(legs,path,i,u,yaw,z){
  const stance=path[i], s=stance.side;
  const land=flightAt(path,i), release=1-flightAt(path,i+1);
  const loaded=legs[(1+s)/2];
  if(u<land) swingBoot(loaded,path,i-1,u+1,yaw,z);
  else if(u>release) swingBoot(loaded,path,i+1,u-1,yaw,z);
  else {
    const contact=(u-land)/(release-land);
    const roll=-.17*stepSize(path[i-1],stance)*(1-strideEase(contact/.26))
      +.29*stepSize(stance,path[i+1])*strideEase((contact-.53)/.47);
    loaded.place(stance,stance,0,yaw,z,roll,0);
  }
  swingBoot(legs[(1-s)/2],path,i,u,yaw,z);
}

const teaBreak=teaBreakPlan();

function promenadeTraveller(){
  const rig=travellerRig(0,0,0);
  const {root,pelvis,waist,head,eyes,free,cup}=rig;
  const trailSteam=teaSteam(cup);
  const legs=[walkingLeg(root,-1),walkingLeg(root,1)];
  root.add(card(shade,0,.007,0,1.21,1.26,0,-PI/2,true));
  let carry;
  traveller(0,0,0,true,{...rig,walking:true,animate(...points){carry=cupArm(rig,...points);}});

  const lerp=THREE.MathUtils.lerp;
  let lastPhase,lastPath;
  function move(seconds){
    const {route,localTime,stop:destination,pause}=teaBreak(seconds);
    const {path,times,duration,turn}=route;
    const elapsed=clamp(localTime,0,duration);
    let i=1;
    while(i<path.length-2 && times[i+1]<=elapsed)i++;
    const u=(elapsed-times[i])/(times[i+1]-times[i]), phase=i+u;
    const last=path[i-1], stance=path[i], next=path[i+1];
    const s=stance.side;
    // At the widest split the hips are midway between the feet. Interpolate
    // through the planted foot, easing into and out of each turn.
    const x=stance.x+.5*((next.x-stance.x)*u*u+(last.x-stance.x)*(1-u)*(1-u));
    const z=stance.z+.5*((next.z-stance.z)*u*u+(last.z-stance.z)*(1-u)*(1-u));
    const yaw=stance.yaw+.5*((next.yaw-stance.yaw)*u*u+(last.yaw-stance.yaw)*(1-u)*(1-u));
    root.position.set(x,4,z);
    root.rotation.y=yaw;
    const before=stepSize(last,stance), after=stepSize(stance,next);
    const pace=lerp(before,after,strideEase(u));
    trailSteam(pace);
    const active=strideEase(phase-1)*strideEase(path.length-1-phase);
    const pass=Math.sin(PI*u), support=s*pass*active;
    const twist=s*Math.cos(PI*u)*pace;
    const land=flightAt(path,i), release=1-flightAt(path,i+1);
    plantBoots(legs,path,i,u,yaw,z);

    // Parabolic flight, then a soft knee to absorb the landing. The
    // shoulders and cup follow the pelvis without an extra bob of their own.
    const grounded=.012-.030*pace+.016*pace*pass*pass;
    const power=lerp((land/flight)**2,((1-release)/flight)**2,strideEase((u-.29)/.42));
    // Let his weight continue towards the outside boot as he turns.
    // The knee softens under it before the trailing arm comes to rest.
    const stop=localTime-duration;
    const drift=strideEase((stop+1.63)/1.94)*(1-strideEase((stop-.31)/1.28));
    const sink=strideEase((stop+.53)/.74)*(1-strideEase((stop-.21)/1.17));
    const arm=strideEase((stop+1.12)/1.63)*(1-strideEase((stop-.51)/1.43));
    const rise=lerp(grounded,boundingRise(u),power)-.018*sink;
    const coast=-turn*drift;
    const sway=.015*support+.032*(1-active)+.045*coast;
    pelvis.position.set(sway,1.02+rise,.019*drift);
    pelvis.rotation.set(0,-.124*twist,.025*support+.033*(1-active),'YXZ');
    // Only the gaze changes once the weight transfer has finished.
    const phaseKey=phase+clamp(stop,0,1.6);
    if(path!==lastPath || phaseKey!==lastPhase) for(const leg of legs)leg.dress(pelvis);
    lastPath=path; lastPhase=phaseKey;
    waist.position.copy(pelvis.position);
    waist.rotation.set(.023+.012*pace+.045*sink,.082*twist-.063*coast,
      -.019*support-.043*(1-active)+.038*coast,'YXZ');
    free.rotation.set(-.31*twist-.035-.135*arm,.12*twist,-.026-.04*support+.075*arm,'YXZ');
    // Let him study a leaf, look along the platform, or listen at
    // Information. Ease out of the pose before the next first step.
    const rest=destination ? strideEase((stop-.4)/1.6)*strideEase((pause-stop)/1.9) : 0;
    const garden=destination==='garden' ? rest : 0;
    const station=destination==='station' ? rest : 0;
    const chat=destination==='arrivals' ? rest : 0;
    const inspect=strideEase((stop%16.3)/2.8)*strideEase((8.2-stop%16.3)/2.1)*garden;
    const along=Math.sin(.39*stop+.7*Math.sin(.63*stop))*station;
    const nod=strideEase((stop%7.8-2.6)/.36)*strideEase((3.57-stop%7.8)/.54)*chat;
    waist.rotation.x+=.105*inspect+.075*station+.026*nod;
    waist.rotation.y+=.21*along;
    free.rotation.x-=.1*inspect+.07*station;
    // Keep the rim level, absorbing a little of the rise in his elbow.
    cup.position.set(.079,1.248-.26*rise,.25-.02*twist);
    cup.quaternion.copy(waist.quaternion).invert();
    carry(.05);
    const ahead=path[Math.min(i+2,path.length-1)];
    const lead=lerp(next.yaw,ahead.yaw,strideEase(u))-yaw;
    const glance=.135*Math.sin(seconds*.56)*(1-.68*chat);
    head.rotation.set(.032+.06*(1-active)+.13*garden+.19*inspect+.29*station-.087*chat+.124*nod,
      .68*lead*active-.076*twist+glance+.46*along+.09*chat,.036*support-.09*inspect,'YXZ');
    const blink=(seconds+1.9)%4.91;
    eyes.scale.y=1-.92*strideEase(blink/.077)*(1-strideEase((blink-.086)/.12));
  }
  move(0);
  if(!REDUCED) animated.push(t=>move(teaClock(t)));
}
