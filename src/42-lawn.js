// The glasshouse has painted indoor light. Paint the earth, turf and
// dappled shade together so there are no overlapping sheets underfoot.
function gardenLawn(base,radius,sprays,roots,roll){
  const n=256,scale=n/(2*radius);
  const field=document.createElement('canvas');
  field.width=field.height=n;
  const ctx=field.getContext('2d');
  const wash=ctx.createImageData(n,n), grass=new Float32Array(n*n);
  // Let grass run in between buttresses and thin out round the tips.
  for(let i=0;i<n*n;i++){
    const x=(i%n+.5-n/2)/scale,z=(Math.floor(i/n)+.5-n/2)/scale;
    let edge=4;
    for(const [u,v,r] of roots){
      const d=(x-u)**2+(z-v)**2;
      if(d<(r+1.5)**2)edge=Math.min(edge,Math.sqrt(d)-r);
    }
    const patch=ripple(x*1.35,z*1.65),fine=ripple(x*5,z*5);
    const turf=grass[i]=easeRange(-.35,.67,edge+.61*patch+.31*fine+.42*(roll()-.5));
    const tone=36*ripple(x*.43,z*.39)+19*patch+12*fine+22*(roll()-.5);
    const light=1-.28*easeRange(.35,-.73,edge)-.23*easeRange(radius-.7,radius,Math.sqrt(x*x+z*z));
    wash.data[4*i]=(165-turf*13+tone)*light;
    wash.data[4*i+1]=(102+turf*82+tone*.81)*light;
    wash.data[4*i+2]=(51+turf*27+tone*.43)*light;
    wash.data[4*i+3]=255;
  }
  ctx.putImageData(wash,0,0);
  const points=[],colours=[];
  function vertex(x,y,z,c,t){
    points.push(x,y,z);colours.push(c.r*t,c.g*t,c.b*t);
  }
  const map=sheet(1024,1024,(c,w)=>{
    c.drawImage(field,0,0,w,w);
    c.translate(w/2,w/2);c.scale(w/(2*radius),w/(2*radius));
    const paved=gardenPaving(c,radius);
    function shade(x,z,r,density){
      const g=c.createRadialGradient(x,z,0,x,z,r);
      g.addColorStop(0,'rgba(47,32,31,'+density+')');g.addColorStop(1,'rgba(47,32,31,0)');
      c.fillStyle=g;c.fillRect(x-r,z-r,2*r,2*r);
    }
    shade(0,0,14,.34);
    for(const p of sprays){
      const x=p.x+1.6,z=p.z-1;
      shade(x,z,2.38,.064);
      c.fillStyle='#32294713';
      for(let i=0;i<17;i++){
        c.beginPath();c.ellipse(x+roll()*3-1.5,z+roll()*3-1.5,.14+roll()*.27,.14,roll()*PI,0,TAU);c.fill();
      }
    }
    for(const [x,z,r] of roots)shade(x,z,r*1.46,.44);
    // Break the trellis shadow into patches of light and leaf shade.
    const speckle=figRandom(318);
    for(const [x,z] of trellisPosts){
      shade(x,z,.63,.74);
      for(let i=0;i<58;i++){
        const u=x+Math.sign(-12.25-x)*speckle()*2.2;
        const v=z+Math.sign(5-z)*speckle()*2;
        shade(u+.2,v-.16,.23+speckle()*.34,.104);
      }
    }
    for(const [x,z] of [...grove,...fruitTrees]){
      shade(x,z,2.1,.48);shade(x,z,.79,.69);
    }
    for(const [x,z] of roses){
      shade(x,z,1.21,.53);shade(x,z,.65,.82);
      for(let j=0;j<20;j++){
        const a=speckle()*TAU,r=.36+speckle()*.49;
        c.fillStyle=j%3?'#83462255':'#52502b66';
        c.beginPath();c.ellipse(x+r*Math.cos(a),z+r*Math.sin(a),.067,.023,a,0,TAU);c.fill();
      }
    }
    for(const row of herbBanks)for(const [x,z] of row)shade(x,z,1.12,.7);
    for(const row of glassBorder)for(const [x,z] of row)shade(x,z,1.14,.59);
    for(const [x,z] of fernBeds)shade(x,z,1.81,.61);
    shade(...laurelCentre,3.15,.68);shade(...laurelCentre,1.86,.74);
    shade(...ivyPole,.98,.69);
    for(const [x,z,a] of gardenBenches)
      for(let j=-1;j<=1;j++)shade(x+j*.92*Math.cos(a),z+j*.92*Math.sin(a),1.25,.46);
    for(const x of foodRows)for(let j=-2;j<=2;j++)shade(x,15.58+j,1.59,.48);
    hollyFloor(c,shade);
    countryFloor(c,shade);

    // Short strokes following the lie of the grass. Raise a few into
    // little fans of blades, especially at the edges of the bare earth.
    const tip=new THREE.Color(),pool=new Path2D(lilyPool);
    for(let i=0;i<26000;i++){
      const a=roll()*TAU,d=(radius-.13)*Math.sqrt(roll());
      const x=Math.cos(a)*d,z=Math.sin(a)*d;
      const k=Math.floor(n/2+z*scale)*n+Math.floor(n/2+x*scale);
      const turf=grass[k],dx=.09*ripple(x,z),size=.025+.058*roll();
      const path=paved(x,z);
      c.fillStyle=roll()<.54?(path?'#99521923':'#25351e36'):(path?'#fffbd93a':'#fff79d4a');
      c.beginPath();
      for(let j=0;j<4;j++){
        const u=x+roll()*.12,v=z+roll()*.09;
        c.moveTo(u,v);c.lineTo(u+.035,v);c.lineTo(u+dx+.065*(roll()-.5),v-size);
      }
      c.fill();
      if(turf<.22 || roll()>(turf<.93?.58:.048))continue;
      // The rectangular door sills extend a little way onto the lawn.
      if(path || (x< -15.5 && Math.abs(z-11)<2.2) || (z>15.5 && Math.abs(x+11)<2.2))continue;
      tip.set(roll()<.5?0xc1cf51:0x91ac42);
      const light=.37+.63*easeRange(3,13,d);
      // The clear water reveals the bed. Keep the same random draws
      // for submerged tufts so the rest of the lawn stays in place.
      const submerged=ctx.isPointInPath(pool,x,z);
      for(let j=0;j<4;j++){
        const b=roll()*TAU,u=.013*Math.sin(b),v=.013*Math.cos(b);
        const px=x+.04*roll(),pz=z+.04*roll(),h=size*(.58+roll());
        if(submerged)continue;
        vertex(px-u,0,pz-v,tip,.23*light);
        vertex(px+u,0,pz+v,tip,.32*light);
        vertex(px+dx*.5+v*3,h,pz-u*3,tip,1.52*light);
      }
    }

    // Fallen fig leaves have a low folded ridge, one brighter half
    // and a little pool of shadow where they curl off the grass.
    const autumn=[0xd19735,0xc96627,0xd7b83a,0x93942e,0x98702b].map(t=>new THREE.Color(t));
    for(let i=0;i<112;i++){
      const a=roll()*TAU,d=3.1+roll()**1.5*11.7;
      const x=d*Math.cos(a),z=d*Math.sin(a),b=roll()*TAU;
      const l=.081+.069*roll(),u=l*Math.cos(b),v=l*Math.sin(b);
      c.fillStyle='#28202988';c.beginPath();
      c.ellipse(x+.018,z-.015,l*1.11,l*.46,b,0,TAU);c.fill();
      const tone=autumn[Math.floor(roll()*autumn.length)],light=.58+.42*easeRange(3,12,d);
      function leaf(s,t,h,f){vertex(x+u*s-v*t,l*h,z+v*s+u*t,tone,f*light);}
      for(const side of [-1,1]){
        const f=side===1?.54:1.04;
        leaf(-1,0,.065,f);leaf(-.27,.42*side,.045,f);leaf(-.17,0,.27,1.47);
        leaf(-.17,0,.27,1.47);leaf(-.27,.42*side,.045,f);leaf(.43,.29*side,.082,f);
        leaf(.43,.29*side,.082,f);leaf(-.17,0,.27,1.47);leaf(1,0,.17,f);
      }
    }
  });
  // World positions for the fixed shadow map and daylightTest.
  const disk=new THREE.CircleGeometry(radius,96).rotateX(-PI/2).translate(base.x,base.y,base.z);
  const lawn=new THREE.Mesh(disk,new THREE.MeshBasicMaterial({map}));
  lawn.name='Garden lawn';lawn.castShadow=true;scene.add(lawn);
  const detail=new THREE.BufferGeometry();
  detail.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  detail.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  const blades=new THREE.Mesh(detail,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
  blades.position.copy(base);blades.name='Grass and fallen leaves';scene.add(blades);
}
