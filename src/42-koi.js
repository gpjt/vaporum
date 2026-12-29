// The six fish share one mesh. The solo tour can replay a visit to
// the surface, while normal visits follow a common wall clock.
let koiStart=null;

// Unroll each coat from belly to belly, with the nose at the left.
// Leave a little room between rows for filtering at a distance.
function koiCoats(){
  const white='#fff6df',red='#f44310',black='#282535',gold='#ffac17';
  const coats=[
    [white,[red,.13,.5,.112],[red,.43,.43,.16],[red,.71,.61,.12]],
    [gold,[white,.29,.26,.1],[white,.66,.68,.07]],
    [white,[red,.12,.43,.11],[red,.49,.59,.18],[black,.31,.64,.08],[black,.56,.4,.11],[black,.8,.54,.07]],
    [white,[red,.14,.5,.083]],
    [red,[white,.25,.35,.095],[white,.56,.64,.18],[white,.87,.45,.09]],
    [black,[gold,.16,.51,.11],[gold,.4,.36,.15],[gold,.61,.66,.16],[gold,.8,.41,.09]]
  ];
  const roll=figRandom(1977);
  return sheet(256,6*96,(c,w)=>{
    for(const [i,[base,...marks]] of coats.entries()){
      c.fillStyle=base;c.fillRect(0,i*96,w,96);
      for(const [colour,x,y,r] of marks){
        c.fillStyle=colour;c.beginPath();
        for(let j=0;j<24;j++){
          const a=j*TAU/24,d=r*(.86+.25*roll());
          c.lineTo((x+d*Math.cos(a))*w,i*96+48+(y-.5)*76+d*142*Math.sin(a));
        }
        c.fill();
      }
    }
  });
}

function koiShape(){
  const pos=[],uv=[],flex=[],faces=[];
  function vertex(x,y,z,u,v,fin=0){
    pos.push(x,y,z);uv.push(u,v);flex.push(fin);
  }
  function quad(k,n){
    faces.push(k,k+1,k+n,k+n,k+1,k+n+1);
  }
  // Body sections from nose to tail stock, in fractions of total length.
  const rings=[[.42,0,0],[.413,.028,.022],[.396,.049,.043],[.34,.075,.069],
    [.254,.091,.09],[.165,.099,.111],[.05,.094,.116],[-.08,.078,.096],
    [-.2,.049,.06],[-.31,.025,.032],[-.351,.018,.023]];
  const n=20;
  for(const [j,[z,w,h]] of rings.entries())for(let i=0;i<=n;i++){
    const a=TAU*(i/n-.5);
    vertex(w*Math.sin(a),h*Math.cos(a),z,(.42-z)/.771,i/n);
    if(i<n && j>0)quad((j-1)*(n+1)+i,n+1);
  }
  // A fan of rays. Negative u selects fin, iris or pupil instead of skin.
  function fan(base,edge,flap){
    const first=pos.length/3;
    vertex(...base,-1,.1);
    edge.forEach((v,i)=>{
      vertex(...v,-1,i%2?.62:1,flap);
      if(i)faces.push(first,first+i,first+i+1);
    });
  }
  for(const s of [-1,1]){
    for(const [z,x,l] of [[.23,.078,.118],[-.04,.061,.071]]){
      const edge=[];
      for(let j=0;j<=8;j++){
        const a=.15+1.4*j/8;
        edge.push([s*(x+l*Math.cos(a)),-.05-.022*Math.sin(a),z-l*1.38*Math.sin(a)]);
      }
      fan([s*x,-.025,z],edge,s);
    }
    fan([0,0,-.32],[[0,0,-.485],[0,s*.039,-.505],[0,s*.078,-.541],
      [0,s*.13,-.58],[0,s*.099,-.492],[0,s*.055,-.42],[0,s*.028,-.32]],0);
    // Small gold-ringed eyes high on the sides of the head.
    const first=pos.length/3;
    vertex(s*.075,.043,.341,-3,0);
    for(let j=0;j<2;j++)for(let i=0;i<=10;i++){
      const a=i*TAU/10,r=j?.019:.012;
      vertex(s*(.071-.48*r*Math.sin(a)),.04+.86*r*Math.sin(a),.341+r*Math.cos(a),-3+j,0);
      if(i && !j){
        faces.push(first,first+i,first+i+1);
        quad(first+i,11);
      }
    }
  }
  fan([0,.081,.017],[[0,.106,.161],[0,.175,.057],[0,.15,-.002],
    [0,.121,-.091],[0,.093,-.159],[0,.06,-.209]],0);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setAttribute('fin',new THREE.Float32BufferAttribute(flex,1));
  geo.setIndex(faces);
  return geo;
}

function gardenKoi(cx,cz){
  const ripple={value:V(0,0,10)};
  const geometry=koiShape();
  const swim=new THREE.InstancedBufferAttribute(new Float32Array(6*3),3);
  geometry.setAttribute('swim',swim);
  const material=new THREE.ShaderMaterial({
    side:THREE.DoubleSide,uniforms:{coats:{value:koiCoats()},clock:leafTime,ripple},
    vertexShader:`
      attribute float fin;
      attribute vec3 swim;
      uniform float clock;
      uniform vec3 ripple;
      varying vec2 skin;
      varying float row,light,depth;
      void main(){
        skin=uv;
        row=float(gl_InstanceID);
        vec3 p=position;
        float back=.42-p.z;
        float beat=swim.x-6.1*back;
        p.x+=back*back*(swim.y*sin(beat)+swim.z);
        p.y+=abs(fin)*.045*sin(swim.x*.7+fin);
        p.z+=abs(fin)*.022*cos(swim.x*.7+fin);
        vec3 w=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
        depth=max(0.,4.31-w.y);
        light=.77+.25*cos(6.283*(uv.y-.5))+.09*sin(clock*1.6+w.x*13.+w.z*7.);
        // The apparent depth falls towards grazing angles. Small changes
        // of slope in the water break the outline of the deeper fish.
        float incidence=clamp(normalize(cameraPosition-w).y,0.,1.);
        w.y=4.31-max(.002,depth*.75*incidence/sqrt(.44+.56*incidence*incidence));
        float d=distance(w.xz,ripple.xy)-.31*ripple.z;
        float wave=sin(21.*w.x+8.*w.z+clock*2.)+.5*sin(w.z*36.-clock*3.);
        wave+=3.*sin(68.*d)*exp(-110.*d*d)*(1.-smoothstep(.15,2.7,ripple.z));
        w.xz+=depth*.023*wave*vec2(.65,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,
    fragmentShader:`
      uniform sampler2D coats;
      varying vec2 skin;
      varying float row,light,depth;
      void main(){
        vec3 pigment=texture2D(coats,vec2(skin.x,1.-(row+.5+(skin.y-.5)*.8)/6.)).rgb;
        if(skin.x>=0.)pigment*=light;
        else if(skin.x< -1.5) pigment=mix(vec3(.012),vec3(.95,.58,.13),smoothstep(-2.45,-2.,skin.x));
        else pigment=mix(vec3(.95,.59,.29),vec3(.25,.42,.31),skin.y*.76);
        pigment=mix(pigment,vec3(.024,.19,.15),smoothstep(.05,.46,depth)*.66);
        gl_FragColor=vec4(pigment,1.);
        #include <colorspace_fragment>
      }`
  });
  const shoal=new THREE.InstancedMesh(geometry,material,6);
  shoal.name='Lily pool koi';
  shoal.position.set(cx,4.31,cz);
  shoal.boundingSphere=new THREE.Sphere(V(9.5,0,-10.5),10);
  scene.add(shoal);
  const shadows=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),
    new THREE.MeshBasicMaterial({map:shade,transparent:true,opacity:.67,depthWrite:false}),6);
  shadows.position.set(cx,4.028,cz);
  shadows.boundingSphere=shoal.boundingSphere;
  shadows.renderOrder=-1;
  scene.add(shadows);

  // The travelling fish go round both bends. In each wider reach
  // a smaller circuit allows companions to draw alongside and part.
  const route=(...points)=>new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),true);
  const outer=route([6.85,-13.02],[8.65,-12.15],[10.78,-10],[12.25,-7.42],[13.84,-4.95],[15.34,-5.56],[14.73,-8.32],[12.15,-12.18],[9.4,-14.53],[6.68,-15.86],[4.12,-15.69],[3.32,-14.45],[4.65,-13.46]);
  const west=route([6.62,-13.91],[7.94,-13.57],[8.95,-13.32],[8.65,-13.97],[6.43,-14.97],[4.69,-14.72],[5,-14.07]);
  const east=route([11.94,-10.68],[11.68,-10.31],[12.12,-9.35],[13.87,-6.27],[14.51,-6.48],[13.57,-8.58]);
  // Length, lap time and starting offset. Each of the three travellers
  // takes a turn near the surface at the same opening in the lilies.
  const fish=[
    [outer,.60,132,0],[west,.48,51,2],[outer,.56,132,44],
    [east,.43,57,20],[west,.39,51,26],[outer,.52,132,88]
  ];
  const matrix=new THREE.Matrix4(),rotation=new THREE.Euler(0,0,0,'YXZ');
  const here=V(),ahead=V(),behind=V(),scale=V();
  const mouth=outer.getPointAt(0),forward=outer.getTangentAt(0);
  function school(seconds){
    const t=seconds-3.5;
    for(const [i,[path,size,period,offset]] of fish.entries()){
      const time=((t+offset)%period+period)%period;
      const a=time*TAU/period,b=3*a+1.3*Math.sin(a);
      const u=(a-.12*Math.sin(b)-.033*Math.sin(7*a))/TAU;
      const delta=.18/path.getLength();
      path.getPointAt(u,here);
      path.getPointAt((u+delta)%1,ahead).sub(here);
      path.getPointAt((1+u-delta)%1,behind).sub(here);
      const yaw=Math.atan2(ahead.x-behind.x,ahead.z-behind.z);
      const bend=clamp((ahead.z*behind.x-ahead.x*behind.z)*18,-.21,.21);
      const near=Math.min(time,period-time);
      const rise=path===outer?Math.exp(-near*near/2.5):0;
      if(path===outer && time<44){
        const reach=size*.395;
        ripple.value.set(cx+mouth.x+forward.x*reach,cz+mouth.z+forward.z*reach,time);
      }
      const depth=.189+.052*Math.sin(2*a+i)+.029*Math.cos(5*a-i);
      here.y=-depth*(1-rise)-.161*size*rise;
      rotation.set(-.35*rise,yaw,0);
      scale.setScalar(size);
      matrix.makeRotationFromEuler(rotation).scale(scale).setPosition(here);
      shoal.setMatrixAt(i,matrix);
      matrix.makeRotationY(yaw).scale(scale.set(.55*size,1,1.3*size));
      shadows.setMatrixAt(i,matrix.setPosition(here.x+.065,0,here.z+.07));
      // Wrap before passing the phase to the GPU, including the slower
      // pectoral stroke at seven tenths of the tail beat.
      const cycles=seconds*(.73+i*.052)+.19*Math.sin(seconds*1.12+i);
      swim.setXYZ(i,TAU*(cycles%10),.097-.05*Math.cos(b),bend);
    }
    shadows.instanceMatrix.needsUpdate=shoal.instanceMatrix.needsUpdate=swim.needsUpdate=true;
  }
  // Hold a complete fish in the close-up, before the ripple starts.
  school(REDUCED?3:0);
  if(!REDUCED)animated.push(t=>school(TEST?t:koiStart===null?Date.now()/1000:koiStart+t));
  return ripple;
}
