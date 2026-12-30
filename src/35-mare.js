// The sky moves with the eye. Directions and angular sizes stay fixed.
const heavens=new THREE.Group(), toSun=sun.position.clone().normalize();
const solarRadius=Math.tan(.265*PI/180);
const latitude=13.2*PI/180, longitude=4.09*PI/180;
const toEarth=V(-Math.sin(longitude),Math.cos(latitude)*Math.cos(longitude),
  Math.sin(latitude)*Math.cos(longitude)).normalize();
let sunlight, glare;
function sky(){
  // Preserve the painted clouds and terrain from the first district walk
  // independently of the old star field's random draws.
  seed=2316917067;
  scene.add(heavens);
  // Mean Earth diameter subtends 1.9 degrees. Allow for the clear
  // margin of the painted disc. The local Z axis faces the observer.
  const size=136*12756/384400*512/494;
  const facing=new THREE.Matrix4().lookAt(V(0,0,0),toEarth,UP);
  const localSun=toSun.clone().transformDirection(facing.clone().invert());
  // Keep the original sketch while the detailed painting is on its way,
  // including when the page is opened directly from disk.
  const earth=sheet(512,512,(c,w,h)=>{
    c.beginPath();c.arc(256,256,247,0,TAU);c.clip();
    const g=c.createRadialGradient(90,160,20,256,256,253);
    g.addColorStop(0,'#83deec');g.addColorStop(.71,'#16498f');g.addColorStop(.94,'#4678b4');g.addColorStop(1,'#e1fbff');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const pts of [[[63,143],[128,132],[176,154],[202,195],[189,225],[140,242],[132,318],[71,282],[44,217]],
      [[198,84],[214,110],[229,108],[260,59],[314,73],[365,122],[430,104],[445,167],[380,237],[314,199],[303,231],[272,182],[223,186],[204,146],[183,129]],
      [[186,175],[265,197],[302,245],[346,258],[299,314],[259,404],[223,405],[197,319],[141,280],[123,239]]]){
      c.fillStyle='#a8a876';c.beginPath();for(const p of pts)c.lineTo(...p);c.fill();
    }
    for(let i=0;i<550;i++){
      const x=rand()*512,y=rand()*512;
      c.strokeStyle='rgba(255,255,255,'+rand()*.84+')';c.lineWidth=rand()*10;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+28,y-27,x+rand()*74,y-34*Math.cos(x*.014));c.stroke();
    }
    c.fillStyle='#f9fff9';c.fillRect(0,0,w,52);c.fillRect(0,461,w,55);
  });
  // The map is already projected onto the globe. Recover its normal
  // to light the clouds and trace the terminator with the scene's Sun.
  const e=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{painting:{value:earth},extent:{value:494/512},lightDir:{value:localSun}},
    vertexShader:`
      varying vec2 disc;
      void main(){
        disc=(uv-.5)*(2.*512./494.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 disc;
      uniform sampler2D painting;
      uniform float extent;
      uniform vec3 lightDir;
      void main(){
        float r=length(disc), z=sqrt(max(0.,1.-r*r));
        float mu=dot(vec3(disc,z),lightDir);
        float day=smoothstep(-.044,.12,mu);
        vec3 surface=texture2D(painting,.5+.5*extent*disc).rgb;
        vec3 night=vec3(.0018,.003,.009)+surface*.004;
        vec3 lit=surface*(.3+.95*sqrt(max(0.,mu)));
        lit=mix(lit,vec3(.30,.73,1.),.66*pow(1.-z,3.));
        vec3 col=mix(night,lit,day);
        float limb=exp(-abs(1.-r)*180.)*smoothstep(-.16,.33,mu);
        col+=vec3(.27,.58,.76)*limb;
        float edge=max(.001,.5*fwidth(r));
        float alpha=1.-smoothstep(1.-edge,1.+edge,r);
        gl_FragColor=vec4(col,max(alpha,limb*.65));
        #include <colorspace_fragment>
      }`
  }));
  e.name='Earth';
  picture('earth.webp').then(map=>{
    e.material.uniforms.painting.value=map;
    e.material.uniforms.extent.value=1;
    earth.dispose();
  },()=>{}); // The painted sketch stays in the sky.
  e.position.copy(toEarth).multiplyScalar(136);e.setRotationFromMatrix(facing);
  heavens.add(e);
  sunlight=new THREE.Mesh(new THREE.CircleGeometry(136*solarRadius,32),
    new THREE.MeshBasicMaterial({color:0xfffef2,depthWrite:false}));
  sunlight.position.copy(toSun).multiplyScalar(136);sunlight.lookAt(0,0,0);
  heavens.add(sunlight);

  // Depth testing clips the disc itself to the foreground. Only the
  // wash across the visor follows the fraction of the Sun in view.
  glare=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:false,
    uniforms:{strength:{value:0},direction:{value:toSun},eye:{value:camera.matrixWorld},inverseProjection:{value:camera.projectionMatrixInverse}},
    vertexShader:`
      uniform mat4 eye,inverseProjection;
      varying vec3 ray;
      void main(){
        gl_Position=vec4(position.xy,0.,1.);
        ray=mat3(eye)*(inverseProjection*gl_Position).xyz;
      }`,
    fragmentShader:`
      uniform vec3 direction;
      uniform float strength;
      uniform mat4 eye;
      varying vec3 ray;
      void main(){
        float d=length(normalize(ray)-direction);
        float centre=length(-eye[2].xyz-direction);
        // Stop the broad wash at the strength seen about 12 degrees
        // off axis. Only the small halo around the disc can reach white.
        float flare=min(.42,.92*exp(-19.*centre*centre)+.09*exp(-4.*centre));
        float halo=.74*exp(-13.*d)+.95*exp(-62.*d);
        float light=1.-(1.-flare)*(1.-min(1.,halo));
        gl_FragColor=vec4(mix(vec3(1.,.79,.44),vec3(1.,1.,.985),light),light*strength);
        #include <colorspace_fragment>
      }`
  }));
  glare.frustumCulled=false;glare.renderOrder=100;
  scene.add(glare);
}

// A grid perpendicular to the sunlight. Bin the static shadow
// triangles once so all the rays from the eye can share one short list.
function daylightTest(){
  const across=V(toSun.z,0,-toSun.x).normalize();
  const up=V().crossVectors(toSun,across);
  const cells=new Map(),a=V(),b=V(),c=V(),hit=V();
  const cell=v=>Math.floor(v/1.5);
  // Fixed, equal-area samples in a spiral avoid flicker and rows of
  // samples disappearing together behind a straight edge.
  const eye=camera.position;
  const samples=32; // One bit per ray in the blocked mask.
  const rays=Array.from({length:samples},(_,i)=>{
    const r=solarRadius*Math.sqrt((i+.5)/samples), angle=i*PI*(3-Math.sqrt(5));
    const dir=toSun.clone().addScaledVector(across,r*Math.cos(angle)).addScaledVector(up,r*Math.sin(angle));
    return new THREE.Ray(eye,dir.normalize());
  });
  // Even the lowest eye (in the railway cutting) is above -2 m.
  // The bottom of the Sun gives the longest travel for a given rise.
  const spread=solarRadius/(toSun.y-solarRadius);
  const weights=V(),masks=new Map();
  for(const mesh of scene.children){
    if(!mesh.isMesh || !mesh.castShadow || !mesh.visible)continue;
    // Opaque batches from flush() are already in world coordinates.
    // Leaf planes are relative to their plants. Read each painted mask
    // once so clear space between leaves can't hide the solar disc.
    const {position,uv}=mesh.geometry.attributes, indices=mesh.geometry.index.array;
    let pos=position,opaque=null;
    if(mesh.material.alphaTest>0){
      pos=position.clone().applyMatrix4(mesh.matrixWorld);
      const {image}=mesh.material.map, {width,height}=image;
      // Several meshes can share a canvas. Keep just one copy of its pixels.
      if(!masks.has(image))masks.set(image,image.getContext('2d').getImageData(0,0,width,height).data);
      const pixels=masks.get(image);
      opaque=(i,j,k)=>{
        THREE.Triangle.getBarycoord(hit,a,b,c,weights);
        const u=weights.x*uv.getX(i)+weights.y*uv.getX(j)+weights.z*uv.getX(k);
        const v=weights.x*uv.getY(i)+weights.y*uv.getY(j)+weights.z*uv.getY(k);
        const x=clamp(Math.floor(width*u),0,width-1),y=clamp(Math.floor(height*(1-v)),0,height-1);
        return pixels[4*(y*width+x)+3]>=255*mesh.material.alphaTest;
      };
    }
    const batch={pos,indices,opaque};
    for(let i=0;i<indices.length;i+=3){
      a.fromBufferAttribute(pos,indices[i]);b.fromBufferAttribute(pos,indices[i+1]);c.fromBufferAttribute(pos,indices[i+2]);
      // A walker below the rails can be shaded by the ramp wall
      // or bridge even when the entire triangle lies below grade.
      if(mesh.name!=='Railway crossing' && Math.max(a.y,b.y,c.y)<1.5)continue;
      const pad=Math.max(0,Math.max(a.y,b.y,c.y)+2)*spread;
      const ax=across.dot(a),bx=across.dot(b),cx=across.dot(c);
      const ay=up.dot(a),by=up.dot(b),cy=up.dot(c);
      const x0=cell(Math.min(ax,bx,cx)-pad), x1=cell(Math.max(ax,bx,cx)+pad);
      const y0=cell(Math.min(ay,by,cy)-pad), y1=cell(Math.max(ay,by,cy)+pad);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const key=y*1024+x;
        if(!cells.has(key))cells.set(key,[]);
        cells.get(key).push(batch,i);
      }
    }
  }
  return ()=>{
    const x=across.dot(eye),y=up.dot(eye);
    const tris=cells.get(cell(y)*1024+cell(x));
    if(!tris)return 1;
    let blocked=0, clear=rays.length;
    for(let t=0;t<tris.length;t+=2){
      const {pos,indices,opaque}=tris[t],i=tris[t+1];
      a.fromBufferAttribute(pos,indices[i]);b.fromBufferAttribute(pos,indices[i+1]);c.fromBufferAttribute(pos,indices[i+2]);
      // Discard triangles outside the cone before testing individual rays.
      const pad=(Math.max(a.y,b.y,c.y)-eye.y)*spread;
      if(pad<0)continue;
      const ax=across.dot(a),bx=across.dot(b),cx=across.dot(c);
      if(x+pad<Math.min(ax,bx,cx) || x-pad>Math.max(ax,bx,cx))continue;
      const ay=up.dot(a),by=up.dot(b),cy=up.dot(c);
      if(y+pad<Math.min(ay,by,cy) || y-pad>Math.max(ay,by,cy))continue;
      for(let j=0;j<rays.length;j++){
        if(blocked & (1<<j))continue;
        if(!rays[j].intersectTriangle(a,b,c,false,hit))continue;
        if(opaque && !opaque(indices[i],indices[i+1],indices[i+2]))continue;
        blocked|=1<<j;
        if(--clear===0)return 0;
      }
    }
    return clear/rays.length;
  };
}
let clearSun, sunFraction=0, lastSkyTime=0;
const lastEye=V(Infinity,0,0), forward=V();
function updateSky(settle=false){
  const eye=camera.position;
  heavens.position.copy(eye);
  const insideLock=eye.x>=-18 && eye.x<=-12 && eye.z>=-17 && eye.z<=3;
  const outside=eye.y<3 && !insideLock;
  if(!lastEye.equals(eye)){
    if(lastEye.distanceToSquared(eye)>1)settle=true;
    lastEye.copy(eye);
    if(outside && !clearSun)clearSun=daylightTest();
    sunFraction=outside?clearSun():0;
    sunlight.visible=sunFraction>0;
  }
  // A sliver still dazzles. Ease the wash 95% of the way in 120 ms,
  // including when the walker has just stopped behind an obstruction.
  const target=2*sunFraction/(1+sunFraction), strength=glare.material.uniforms.strength;
  const dt=clock-lastSkyTime;
  lastSkyTime=clock;
  if(settle || !outside || dt<=0 || Math.abs(target-strength.value)<.001)strength.value=target;
  else strength.value+=(target-strength.value)*(1-Math.exp(-dt/.04));
  glare.visible=strength.value>0 && camera.getWorldDirection(forward).dot(toSun)>.25;
}

// District coordinates in metres east and south of the crater centre.
function surfaceHeight(x,z){
  return Math.abs(z-crossingZ)<1.8 ? crossingHeight(x) : 0;
}
function surface(){
  sky();
  floors.push({x0:-floorRadius,x1:floorRadius,z0:-floorRadius,z1:floorRadius,
    in:(x,z)=>x*x+z*z<floorRadius*floorRadius,
    y:surfaceHeight});
  lunarLandscape();
  serviceRoad();
  // Keep the solar cells, the greenhouse planting and people unchanged.
  seed=4061407059;
  // North of the enclosing ridge. No walkable ground out here.
  const cells=sheet(512,128,(c,w,h)=>{
    c.fillStyle='#b8c5c6';c.fillRect(0,0,w,h);
    for(let i=0;i<32;i++)for(let j=0;j<8;j++){
      c.fillStyle=['#354274','#3b588e','#443778','#304377'][Math.floor(rand()*4)];
      c.fillRect(i*16,j*16,15,15);
    }
  });
  for(const z of solarRows)for(const x of [-14,-8,-2]){
    box(alloy,x,8.94,z,.36,.95,.4);
    local(x,9.52,z,0,()=>{
      box(ivory,0,0,0,5.86,1.8,.12);
      card(cells,0,0,.066,5.75,1.7);
    },-.58);
  }
  flush(false);
  const saved=seed;
  districts();
  seed=saved;
}

// The road follows the glasshouse on a 27 m radius, then turns back
// to the rover. Leave the paving clear when scattering lunar debris.
function onServiceRoad(x,z){
  if(x>=32)return Math.abs(Math.hypot(x-32,z+17)-27)<3.15;
  if(z<0)return x>4.75 && Math.abs(z+44)<3.15;
  if(z<15)return x>=30 ? Math.abs(z-10)<3.15 : Math.abs(Math.hypot(x-30,z-15)-5)<3.15;
  if(z<=20)return Math.abs(x-25)<3.15;
  return x>16 ? Math.abs(Math.hypot(x-16,z-20)-9)<3.15
              : x>-12.25 && Math.abs(z-29)<3.15;
}
const turnX=7.4,turnZ=-44,turnJoin=14,turnRadius=Math.hypot(turnJoin-turnX,2.96);
function serviceRoad(){
  // Cross sections in travel order, with the outward normal in plan.
  const path=[];
  function bend(x,z,r,start,end,n){
    const sign=Math.sign(end-start);
    for(let i=0;i<n;i++){
      const a=start+(end-start)*i/n,c=Math.cos(a),s=Math.sin(a);
      path.push([x+r*c,z+r*s,c*sign,s*sign]);
    }
  }
  for(let x=turnJoin;x<32;x+=1.5)path.push([x,turnZ,0,-1]);
  bend(32,-17,27,-PI/2,PI/2,48);
  path.push([32,10,0,1]);
  bend(30,15,5,-PI/2,-PI,8);
  for(let i=0;i<3;i++)path.push([25,15+i*5/3,1,0]);
  bend(16,20,9,0,PI/2,12);
  for(let x=16;x>=-12;x-=2)path.push([x,29,0,1]);
  // Inlaid edge bands, expansion joints and gold registration marks.
  // All strips share edges in a single plane, including around bends.
  const pos=[],col=[],indices=[],tint=new THREE.Color();
  const slabs=[0x86828b,0x928e92,0x8c8991,0x918b8b];
  for(let i=1;i<path.length;i++){
    const [x,z,u,v]=path[i-1],[X,Z,U,V]=path[i];
    function strip(lo,hi,colour,start=0,end=1){
      tint.set(colour);
      const k=pos.length/3;
      for(const f of [start,end])for(const offset of [lo,hi]){
        pos.push((x+u*offset)*(1-f)+(X+U*offset)*f,-.004,(z+v*offset)*(1-f)+(Z+V*offset)*f);
        col.push(tint.r,tint.g,tint.b);
      }
      indices.push(k,k+2,k+1,k+1,k+2,k+3);
    }
    const slab=i+6; // Six former road slabs now fall inside the turning circle.
    strip(-2.51,2.51,slabs[slab%4],0,.982);
    strip(-2.51,2.51,0x544e57,.982);
    for(const side of [-1,1]){
      const band=(l,h,c)=>side<0?strip(-h,-l,c):strip(l,h,c);
      band(2.51,2.65,ivory);
      band(2.65,2.87,slab%4===0?gold:0x575360);
      band(2.87,2.96,alloy);
    }
  }
  // Carry each inlaid band around the turning head. Each arc ends
  // exactly on its own two corners at the mouth of the road.
  const steps=80;
  function edge(d,i){
    const lip=Math.atan2(d,turnJoin-turnX),a=lip+(TAU-2*lip)*i/steps;
    const r=turnRadius+d-2.96;
    return i===0||i===steps ? [turnJoin,turnZ+(i? -d:d)] :
      [turnX+r*Math.cos(a),turnZ+r*Math.sin(a)];
  }
  function paving(points,c){
    tint.set(c);
    const k=pos.length/3;
    for(const [x,z] of points){
      pos.push(x,-.004,z);col.push(tint.r,tint.g,tint.b);
    }
    for(let i=2;i<points.length;i++)indices.push(k,k+i,k+i-1);
  }
  const centre=[turnX,turnZ];
  for(let i=0;i<steps;i++){
    paving([centre,edge(2.51,i),edge(2.51,i+1)],slabs[Math.floor(i/5)%4]);
    for(const [lo,hi,c] of [[2.51,2.65,ivory],[2.65,2.87,i%5===2?gold:0x575360],[2.87,2.96,alloy]])
      paving([edge(lo,i),edge(hi,i),edge(hi,i+1),edge(lo,i+1)],c);
  }
  paving([centre,edge(2.51,steps),edge(2.51,0)],slabs[0]);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  stamp(geo,bone,new THREE.Matrix4(),3);flush(false);
}
