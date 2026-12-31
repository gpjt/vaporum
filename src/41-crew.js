// Service lock on the north-east shoulder of Artemis. The door pockets
// sit on the flared skirt. Even with both leaves back, the plinth and
// sill stay solid. There is no visitor floor or arrival behind them.
const crewBearing=135*PI/180;
function glazingWorkshop(cx,cz){
  const booth=new THREE.Group();
  booth.position.set(cx,0,cz);
  booth.rotation.y=crewBearing;
  scene.add(booth);
  const leaves=[];
  for(const s of [-1,1]){
    box(bone,0,1.612,4.573,.644,2.14,.074);
    box(teal,0,1.37,4.614,.645,.19,.018);
    box(navy,-s*.304,1.612,4.614,.022,2.076,.016);
    box(red,-s*.196,1.44,4.636,.044,.287,.043);
    for(const dy of [-.123,.123])box(navy,-s*.196,1.44+dy,4.625,.066,.048,.048);
    drum(navy,0,1.968,4.62,.224,.036,.224,0,PI/2);
    drum(alloy,0,1.968,4.645,.194,.024,.194,1,PI/2);
    drum(0x234251,0,1.968,4.661,.161,.015,.161,1,PI/2);
    const leaf=flush(false);
    leaf.name='Crew door '+s;
    booth.add(leaf);
    leaves.push(leaf);
  }
  local(cx,0,cz,crewBearing,()=>{
    // Deep, warm recess with a second closed pressure door inside.
    box(navy,0,1.745,3.588,1.47,2.24,.121);
    frameOpening(0,1.65,3.68,1.18,1.99,.062,.28,.05,alloy);
    box(teal,0,1.63,3.687,.035,1.92,.025);
    for(const s of [-1,1]){
      box(teal,s*.971,1.68,3.944,.668,2.326,1.123);
      box(0xffdb94,s*.632,1.641,4.19,.024,1.79,.035,2);
      panel(ivory,s*.973,1.665,4.687,.673,2.31,.076,.074);
      box(teal,s*.967,1.37,4.729,.642,.19,.023);
      for(let j=0;j<4;j++)box(navy,s*.978,.79+j*.079,4.733,.313,.033,.024);
      rod(alloy,[s*.857,1.179,4.771],[s*.857,1.912,4.771],.036,1);
      for(const h of [1.18,1.91])box(teal,s*.857,h,4.731,.082,.08,.105);
    }
    box(teal,0,2.837,3.976,2.602,.465,1.072);
    box(0xffe6ad,0,2.593,4.105,.98,.037,.19,2);
    frameOpening(0,1.506,4.74,1.449,2.544,.103,.293,.074,navy);
    frameOpening(0,1.506,4.784,1.39,2.485,.044,.259,.029,alloy,1);
    panel(teal,0,2.894,4.591,2.61,.457,.294,.136);
    card(sign('WORKSHOP','A R T E M I S   /   CREW ONLY','#22354a','#ffedc7'),-.397,2.89,4.744,1.513,.346);
    panel(ink,.797,2.89,4.751,.771,.326,.064,.046);
    box(navy,0,.459,4.028,1.438,.237,.848);
    box(alloy,0,.533,4.282,1.337,.095,.346);
    box(gold,0,.53,4.457,1.34,.073,.021);
    box(navy,0,.183,4.657,1.306,.366,.433);
    box(gold,0,.342,4.87,1.315,.058,.02);
    for(let i=-5;i<=5;i++)box(alloy,i*.107,.37,4.689,.071,.015,.32);
  });
  flush();
  // Mask out the retracted leaves inside the two white pockets.
  for(const s of [-1,1]){
    box(teal,s*1.307,1.64,4.563,.046,2.243,.305);
  }
  booth.add(flush(false));
  const status=card(sign('CREW OUT','GLAZING','#ffb526','#431e14',false),.797,2.89,4.789,.697,.234);
  booth.add(status);
  const lamp=new THREE.MeshBasicMaterial({color:0xffdd85});
  oval(0xff8521,.796,3.163,4.558,.117,.086,.117);
  const light=flush(false);
  booth.add(light);
  for(let i=-4;i<=4;i++){
    const u=i*.282,r=Math.abs(i)<=2?4.636:4.471;
    roundSolid(cx+Math.cos(crewBearing)*u+Math.sin(crewBearing)*r,
      cz-Math.sin(crewBearing)*u+Math.cos(crewBearing)*r,.21,3.1);
  }
  return t=>{
    const open=easeRange(-32,-30.5,t)-easeRange(-26,-24.5,t)
      +easeRange(192,193.5,t)-easeRange(198,199.5,t);
    leaves[0].position.x=-(.325+.632*open);
    leaves[1].position.x=-leaves[0].position.x;
    status.visible=t>=-32 && t<199.5;
    light.material=status.visible?lamp:pigments;
  };
}

// Footprints are in the cradle's coordinates. The first and last pair
// of prints coincide in each walk so we can stop, or wait for the gate,
// with both feet on the ground. The deck only moves between walks.
function glazingRoute(angle,reach){
  const bearing=crewBearing-angle;
  const lock=(r,y)=>[r*Math.sin(bearing),r*Math.cos(bearing)-reach,bearing,y];
  const sill=lock(4.13,.581),step=lock(4.69,.378),outside=lock(5.235,0);
  const wait=[0,-2.36,0],deck=[.085,-.04,PI,.718];
  const aboard=[wait,[0,-1.747,0],[0,-1.301,0,.24],[0,-.939,0,.48],
    [0,-.469,0,.718],[0,-.117,.43,.718],[.04,-.04,1.42,.718],[.08,-.04,2.38,.718],deck];
  const toRack=[-6.64,-.84,-1.13];
  const faceBack=([x,z,a,y])=>[x,z,a-PI,y];
  function walk(start,end,marks){
    const path=[marks[0],...marks,marks.at(-1)].map(([x,z,a,y=0],i)=>{
      const s=i%2?1:-1;
      return {x,z,a,y,s,footX:x+s*.143*Math.cos(a),footZ:z-s*.143*Math.sin(a)};
    });
    return {start,end,path};
  }
  return [
    walk(-30,-10.65,[sill,step,outside,lock(5.84,0),[2.15,-10.35,.17],[2.12,-9.69,-.12],
      [1.96,-9.01,-.24],[1.77,-8.32,-.28],[1.56,-7.62,-.3],[1.33,-6.93,-.33],
      [1.09,-6.24,-.33],[.85,-5.55,-.33],[.61,-4.88,-.33],[.39,-4.22,-.31],
      [.19,-3.59,-.23],[.055,-2.96,-.12],wait]),
    walk(-8.64,-2.87,aboard),
    walk(154.52,160.55,[deck,[.085,-.43,PI,.718],[0,-.873,PI,.48],
      [0,-1.24,PI,.24],[0,-1.717,PI],[0,-2.25,PI]]),
    walk(160.55,171,[[0,-2.25,PI],[-.195,-2.71,3.8],[-.68,-2.964,4.52],
      [-1.34,-3,4.81],[-2.02,-2.891,4.94],[-2.72,-2.69,5.04],[-3.4,-2.447,5.07],
      [-4.08,-2.18,5.1],[-4.75,-1.9,5.14],[-5.41,-1.6,5.16],[-6.05,-1.25,5.22],
      [toRack[0],toRack[1],TAU+toRack[2]]]),
    walk(177,197.5,[toRack,[-6.73,-1.15,-2.36],[-6.48,-1.605,-3.68],
      [-6.01,-2.04,-4.04],[-5.464,-2.498,-4.015],[-4.91,-2.964,-3.994],
      [-4.35,-3.45,-3.99],[-3.81,-3.93,-3.99],[-3.26,-4.42,-3.99],
      [-2.72,-4.91,-3.99],[-2.16,-5.39,-3.99],[-1.62,-5.88,-3.99],
      [-1.07,-6.36,-3.99],[-.52,-6.84,-3.99],[.013,-7.33,-3.99],
      [.55,-7.82,-3.96],[1.06,-8.34,-3.88],[1.51,-8.9,-3.75],[1.87,-9.52,-3.6],
      [2.09,-10.15,-3.26],faceBack(lock(5.84,0)),faceBack(outside),faceBack(step),faceBack(sill)])
  ];
}

// Solve each bent leg from the planted sole to the moving hip. Keep
// the knees pointing forwards while stepping up and turning in place.
function glazingLeg(root,side,orange){
  panel(navy,0,.044,.048,.215,.085,.335,.04);
  oval(bone,0,.123,.04,.113,.104,.18);
  const boot=flush(false);
  function link(top,bottom,r,R,lower){
    const h=top-bottom;
    rod(lower?bone:ivory,[0,0,0],[0,h,0],r,0,R);
    if(lower){
      drum(orange,0,.15,0,.115,.065);
      oval(alloy,0,h,0,.119,.1,.117);
    }
    const mesh=flush(false);
    root.add(mesh);
    return (a,b)=>{
      axis.subVectors(b,a);
      mesh.position.copy(a);
      mesh.scale.y=axis.length()/h;
      mesh.quaternion.setFromUnitVectors(UP,axis.normalize());
    };
  }
  const shin=link(.5,.138,.097,.117,true),thigh=link(.91,.5,.118,.135,false);
  const axis=V(),ankle=V(),knee=V(),hip=V(),forward=V();
  root.add(boot);
  return (pose,yaw,from,to,u,weight)=>{
    const swing=Math.sin(PI*u)**2;
    const a=strideEase(u),lerp=THREE.MathUtils.lerp;
    const climb=to.y-from.y;
    // Lift before the riser on the way up. Lower after it on the way out.
    const height=lerp(from.y,to.y,climb>0?strideEase(u*2):strideEase(2*u-1));
    const lift=swing*(.167*weight+.43*Math.abs(climb));
    boot.position.set(lerp(from.footX,to.footX,a),height+lift,lerp(from.footZ,to.footZ,a));
    boot.rotation.set(.19*swing*(1-2*u),lerp(from.a,to.a,a),0,'YXZ');
    ankle.set(0,.138,0).applyQuaternion(boot.quaternion).add(boot.position);
    hip.set(side*.12,.91,0).applyQuaternion(pose.quaternion).add(pose.position);
    axis.subVectors(hip,ankle);
    const d=axis.length();
    axis.normalize();
    forward.set(Math.sin(yaw),0,Math.cos(yaw));
    forward.addScaledVector(axis,-axis.dot(forward)).normalize();
    const along=(d*d+.362**2-.41**2)/(2*d);
    knee.copy(ankle).addScaledVector(axis,along).addScaledVector(forward,Math.sqrt(Math.max(0,.362**2-along**2)));
    shin(ankle,knee);
    thigh(knee,hip);
  };
}

function glazingWalk(basket,figure,orange,angle,reach){
  const legs=[-1,1].map(s=>glazingLeg(basket,s,orange));
  const route=glazingRoute(angle,reach);
  const contact=card(shade,0,0,0,1.3,1.21,0,-PI/2,true);
  basket.add(contact);
  const motion={swing:0,walking:0};
  return t=>{
    const {path,start,end}=route.find(run=>t<=run.end)||route.at(-1);
    const phase=clamp((t-start)/(end-start),0,1)*(path.length-2);
    const i=Math.min(Math.floor(phase)+1,path.length-2),u=phase-i+1;
    const last=path[i-1],stance=path[i],next=path[i+1];
    const blend=k=>stance[k]+.5*((next[k]-stance[k])*u*u+(last[k]-stance[k])*(1-u)**2);
    const yaw=blend('a'),y=blend('y');
    const w=motion.walking=strideEase(phase)*strideEase(path.length-2-phase);
    const stride=Math.min(1,Math.hypot(next.x-last.x,next.z-last.z)/1.34);
    const bounce=.063*(.5+.5*Math.cos(TAU*u))*stride;
    const sway=.028*w*stance.s*Math.sin(PI*u);
    motion.swing=w*stance.s*Math.cos(PI*u)*stride;
    figure.rotation.set(0,yaw,-sway*.56,'YXZ');
    figure.position.set(blend('x')+sway*Math.cos(yaw),y+w*(bounce-.042),blend('z')-sway*Math.sin(yaw));
    contact.position.set(figure.position.x,.012,figure.position.z);
    contact.visible=y<.01;
    for(let j=0;j<2;j++){
      const loaded=stance.s===2*j-1;
      legs[j](figure,yaw,loaded?stance:last,loaded?stance:next,loaded?0:u,stride);
    }
    return motion;
  };
}
