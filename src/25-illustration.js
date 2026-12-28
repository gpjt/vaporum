// Bake transformed positions, normals and pigments into
// indexed meshes, split by area so the camera can cull whole groups at once.
const V = (x,y,z) => new THREE.Vector3(x,y,z);
const UP = V(0,1,0);
const ivory=0xfff0cc, bone=0xfffaeb, sand=0xc69968, ink=0x362535,
      rubber=0x272433, gold=0xffad29, red=0xe94320, teal=0x157881,
      alloy=0xb3b4ba, chrome=0xe1e5e3, navy=0x243b51;
let seed=1979;
function rand(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }
let frameMatrix=new THREE.Matrix4();
function pose(x,y,z,rx,ry,rz) {
  return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
}
function local(x,y,z,yaw,fn,rx=0,rz=0){
  const before=frameMatrix;
  frameMatrix=before.clone().multiply(pose(x,y,z,rx,yaw,rz));
  fn();
  frameMatrix=before;
}
function sheet(w,h,draw){
  const el=document.createElement('canvas');
  el.width=w; el.height=h;
  const ctx=el.getContext('2d');
  draw(ctx,w,h);
  const t=new THREE.CanvasTexture(el);
  t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=4;
  return t;
}
function card(map,x,y,z,w,h,yaw=0,rx=0,alpha=false){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({
    map,transparent:alpha,depthWrite:!alpha,side:THREE.FrontSide
  }));
  m.applyMatrix4(frameMatrix.clone().multiply(pose(x,y,z,rx,yaw,0)));
  scene.add(m);
  return m;
}

// The fourth pigment component is the finish: matte, polished, lit, or regolith.
let interior=false;
const pigments = new THREE.MeshLambertMaterial({vertexColors:true});
function palette(){
  // A small tile of dry-brush grain. Sample at two scales in object space.
  const grain=sheet(256,256,(c,w,h)=>{
    const data=c.createImageData(w,h);
    for(let i=0;i<data.data.length;i+=4) data.data.set([rand()*255,rand()*255,rand()*255,255],i);
    c.putImageData(data,0,0);
  });
  grain.colorSpace=THREE.NoColorSpace;
  grain.wrapS=grain.wrapT=THREE.RepeatWrapping;
  const brush=brushTile();
  printMaterial.uniforms.paper.value=grain;
  printMaterial.uniforms.brush.value=brush;
  pigments.onBeforeCompile=s=>{
    s.uniforms.grain={value:grain};
    s.uniforms.lunarDust=lunarDust;
    s.uniforms.mareDepth=mareDepth;
    s.uniforms.mareStart={value:mareStart*mareStart};
    s.uniforms.mareProjection=mareProjection;
    s.uniforms.illustrate=illustrate;
    s.uniforms.brush={value:brush};
    const vary='varying vec3 worldP, worldN, paintP; varying float coating;\n';
    s.vertexShader=vary+'attribute float finish;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      // The brush stays on the cloth when a figure moves under the lights.
      paintP=position; coating=finish;
      vec4 point=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        point=instanceMatrix*point;
      #endif
      worldP=(modelMatrix*point).xyz;
      worldN=inverseTransformDirection(transformedNormal,viewMatrix);`);
    s.fragmentShader=vary+'uniform sampler2D grain, brush, lunarDust, mareDepth; uniform mat4 mareProjection; uniform bool illustrate; uniform float mareStart;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 n=normalize(worldN), p=worldP;
      vec3 eye=normalize(cameraPosition-p);
      float facing=max(0.,dot(n,eye));
      float indoor=step(3.5,coating);
      float finishType=coating-4.*indoor;
      vec3 base=diffuseColor.rgb;
      vec3 light=vec3(1.,.945,.84)*(.72+.36*n.y-.28*n.z-.21*n.x);
      light+=vec3(.18,.22,.33)*max(0.,-n.z);
      light*=1.-.20*exp(-max(0.,p.y)*3.)*(1.-abs(n.y));
      light*=1.-.2*smoothstep(8.,10.,max(abs(p.x),p.z));
      vec3 painted=mix(outgoingLight,light*base,indoor);
      if(dot(p.xz,p.xz)>mareStart && finishType!=2.){
        vec3 sunP=(mareProjection*vec4(p+n*.115,1.)).xyz*.5+.5;
        if(all(lessThan(abs(sunP.xy-.5),vec2(.5))) && sunP.z>texture2D(mareDepth,sunP.xy).r+.00042){
          painted=min(painted,base*vec3(.135,.156,.232));
        }
      }
      vec2 uvP=paintP.xz+paintP.y*vec2(.43,1.);
      vec3 fleck=texture2D(grain,uvP*vec2(.31,.82)).rgb-.5;
      float wash=texture2D(grain,uvP*.024).r-.5;
      if(finishType>2.5){
        float dust=texture2D(grain,uvP*.0035).b-.5;
        painted*=1.+.42*wash+.56*dust+fleck.g*.33;
        if(finishType>3.25){
          // Unroll the sloping inner wall a little to keep the fine
          // marks short even where the face is nearly vertical.
          vec2 uv=p.xz*(1.+p.y*.014)*vec2(1.,-1.);
          float pits=texture2D(lunarDust,uv/46.).r-.5;
          float grit=texture2D(lunarDust,uv/9.).r-.5;
          painted*=max(.25,1.+1.47*pits+.83*grit);
        }
      }else if(finishType>1.5){
        painted=base;
      }else{
        float highlight=pow(max(0.,dot(n,normalize(eye+vec3(-.55,.76,.35)))),28.);
        painted+=highlight*(.07+.37*finishType)*min(1.,length(base)*3.);
        if(finishType>.5){
          vec3 ray=reflect(-eye,n);
          painted*=.45+.65*smoothstep(-.05,.08,ray.y)+.4*max(0.,-ray.y);
          painted+=vec3(.55,.45,.28)*exp(-abs(ray.y+.23)*16.)+.42*pow(abs(ray.x),22.);
        }
        painted*=1.+.065*wash+.055*fleck.g;
        painted*=.30+.70*smoothstep(.035,.31,facing);
      }
      if(illustrate){
        // Project the brush over each side of a curve. Reduce the scale
        // on the landscape so a stroke carries across several rocks.
        vec3 q=paintP*(finishType>2.5 ? .32 : 1.65);
        vec3 w=n*n; w*=w; w/=dot(w,vec3(1.));
        float drag=dot(w,vec3(texture2D(brush,q.zy).r,texture2D(brush,q.xz).r,texture2D(brush,q.xy).r))-.5;
        float scumble=texture2D(brush,vec2(q.x+.52*q.y,q.z-.8*q.y)*.31).r-.5;
        float stroke=drag+.58*scumble+.19*fleck.g;
        if(finishType<1.5){
          float plane=dot(n,normalize(vec3(-.72,.87,.49)))+.31*stroke;
          float shade=1.-smoothstep(-.23,.09,plane);
          float bright=smoothstep(.35,.68,plane);
          // Cool half tones, amber light and reflected colour just
          // inside the shaded edge. Keep the low lunar sun outside.
          vec3 tone=mix(vec3(1.),vec3(.61,.71,.88),shade)+bright*vec3(.26,.22,.11);
          painted*=mix(vec3(1.),tone,indoor);
          painted+=indoor*base*(.125+.19*max(0.,-n.y));
          painted+=indoor*(.12*bright*base+.095*shade*(1.-facing)*vec3(.95,.62,.47));
          float shine=dot(n,normalize(eye+vec3(-.55,.76,.35)))+.042*stroke;
          painted+=vec3(1.,.96,.81)*smoothstep(.963,.995,shine)*(.22+.46*finishType);
          painted*=.56+.44*smoothstep(.03,.16,facing+.06*drag);
        }
        painted*=1.+stroke*.41;
        painted+=vec3(.039,.032,.028)*max(0.,stroke);
      }
      outgoingLight=painted+vec3(.009,.005,.009);
      #include <opaque_fragment>
    `).replace('#include <dithering_fragment>',`
      if(!illustrate) gl_FragColor.rgb+=.053*fleck.r+.022*wash;
    `);
  };
}
const batchData=()=>({position:[],normal:[],color:[],finish:[],index:[]});
let data=batchData();
function flush(casts=true) {
  if(!data.index.length) return;
  const geo=new THREE.BufferGeometry();
  for(const name of ['position','normal','color','finish'])
    geo.setAttribute(name,new THREE.Float32BufferAttribute(data[name],name==='finish'?1:3));
  geo.setIndex(data.index);
  if(data.blades) addLeafMotion(geo,data.blades);
  const mesh=new THREE.Mesh(geo,data.blades?leafPigments:pigments);
  mesh.castShadow=casts; mesh.receiveShadow=true;
  scene.add(mesh); data=batchData();
  return mesh;
}
const cube=new THREE.BoxGeometry(), globe=new THREE.SphereGeometry(1,16,10);
const detailGlobe=new THREE.SphereGeometry(1,8,6);
let visitorDetails=false;
const q=new THREE.Quaternion(), temp=V(0,0,0), colour=new THREE.Color();
function stamp(geo,c,m,f=0){
  m.premultiply(frameMatrix);
  const normalMatrix=new THREE.Matrix3().getNormalMatrix(m);
  const offset=data.finish.length;
  const a=geo.attributes;
  colour.set(c);
  for(let i=0;i<a.position.count;i++){
    temp.fromBufferAttribute(a.position,i).applyMatrix4(m);
    data.position.push(temp.x,temp.y,temp.z);
    temp.fromBufferAttribute(a.normal,i).applyNormalMatrix(normalMatrix);
    data.normal.push(temp.x,temp.y,temp.z);
    if(a.color) colour.fromBufferAttribute(a.color,i);
    data.color.push(colour.r,colour.g,colour.b); data.finish.push(f+(interior?4:0));
  }
  for(const i of geo.index.array) data.index.push(offset+i);
}
function box(c,x,y,z,w,h,d,f=0,rx=0,ry=0,rz=0){
  stamp(cube,c,pose(x,y,z,rx,ry,rz).scale(V(w,h,d)),f);
}
function oval(c,x,y,z,w,h,d,f=0,rx=0,ry=0,rz=0){
  const sphere=visitorDetails && Math.min(w,h,d)<.055 ? detailGlobe : globe;
  stamp(sphere,c,pose(x,y,z,rx,ry,rz).scale(V(w,h,d)),f);
}
const cylinders=new Map();
function drum(c,x,y,z,r,h,top=r,f=0,rx=0,rz=0,n=24){
  const key=n+':'+top/r;
  if(!cylinders.has(key)) cylinders.set(key,new THREE.CylinderGeometry(top/r,1,1,n));
  stamp(cylinders.get(key),c,pose(x,y,z,rx,0,rz).scale(V(r,h,r)),f);
}
function rod(c,a,b,r,f=0,top=r,n=10){
  const A=V(...a), B=V(...b), dir=B.clone().sub(A);
  const mat=new THREE.Matrix4().compose(A.lerp(B,.5),q.setFromUnitVectors(UP,dir.clone().normalize()),V(1,dir.length(),1));
  stamp(new THREE.CylinderGeometry(top,r,1,n),c,mat,f);
}
function hoop(c,x,y,z,r,t,rx=0,ry=0,f=0,n=32){
  stamp(new THREE.TorusGeometry(r,t,6,n),c,pose(x,y,z,rx,ry,0),f);
}
// Panel with rounded corners in the XY plane, built as a strip with two caps.
function panel(c,x,y,z,w,h,d,r,f=0){
  const points=[];
  for(let k=0;k<4;k++) for(let i=0;i<=6;i++){
    const a=PI/2*(k+i/6);
    points.push(new THREE.Vector2((k===0||k===3?1:-1)*(w/2-r)+r*Math.cos(a),
      (k<2?1:-1)*(h/2-r)+r*Math.sin(a)));
  }
  const geo=new THREE.ExtrudeGeometry(new THREE.Shape(points),{depth:d,bevelEnabled:false});
  geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
  stamp(geo,c,pose(x,y,z-d/2,0,0,0),f);
}
function solid(x,z,w,d,y1=5){colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:-.3,y1});}
function roundSolid(cx,cz,r,y1=5,y0=-.3){colliders.push({cx,cz,r,y0,y1});}
const shade=sheet(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#2c1429a8');g.addColorStop(.52,'#34163255');g.addColorStop(1,'#36243a00');
  c.fillStyle=g;c.fillRect(0,0,128,128);
});
function shadow(x,z,w,d,y=.012){card(shade,x,y,z,w,d,0,-PI/2,true);}
