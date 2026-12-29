// A small room inside the skirt of an English holly. The ground falls
// into shade along the branches, with a worn turn off the west walk.
// The hanging boughs curl from the trunk round the walk side and back
// towards the glass. The second curve is the tread between the two ends.
function hollyCurve(points){
  return new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)));
}
const hollySkirt=hollyCurve([[-1.38,-.22],[-1.1,-1.4],[.23,-1.89],[1.55,-1.21],
  [1.88,.05],[1.54,1.58],[.46,2.72],[-1,3],[-2.56,2.43],[-3.34,1.12],[-3.39,-.44]]);
const hollyTrail=hollyCurve([[.06,0],[.28,.88],[-.29,1.65],[-1.31,1.78],
  [-2.18,1.17],[-2.48,.15],[-2.38,-1.06],[-1.7,-2.36],[-.25,-3.04],[1.94,-3.07],[4,-2.65]]);
function hollyFloor(c,shade){
  const [x,z]=hollyCentre,roll=figRandom(701);
  c.save();
  c.translate(x,z);
  shade(0,0,3.54,.74);
  for(const p of hollySkirt.getSpacedPoints(21))shade(p.x,p.z,1.32,.56);
  for(let i=0;i<1200;i++){
    const a=roll()*TAU,r=Math.sqrt(roll());
    const s=.05+.14*(1-r);
    c.fillStyle='#94603b48';
    c.beginPath();c.ellipse(1.75*r*Math.cos(a),1.66*r*Math.sin(a),s,s*.71,a,0,TAU);c.fill();
  }
  for(const [i,p] of hollyTrail.getSpacedPoints(135).entries()){
    const fade=1-i/135;
    for(let j=0;j<20;j++){
      const a=roll()*TAU,r=.51*Math.sqrt(roll()),s=.07+.085*fade;
      c.fillStyle=j%3?'#dca95e20':'#82452314';
      c.beginPath();c.ellipse(p.x+r*Math.cos(a),p.z+r*Math.sin(a),s,s*.72,a,0,TAU);c.fill();
    }
  }
  for(let i=0;i<140;i++){
    const a=roll()*TAU,r=1.56*Math.sqrt(roll());
    const u=r*Math.cos(a),v=r*Math.sin(a);
    c.fillStyle=['#a37b2a','#412b26','#5d4f1b','#73693a'][i%4];
    c.beginPath();c.ellipse(u,v,.081,.033,roll()*PI,0,TAU);c.fill();
  }
  shade(-1.43,-.27,.91,.85);
  shade(-.31,-.17,2.4,.64);
  for(let i=0;i<42;i++){
    const a=roll()*TAU,r=roll()*.76;
    c.fillStyle='#ffde774f';c.beginPath();
    c.ellipse(.21+r*Math.cos(a),r*Math.sin(a),.04+.15*roll(),.068,a,0,TAU);c.fill();
  }
  c.restore();
}

// Four different sprays on a single sheet. Draw a glossy blade in two
// folds, pulling each side into sharp points between concave margins.
function hollySprays(){
  const roll=figRandom(91);
  return sheet(1024,1024,c=>{
    function leaf(x,y,angle,l){
      c.save();c.translate(x,y);c.rotate(angle);
      c.scale(l*(.84+.32*roll()),l);
      const light=roll(),green=light<.3?'#16553e':light<.78?'#32783b':'#649331';
      for(const s of [-1,1]){
        c.save();c.scale(s,1);
        c.beginPath();c.moveTo(0,0);
        c.quadraticCurveTo(.12,-.05,.26,-.18);
        c.quadraticCurveTo(.12,-.31,.33,-.46);
        c.quadraticCurveTo(.16,-.51,.28,-.75);
        c.quadraticCurveTo(.13,-.71,0,-1);
        c.closePath();c.fillStyle=s>0?green:light<.63?'#124331':'#29582e';c.fill();
        c.lineWidth=.012;c.strokeStyle='#c2d96d99';c.stroke();
        c.restore();
      }
      c.beginPath();c.moveTo(0,0);c.lineTo(0,-.96);
      c.strokeStyle='#ced779af';c.lineWidth=.016;c.stroke();
      c.beginPath();c.moveTo(.085,-.16);c.quadraticCurveTo(.25,-.45,.09,-.8);
      c.quadraticCurveTo(.12,-.51,.085,-.16);
      c.fillStyle=roll()<.28?'#e1fff6be':'#bddeda5f';c.fill();c.restore();
    }
    function berry(x,y,r){
      const g=c.createRadialGradient(x-.32*r,y-.38*r,.2,x,y,r);
      g.addColorStop(0,'#ffdea4');g.addColorStop(.24,'#ff5430');
      g.addColorStop(.68,'#db1c0c');g.addColorStop(1,'#730e12');
      c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
      c.fillStyle='#55221a';c.beginPath();c.arc(x+.23*r,y+.36*r,.17*r,0,TAU);c.fill();
    }
    for(let i=0;i<4;i++){
      c.save();c.translate(512*(i%2)+256,512*Math.floor(i/2)+466);
      for(const j of [0,-1,1,-2,2,-3,3]){
        c.save();c.rotate(j*.33+(roll()-.5)*.23);
        const length=313-51*Math.abs(j)+38*roll();
        c.beginPath();c.moveTo(0,0);c.lineTo(0,-length);
        c.strokeStyle='#755736';c.lineWidth=6;c.stroke();
        for(let k=0;k<11;k++){
          const y=-(.13+.084*k)*length;
          leaf(0,y,(k%2?1:-1)*(.49+roll()*.88),62+roll()*43);
        }
        leaf(0,-length,.24*roll()-.12,88);
        if(i===3 && j%2){
          const y=-length*(.5+.34*roll());
          for(let k=0;k<5;k++)berry(18*Math.cos(k*2.4),y+18*Math.sin(k*2.4),12+roll()*5);
        }
        c.restore();
      }
      c.restore();
    }
  });
}

function gardenHolly(cx,cz){
  const [x,z]=hollyCentre,base=V(cx+x,4,cz+z),roll=figRandom(174);
  const radial=(a,r,y)=>V(r*Math.cos(a),y,r*Math.sin(a));
  const points=[],uv=[],colours=[],idx=[],motion=[];
  function spray(p,a,tilt,size,light,fruit){
    const along=radial(a,Math.cos(tilt),Math.sin(tilt));
    const across=radial(a+PI/2,1,0);
    const twist=(roll()-.5)*2.65;
    across.applyAxisAngle(along,twist);
    const n=points.length/3,id=fruit?3:Math.floor(roll()*3);
    const phase=roll()*TAU,rate=1.72+Math.floor(roll()*92)/100;
    // A glimpse of the high fig branches through the east side. The
    // opening slopes up and is screened by leaves below it at eye level.
    const gap=Math.hypot((p.y-1.68-.49*p.x)/.6,(p.z-.14*p.x)/.77);
    if(p.x>.64 && gap<1)return;
    if(p.x<-.94 && p.x> -1.65 && p.z>-.86 && p.z<.22 && p.y<2.1)return;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const d=(v-.09)*size;
      const q=p.clone().addScaledVector(across,(u-.5)*size).addScaledVector(along,d);
      // Keep the 2.45 m main walk clear, including the breeze.
      if(q.x>2.42)q.x=2.42+.4*(q.x-2.42);
      if(q.x< -3.64)q.x=-3.64+.35*(q.x+3.64);
      const brightness=(.58+.52*v)*light;
      points.push(q.x,q.y,q.z);
      uv.push(((id%2)+u)/2,(1-Math.floor(id/2)+v)/2);
      colours.push(brightness,brightness,brightness);
      motion.push(d,.66*p.x-.43*p.z+.21*p.y,phase,rate);
    }
    idx.push(n,n+1,n+2,n,n+2,n+3);
  }
  function bough(pts,r,colour=0x705238){
    const curve=new THREE.CatmullRomCurve3(pts),steps=(pts.length-1)*3;
    const g=new THREE.TubeGeometry(curve,steps,1,7),pos=g.attributes.position;
    for(let i=0;i<=steps;i++){
      const t=i/steps,p=curve.getPointAt(t);
      for(let j=0;j<=7;j++){
        const k=i*8+j,q=V().fromBufferAttribute(pos,k).sub(p);
        q.multiplyScalar(r*(1-.82*t)*(1+.09*Math.sin(j*TAU*3/7+t*6))).add(p);
        pos.setXYZ(k,q.x,q.y,q.z);
      }
    }
    stamp(g,colour,new THREE.Matrix4());
  }
  local(base.x,base.y,base.z,0,()=>{
    // A fork at the back, sweeping in over the hollow.
    const root=V(-1.33,-.14,-.27);
    bough([root,V(-1.4,.96,-.24),V(-1.24,1.96,-.31),V(-.52,2.95,-.22),
      V(.02,4,-.17),V(-.21,5.7,.1),V(0,7.53,0)],.34,0x705840);
    bough([root,V(-1.24,.75,-.56),V(-.97,1.65,-1.23),V(-.37,2.54,-1.44),V(.92,3.06,-.6)],.23);
    bough([V(-1.35,1.12,-.15),V(-1.32,2.21,.46),V(-.64,2.51,1.22),V(-.28,2.59,2.69)],.112);
    bough([V(-1.07,1.54,-1.05),V(-.48,1.68,-1.35),V(.23,1.34,-1.58)],.081);
    bough([V(-.54,1.76,-1.34),V(-.24,2.32,-1),V(.01,2.5,-1.41)],.054);
    for(let j=0;j<7;j++){
      const a=j*2.4;
      bough([V(-1.47,.53,-.25),root.clone().add(radial(a,.39,.23)),root.clone().add(radial(a,.83,.09))],.15);
    }
    bough([V(-1.11,1.58,-1.06),V(-.76,1.3,-1.58),V(.33,.9,-1.52)],.061);
    bough([V(-.29,2.95,-.23),V(.7,2.38,-.79),V(1.19,1.68,-.91),V(1.64,.42,-.45)],.11);
    bough([V(1.19,1.68,-.91),V(1.43,1.89,-.21),V(1.52,1.99,.64),V(1.13,2.26,1.45)],.067);
    // Follow the same curve with collision, wood and leaves. Keep the
    // fork visible on the inside of the turn, with clear space above it.
    for(const [j,p] of hollySkirt.getSpacedPoints(24).entries()){
      if(j>0)roundSolid(base.x+p.x,base.z+p.z,.43,6.53,4);
      if(j%2 || j===8)continue;
      const shoulder=p.clone().multiplyScalar(.61);
      shoulder.y=2.78+.23*roll();
      const elbow=V(p.x,2.4+.22*roll(),p.z);
      bough([V(-.47,3.08,-.21),shoulder,elbow,V(p.x+.09,1.35,p.z),V(p.x,.43,p.z+.05)],.1,0x64482e);
      const side=hollySkirt.getTangentAt(j/24);
      for(let k=0;k<4;k++){
        const h=.68+.41*k,dir=k%2?-1:1;
        bough([V(p.x+.05,h+.18,p.z),V(p.x,h+.11,p.z).addScaledVector(side,.29*dir),
          V(p.x,h-.14,p.z).addScaledVector(side,.48*dir)],.038);
      }
    }
    roundSolid(base.x+root.x,base.z+root.z,.34,7,4);
  });
  flush(false);

  const contour=(a,h)=>.17*Math.sin(a*5+h*.95)+.11*Math.sin(8*a-h*.73)+.16*Math.sin(3.2*h+2*Math.cos(a*3));
  for(const [j,stem] of hollySkirt.getSpacedPoints(45).entries()){
    const side=hollySkirt.getTangentAt(j/45);
    const a=Math.atan2(-side.x,side.z);
    const back=j>25;
    for(let k=0;k<7;k++){
      const h=.4+.335*k+.14*roll();
      const p=V(stem.x,h,stem.z).addScaledVector(side,.13*(roll()-.5));
      // Shorter, swept-back sprays where the path winds between boughs.
      for(let m=0;m<4;m++){
        const tilt=m===0?-1.26:roll()*1.46-.74;
        const billow=contour(a,h);
        const size=back?.46+.19*roll():.67+.25*roll()+billow*.47;
        spray(p,a+1.93*(roll()-.5),tilt,size,.49+.62*roll()+billow*.71,roll()<.24);
      }
      for(const sign of [-1,1])
        spray(p,a+sign*2.15,roll()*1.6-.8,.53+.18*roll(),.29+.36*roll(),roll()<.16);
    }
    if(back){
      const p=stem.clone().multiplyScalar(.77);
      p.y=2.52+roll()*.24;
      for(let k=0;k<5;k++)spray(p,a+2.4*k,.36*roll(),.79,.61+roll()*.48,k===0);
    }
  }
  // Shade overhead and a layered, tapering crown with an uneven outline.
  for(let j=0;j<65;j++){
    const a=j*2.4;
    spray(radial(a,roll()*1.66,2.51+.21*roll()),a,.05+roll()*.35,.96,.28+.37*roll(),false);
  }
  for(let j=0;j<16;j++){
    const h=2.57+j*.30,r=1.94*(1-j/16)**.81;
    const count=Math.ceil(15*r);
    for(let k=0;k<count;k++){
      const a=(k+.5*roll())*TAU/count;
      const billow=contour(a,h);
      const p=radial(a,r*(.86+.25*roll())+billow,h+.19*roll());
      p.z+=.32*Math.sin((h-2.57)*.9);
      for(let i=0;i<4;i++)
        spray(p,a+2.32*(roll()-.5),roll()*1.48-.45+j*.034,.67+.37*roll(),.47+.66*roll()+billow*.85,roll()<.16);
    }
  }
  addCrown('Holly',base,hollySprays(),points,uv,colours,idx,motion);
}
