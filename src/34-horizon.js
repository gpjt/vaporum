// The landscape is composed for an eye 1.68 m above the +15 m lounge.
// Distances beyond the railway are compressed to fit the 200 m camera.
// A long empty stretch of mare makes the next settlement feel further off.
const reactor=[56,-70], apron=[-76,-67];
const impacts=[
  // east, south, radius, depth. Several small impacts cut older rims.
  [14,-84,11,3.8],[19,-75,4.6,1.8],[33,-107,18,3.4],
  [-48,-73,12,4.7],[-53,-66,4,1.4],[-44,-98,8,2.4],
  [-81,-26,13,3.2],[-78,45,19,5.1],[-88,33,6,2.3],
  [-39,64,7,2.3],[-25,116,22,4],[-96,84,21,6],
  [58,57,12,4],[65,51,5,1.2],[32,102,13,2.7],
  [88,-34,19,5.3],[72,-41,6,1.5],[109,13,10,3.4],
  [112,62,18,3.7],[95,81,10,3],[-5,-127,21,4.2]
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
  const ridge=r-145-5*Math.sin(7*a)-4*Math.cos(11*a);
  const flanks=1.6*drift+.46*grain+.66*Math.cos(46*a+.07*r);
  y+=mound(ridge/18)*(2.1+height+flanks);
  y+=mound((ridge+23+6*drift)/11)*(2.8+1.67*Math.sin(6*a)+.63*grain);
  light+=.11*easeRange(112,140,r);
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
  const level=Math.max(pad(-8,-92,12,14),pad(-25,-93,4,35),pad(-25,94,4,34),
    pad(...apron,21,17),pad(84,10,13,20),pad(3,86,22,12),pad(-46,90,16,11),pad(-87,10,17,23),
    pad(-34,-114,18,10));
  y*=1-level;
  // The fusion plant sits in a reclaimed depression with a low near lip.
  const dx=x-reactor[0], dz=z-reactor[1], d=Math.hypot(dx,dz);
  y=y*easeRange(18,23,d)-1.35*easeRange(23,18,d)+
    mound((d-23)/2.75)*easeRange(-16,10,dx-dz)*(2+.48*grain);
  const blend=easeRange(66,72,r);
  return [8.5+y*blend,light];
}
function highlands(segments){
  const pos=[],col=[],ix=[],tone=new THREE.Color();
  // Share the last ring of the walkable district exactly. Concentrate
  // samples where the small craters cut into one another.
  const rings=[];
  for(let r=66;r<=116;r+=1.25)rings.push(r);
  for(let r=118;r<166;r+=2.5)rings.push(r);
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
}

// The district's fine shadow map ends just beyond the rim. Take a
// second, coarser impression of the distant relief and buildings once,
// looking along the same sunlight. No extra rendering per frame.
const mareDepth={value:null}, mareProjection={value:new THREE.Matrix4()};
function mareShadows(){
  const target=new THREE.WebGLRenderTarget(1536,576,{
    depthTexture:new THREE.DepthTexture(1536,576)
  });
  const eye=new THREE.OrthographicCamera(-166,166,68,-38,5,350);
  eye.position.copy(toSun).multiplyScalar(180);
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
  processingYard(); residentialDistrict();
  mareShadows();
}
