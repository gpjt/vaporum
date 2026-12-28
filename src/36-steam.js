// Look through a hand's breadth of air above each drink. Integrate along
// the sightline so the same wisp works from a seat or looking straight down.
// The cup may tilt, but the steam rises vertically in the room.
const steamTime={value:0};
const steamMaterial=new THREE.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{grain:printMaterial.uniforms.paper,seconds:steamTime},
  vertexShader:`
    attribute float cupNumber;
    attribute vec2 source;
    attribute float pace;
    uniform float seconds;
    varying vec3 entry, ray;
    varying vec2 curl, drift, patchUV, across;
    varying float heat, radius;
    void main(){
      vec3 rim=(modelMatrix*instanceMatrix[3]).xyz;
      entry=position;
      // Start on the painted surface even while the cup tips. Shear the
      // base of the volume down to the near lip, keeping its sides upright.
      vec2 slope=-modelMatrix[1].xz/modelMatrix[1].y;
      vec3 world=rim+entry;
      world.y+=dot(slope,entry.xz);
      ray=world-cameraPosition;
      ray.y-=dot(slope,ray.xz);
      // Different parts of the grain tile rise at different rates. Whole
      // cycles per 256 seconds keep the clock wrap invisible.
      float k=cupNumber, phase=k*2.4;
      float angle=seconds*(6.2831853/256.);
      curl=vec2(angle*(50.+mod(k*7.,29.))+phase,angle*(37.+mod(k*9.,20.))-phase);
      float direction=phase+.48*sin(curl.y);
      across=vec2(cos(direction),sin(direction));
      patchUV=vec2(61.*k,17.*k-seconds*(3.+mod(k,3.)));
      drift=-modelMatrix[2].xz*pace*.055;
      radius=source.x;
      heat=source.y*(1.-.52*pace);
      heat*=1.-smoothstep(4.,8.,distance(rim,cameraPosition));
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
  fragmentShader:`
    uniform sampler2D grain;
    varying vec3 entry, ray;
    varying vec2 curl, drift, patchUV, across;
    varying float heat, radius;
    void main(){
      if(heat<=0.)discard;
      vec3 d=normalize(ray);
      vec3 offset=entry-vec3(0.,.085,0.);
      vec3 span=(vec3(.09,.085,.09)-sign(d)*offset)/max(abs(d),vec3(.00001));
      float stepSize=min(span.x,min(span.y,span.z))/14.;
      vec3 p=entry+.5*stepSize*d;
      float sum=0.;
      for(int i=0;i<14;i++){
        float h=p.y/.17;
        vec2 bend=sin(curl-vec2(7.5,5.7)*h);
        vec2 r=p.xz-h*(drift+.024*bend);
        float width=.012+.016*h;
        vec2 uv=patchUV+vec2(45.*(r.x+r.y),p.y*47.);
        vec2 cloud=textureLod(grain,uv/256.,0.).rg;
        // A shallow veil across the whole drink gathers into two curls
        // from different parts of the surface as it rises.
        float veil=1.-smoothstep(.78*radius,radius,length(r));
        vec2 spread=radius*(.47-.36*h)*across;
        vec2 a=r-spread, b=r+spread+.009*bend.yx;
        float body=exp(-dot(a,a)/(width*width));
        float fine=exp(-1.6*dot(b,b)/(width*width));
        float mist=mix(veil*(.08+.22*cloud.r),body*(.14+.7*cloud.r)+fine*.74*cloud.g,
                       smoothstep(.02,.38,h));
        sum+=mist*smoothstep(0.,.055,h)*(1.-smoothstep(.27,1.,h));
        p+=d*stepSize;
      }
      gl_FragColor=vec4(1.,.96,.89,heat*(1.-exp(-sum*stepSize*16.)));
      #include <colorspace_fragment>
    }`
});
if(!REDUCED) animated.push(t=>{steamTime.value=(TEST?t:Date.now()/1000)%256;});

let drinkNumber=0;
function steamingDrinks(points,radius,opacity,parent=scene){
  if(REDUCED)return;
  const air=new THREE.BoxGeometry(.18,.17,.18).translate(0,.085,0);
  const batch=new THREE.InstancedMesh(air,steamMaterial,points.length);
  const pace=new THREE.InstancedBufferAttribute(new Float32Array(points.length),1);
  air.setAttribute('pace',pace);
  air.setAttribute('source',new THREE.InstancedBufferAttribute(
    new Float32Array(points.flatMap(()=>[radius,opacity])),2));
  air.setAttribute('cupNumber',new THREE.InstancedBufferAttribute(
    new Float32Array(points.map(()=>++drinkNumber)),1));
  points.forEach((point,i)=>batch.setMatrixAt(i,new THREE.Matrix4().setPosition(point)));
  batch.name=parent===scene?'Coffee steam':'Tea steam';
  parent.add(batch);
  return pace;
}

// The hand turns about the near lip, 48 mm from the middle of the tea.
function teaSteam(cup){
  const speed=steamingDrinks([V(0,.001,.048)],.041,1,cup);
  return pace=>{
    if(!speed || speed.getX(0)===pace)return;
    speed.setX(0,pace);
    speed.needsUpdate=true;
  };
}
