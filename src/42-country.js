// The part of the glasshouse where things have been allowed to seed.
// Metres from the fig. The mower makes two passes between the drifts.
const countryPath=new THREE.CatmullRomCurve3([
  [-12.1,-4.88],[-14.28,-5.52],[-15.04,-6.79],[-13.85,-9.41],
  [-11.57,-11.3],[-10.15,-13.43],[-8.26,-14.13],[-6.67,-12.97],[-5.91,-11.24]
].map(([x,z])=>V(x,0,z)));
const mownLine=countryPath.getSpacedPoints(104);
function countryDistance(x,z){
  let d=100;
  for(const p of mownLine)d=Math.min(d,(x-p.x)**2+(z-p.z)**2);
  return Math.sqrt(d);
}

// The paved walk isn't concentric with the glass. Check roots against
// its actual curve even where the outer colour band bows into the grass.
const countryOnPaving=(()=>{
  const path=new Path2D(gardenPaths[0]);
  const c=document.createElement('canvas').getContext('2d');
  c.lineWidth=mainWidth+.38;
  return (x,z)=>c.isPointInStroke(path,x,z);
})();

// Share the positions of the grass tussocks with the dapple painted
// on the lawn. Stop short of the holly trail and the fern clearing.
const countryTufts=(()=>{
  const roll=figRandom(293),plants=[];
  for(let i=0;i<1480;i++){
    const a=.237+.965*roll(),r=13.27+6.46*roll();
    const x=-r*Math.cos(a),z=-r*Math.sin(a);
    const edge=countryDistance(x,z);
    if(edge<.81 || z> -4.74 || Math.hypot(x-laurelCentre[0],z-laurelCentre[1])<1.86)continue;
    const wave=.45*Math.sin(x*2+z)+.21*Math.sin(z*3-x)+.34*Math.cos(x-z*1.6);
    if(r<13.9+.43*wave || (wave<-.55 && roll()<.59))continue;
    const h=(.61+.28*wave+.34*roll())*clamp(edge-.26,.43,1)*clamp(r-13.28,.6,1);
    if(!countryOnPaving(x,z))plants.push([x,z,h]);
  }
  return plants;
})();
function countryFloor(c,shade){
  c.save();
  for(const [x,z,h] of countryTufts)shade(x,z,.51*h+.18,.32);
  for(const side of [-1,1]){
    c.beginPath();
    for(let i=7;i<mownLine.length-5;i++){
      const p=mownLine[i],d=countryPath.getTangentAt(i/(mownLine.length-1));
      c.lineTo(p.x+.32*side*d.z,p.z-.32*side*d.x);
    }
    c.lineCap='round';c.lineWidth=.64;c.strokeStyle=side>0?'#ebd76939':'#7a962843';c.stroke();
  }
  c.restore();
}

// Six painted tufts. The small flowers under the taller stems are
// part of the sprays. Larger blooms along the path have their own mesh.
function meadowBrush(){
  const roll=figRandom(614);
  return sheet(768,512,c=>{
    c.lineCap='round';
    for(let cell=0;cell<6;cell++){
      c.save();c.translate((cell%3)*256+128,Math.floor(cell/3)*256+250);
      c.beginPath();c.rect(-127,-249,254,252);c.clip();
      const long=cell===0||cell===3;
      for(let j=0;j<68;j++){
        const x=(roll()-.5)*122,lean=x*.64+roll()*75-38;
        const h=(long?218:157)*(.19+.81*roll())*(1-Math.abs(x)*.004);
        const w=(long?1.8:4.5)*(1+roll());
        c.fillStyle=['#a5b749','#759237','#457332','#548a3e','#bec24e','#467246'][Math.floor(6*roll())];
        c.beginPath();c.moveTo(x,1);c.quadraticCurveTo(x-w,-h*.83,x+lean,-h);
        c.quadraticCurveTo(x+w,-h*.72,x+w,1);c.fill();
        if(long && h>140 && j%2){
          c.strokeStyle=j%3?'#ddd07b':'#ece5ad';c.lineWidth=2;
          for(let k=0;k<8;k++){
            c.beginPath();c.moveTo(x+lean-k*.68,-h+k*3);
            c.lineTo(x+lean+(k%2?3:-3)-k*.68,-h+k*3-8);c.stroke();
          }
        }
      }
      if(!long)for(let j=0;j<16;j++){
        const x=roll()*166-83,h=100+roll()*105;
        c.lineWidth=2;c.strokeStyle='#5e8139';c.beginPath();c.moveTo(.54*x,0);
        c.quadraticCurveTo(x*.62,-.72*h,x,-h);c.stroke();
        for(let i=1;i<8;i++){
          const side=i%2?1:-1,y=-h*(1-i*.098),u=x*(1-i*.058);
          c.fillStyle=i%3?'#548137':'#97ae39';
          c.beginPath();c.moveTo(u,y);c.quadraticCurveTo(u+14*side,y+3,u+21*side,y-23);
          c.quadraticCurveTo(u+6*side,y-22,u,y);c.fill();
        }
        if(cell===1)continue;
        c.fillStyle=cell===2?'#fffbd8':cell===4?'#a2b9ff':'#ffce21';
        for(let k=0;k<7;k++){
          c.beginPath();c.arc(x+roll()*19-9,-h+roll()*9-6,1.8+roll()*2,0,TAU);c.fill();
        }
      }
      c.restore();
    }
  });
}
function meadowGrass(cx,cz){
  const roll=figRandom(978),points=[],uv=[],colours=[],idx=[],motion=[];
  for(const [x,z,h] of countryTufts){
    const type=roll()<.48?0:Math.floor(roll()*6);
    const angle=roll()*TAU,light=.74+.48*roll(),air=x*.76-z*.53;
    for(let i=0;i<3;i++){
      const a=angle+i*PI/3,cell=i===1?1:type,k=points.length/3;
      const phase=roll()*TAU,rate=1.75+Math.round(roll()*105)*.01;
      const height=h*(.84+roll()*.31),lean=.31*roll()-.15;
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
        const w=(u-.5)*height,t=light*(.19+v*.93);
        points.push(x+w*Math.sin(a)+v*lean,v*height-.04,z+w*Math.cos(a)+v*.06);
        uv.push(((cell%3)+u)/3,(1-Math.floor(cell/3)+v)/2);
        colours.push(t,t,t);motion.push(v*height*1.45,air,phase,rate);
      }
      idx.push(k,k+1,k+2,k,k+2,k+3);
    }
  }
  addCrown('Meadow grass',V(cx,4,cz),meadowBrush(),points,uv,colours,idx,motion);
}

function countryGarden(cx,cz,{out,rhythm,vertex,blade,faces,count}){
  meadowGrass(cx,cz);
  const roll=figRandom(1952);
  // A slender curved stem and its flower share a single sway, so the
  // tops never tear away. Distances along the stem run from 0 to 1.
  function stalk(p,h,r){
    rhythm(p,h);
    const lean=out(roll()*TAU,.04+.18*roll(),h),bend=out(roll()*TAU,.03+.09*roll(),0);
    // Interpolate on the drawn segments so even a small bud touches
    // the stalk as it flexes.
    const square=t=>{
      const a=Math.floor(t*4)/4;
      return a*a+(t-a)*(2*a+.25);
    };
    const at=t=>p.clone().addScaledVector(lean,t).addScaledVector(bend,4*(t-square(t)));
    const flex=t=>.043*h*square(t);
    const k=count();
    for(let i=0;i<=4;i++){
      const t=i/4,q=at(t);
      for(let j=0;j<3;j++){
        vertex(q.clone().add(out(j*TAU/3,r*(1-.45*t),0)),0x719233,(.52+.58*t)*(j?.79:1.32),flex(t));
        if(i){
          const u=k+i*3+j,v=k+i*3+(j+1)%3;
          faces.push(u-3,v-3,u,u,v-3,v);
        }
      }
    }
    // The lower stem is lost in the grass. Just a few leaves show above.
    for(let i=0;i<4;i++){
      const tall=r>.01,t=(tall?.18:.33)+i*(tall?.085:.137),q=at(t);
      const a=i*2.4+p.x*9,l=(tall?.29:.133)*(1-i*.15);
      const tip=q.clone().add(out(a,l,l*.59)),mid=q.clone().lerp(tip,.45);
      mid.y+=l*.24;
      const side=out(a+PI/2,l*(tall?.19:.115),l*.06),j=count();
      vertex(q,0x487335,.59,flex(t));
      vertex(mid.clone().sub(side),0x6a9338,1.3,flex(t)+.003);
      vertex(mid.clone().add(side),0x568139,.75,flex(t)+.003);
      vertex(tip,0x86a346,1,flex(t)+.009);
      faces.push(j,j+1,j+2,j+1,j+3,j+2);
    }
    return {at,flex};
  }

  // Tilt the face of each flower independently, including its centre.
  function bloom(p,kind,h){
    const poppy=kind==='poppy', daisy=kind==='daisy',blue=kind==='cornflower';
    const petals=poppy?5:daisy?13:blue?9:5;
    const colour=poppy?(roll()<.76?0xff3020:0xec1740):daisy?0xfffdf1:blue?0x536aff:0xffd21a;
    const core=poppy?0x321431:blue?0x402680:0xffae0b;
    const r=(poppy?.086:daisy?.071:blue?.052:.041)*(.71+.5*roll());
    const {at,flex}=stalk(p,h,.0065);
    const pos=at(1),axis=UP.clone().add(out(TAU*roll(),.29+1.5*roll(),0)).normalize();
    const turn=new THREE.Quaternion().setFromUnitVectors(UP,axis);
    const f=flex(1),start=roll()*TAU,k=count();
    function point(a,d,y,c,t){
      vertex(out(a,d*r,y*r).applyQuaternion(turn).add(pos),c,t,f);
    }
    point(0,0,.26,core,1.43);
    for(let i=0;i<petals;i++){
      const a=start+TAU*i/petals,w=PI/petals*(daisy?.72:1.12);
      const j=count(),l=.85+roll()*.24,y=poppy?.53+roll()*.31:daisy?roll()*.25-.19:.28+roll()*.26;
      point(a,.31,0,core,.76);
      point(a-w,.76*l,y*.87,colour,.79);
      point(a,l,y,colour,1.36);
      point(a+w,.81*l,y*.9,colour,1.12);
      const next=i===petals-1?k+1:j+4;
      faces.push(k,j,next,j,j+1,j+2,j,j+2,j+3,j,j+3,next);
    }
  }

  // Foxglove bells curl out from the spike. A dark inner throat and a
  // pale spotted lower lip show when looking up into the tubular flower.
  function foxglove(p,h,pale){
    for(let i=0;i<12;i++){
      const a=i*2.4+roll(),l=.21+.24*roll();
      blade(p,p.clone().add(out(a,l,.14+.39*roll())),out(a+PI/2,.055+.047*roll(),0),
        .13,roll()<.6?0x416e37:0x6a8b34,.8+.52*roll());
    }
    const {at,flex}=stalk(p,h,.014);
    const start=roll()*TAU,n=Math.round(10*h),colour=pale?0xfff4e4:roll()<.51?0xd44492:0xad438f;
    for(let i=0;i<n;i++){
      const u=i/n,t=.47+.53*u,a=start+1.6*Math.sin(i*2.4)+u;
      const base=at(t),l=.143*(1-.66*u),s=flex(t);
      const slope=.96-u*.92,dir=out(a,Math.cos(slope),-Math.sin(slope));
      const across=out(a+PI/2,1,0),normal=out(a,Math.sin(slope),Math.cos(slope));
      const k=count();
      vertex(base,0x6a7c39,1,s);
      for(let j=0;j<6;j++){
        const b=TAU*j/6,d=across.clone().multiplyScalar(Math.sin(b)).addScaledVector(normal,Math.cos(b));
        const lip=base.clone().addScaledVector(dir,l*(j===3?1.19:1));
        vertex(base.clone().addScaledVector(dir,.42*l).addScaledVector(d,.203*l),colour,.86+.48*d.y,s);
        vertex(base.clone().addScaledVector(dir,.84*l).addScaledVector(d,.273*l),colour,1.12+.48*d.y,s);
        vertex(lip.addScaledVector(d,.32*l),j>=2&&j<=4?0xffdad6:colour,1.2+.35*d.y,s);
        const m=k+1+j*3,v=k+1+(j+1)%6*3;
        faces.push(k,m,v,m,v,m+1,m+1,v,v+1,m+1,v+1,m+2,m+2,v+1,v+2,m+2,v+2,k+19);
      }
      vertex(base.clone().addScaledVector(dir,.79*l),pale?0x873e65:0x670c51,.48,s);
      if(u<.71)for(let spot=-1;spot<=1;spot++){
        const q=base.clone().addScaledVector(dir,l*(spot?.988:1.074)).addScaledVector(normal,-l*(spot?.184:.219))
          .addScaledVector(across,spot*l*.085),j=count();
        for(const a of [0,2.1,4.2])vertex(q.clone().addScaledVector(across,l*.034*Math.cos(a))
          .addScaledVector(dir,l*.029*Math.sin(a)).addScaledVector(normal,-l*.018*Math.sin(a)),0x8c174d,.7,s);
        faces.push(j,j+1,j+2);
      }
    }
    // Closed buds at the tip, still showing some green at the sepals.
    for(let i=0;i<4;i++){
      const t=1-i*.012,q=at(t),s=flex(t),k=count(),a=start+2.4*i;
      const middle=q.clone().add(out(a,.014,.016));
      vertex(q,0x597328,.85,s);
      vertex(q.clone().add(out(a,.017,.041)),pale?bone:0xff9cae,1.08,s);
      for(let j=0;j<4;j++){
        vertex(middle.clone().add(out(j*PI/2,.014,0)),colour,.71+j*.14,s);
        const u=k+2+j,v=k+2+(j+1)%4;
        faces.push(k,u,v,k+1,v,u);
      }
    }
  }

  // Successive colonies follow the glass, with some self-sown singles
  // on the other side of the mown line. Heights vary within each drift.
  const groups=[
    ['daisy',19,14.4,23],['fox',20,18.3,6],['poppy',23,17.7,21],
    ['cornflower',27,14.65,24],['buttercup',31,18.9,27],['fox',32,14.53,4],
    ['daisy',36,18.1,28],['cornflower',41,18.8,32],['poppy',42,14.6,22],
    ['fox',45,18.27,8],['daisy',48,14.37,20],['buttercup',51,15.2,25],
    ['poppy',55,18.45,26],['fox',56,14.67,4],['cornflower',59,18.8,21],
    ['daisy',63,17.7,19],['fox',65,18.85,4],
    ['daisy',25,14.67,12],['daisy',39,14.72,10],['buttercup',45,17.8,13]
  ];
  for(const [kind,degrees,r,n] of groups){
    const height=kind==='fox'?1.66:kind==='buttercup'?.52:kind==='poppy'?.99:.84;
    for(let j=0;j<n*2;j++){
      const a=degrees*PI/180+(roll()+roll()-1)*.142;
      const d=r+(roll()+roll()-1)*1.46;
      const x=-d*Math.cos(a),z=-d*Math.sin(a),edge=countryDistance(x,z);
      if(edge<.88 || d>19.83 || d<13.68 || countryOnPaving(x,z) || z> -4.74 || Math.hypot(x+5.9,z+15.9)<1.9)continue;
      const p=V(x,0,z),h=height*(.73+.39*roll());
      if(kind==='fox')foxglove(p,h,roll()<.18);
      else bloom(p,kind,h);
    }
  }
}
