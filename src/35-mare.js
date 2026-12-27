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
  for(const mesh of scene.children){
    if(!mesh.isMesh || !mesh.castShadow || !mesh.visible)continue;
    // The static batches from flush() are indexed in world coordinates.
    const pos=mesh.geometry.attributes.position, indices=mesh.geometry.index.array;
    for(let i=0;i<indices.length;i+=3){
      a.fromBufferAttribute(pos,indices[i]);b.fromBufferAttribute(pos,indices[i+1]);c.fromBufferAttribute(pos,indices[i+2]);
      if(Math.max(a.y,b.y,c.y)<1.5)continue;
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
      if(ray.intersectTriangle(a,b,c,false,hit))return false;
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

// District plan B, metres east and south of the crater centre.
function surface(){
  sky();
  const originalSeed=seed;
  floors.push({x0:-42,x1:42,z0:-42,z1:42,y:0,in:(x,z)=>x*x+z*z<42*42});
  const first=(TEST?.moon ?? new URLSearchParams(location.search).get('moon'))==='before';
  const start=scene.children.length;
  if(!first || survey.enabled)lunarLandscape();
  if(survey.enabled)survey.after.push(...scene.children.slice(start));
  serviceRoad();
  // Keep the solar cells, the greenhouse planting and the people
  // identical when comparing the two landscapes.
  seed=4061407059;
  // North of the enclosing ridge. No walkable ground out here.
  const cells=sheet(512,128,(c,w,h)=>{
    c.fillStyle='#b8c5c6';c.fillRect(0,0,w,h);
    for(let i=0;i<32;i++)for(let j=0;j<8;j++){
      c.fillStyle=['#354274','#3b588e','#443778','#304377'][Math.floor(rand()*4)];
      c.fillRect(i*16,j*16,15,15);
    }
  });
  for(const z of [-82,-91,-100])for(const x of [-14,-8,-2]){
    box(alloy,x,8.94,z,.36,.95,.4);
    local(x,9.52,z,0,()=>{
      box(ivory,0,0,0,5.86,1.8,.12);
      card(cells,0,0,.066,5.75,1.7);
    },-.58);
  }
  flush(false);
  const saved=seed;
  if(!first || survey.enabled){
    const from=scene.children.length;
    districts();
    if(survey.enabled)survey.after.push(...scene.children.slice(from));
  }
  if(first || survey.enabled){
    const from=scene.children.length;
    seed=originalSeed;
    firstCrater();
    firstSkyline();
    if(survey.enabled){
      survey.before.push(...scene.children.slice(from));
      compareMoon(first);
    }else showMare.value=false;
  }
  seed=saved;
}

// Temporary comparison with the district as it stood in 400ab3f.
function firstCrater(){
  // Closed rings share a crest. The low saddle in the south lights the tracks.
  const positions=[],indices=[],cols=[],count=164;
  const rings=[.01,8,16,24,32,39,42,43,45,47,49,50,51,54,60,67,75,82,94,105,124,151,179];
  for(const [j,r] of rings.entries())for(let i=0;i<count;i++){
    const a=TAU*i/count, edge=r>=42 && r<67;
    const d=r+(edge?(.54*Math.sin(a*7)+.4*Math.cos(a*17)+.64*rand()):0);
    const x=d*Math.cos(a),z=d*Math.sin(a);
    const crest=12-5*clamp((50*Math.sin(a)-40)/6,0,1)+1.24*Math.sin(13*a)+.82*(rand()-.5);
    let y=-.03;
    if(r>42 && r<50)y+=Math.max(0,crest*(r-42)/8+rand()*3.1-1.42);
    if(r>=50)y=8.5+(crest-8.5)*Math.max(0,(60-r)/10)+(r>105?rand()*5:0);
    positions.push(x,y,z);
    const tone=new THREE.Color(edge?0xb7a6a1:0xc9bdaf).multiplyScalar((edge?.71:.93)+(edge?.45:.1)*rand());
    cols.push(tone.r,tone.g,tone.b);
    if(j){
      const k=j*count+i,l=j*count+(i+1)%count;
      indices.push(k-count,l-count,k,l-count,l,k);
    }
  }
  const geo=new THREE.BufferGeometry();
  for(const [key,values] of [['position',positions],['color',cols]])geo.setAttribute(key,new THREE.Float32BufferAttribute(values,3));
  geo.setIndex(indices);geo.computeVertexNormals();stamp(geo,bone,new THREE.Matrix4(),3);flush();
  const stone=new THREE.DodecahedronGeometry(1,0);
  stone.setIndex(Array.from({length:stone.attributes.position.count},(_,i)=>i));
  for(let i=0;i<1580;i++){
    const a=rand()*TAU,d=42*Math.sqrt(rand()),x=d*Math.cos(a),z=d*Math.sin(a);
    if(Math.abs(x-24)<2.1 && z>0)continue;
    const s=.03+rand()**6*(d>39?1.06:.24);
    if(onServiceRoad(x,z))continue;
    const m=pose(x,-.025,z,rand(),rand()*6,rand()).scale(V(s,s*.65,s*.9));
    if(x>-18.2 && x< -11.8 && z>-17.2 && z< -10.5)continue;
    stamp(stone,[0x948594,0xb6aca6,0x897f83][i%3],m,3);
  }
  flush();
}
function firstSkyline(){
  // Beyond the rim, a freight line and a few masses to test the skyline.
  for(const s of [-1,1])box(navy,-25,8.6,100*s,3,.18,81);
  for(const [x,z,r] of [[-36,89,6],[-46,96,7],[-52,89,4],[32,86,8],[48,86,6],[66,-59,6],[-78,-42,7]]){
    drum(ivory,x,12,z,r,6,r*.92);drum(red,x,13,z,r,.72);oval(bone,x,15,z,r*.93,2,r*.93);
    rod(alloy,[x,16,z],[x,21,z],.13);
  }
  for(const [r,c] of [[11,ivory],[8,red],[6,alloy]])hoop(c,65,11,-83,r,1.9,PI/2);
  flush(false);
}

// The two loading aprons join the straight run past the greenhouse
// with nine-metre bends. The vehicle stands on the centre of the road.
function onServiceRoad(x,z){
  if(z>=-18 && z<=20)return Math.abs(x-25)<3.15;
  const dz=z<0?-18-z:z-20;
  return x>16 ? Math.abs(Math.hypot(x-16,dz)-9)<3.15
              : x>(z<0?-.25:-12.25) && Math.abs(dz-9)<3.15;
}
function serviceRoad(){
  // Cross sections in travel order, with the outward normal in plan.
  const path=[];
  for(let x=0;x<16;x+=2)path.push([x,-27,0,-1]);
  for(let i=-12;i<0;i++)bend(i,-18);
  for(let z=-18;z<20;z+=2)path.push([25,z,1,0]);
  for(let i=0;i<12;i++)bend(i,20);
  for(let x=16;x>=-12;x-=2)path.push([x,29,0,1]);
  function bend(i,z){
    const a=PI*i/24,c=Math.cos(a),s=Math.sin(a);
    path.push([16+9*c,z+9*s,c,s]);
  }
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
