// The landscape is composed for an eye 1.68 m above the +15 m lounge.
// The western plain extends beyond the nearer ring of districts.
const reactor=[83,-96], apron=[-103,-91];
const solarRows=[-128,-137,-146];
// The ridge seen between the solar field and the fusion station.
// Leave the original terrain available for the solo comparison.
const ridgeSite=(TEST?.ridge ?? new URLSearchParams(location.search).get('ridge'))!=='0';
const ridgeX=83.03,ridgeZ=-162.25,ridgeY=12.32;
const ridgeYaw=-.65, floodAngles=[-.68,.54,-2.76];
const impacts=[
  // east, south, radius, depth. Several small impacts cut older rims.
  [21,-119,11,3.8],[26,-110,4.6,1.8],[46,-147,18,3.4],
  [-58,-100,12,4.7],[-63,-94,4,1.4],[-74,-144,8,2.4],
  [-112,-42,13,3.2],[-107,65,19,5.1],[-117,53,6,2.3],
  [-40,104,7,2.3],[-25,166,19,4],[-124,112,21,6],
  [85,84,12,4],[92,78,5,1.2],[48,136,13,2.7],
  [121,-51,19,5.3],[105,-58,6,1.5],[143,14,10,3.4],
  [144,82,18,3.7],[127,101,10,3],[7,-169,16,4.2]
];
function outsideHeight(x,z,r,a){
  const drift=ripple(x*.08,z*.08), grain=ripple(x*.37,z*.37);
  let y=.46*drift+.18*grain, light=.84+.14*drift+.083*grain;
  // Broad, asymmetric massifs behind the nearer, rolling ridge.
  // Leave the southwest open towards the low sun.
  let height=0;
  for(const [angle,span,h] of [[-1.42,.23,13],[-1.88,.17,7],[-2.8,.29,16],[-2.4,.15,4],
      [-.54,.19,11],[-.34,.16,8],[.31,.27,12],[1.24,.19,14],[1.96,.28,6],[2.98,.2,6]]){
    height+=h*mound(2*Math.sin((a-angle)*.5)/span);
  }
  const ridge=r-185-5*Math.sin(7*a)-4*Math.cos(11*a);
  const flanks=1.6*drift+.46*grain+.66*Math.cos(46*a+.07*r);
  y+=mound(ridge/18)*(2.1+height+flanks);
  y+=mound((ridge+23+6*drift)/11)*(2.8+1.67*Math.sin(6*a)+.63*grain);
  light+=.11*easeRange(150,180,r);
  for(const [cx,cz,size,depth] of impacts){
    const d=Math.hypot(x-cx,z-cz)/size;
    if(d>2)continue;
    const lip=d+.045*grain+.045*drift;
    const rim=mound((lip-.97)/.19);
    y+=depth*(.33*rim-Math.max(0,1-lip*lip)**1.4+.081*grain*rim);
    light+=depth/size*(.84*rim-.45*mound(d/.72)+.32*mound((d-1.15)/.48)*grain);
  }
  // Grade the sites under the solar field, track, apron and town.
  const pad=(cx,cz,w,d)=>easeRange(1.34,.86,Math.max(Math.abs(x-cx)/w,Math.abs(z-cz)/d));
  const level=Math.max(pad(-8,solarRows[1],14,16),pad(-25,-126,5,34),pad(-25,126,5,34),
    pad(...apron,21,17),pad(118,5,13,24),pad(3,120,22,12),pad(-46,124,16,15),pad(-121,10,17,26),
    pad(-40,-146,18,10));
  y*=1-level;
  // Open the western saddle behind the little crater. Keep the two
  // working strips level and a low, irregular skyline beyond them.
  const field=easeRange(-132,-140,x)*easeRange(-.43,-.68,Math.cos(a))*
    Math.max(easeRange(36,10,z),easeRange(-190,-230,x));
  const lip=easeRange(-420,-450,x)*(2.6+2.2*drift+.4*grain+1.37*Math.sin(z*.12));
  y+=field*(fieldHeight(x,z,drift,grain)-8.5+lip-y);
  // The fusion plant sits in a reclaimed depression with a low near lip.
  const dx=x-reactor[0], dz=z-reactor[1], d=Math.hypot(dx,dz);
  y=y*easeRange(18,23,d)-1.35*easeRange(23,18,d)+
    mound((d-23)/2.75)*easeRange(-16,10,dx-dz)*(2+.48*grain);
  const blend=easeRange(mareStart,mareStart+6,r);
  if(ridgeSite && Math.abs(x-ridgeX)<26 && Math.abs(z-ridgeZ)<26){
    const u=x-ridgeX,v=z-ridgeZ,d=Math.hypot(u,v);
    // A rough impact lip inside a level ring for the parked carts.
    const edge=d+.45*grain+.36*drift;
    const rim=mound((edge-7.5)/1.85);
    const bowl=1.6*rim-4.9*easeRange(7,2,edge);
    y+=easeRange(26,17,d)*(ridgeY-8.5+bowl+.085*grain-y);
    // Paint the pools of light into the ground. No beams in vacuum.
    for(const a of floodAngles){
      const du=u-8*Math.sin(a+ridgeYaw),dv=v-8*Math.cos(a+ridgeYaw);
      light+=5*Math.exp(-(du*du+dv*dv)/16);
    }
  }
  return [8.5+y*blend,light];
}
function highlands(segments){
  const pos=[],col=[],ix=[],tone=new THREE.Color();
  // Share the last ring of the walkable district exactly. Concentrate
  // samples where the small craters cut into one another.
  const rings=[];
  for(let r=mareStart;r<=155;r+=1.5)rings.push(r);
  for(let r=156;r<215;r+=2.5)rings.push(r);
  for(const [j,r] of rings.entries())for(let i=0;i<segments;i++){
    const a=TAU*(i+(j>0&&j%2?.5:0))/segments,x=r*Math.cos(a),z=r*Math.sin(a);
    const [y,light]=outsideHeight(x,z,r,a);
    pos.push(x,y,z);
    tone.set(0xbcb8b4).multiplyScalar(light);
    col.push(tone.r,tone.g,tone.b);
    const k=j*segments+i,l=j*segments+(i+1)%segments;
    if(j)ix.push(k-segments,l-segments,k,l-segments,l,k);
  }
  lunarMesh(pos,col,ix,false,segments);
  // Continue just the western arc. Reuse its last row exactly and
  // taper the extension at either end so the horizon stays continuous.
  const points=[],colours=[],indices=[];
  const start=segments/3,end=2*start,width=end-start+1;
  for(let j=0;j<=24;j++)for(let i=start;i<=end;i++){
    const last=3*((rings.length-1)*segments+i);
    const a=Math.atan2(pos[last+2],pos[last]);
    const r=rings.at(-1)+12*j*easeRange(-.5,-.81,Math.cos(a));
    const x=r*Math.cos(a),z=r*Math.sin(a);
    const [y,light]=outsideHeight(x,z,r,a);
    points.push(x,y,z);
    tone.set(0xbcb8b4).multiplyScalar(light);
    colours.push(tone.r,tone.g,tone.b);
    if(j && i>start){
      const k=j*width+i-start;
      indices.push(k-width-1,k-width,k-1,k-width,k,k-1);
    }
  }
  lunarMesh(points,colours,indices,false,0,'Western plain');
}

// The district's fine shadow map ends just beyond the rim. Take a
// second, coarser impression of the distant relief and buildings once,
// looking along the same sunlight. No extra rendering per frame.
const mareDepth={value:null}, mareProjection={value:new THREE.Matrix4()};
function mareShadows(){
  const target=new THREE.WebGLRenderTarget(1536,576,{
    depthTexture:new THREE.DepthTexture(1536,576)
  });
  const eye=new THREE.OrthographicCamera(-216,216,79,-47,5,460);
  eye.position.copy(toSun).multiplyScalar(232);
  eye.lookAt(0,0,0); eye.updateMatrixWorld();
  const view=new THREE.Scene();
  const matte=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,colorWrite:false});
  for(const node of scene.children){
    if(node.material!==pigments)continue;
    const mesh=new THREE.Mesh(node.geometry,matte);
    view.add(mesh);
  }
  renderer.setRenderTarget(target);
  renderer.render(view,eye);
  renderer.setRenderTarget(null);
  renderer.shadowMap.needsUpdate=true;
  matte.dispose();
  mareProjection.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
  mareDepth.value=target.depthTexture;
}
function districts(){
  fusionStation(); spaceport(); freightLine();
  local(-34,0,0,0,processingYard); residentialDistrict();
  const slab=ridgeSite && ridgeCamp();
  tankerBay();
  craneBase();
  mareShadows();
  const courts=gardenCourts();
  southRidge(courts);
  mareCentral(courts);
  eastWorks(courts);
  // Keep the cast shadow but let the slab absorb even the reflected
  // light that normally lifts the darkest pigments above the sky.
  if(slab)slab.material=new THREE.MeshBasicMaterial({color:0x000000});
  // The travelling machines must stay out of the fixed shadow map.
  harvesters();
  gardenCrane();
}
