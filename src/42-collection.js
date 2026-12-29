// Plan C, metres from the fig, with +z towards the water gallery.
// Keep the walk and the lily pool in step with docs/plan/rooms.js.
const fernTable=[-.8,-16.6],orchardTable=[14.2,9.1];
const poolBench=[7.42,-9.46],eastBench=[17.65,0];
const mainWidth=2.45,spurWidth=1.75;
const gardenPaths=[
  'M-11 11 C-11 8 -12.45 7 -12.45 3 C-12.45 -6 -9.5 -11.9 -1 -11.9 C4.3 -11.9 10.6 -4.1 11.6 0 S10 10.9 3 11.65 Q-1 12 -5 11 Q-8 10.3 -11 11 Z',
  'M-15.7 11 H-11 V15.7',
  'M-3.8 -11.62 Q-2 -13.1 -2.7 -14.3 L-.8 -16.6',
  'M11.6 0 Q14.3 1 17.65 0',
  'M10.45 6.54 Q11.45 8.6 14.2 9.1'
];
const lilyPool='M2.4 -14.5 C3 -18.3 8.8 -17 12 -13.4 S17.85 -6 15.6 -4.5 C12.3 -2.3 12.8 -6.6 10.7 -8.7 Q8.55 -12.18 4.8 -12.45 Q2.1 -13 2.4 -14.5Z';
const gardenTables=[fernTable,orchardTable];
const gardenBenches=[[...poolBench,40*PI/180],[...eastBench,PI/2]];
// West walk, in the same order as the posts in the planting study.
const trellisPosts=[[-14.15,3.35],[-10.35,3.35],[-14.15,6.65],[-10.35,6.65]];
const hollyCentre=[-16.35,-.8];
const laurelCentre=[-5.9,-15.9],ivyPole=[-3.35,-18.3];
const grove=[[-16,3,6.6],[-8,-5.7,3.8]];
const roses=[[14,3.55],[15.98,3.37],[16.65,5.25],[14.56,5.86]];
// Low broken drifts, leaving the gallery entrance and tea stop open.
const herbBanks=[
  [[-15.5,8],[-15.98,6.4],[-16.35,4.9]],
  [[-8.86,8.25],[-8.4,7.23],[-7.65,6.41]],
  [[-6.34,7.36],[-5.15,8.31]]
];
const fruitTrees=[[4.5,14.1],[7.2,13.4],[9.9,12.25],[5.2,16.9],[8.2,16],[11,14.66]];
const foodRows=[-5.9,-3.7,-1.5,.7];
// Bearing clockwise from north. Break the border at the doors and at
// the east window, and leave the sightline across the water clear.
const glassBorder=[[248,262],[339,366],[8,15],[100,115],[76,80]].map(([from,to])=>{
  const roll=figRandom(from),row=[];
  for(let i=from;i<to;i+=2.6){
    const a=i*PI/180,d=18.94+roll()*.43;
    row.push([Math.sin(a)*d,-Math.cos(a)*d]);
  }
  return row;
});
const fernBeds=[[-4.16,-17.26],[-4.45,-14.07],[1.9,-17.8],[1.76,-15.7],[-2.45,-18.99],
  [-17.7,3.4],[14,12.1],[16.8,7.3],[16.9,9.3]];

// Paint the paths into the same sheet as the lawn. A small mask keeps
// grass out of the paving, including the junctions and seating bays.
function gardenPaving(c,radius){
  const mask=document.createElement('canvas');
  mask.width=mask.height=512;
  const m=mask.getContext('2d',{willReadFrequently:true}),k=mask.width/(2*radius);
  m.translate(256,256);m.scale(k,k);
  for(const g of [c,m]){
    g.save();
    g.lineJoin=g.lineCap='round';
    for(const border of [true,false]){
      g.fillStyle=g.strokeStyle=border?'#b08348':'#ecc17b';
      gardenPaths.forEach((d,i)=>{
        g.lineWidth=(i<2?mainWidth:spurWidth)+(border?.23:0);
        g.stroke(new Path2D(d));
      });
      for(const [x,z,r] of [...gardenTables.map(([x,z])=>[x,z,2.38]),[...eastBench,1.96],[...poolBench,1.54]]){
        g.beginPath();g.arc(x,z,r+(border?.115:0),0,TAU);g.fill();
      }
    }
    g.fillStyle='#755132';
    for(const [x,z] of [...grove,...fruitTrees]){
      g.beginPath();g.arc(x,z,.58,0,TAU);g.fill();
    }
    g.restore();
  }
  const pixels=m.getImageData(0,0,512,512).data;
  return (x,z)=>pixels[4*(Math.floor(z*k+256)*512+Math.floor(x*k+256))+3]>0;
}

function gardenSeats(cx,cz){
  // The familiar tulip furniture, rotated to leave openings towards the paths.
  for(const [x,z] of gardenTables){
    table(cx+x,cz+z);
    for(let i=0;i<4;i++){
      const a=i*PI/2-13*PI/180;
      seat(cx+x+1.49*Math.sin(a),cz+z-1.49*Math.cos(a),-a,0xe95825);
    }
    flush(false);
  }
  for(const [x,z,a] of gardenBenches){
    local(cx+x,4,cz+z,-a,()=>{
      for(const s of [-1,1]){
        drum(teal,s*.94,.22,0,.112,.44);
        drum(ivory,s*.94,.07,0,.25,.14,.12);
      }
      box(ivory,0,.39,0,2.75,.15,.75);
      panel(ivory,0,.71,.3,2.76,.81,.17,.13);
      for(const y of [.65,.78,.91])box(0xa0562c,0,y,.389,2.52,.083,.024);
      for(const u of [-.9,0,.9]){
        panel(0xe95520,u,.49,-.067,.88,.17,.68,.079);
        panel(0xed6426,u,.801,.183,.88,.485,.146,.1);
      }
      for(const s of [-1,1])panel(0x88502d,s*1.35,.609,.013,.11,.41,.69,.052);
    });
    for(let i=-3;i<=3;i++)
      roundSolid(cx+x+i*.346*Math.cos(a),cz+z+i*.346*Math.sin(a),.39,5.1,4);
  }
  flush(false);
}

// Raised water with a rolled cream lip and a blue tile band. The SVG
// shore supplies the water surface, the rim and the collision boundary.
function gardenPool(cx,cz){
  const edge=document.createElementNS('http://www.w3.org/2000/svg','path');
  edge.setAttribute('d',lilyPool);
  const length=edge.getTotalLength(),count=Math.ceil(length/.24);
  const shore=Array.from({length:count},(_,i)=>{
    const {x,y}=edge.getPointAtLength(i*length/count);
    roundSolid(cx+x,cz+y,.17,4.46,4);
    return new THREE.Vector2(x,y);
  });
  const lake=new THREE.ShapeGeometry(new THREE.Shape(shore)).rotateX(PI/2);
  lake.translate(cx,4.31,cz);
  // The bed closes the pool above the garden deck. Keep the reflections
  // and the paper grain on the surface, even where a fish passes below.
  const ripple=gardenKoi(cx,cz);
  const bed=new THREE.Mesh(lake,new THREE.MeshBasicMaterial({color:0x295e58,side:THREE.BackSide}));
  bed.position.y=-.29;
  scene.add(bed);
  const water=new THREE.Mesh(lake,new THREE.ShaderMaterial({
    transparent:true,side:THREE.BackSide,uniforms:{clock:leafTime,ripple},
    vertexShader:`varying vec2 p;
      void main(){p=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p; uniform float clock;
      uniform vec3 ripple;
      void main(){
        float t=clock*.7;
        vec2 q=p+.08*vec2(sin(4.*p.y+sin(2.3*p.x+t)+t),cos(3.*p.x-t));
        float folds=sin(9.*q.x-5.*q.y+t)+sin(19.*q.y+q.x*3.+t)+sin(6.*q.y+3.*q.x-t);
        float light=.48+.22*sin(q.x*1.54+q.y*.85)+.17*sin(q.y*3.-q.x*.74)+.05*folds;
        vec3 hue=mix(vec3(.009,.058,.068),vec3(.113,.365,.238),light);
        // Fragments of the pale ribs of the dome, broken up by ripples.
        float rib=abs(sin(q.x*.68+q.y*.95+.035*folds));
        hue+=vec3(.16,.18,.13)*(1.-smoothstep(.0,.08,rib))*smoothstep(-1.,1.4,folds);
        float d=distance(p,ripple.xy)-.31*ripple.z;
        float rings=exp(-110.*d*d)*(.5+.5*cos(68.*d))*(1.-smoothstep(.15,2.7,ripple.z));
        float glint=smoothstep(2.23,2.9,folds);
        float facing=normalize(cameraPosition-vec3(p.x,4.31,p.y)).y;
        hue+=vec3(.46,.51,.38)*(glint+.65*rings);
        float veil=.22+.48*pow(1.-clamp(facing,0.,1.),2.);
        gl_FragColor=vec4(hue,min(1.,veil+.72*glint+.38*rings+.22*abs(light-.5)));
        #include <colorspace_fragment>
      }`
  }));
  water.name='Lily pool';scene.add(water);
  // Sweep one continuous section round the shore. Adjacent tiles share
  // an edge even on the tight bends at the two ends of the pool.
  function band(profile,colour){
    const positions=[],indices=[],n=profile.length;
    for(let i=0;i<count;i++){
      const p=shore[i],t=shore[(i+1)%count].clone().sub(shore[(i+count-1)%count]).normalize();
      for(const [w,h] of profile)positions.push(p.x+w*t.y,h,p.y-w*t.x);
      for(let j=1;j<n;j++){
        const a=i*n+j,b=((i+1)%count)*n+j;
        indices.push(a-1,a,b-1,b-1,a,b);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setIndex(indices);geo.computeVertexNormals();
    stamp(geo,colour,new THREE.Matrix4());
  }
  const roll=figRandom(1937);
  const surface=document.createElement('canvas').getContext('2d'),outline=new Path2D(lilyPool);
  const vein=new THREE.CircleGeometry(.84,3,-.016,.032);
  const petal=new THREE.SphereGeometry(1,6,4);
  const clumps=[];
  local(cx,4,cz,0,()=>{
    band([[.13,0],[.13,.37],[-.13,.37],[-.13,0]],teal);
    band([[.13,.34],[.17,.368],[.17,.425],[.14,.45],[-.14,.45],[-.17,.425],[-.17,.368],[-.13,.34]],ivory);
    for(const [x,z,r] of greatPads){
      clumps.push([data.finish.length,x*.68+z*.95]);
      greatLily(x,z,r);
    }
    for(const [x,z] of [[3.85,-14.32],[5.3,-13.76],[9.4,-12.7],[11,-11.3],[13.2,-9.6],[14,-8.6],[14.5,-6.8]]){
      clumps.push([data.finish.length,x*.68+z*.95]);
      for(let i=0;i<6;i++){
        const a=i*2.4,r=i===0?.37:.16+.12*roll(),d=i===0?0:.58+roll()*.24;
        const u=x+d*Math.cos(a),v=z+d*Math.sin(a);
        if(greatPads.some(([px,pz,R])=>Math.hypot(u-px,v-pz)<R+r+.08))continue;
        if(Math.hypot(u-7.08,v+12.94)<r+.78)continue;
        if(!surface.isPointInPath(outline,u,v) || shore.some(p=>(p.x-u)**2+(p.y-v)**2<(r+.15)**2))continue;
        local(u,.32+.012*roll(),v,roll()*TAU,()=>{
          stamp(new THREE.CircleGeometry(r*1.065,15),0x16483d,pose(.022,-.007,.014,-PI/2,0,0));
          stamp(new THREE.CircleGeometry(r,16,.21,TAU-.35),[0x87a83f,0x497e40,0x648f38][i%3],pose(0,0,0,-PI/2,0,0));
          for(let j=1;j<=6;j++)local(0,.002,0,j*.9,()=>
            stamp(vein,0xabc058,pose(0,0,0,-PI/2,0,0).scale(V(r,r,1))));
        });
      }
      local(x,.35,z,0,()=>{
        for(let i=0;i<16;i++)local(0,0,0,i*2.4,()=>{
          const a=.27+i*.061;
          stamp(petal,i<9?0xffefe0:0xff99a2,pose(.09*Math.cos(a),.09*Math.sin(a),0,0,0,a).scale(V(.112,.023,.042)));
        });
        drum(gold,0,.109,0,.051,.079,.063,0,0,0,9);
      });
    }
  });
  const pool=flush(false);
  if(movingLeaves){
    // The lip stays fixed. Each flower, its pads and their painted shadows
    // drift together by a centimetre or two, in time with the ripples.
    const drift=new Float32Array(pool.geometry.attributes.position.count*2);
    for(let i=0;i<clumps.length;i++){
      const [start,phase]=clumps[i],end=clumps[i+1]?.[0]??drift.length/2;
      for(let j=start;j<end;j++){
        drift[j*2]=.017;
        drift[j*2+1]=phase;
      }
    }
    pool.geometry.setAttribute('drift',new THREE.BufferAttribute(drift,2));
    pool.material=pigments.clone();
    pool.material.onBeforeCompile=shader=>{
      pigments.onBeforeCompile(shader);
      shader.uniforms.leafTime=leafTime;
      shader.vertexShader='attribute vec2 drift; uniform float leafTime;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>',`
        #include <begin_vertex>
        transformed.xz+=drift.x*vec2(sin(.7*leafTime+drift.y),.72*cos(.9*leafTime-drift.y));`);
    };
  }
}
