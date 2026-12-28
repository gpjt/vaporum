// The sky moves with the eye. Directions and angular sizes stay fixed.
const heavens=new THREE.Group(), toSun=sun.position.clone().normalize();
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
  // A small painted Earth seen steeply overhead from the mare.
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
    // Paint the terminator in the direction of the same low Sun.
    c.translate(256,256);c.rotate(Math.atan2(-localSun.y,localSun.x));
    c.fillStyle='#04071bed';c.beginPath();c.arc(0,0,247,PI/2,3*PI/2);
    for(let i=0;i<=100;i++){
      const a=i*PI/100;
      c.lineTo(-247*localSun.z*Math.sin(a),-247*Math.cos(a));
    }
    c.fill();
    c.strokeStyle='#a1eaff';c.lineWidth=7;c.beginPath();c.arc(0,0,244,-1.47,1.47);c.stroke();
  });
  const e=card(earth,0,0,0,size,size,0,0,true);
  e.position.copy(toEarth).multiplyScalar(136);e.setRotationFromMatrix(facing);
  heavens.add(e);
  sunlight=new THREE.Mesh(new THREE.CircleGeometry(136*Math.tan(.265*PI/180),32),
    new THREE.MeshBasicMaterial({color:0xfffef2,depthWrite:false}));
  sunlight.position.copy(toSun).multiplyScalar(136);sunlight.lookAt(0,0,0);
  heavens.add(sunlight);

  // The actual disc is depth tested. The wash of light across the visor
  // reaches over the foreground, but only with a clear ray to the Sun.
  glare=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:false,
    uniforms:{direction:{value:toSun},eye:{value:camera.matrixWorld},inverseProjection:{value:camera.projectionMatrixInverse}},
    vertexShader:`
      uniform mat4 eye,inverseProjection;
      varying vec3 ray;
      void main(){
        gl_Position=vec4(position.xy,0.,1.);
        ray=mat3(eye)*(inverseProjection*gl_Position).xyz;
      }`,
    fragmentShader:`
      uniform vec3 direction;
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
        gl_FragColor=vec4(mix(vec3(1.,.79,.44),vec3(1.,1.,.985),light),light);
        #include <colorspace_fragment>
      }`
  }));
  glare.frustumCulled=false;glare.renderOrder=100;
  scene.add(glare);
}

// Bin static shadow triangles across the light direction. A single ray
// through the eye then tests only one narrow slice of the scene, without
// a GPU readback or a second set of approximate buildings.
function daylightTest(){
  const across=V(toSun.z,0,-toSun.x).normalize();
  const slice=v=>Math.floor(across.dot(v));
  const slices=new Map(),a=V(),b=V(),c=V(),hit=V(),ray=new THREE.Ray(camera.position,toSun);
  const cutouts=new Map(),weights=V();
  for(const mesh of scene.children){
    if(!mesh.isMesh || !mesh.castShadow || !mesh.visible)continue;
    // Opaque batches from flush() are already in world coordinates.
    // The fig's leaf planes are relative to its trunk. Read their painted
    // mask once so clear space between leaves can't hide the solar disc.
    const {position,uv}=mesh.geometry.attributes, indices=mesh.geometry.index.array;
    let pos=position;
    if(mesh.material.alphaTest>0){
      pos=position.clone().applyMatrix4(mesh.matrixWorld);
      const {image}=mesh.material.map, {width,height}=image;
      const pixels=image.getContext('2d').getImageData(0,0,width,height).data;
      cutouts.set(pos,(i,j,k)=>{
        THREE.Triangle.getBarycoord(hit,a,b,c,weights);
        const u=weights.x*uv.getX(i)+weights.y*uv.getX(j)+weights.z*uv.getX(k);
        const v=weights.x*uv.getY(i)+weights.y*uv.getY(j)+weights.z*uv.getY(k);
        const x=clamp(Math.floor(width*u),0,width-1),y=clamp(Math.floor(height*(1-v)),0,height-1);
        return pixels[4*(y*width+x)+3]>=255*mesh.material.alphaTest;
      });
    }
    for(let i=0;i<indices.length;i+=3){
      a.fromBufferAttribute(pos,indices[i]);b.fromBufferAttribute(pos,indices[i+1]);c.fromBufferAttribute(pos,indices[i+2]);
      // A walker below the rails can be shaded by the ramp wall
      // or bridge even when the entire triangle lies below grade.
      if(mesh.name!=='Railway crossing' && Math.max(a.y,b.y,c.y)<1.5)continue;
      const A=slice(a),B=slice(b),C=slice(c);
      for(let j=Math.min(A,B,C);j<=Math.max(A,B,C);j++){
        if(!slices.has(j))slices.set(j,[]);
        slices.get(j).push(pos,indices[i],indices[i+1],indices[i+2]);
      }
    }
  }
  return ()=>{
    const tris=slices.get(slice(camera.position))||[];
    for(let i=0;i<tris.length;i+=4){
      const p=tris[i];
      a.fromBufferAttribute(p,tris[i+1]);b.fromBufferAttribute(p,tris[i+2]);c.fromBufferAttribute(p,tris[i+3]);
      if(!ray.intersectTriangle(a,b,c,false,hit))continue;
      const opaque=cutouts.get(p);
      if(!opaque || opaque(tris[i+1],tris[i+2],tris[i+3]))return false;
    }
    return true;
  };
}
let clearSun;
const lastEye=V(Infinity,0,0), forward=V();
function updateSky(){
  const eye=camera.position;
  heavens.position.copy(eye);
  if(!lastEye.equals(eye)){
    lastEye.copy(eye);
    const insideLock=eye.x>=-18 && eye.x<=-12 && eye.z>=-17 && eye.z<=3;
    const outside=eye.y<3 && !insideLock;
    if(outside && !clearSun)clearSun=daylightTest();
    sunlight.visible=outside && clearSun();
  }
  glare.visible=sunlight.visible && camera.getWorldDirection(forward).dot(toSun)>.25;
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
  for(let x=5;x<32;x+=1.5)path.push([x,-44,0,-1]);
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
    strip(-2.51,2.51,slabs[i%4],0,.982);
    strip(-2.51,2.51,0x544e57,.982);
    for(const side of [-1,1]){
      const band=(l,h,c)=>side<0?strip(-h,-l,c):strip(l,h,c);
      band(2.51,2.65,ivory);
      band(2.65,2.87,i%4===0?gold:0x575360);
      band(2.87,2.96,alloy);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  stamp(geo,bone,new THREE.Matrix4(),3);flush(false);
}
