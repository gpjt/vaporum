function pedestal(h,r){
  drum(rubber,0,.03,0,r,.06,r*.97);
  drum(bone,0,.105,0,r,.11,r*.36);
  drum(bone,0,h/2+.065,0,r*.36,h-.14,.065);
  drum(sand,0,h-.05,0,.12,.1,.19,1);
}
function seat(x,z,a,c,y=4){
  roundSolid(x,z,.49,y+1,y);
  local(x,y,z,a,()=>{
    shadow(0,0,1.66,1.56);
    pedestal(.36,.34);
    oval(ivory,0,.42,0,.575,.20,.51);
    oval(c,0,.53,.018,.533,.132,.49);
    // Sweep each chair back in a single skin. Narrow ribs pick up the
    // window light on the upholstered side. The outer shell is smooth.
    for(const inside of [false,true]){
      const pos=[],idx=[],segments=inside?64:24;
      for(let i=0;i<=segments;i++){
        const t=(i/segments-.5)*3.66;
        const scale=Math.min(1,Math.sqrt(Math.min(i,segments-i)/segments*12));
        const ht=.203+Math.cos(t)*.18;
        for(let j=0;j<12;j++){
          const a=j*PI/6;
          const radius=(inside?.365:.475)+Math.cos(a)*scale*(inside?.093+.009*Math.cos(i*PI/2):.102);
          pos.push(radius*Math.sin(t),.51+ht+scale*(ht+(inside?.032:.076))*Math.sin(a),-radius*Math.cos(t)*.94);
          if(i){
            const k=i*12+j, l=i*12+(j+1)%12;
            idx.push(k-12,l-12,k,k,l-12,l);
          }
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      stamp(geo,inside?c:ivory,new THREE.Matrix4());
    }
    for(const s of [-1,1]) oval(sand,s*.56,.56,-.11,.023,.072,.076,1);
  });
}
// Replay a draught at the east window, or compare the same view at rest.
const leafView=new URLSearchParams(location.search).get('leaves');
const movingLeaves=!REDUCED && leafView!=='still';
const leafTime={value:0};
if(movingLeaves) animated.push(t=>{
  // All rates are hundredths of a radian per second. Wrap on a common
  // period so the shader can use the device clock without losing precision.
  leafTime.value=(TEST || leafView ? t : Date.now()/1000)%(100*TAU);
});

// Keep the room in one batch. Only batches with leaves need this attribute.
// The front and back of a blade share the same flex at each cross section.
function addLeafMotion(geo,blades){
  const motion=new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*4),4);
  for(const {start,count,reach,air,angle,rate} of blades){
    for(let i=0;i<2*count;i++){
      const u=Math.floor((i%count)/3)/(count/3-1);
      // The stalk reaches about a third of the way along the blade.
      const free=Math.max(0,(u-.32)/.68);
      motion.setXYZW(start+i,free*free*reach,air,angle,rate);
    }
  }
  geo.setAttribute('blade',motion);
}
const leafPigments=pigments.clone();
leafPigments.onBeforeCompile=shader=>{
  pigments.onBeforeCompile(shader);
  shader.uniforms.leafTime=leafTime;
  shader.vertexShader='attribute vec4 blade; uniform float leafTime;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>',`
    #include <begin_vertex>
    if(blade.x>0.){
      // Nearby leaves feel the same draught. The longer ones respond more
      // slowly. The movement dies away between pulses of circulating air.
      float t=leafTime, p=blade.y;
      float air=.67*sin(.73*t+p)+.33*sin(.31*t-p);
      float gust=smoothstep(-.06,.78,air);
      float wave=t*blade.w+blade.z-8.*blade.x;
      float flex=blade.x*(.045+.955*gust);
      transformed+=flex*vec3(.56+.48*sin(wave),.48*cos(wave),.34+.31*sin(wave+p));
    }`);
};

function plant(x,z,h,s){
  local(x,h,z,0,()=>{
    const r=s*.32;
    const origin=frameMatrix.elements;
    const air=1.3*origin[12]-.59*origin[14];
    drum(sand,0,.04,0,r*.72,.08,r*.78,1);
    drum(ivory,0,s*.23,0,r*.72,s*.41,r);
    drum(teal,0,s*.4,0,r*1.025,.06*s);
    drum(0x653422,0,s*.44,0,r*.937,.02);
    for(let i=0;i<28;i++){
      const a=i*2.4, l=(.29+rand()*.63)*s;
      const e=(1.68-i*.033)*s*(.7+rand()*.42);
      const c=[0x527332,0x23604a,0x7d942e,0x97a632,0x235743][i%5];
      local(0,s*.43,0,a,()=>{
        rod(0x587325,[0,0,0],[0,e*.72,l*.51],s*.016,0,s*.009,5);
        // Long, folded blades
        const v=[],idx=[];
        for(let j=0;j<=7;j++){
          const u=j/7,y=e*(.39+u*(1.53-u)),b=s*.145*Math.sin(PI*u);
          for(const k of [-1,0,1]) v.push(b*k,y+(k===0?b*.35:0),l*(.2+u));
          if(j) for(const n of [j*3-3,j*3-2]) idx.push(n,n+3,n+1,n+1,n+3,n+4);
        }
        const leaf=new THREE.BufferGeometry();
        leaf.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
        if(movingLeaves){
          const length=Math.hypot(l,e);
          (data.blades??=[]).push({start:data.finish.length,count:v.length/3,
            reach:.027*length,air,angle:a,rate:Math.round(390/(.7+length))/100});
        }
        leaf.setIndex(idx);leaf.computeVertexNormals();stamp(leaf,c,new THREE.Matrix4());
        leaf.setIndex(idx.reverse());leaf.computeVertexNormals();stamp(leaf,c,new THREE.Matrix4());
      });
    }
  });
}
function table(x,z,y=4,letter=false){
  roundSolid(x,z,.53,y+1,y);
  local(x,y,z,0,()=>{
    shadow(0,0,1.74,1.74);
    pedestal(.735,.35);
    drum(sand,0,.737,0,.55,.047,.55,1);
    drum(bone,0,.769,0,.548,.02);
    const drinks=[],cupZ=letter?-.222:.07;
    for(const s of [-1,1]){
      const x=s*(letter?.313:.275);
      drum(bone,x,.79,cupZ,.124,.025);
      drum(red,x,.866,cupZ,.058,.135,.078);
      hoop(bone,x+.077,.87,cupZ,.033,.011);
      drum(ink,x,.935,cupZ,.067,.006);
      drinks.push(V(x,.938,cupZ).applyMatrix4(frameMatrix));
    }
    steamingDrinks(drinks,.067,1);
    if(letter)lunarLetter();
    else{
      box(teal,.04,.79,.263,.245,.023,.185,0,0,.26);
      for(let i=0;i<4;i++)box(ivory,.05,.805,.23+i*.017,.144,.005,.009,0,0,.26);
    }
    plant(-.05,letter?-.36:-.2,.78,.28);
  });
}
