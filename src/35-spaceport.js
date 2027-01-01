// The lens and its soft fringe occupy a few pixels from Artemis. Paint
// them together, through the glass and the same print pass as the ferry.
function signalLamp(name,colour){
  const map=sheet(64,64,c=>{
    const g=c.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'#fff9ce');
    g.addColorStop(.07,'#ffec9e');
    g.addColorStop(.19,colour);
    g.addColorStop(.25,colour+'65');
    g.addColorStop(.48,colour+'1b');
    g.addColorStop(.78,colour+'04');
    g.addColorStop(1,colour+'00');
    c.fillStyle=g;c.fillRect(0,0,64,64);
  });
  return new THREE.SpriteMaterial({name,map,depthWrite:false,opacity:.58});
}

// All red beacons share the same small lens and halo. Stagger
// their starts in seconds, keeping the two flashes distinct on each mast.
const gantryLight=signalLamp('Gantry','#ff4015'), gantries=[];
if(!REDUCED) gantryLight.opacity=1;
function gantryMast(x,y,z,h,delay,lightScale=.5){
  const lamp=mast(x,y,z,h,gantryLight,lightScale);
  gantries.push({lamp,delay});
  return lamp;
}

function signalCycle(t,edge){
  const phaseStart=t%2.8;
  for(const {lamp,delay} of gantries){
    const flash=(phaseStart+2.8-delay)%2.8;
    lamp.visible=flash<.16 || (flash>=.36 && flash<.52);
  }
  // Both ends of the apron light up together. A paired amber flash
  // replaces the slow swell during the minute before a movement.
  const dt=ferrySlot(t).dt;
  if((dt>=-60 && dt<12) || (dt>=240 && dt<308)){
    const beat=t%1.6;
    edge.visible=beat<.21 || (beat>.38 && beat<.59);
    edge.opacity=edge.visible?1:0;
    return;
  }
  const phase=(t%4.3)/1.9;
  edge.visible=phase<1;
  edge.opacity=edge.visible ? .94*Math.sin(PI*phase)**2 : 0;
}

function ferryVent(){
  // Mount the valve on the shoulder of the port tank, above its stripe.
  rod(ink,[-4.32,7.53,0],[-4.85,7.71,0],.17,0,.12,8);
  if(REDUCED)return;

  // The mesh bounds the spray. Most of the gas is close to its axis.
  // Read the paper grain in metres from the valve so the pattern travels
  // outwards as the jet grows and stays put when the viewer walks round.
  const cone=new THREE.CylinderGeometry(1,.055,1,24,1,true).translate(0,.5,0);
  const spray=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{
      strength:{value:0}, flow:{value:new THREE.Vector2()},
      grain:printMaterial.uniforms.paper
    },
    vertexShader:`
      varying vec3 radial, eye;
      varying vec2 gas;
      varying float along;
      void main(){
        along=uv.y;
        vec3 offset=mat3(modelMatrix)*vec3(position.x,0.,position.z);
        gas=vec2(along*length(modelMatrix[1].xyz),offset.y);
        radial=normalMatrix*vec3(normal.x,0.,normal.z);
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec3 radial, eye;
      varying vec2 gas;
      varying float along;
      uniform float strength;
      uniform sampler2D grain;
      uniform vec2 flow;
      float mist(vec2 p){
        vec2 f=fract(p);
        vec2 texel=floor(p)+f*f*(3.-2.*f);
        return textureLod(grain,(texel+.5)/256.,0.).r;
      }
      void main(){
        float centre=max(0.,dot(normalize(radial),normalize(eye)));
        vec2 p=gas*vec2(.94,1.35)+flow;
        float cloud=.52*mist(p)+.31*mist(2.07*p+17.)+.17*mist(4.1*p+31.);
        float density=mix(.25,1.,smoothstep(.26,.73,cloud));
        float body=pow(centre,7.)*(1.-smoothstep(.46,1.,along));
        gl_FragColor=vec4(.9,.96,1.,body*density*strength);
        #include <colorspace_fragment>
      }`
  });
  const jet=new THREE.Mesh(cone,spray);
  jet.name='Ferry vent';
  jet.position.set(-4.85,7.71,0).applyMatrix4(frameMatrix);
  const outward=V(-1,0,0).transformDirection(frameMatrix), axis=V();
  scene.add(jet);
  animated.push(seconds=>{
    const now=ferryTime(seconds), {dt}=ferrySlot(now);
    if(dt>=-11 && dt<315){jet.visible=false;return;}
    const t=dt>=-25 && dt<0 ? dt+15 : now;
    const cycle=Math.floor(t/13.7), duration=2.95+.34*Math.sin(cycle*1.7);
    const age=t<0?1:(t%13.7)/duration;
    jet.visible=age>0 && age<1;
    if(!jet.visible)return;
    axis.copy(outward);
    axis.y=.35+.07*Math.cos(cycle*2.2);
    jet.quaternion.setFromUnitVectors(UP,axis.normalize());
    const reach=1-Math.max(0,1-2.6*age)**2;
    jet.scale.set(3.05*reach,7.9*reach,3.05*reach);
    spray.uniforms.flow.value.set(-age*duration*2.35,(cycle%256)*3.7);
    spray.uniforms.strength.value=.9*Math.min(1,age*8)*(1-THREE.MathUtils.smoothstep(age,.32,1));
  });
  return jet;
}
