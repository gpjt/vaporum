// Plant groups for a first walk round the garden. Work in metres from
// the trunk. Batch the leaves by bed so each side can be culled together.
function gardenPlanting(cx,cz){
  let roll=figRandom(1979);
  const pick=list=>list[Math.floor(roll()*list.length)];
  const out=(angle,r,h)=>V(r*Math.sin(angle),h,r*Math.cos(angle));
  const shadeGreens=[0x345f36,0x356f42,0x678739,0x568b49,0x42774c];
  const brightGreens=[0x7d9e36,0x529342,0x91ae45,0x659939,0x83a44d];
  const colours=new Map();
  let points=[],tones=[],flex=[],faces=[];
  // Give each blade or whole frond a rhythm of its own without changing
  // the sequence used to grow the plants. Longer leaves respond more slowly.
  let breeze=figRandom(825);
  let air,phase,rate;
  function rhythm(base,length){
    air=base.x*.76-base.z*.53;
    phase=TAU*breeze();
    rate=Math.round((225+95*breeze())/(1+length*.43))/100;
  }
  function vertex(p,c,t,f=0){
    if(!colours.has(c))colours.set(c,new THREE.Color(c));
    const col=colours.get(c);
    // Leave room beneath the curved panels, including during a draught.
    const s=Math.min(1,20.56/p.length());
    points.push(p.x*s,p.y*s,p.z*s);
    tones.push(t*col.r,t*col.g,t*col.b);
    if(movingLeaves)flex.push(f,air,phase,rate);
  }
  function finish(name){
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
    geometry.setIndex(faces);
    const material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:true});
    if(movingLeaves){
      geometry.setAttribute('sway',new THREE.Float32BufferAttribute(flex,4));
      material.onBeforeCompile=shader=>{
        shader.uniforms.leafTime=leafTime;
        shader.vertexShader='attribute vec4 sway; uniform float leafTime;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>',`
          #include <begin_vertex>
          float t=leafTime, p=sway.y;
          float air=.67*sin(.73*t+p)+.33*sin(.31*t-p);
          float bend=sway.x*(.32+.68*smoothstep(-.3,.8,air));
          float wave=t*sway.w+sway.z-5.*sway.x;
          transformed+=bend*vec3(.42*air+.74*sin(wave),.68*cos(wave),.58*sin(wave+p));`);
      };
    }
    const bed=new THREE.Mesh(geometry,material);
    bed.name=name;bed.position.set(cx,4,cz);scene.add(bed);
    points=[];tones=[];flex=[];faces=[];
    flush(false);
  }

  // Broader leaves have a folded spine and a curved, tapering edge.
  function blade(start,end,side,bow,c,light){
    const k=points.length/3,length=start.distanceTo(end);
    rhythm(start,length);
    const reach=.011+length*.036;
    vertex(start,c,.42*light);
    for(const [t,w] of [[.38,.91],[.76,.86]]){
      const mid=start.clone().lerp(end,t);mid.y+=4*bow*t*(1-t);
      const rib=mid.clone();rib.y+=side.length()*.34*w;
      vertex(mid.clone().addScaledVector(side,-w),c,.87*light,reach*t*t);
      vertex(rib,c,1.31*light,reach*t*t);
      vertex(mid.addScaledVector(side,w),c,.58*light,reach*t*t);
    }
    vertex(end,c,1.04*light,reach);
    faces.push(k,k+1,k+2,k,k+2,k+3);
    for(const j of [1,2]){
      const i=k+j;
      faces.push(i,i+1,i+3,i+1,i+4,i+3);
    }
    faces.push(k+4,k+5,k+7,k+5,k+6,k+7);
  }
  function rosette(p,r,h,n,palette){
    const turn=roll()*TAU;
    for(let i=0;i<n;i++){
      const a=i*2.4+turn,t=i/n;
      const end=p.clone().add(out(a,r*(.86+.25*roll())*(1-t*.77),h*(.09+.91*t)));
      blade(p,end,out(a+PI/2,r*(.18+.16*roll()),0),h*(.54-.48*t),pick(palette),.74+roll()*.5);
    }
  }

  // Each pair of pinnae shares a point on the bending midrib.
  function palmFrond(p,a,l,rise,droop){
    rhythm(p,l);
    const n=16,side=out(a+PI/2,1,0),dir=out(a,1,0);
    const c=pick(shadeGreens),light=.76+roll()*.45;
    const reach=l*.034;
    let last=p;
    for(let i=1;i<=n;i++){
      const t=i/n,f=t*t*reach;
      const q=p.clone().add(out(a,l*t,l*t*(rise-droop*t)));
      const width=.028*(1-t*.69);
      const k=points.length/3;
      for(const s of [-1,1]){
        vertex(last.clone().addScaledVector(side,width*s),0x8e9b46,1,((i-1)/n)**2*reach);
        vertex(q.clone().addScaledVector(side,width*s),0xc7c766,1,f);
      }
      faces.push(k,k+1,k+2,k+1,k+2,k+3);
      if(t>.12)for(const s of [-1,1]){
        const spread=l*.255*Math.sin(PI*(t-.07))**.61*(.84+.24*roll());
        const tip=q.clone().addScaledVector(side,s*spread).addScaledVector(dir,spread*(.43+.51*t));
        tip.y+=spread*(-.25-roll()*.33);
        const across=dir.clone().multiplyScalar(l*.033);
        across.y=across.length()*(rise-2*droop*t);
        const mid=q.clone().lerp(tip,.45),j=points.length/3;
        mid.y+=spread*.19;
        vertex(q,c,.52*light,f);
        vertex(mid.clone().sub(across),c,.81*light,f+spread*.017);
        vertex(mid.add(across),c,1.33*light,f+spread*.017);
        vertex(tip,c,light*(.78+.38*roll()),f+spread*.045);
        faces.push(j,j+1,j+2,j+1,j+2,j+3);
      }
      last=q;
    }
  }
  function palm(x,z,h){
    const a=roll()*TAU;
    const stem=t=>V(x+.44*Math.sin(t*2.7+a),h*t,z+.31*Math.cos(t*3+a));
    const w=h*.037;
    local(x,0,z,0,()=>{
      const rings=[];
      for(let i=0;i<=26;i++){
        const t=i/26,p=stem(t),r=w*(1.15-.47*t+.4*Math.exp(-t*18));
        rings.push([p.y,r,r,p.z-z,p.x-x]);
        if(i%2 && i<26)drum(0x725336,p.x-x,p.y,p.z-z,r+.014,.049,r+.019,0,0,0,9);
      }
      profile(0xab8157,rings,0,9);
    });
    const foot=stem(0);
    roundSolid(cx+foot.x,cz+foot.z,w*1.41,4+h,4);
    for(let i=0;i<13;i++){
      const l=Math.min(3.8,h*.59)*(.75+.34*roll());
      palmFrond(stem(1),a+i*2.4,l,.28+i*.105,.89+roll()*.31);
    }
    for(let j=0;j<3;j++)rosette(V(x,0,z).add(out(j*2.09,.48,0)),.73,.65+roll()*.42,9,shadeGreens);
  }
  const fernMap=fernSheet();
  function ferns(name,beds){
    const pos=[],uv=[],tints=[],index=[],motion=[];
    function frond(p,a,l,rise,byPath){
      rhythm(p,l);
      const cell=Math.floor(roll()*3),light=.76+roll()*.45;
      const side=out(a+PI/2,1,0);
      for(let i=0;i<=11;i++){
        const t=i/11,k=pos.length/3;
        const mid=p.clone().add(out(a,l*t,l*t*(rise-1.12*t)));
        // The two long fronds above the path edge arch back towards
        // the crown. Keep their height and the full width of the walk.
        if(byPath)mid.z-=Math.max(0,l*Math.cos(a)-1)*t*t;
        // Trim the transparent corners without stretching the tip.
        const span=Math.min(1,.22+5*(1-t));
        for(const s of [-1,0,1]){
          // Keep the same two pairs of samples at each branching point.
          // The next frond and the fiddlehead must stay where they were.
          const width=s && i>1 ? .94+.12*roll() : 1;
          const tint=s && i>1 ? .89+.22*roll() : 1;
          const q=mid.clone().addScaledVector(side,s*span*l*.211*width);
          q.y+=s*span*l*.052*(Math.sin(a+2*t)-.58*s);
          q.multiplyScalar(Math.min(1,20.56/q.length()));
          pos.push(q.x,q.y,q.z);
          uv.push((cell+.5+s*span*.49)/3,t);
          const b=light*tint*(.79+.39*t+.13*s);
          tints.push(b,b,b);
          motion.push(1.95*l*t*t,air,phase,rate);
        }
        if(i)index.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2);
      }
    }
    for(const bed of beds){
      const [x,z]=bed;
      const p=V(x,.08,z);
      for(let i=0;i<12;i++)frond(p,i*2.4+z*.3,1+roll()*.71,1.19+i*.125,bed===fernBeds[1]);
      fiddlehead(x,z);
    }
    const leaves=addCrown(name,V(cx,4,cz),fernMap,pos,uv,tints,index,motion);
    // Keep the low ferns out of the crater shadow map as before.
    // Retain the fine stems when the texture is reduced at a distance.
    leaves.castShadow=false;
    leaves.material.alphaTest=.28;
  }
  function fiddlehead(x,z){
    // An unfurling tip amongst the older fronds.
    const h=1.28+roll()*.51;
    rod(0x669339,[x,0,z],[x,h,z],.024,0,.013,5);
    let last=[x,h,z];
    for(let i=1;i<=14;i++){
      const r=.134*(1-i/17),a=i*.57,pt=[x+.134-r*Math.cos(a),h+r*Math.sin(a),z];
      rod(0x9ab648,last,pt,.016,0,.017,4);last=pt;
    }
  }

  const fruit=new THREE.SphereGeometry(1,7,5);
  function fruitTree(x,z){
    const p=V(x,0,z),base=p.clone().add(out(roll()*TAU,.18,1.07+roll()*.34));
    rod(0x875736,p.toArray(),base.toArray(),.174,0,.115,8);
    roundSolid(cx+x,cz+z,.22,6.45,4);
    for(let i=0;i<9;i++){
      const a=i*2.4+x+roll()*.31,b=base.clone().add(out(a,.45+.26*roll(),.44+.07*i));
      const q=b.clone().add(out(a+.24,.46,.39+.12*i+roll()*.28));
      rod(0x765030,base.toArray(),b.toArray(),.081,0,.051,6);
      rod(0x876037,b.toArray(),q.toArray(),.052,0,.02,5);
      for(let j=0;j<5;j++){
        const t=j*2.4+a,stem=q.clone().add(out(t,.28+roll()*.17,roll()*.61-.33));
        rod(0x725537,q.toArray(),stem.toArray(),.019,0,.008,4);
        for(let k=0;k<7;k++){
          const dir=t+k*2.4;
          blade(stem,stem.clone().add(out(dir,.26+roll()*.19,roll()*.51-.29)),
            out(dir+PI/2,.087+roll()*.064,0),.087,pick(shadeGreens),.7+.66*roll());
        }
        if(j===0 || j===3){
          const r=.086+roll()*.039;
          stamp(fruit,pick([0xff9812,0xf57b09,0xffb312]),
            pose(stem.x,stem.y-r,stem.z,0,0,0).scale(V(r,r*1.06,r)));
        }
      }
    }
  }
  // A broken fringe against the glass with taller flowering spikes.
  const bract=new THREE.SphereGeometry(1,5,3);
  function border(row){
    for(const [x,z] of row){
      const p=V(x,0,z),h=.73+roll()*1.23;
      rosette(p,.7+.36*roll(),h,12,roll()<.5?shadeGreens:brightGreens);
      if(roll()<.52)continue;
      const colour=pick([0xff7726,0xffb526,0xf14c25]);
      for(let j=0;j<3;j++){
        const tip=p.clone().add(out(j*2.4,.31,h*(.78+roll()*.48)));
        rod(0x5c7738,p.toArray(),tip.toArray(),.015,0,.009,4);
        for(let l=0;l<5;l++){
          const b=l*2.4;
          stamp(bract,l===4?gold:colour,
            pose(tip.x+.05*Math.sin(b),tip.y+.058*l,tip.z+.05*Math.cos(b),.8,b,0).scale(V(.049,.114,.045)));
        }
      }
    }
  }
  function beds(){
    for(const [i,x] of foodRows.entries()){
      for(const z of [13.71,17.45]){
        box(teal,x,.385,z,.94,.77,.24);
        box(ivory,x,.105,z,1.19,.21,.45);
      }
      // A deeper root zone for the potatoes, with the same picking height.
      const depth=i===3?.64:.34;
      box(ivory,x,.97-depth/2,15.58,1.29,depth,4.5);
      box(teal,x,.78,15.58,1.315,.096,4.52);
      box(0x294844,x,.976,15.58,1.16,.025,4.38);
      // Rest the rails on the tray at .97 m. Recess both ends a little
      // so the end grain and the face of the tray never share a plane.
      for(const s of [-1,1])box(sand,x+s*.61,1.0025,15.58,.075,.065,4.46);
      if(i===3)box(0x5c402c,x,.994,15.58,1.16,.025,4.38);
      else for(let j=0;j<8;j++){
        const twin=i===0||i===1&&j<4;
        for(const dx of twin?[-.246,.246]:[0])
          drum(0x94b2a1,x+dx,1,13.7+j*.534,.172,.07,.19,0,0,0,10);
      }
      rod(gold,[x,.73,17.86],[x,.38,18.05],.067);
      drum(teal,x,.38,18.05,.14,.25);
      panel(teal,x,.805,13.305,.97,.277,.054,.047);
      const crops=['Mint & rosemary','Jalapeños & tomatoes','Raspberries & runner beans','Potatoes'];
      const label=sign(crops[i],'BED 0'+(i+1)+'   /   HYDROPONICS','#176d69','#fff7cf',false);
      card(label,x,.805,13.27,.91,.209,PI);
    }
    rod(gold,[-5.96,.38,18.05],[.78,.38,18.05],.076);
    rod(gold,[-5.96,.38,18.05],[-8.75,.38,15.81],.076);
    rod(gold,[-8.75,.38,15.81],[-8.75,0,15.81],.076);
    // The blue supply follows the gold drain inside the same low rail.
    const supply=waterStages[2].band;
    rod(supply,[-8.75,.18,15.81],[-8.75,0,15.81],.058);
    rod(supply,[-8.75,.18,15.81],[-5.96,.18,18.05],.058);
    rod(supply,[-5.96,.18,18.05],[.78,.18,18.05],.058);
    for(const x of foodRows)rod(supply,[x,.18,18.05],[x,.32,17.52],.051);
    barrier(cx-2.6,cz+18.05,6.8,.16,4,4.55);
    for(let i=0;i<=12;i++)roundSolid(cx-5.96-2.79*i/12,cz+18.05-2.24*i/12,.106,4.51,4);
    for(const x of foodRows)barrier(cx+x,cz+15.58,1.3,4.5,4,5.45);
  }

  local(cx,4,cz,0,()=>{
    // Keep the original seeds at the planting boundaries. Taking out
    // a palm should not move the remaining trees or regrow the orchard.
    palm(...grove[0]);
    roll=figRandom(3538683346);breeze=figRandom(2564503369);
    palm(...grove[1]);
    roll=figRandom(2656087144);breeze=figRandom(3198416105);
    ferns('West ferns',[fernBeds[5]]);
    border(glassBorder[0]);
    finish('Palm walk');
    roll=figRandom(781995189);breeze=figRandom(1672703569);
    ferns('Table ferns',fernBeds.slice(0,5));
    border(glassBorder[1]);
    finish('Fern garden');
    border(glassBorder[2]);
    border(glassBorder[4]);
    japaneseGarden(cx,cz,blade);
    finish('Pool bank');
    roll=figRandom(1911442269);breeze=figRandom(4256447721);
    ferns('Orchard ferns',fernBeds.slice(6));
    for(const p of fruitTrees)fruitTree(...p);
    border(glassBorder[3]);
    finish('Orchard');
    beds();
    kitchenGarden(cx,cz,out);
    wisteria(cx,cz,{out,rhythm,vertex,faces,count:()=>points.length/3});
    finish('White wisteria');
    countryGarden(cx,cz,{out,rhythm,vertex,blade,faces,count:()=>points.length/3});
    finish('Country garden');
    fernCorner(cx,cz,out);
    roseGarden(cx,cz,{out,rhythm,vertex,blade,faces,count:()=>points.length/3});
    finish('Rose garden');
  });
}
