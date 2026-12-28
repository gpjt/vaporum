// A Moreton Bay fig for the glasshouse. Dimensions are local to the root
// collar. Keep this study independent of the random sequence in the rooms.
function moretonBayFig(cx,cz){
  let state=1869;
  function roll(){ state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296; }
  const between=(a,b)=>a+roll()*(b-a);
  const radial=(a,r,h)=>V(Math.cos(a)*r,h,Math.sin(a)*r);
  const bark=new THREE.Color(0xa58a70), wood=[], tones=[], faces=[], sprays=[];
  const beds=[[0,0,4.35]];
  const base=V(cx,4,cz);

  // Sweep a fluted section along a crooked limb. Carry its axes round
  // each bend so the long ridges of the bark follow the grain.
  function rings(count,sides,section){
    for(let i=0;i<=count;i++){
      const start=wood.length/3;
      const point=section(i/count);
      for(let j=0;j<sides;j++){
        const [p,tone]=point(TAU*j/sides);
        wood.push(p.x,Math.max(-.04,p.y),p.z);
        tones.push(bark.r*tone,bark.g*tone,bark.b*tone);
        if(i){
          const a=start+j,b=start+(j+1)%sides;
          faces.push(a-sides,b-sides,a,b-sides,b,a);
        }
      }
    }
  }
  function limb(points,radii,sides=8,steps=(points.length-1)*2){
    const curve=new THREE.CatmullRomCurve3(points);
    let axis=Math.abs(curve.getTangent(0).y)>.9?V(1,0,0):UP.clone();
    const phase=roll()*TAU, shade=between(.76,1.12);
    rings(steps,sides,t=>{
      const along=curve.getTangent(t),centre=curve.getPoint(t);
      const side=along.clone().cross(axis).normalize();
      axis=side.clone().cross(along);
      const k=t*(radii.length-1),i=Math.min(radii.length-2,Math.floor(k));
      const r=THREE.MathUtils.lerp(radii[i],radii[i+1],k-i);
      return a=>{
        const groove=Math.sin(5*a+phase+t*2)+.55*Math.cos(9*a-3*t);
        const width=r*(1+.085*groove+.08*Math.sin(2*a+t*3));
        const p=centre.clone().addScaledVector(axis,width*Math.cos(a)).addScaledVector(side,width*Math.sin(a));
        return [p,shade*(.86+.21*groove)*(.38+.62*clamp(p.y/1.8,0,1))];
      };
    });
    return curve;
  }

  // The fins at the foot of the tree thin to long, low ridges.
  // Their crests wander outward and run into the folds of the trunk.
  limb([V(0,-.04,0),V(.08,1.3,-.08),V(-.18,3,.04),V(.22,5,-.06),
    V(.52,7.2,.3),V(.18,9,.03),V(-.9,11.8,-.4),V(-.6,14,-.7)],
    [2,1.53,1.28,1.19,.85,.66,.42,.13],36,27);
  for(let i=0;i<11;i++){
    const a=TAU*(i+roll()*.77)/11, reach=between(2.65,4.36);
    const rise=between(2.3,5.6), width=between(.17,.56), twist=between(-.41,.41);
    const lateral=radial(a+PI/2,1,0);
    const ridge=t=>radial(a+twist*Math.sin(5*t),.78+(reach-.78)*t,
      rise*(1-t)**2.4+.29*Math.sin(PI*t)-.02);
    rings(14,12,t=>{
      const top=ridge(t), w=width*(1-.95*t);
      return angle=>{
        const f=.5+.5*Math.sin(angle);
        const p=top.clone();
        p.y=top.y*f-.025;
        p.addScaledVector(lateral,w*(Math.cos(angle)*(1.3-.68*f)+.46*Math.sin(f*5+t*4)));
        return [p,.27+.71*f+.21*Math.cos(angle*5+t)];
      };
    });
    const shoulder=radial(a+twist,.48,5.3+roll()*1.8);
    limb([shoulder,radial(a+.11,1.27,4.1),ridge(.13),ridge(.39),ridge(.64),ridge(.87),ridge(1)],
      [.08,width*.69,width*.76,width*.54,.17,.1,.015],12,16);
  }
  roundSolid(cx,cz,4.3,9,4);

  // Several generations of aerial roots on the underside of a bough.
  // The old ones have fused into a pillar. Loose strands stop overhead.
  function pillar(bough,r,t){
    const p=bough.getPoint(t);
    const foot=p.clone().add(radial(roll()*TAU,between(.19,.89),-p.y));
    const spread=r*1.72;
    beds.push([foot.x,foot.z,spread]);
    roundSolid(cx+foot.x,cz+foot.z,spread,4+p.y,4);
    const twist=between(-1.6,1.6);
    for(let i=0;i<11;i++){
      const a=i*2.4, w=i===0?r*.67:between(.08,.38)*r, d=i===0?0:r*between(.43,1.17);
      const start=bough.getPoint(i===0?t:t+between(-.135,.135));
      const at=(u,off)=>foot.clone().lerp(p,u).add(radial(a+twist*u+.6*Math.sin(u*6+a),off,0));
      limb([at(0,d*1.26),at(.12,d),at(.4,d*.78),at(.7,d),
        at(.85,d).lerp(start,.34),start],[w*1.72,w,w*.62,w*.56,w*.77,w*1.28],7,11);
    }
  }
  function curtain(p){
    const n=3+Math.floor(roll()*6),length=between(.32,.96)*(p.y-2.45);
    for(let j=0;j<n;j++){
      const w=between(.012,.045),l=length*between(.35,1);
      const offset=radial(roll()*TAU,between(.04,.21),0);
      limb([p,p.clone().addScaledVector(offset,.74).addScaledVector(UP,-.23*l),
        p.clone().add(offset).addScaledVector(UP,-.58*l),
        p.clone().addScaledVector(offset,1.25).addScaledVector(UP,-l)],[w*1.8,w,w*.7,.004],5,5);
    }
  }

  // Hand-place the low scaffolding branches. Leave a broad entrance
  // facing the two doors and windows through to the opposite crater rim.
  // bearing, fork height, reach, height over the path, prop root radius
  const arms=[
    [.24,4.7,10.6,5.65,.32],[1.26,3.8,11.2,4.78,.48],
    [2.03,5.25,9.3,6.6,0],[2.99,3.2,11.45,4.46,.69],
    [3.84,5.2,10.3,6.5,.28],[4.92,4.2,11.25,5.14,.5],
    [5.66,6.4,9.46,7.68,0]
  ];
  for(let i=0;i<8;i++)arms.push([i*2.4,7+i*.64,9.7-i*.78,10.4+i*.64,0]);
  for(const [a,y,length,h,root] of arms){
    const bend=between(-.37,.37),r=y<7?.79:.56-(y-7)*.07;
    const start=V(y>10?-.74:.12,y,0);
    const elbow=radial(a+bend,length*.32,h+between(-.58,.44));
    const joint=radial(a,length*.657,h);
    const tip=radial(a+bend*.34,length,h+between(.53,1.95));
    const bough=limb([start,radial(a+bend,1.72,y+.83),elbow,joint,
      radial(a-.08,length*.84,h+.84),tip],[r,r*.86,r*.72,r*.54,r*.34,.075],12,15);
    if(root)pillar(bough,root,a===1.26?.74:a===2.99?.63:.6);
    if(y<7){
      for(const u of [.46,.55,.73,.85])curtain(bough.getPoint(u));
      // Older roots running down the trunk have grown together. Some
      // still span a gap between a fork and the root at its foot.
      for(let i=0;i<4;i++){
        const side=a+between(-.42,.42),s=between(.06,.24);
        const anchor=bough.getPoint(between(.23,.48));
        limb([anchor,anchor.clone().add(radial(side,-.19,-.65)),
          radial(side,between(1.49,2.38),2.68),radial(side+.18,1.72,1.85),
          radial(side,2.2,.65),radial(side-.16,between(2.61,4),-.03)],
          [s*1.3,s*.75,s*.75,s*.86,s*1.41,s*.4],8,14);
      }
    }

    // Fork each arm, leaving gaps in the crown between sprays.
    for(let j=0;j<6;j++){
      const dir=a+(j%2?1:-1)*between(.54,1.51);
      const origin=j<2?elbow:j<4?joint:tip;
      const end=origin.clone().add(radial(dir,between(1.7,3.5),between(.62,3.45)));
      if(j>=4) end.addScaledVector(radial(a,1,0),-1.2);
      if(end.length()>16.3)end.setLength(16.3);
      const fork=origin.clone().lerp(end,.58).add(radial(a+.9,.53,.2));
      limb([origin,fork,end],[r*(j<4?.41:.19),.115,.027],6,4);
      if(y<7 && j===3)curtain(fork);
      for(let k=0;k<4;k++){
        const b=dir+k*1.8;
        const stem=k===0?fork:end;
        const leaf=stem.clone().add(radial(b,between(.76,1.82),between(-.55,1.15)));
        if(leaf.length()>16.65)leaf.setLength(16.65);
        limb([stem,stem.clone().lerp(leaf,.52).addScaledVector(UP,.25),leaf],[.063,.041,.009],4,2);
        sprays.push(leaf);
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(wood,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  geometry.setIndex(faces);geometry.computeVertexNormals();
  interior=true;
  stamp(geometry,0,pose(cx,4,cz,0,0,0));
  for(const [x,z,r] of beds){
    const seg=r>1?64:32;
    drum(0x53332a,cx+x,4.025,cz+z,r,.055,r,0,0,0,seg);
    hoop(sand,cx+x,4.043,cz+z,r,.053,PI/2,0,0,seg);
  }
  interior=false;
  flush().name='Moreton Bay fig';
  figCrown(base,sprays,roll);
  figShade(base,sprays,beds,roll);
}

// Paint a spray of glossy, pointed leaves once. Each twig carries a fan
// of these on fixed planes, so walking under it reveals the gaps above.
function figCrown(base,sprays,roll){
  const map=sheet(512,512,c=>{
    c.lineCap='round';
    function sprig(x,y,a,l){
      c.save();c.translate(x,y);c.rotate(a);
      c.strokeStyle='#72562e';c.lineWidth=3;
      c.beginPath();c.moveTo(0,0);c.lineTo(0,-l);c.stroke();
      for(let j=0;j<13;j++){
        c.save();c.translate(0,-l*j/13);c.rotate((j%2?1:-1)*(.44+roll()*.97));
        const w=8+roll()*9,h=36+roll()*22;
        c.fillStyle=['#9db435','#729741','#51814b','#bac664','#2f6340','#6d963c'][Math.floor(roll()*6)];
        c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-w*1.6,-.22*h,-w,-.77*h,0,-h);
        c.bezierCurveTo(w,-.73*h,w*1.65,-.18*h,0,0);c.fill();
        c.fillStyle='#15362959';c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-w*1.6,-.22*h,-w,-.77*h,0,-h);c.fill();
        c.strokeStyle='#fff9ab85';c.lineWidth=1.1;
        c.beginPath();c.moveTo(0,0);c.lineTo(0,-h*.83);c.stroke();
        c.restore();
      }
      c.restore();
    }
    for(let i=0;i<19;i++){
      const a=(i%2?1:-1)*roll()*1.41,l=96+roll()*85;
      const x=256+Math.sin(a)*(184-l),y=255+roll()*160;
      sprig(x,y,a,l);
    }
    for(let j=0;j<7;j++)sprig(247+roll()*21,248+roll()*40,(j-3)*.355,144+roll()*52);
  });
  const points=[],uv=[],colours=[],idx=[];
  for(const p of sprays){
    const brightness=.33+.63*roll()+.47*(p.y-6)/10;
    for(let j=0;j<5;j++){
      const angle=roll()*TAU, reach=.97+roll()*.74;
      const axis=radialVector(angle,reach);
      const tilt=roll()*2.2-.84;
      const up=radialVector(angle+PI/2,reach*Math.cos(tilt));
      up.y=reach*Math.sin(tilt);
      const n=points.length/3;
      const light=brightness*(.73+.37*roll());
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
        const q=p.clone().addScaledVector(axis,2*u-1).addScaledVector(up,2*v-.63);
        const t=light*(.67+v*.54);
        points.push(q.x,q.y,q.z);uv.push(u,v);colours.push(t*.88,t,t*.93);
      }
      idx.push(n,n+1,n+2,n,n+2,n+3);
    }
  }
  function radialVector(a,r){return V(Math.cos(a)*r,0,Math.sin(a)*r);}
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(idx);
  const leaves=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({
    map,vertexColors:true,side:THREE.DoubleSide,alphaTest:.39
  }));
  // The fixed shadow map uses the same leaf cutouts as the visible crown.
  leaves.castShadow=true;
  leaves.name='Fig canopy';leaves.position.copy(base);scene.add(leaves);
}

// The glasshouse deck has painted indoor lighting. Lay the canopy
// shade and the darker contact at the roots in one transparent wash.
function figShade(base,sprays,beds,roll){
  const map=sheet(768,768,c=>{
    c.translate(384,384);c.scale(20,20);
    function wash(x,z,r,density){
      const g=c.createRadialGradient(x,z,0,x,z,r);
      g.addColorStop(0,'rgba(40,26,48,'+density+')');g.addColorStop(1,'rgba(40,26,48,0)');
      c.fillStyle=g;c.fillRect(x-r,z-r,2*r,2*r);
    }
    wash(0,0,14,.32);
    for(const p of sprays){
      const x=p.x+1.6,z=p.z-1;
      wash(x,z,2.38,.092);
      c.fillStyle='#42294513';
      for(let i=0;i<17;i++){
        c.beginPath();c.ellipse(x+roll()*3-1.5,z+roll()*3-1.5,.14+roll()*.27,.14,roll()*PI,0,TAU);c.fill();
      }
    }
    for(const [x,z,r] of beds)wash(x,z,r*1.9,.76);
  });
  const m=card(map,base.x,base.y+.011,base.z,38.4,38.4,0,-PI/2,true);
  m.material.depthWrite=false;
}
