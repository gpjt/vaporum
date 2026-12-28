// Each stop faces across the line of approach. Join the two branches
// along the promenade, rounding the right angles before laying out boots.
const teaStops={
  garden:  {yaw:PI/2,  branch:[[19.55,-10.65],[19.55,-6.2],[-7.6,-6.2]]},
  station: {yaw:-PI/2, branch:[[-21.08,2.4],[-21.08,6.6],[-7.6,6.6]]},
  arrivals:{yaw:PI,    branch:[[3.97,19.28],[-7.6,19.28]]}
};

function teaRoute(from,to){
  const points=from.branch.concat(to.branch.slice().reverse()).map(([x,z])=>new THREE.Vector2(x,z));
  const curve=new THREE.CurvePath();
  let start=points[0];
  for(let i=1;i<points.length-1;i++){
    const corner=points[i];
    const trim=p=>corner.clone().add(p.clone().sub(corner).setLength(2.15));
    const a=trim(points[i-1]), b=trim(points[i+1]);
    curve.add(new THREE.LineCurve(start,a));
    curve.add(new THREE.QuadraticBezierCurve(a,corner,b));
    start=b;
  }
  curve.add(new THREE.LineCurve(start,points.at(-1)));
  const length=curve.getLength();
  const heading=d=>{
    const a=curve.getPoint(Math.max(0,d-.02)/length);
    const b=curve.getPoint(Math.min(length,d+.02)/length);
    return Math.atan2(b.x-a.x,b.y-a.y);
  };
  const turn=(a,b)=>Math.sign(Math.sin(a-b));
  const first=turn(from.yaw,heading(0)), last=turn(to.yaw,heading(length));
  // Arrange to land on the outside boot in the last turn. Spread any
  // odd fraction of a step across the walk, keeping the 80 cm limit.
  let steps=Math.ceil((length-1.32)/.8-1e-8);
  if(steps%2!==Number(first!==last)) steps++;
  const path=[];
  let yaw=from.yaw;
  function mark(d,angle,width=.058){
    const {x,y:z}=curve.getPoint(d/length);
    const side=first*(path.length%2?1:-1);
    yaw+=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
    path.push({x,z,side,yaw,footX:x+side*width*Math.cos(yaw),footZ:z-side*width*Math.sin(yaw)});
  }
  mark(0,from.yaw,.117);
  mark(0,from.yaw,.117);
  mark(.065,heading(0)+first*.53,.107);
  mark(.226,heading(0)+first*.17,.1);
  for(let i=0;i<=steps;i++){
    const d=.66+(length-1.32)*i/steps;
    mark(d,heading(d));
  }
  mark(length-.18,heading(length)+last*.64,.109);
  mark(length,to.yaw,.117);
  mark(length,to.yaw,.117);
  // A swinging boot follows the bend too. The straight chord would
  // cut through the boot supporting him on the inside of a corner.
  for(let i=5;i<path.length-4;i++){
    const a=path[i-1], b=path[i], c=path[i+1];
    b.bend=(b.x-(a.x+c.x)/2)*Math.cos(b.yaw)-(b.z-(a.z+c.z)/2)*Math.sin(b.yaw);
  }
  const times=[0,0];
  for(let i=1;i<path.length-1;i++){
    const span=Math.max(flightAt(path,i),flightAt(path,i+1));
    times.push(times[i]+(span===0 ? .64 : crossingTime-.95*(flight-span))/walkRate);
  }
  return {path,times,duration:times.at(-1),turn:last};
}

// Keep the original short walk for close study and reduced motion.
function teaBreakPlan(){
  if(REDUCED || deskView || (strideView && !strideView.stop)){
    const north={yaw:PI/2,branch:[[-6.66,-12.24]]}, south={yaw:PI/2,branch:[[-6.66,-2.92]]};
    const out=teaRoute(north,south), back=teaRoute(south,north);
    return seconds=>{
      const t=seconds%(2*(out.duration+11));
      const returning=t>=out.duration+11;
      return {route:returning?back:out,localTime:t%(out.duration+11)-1.4};
    };
  }

  // Draw up a long, repeatable list once. A late arrival can go straight
  // to the current step. This seed is independent of the scenery.
  const names=Object.keys(teaStops), trips=[], routes=new Map();
  let seed=1979;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let from=names[0], total=0;
  function visit(to){
    const key=from+'-'+to;
    if(!routes.has(key)) routes.set(key,teaRoute(teaStops[from],teaStops[to]));
    const route=routes.get(key), pause=24+random()*54;
    trips.push({route,start:total,stop:to,pause});
    total+=route.duration+pause;
    from=to;
  }
  for(let i=0;i<64;i++){
    const options=names.filter(name=>name!==from);
    visit(options[Math.floor(random()*options.length)]);
  }
  if(from!==names[0]) visit(names[0]);
  const preview=trips.find(trip=>trip.stop===strideView?.stop);
  const offset=preview ? preview.start+preview.route.duration-6 : 0;
  return seconds=>{
    const t=(seconds+offset)%total;
    const trip=trips.findLast(trip=>trip.start<=t);
    return {...trip,localTime:t-trip.start};
  };
}

function teaClock(seconds){
  if(strideView) return seconds*strideView.rate+strideView.start;
  return TEST || deskView ? seconds : Date.now()/1000;
}

// He catches her eye on the last step. Allow time for her to turn
// back to the terminal before he moves away.
function deskVisit(seconds){
  const {stop,route,localTime,pause}=teaBreak(seconds);
  if(stop!=='arrivals') return 0;
  const t=localTime-route.duration;
  return strideEase((t+1.62)/1.54)*strideEase((pause-t-.51)/1.76);
}
