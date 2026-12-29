// One sheet for the two plants at the west end of the fern table.
// Across the top are three ages of cherry laurel leaf and one flower spike.
// Four different patterns of gold marbling on the devil's ivy below.
function fernCornerSheet(){
  const roll=figRandom(291);
  return sheet(1024,512,c=>{
    for(let i=0;i<8;i++){
      const ivy=i>=4;
      c.save();c.translate(256*(i%4)+128,ivy?450:238);
      if(i===3){
        c.fillStyle='#9ca546';c.fillRect(-3,-206,6,208);
        for(let j=0;j<52;j++){
          const a=j*2.4,r=29-18*j/52,x=Math.cos(a)*r,y=-35-j*3.48+4*Math.sin(a);
          c.fillStyle='#eeedb0';c.beginPath();c.moveTo(0,y+11);c.lineTo(x-3,y);c.lineTo(x+3,y);c.fill();
          for(let k=0;k<5;k++){
            c.fillStyle=k===0?'#dcd8a3':'#fffde0';
            c.beginPath();c.arc(x+5*Math.sin(k*1.257),y+5*Math.cos(k*1.257),4+roll()*3,0,TAU);c.fill();
          }
          c.fillStyle='#e6ac37';c.beginPath();c.arc(x,y,3,0,TAU);c.fill();
        }
      }else{
        const h=ivy?172:218;
        const leaf=new Path2D(ivy ?
          'M0 0 C-35 77 -128 29 -94 -48 C-74 -106 -14 -115 0 -172 C16 -121 90 -94 99 -39 C113 38 47 66 0 0Z':
          'M0 0 C-37 -29 -54 -83 -43 -133 Q-37 -173 0 -218 C22 -187 52 -162 48 -96 Q44 -27 0 0Z');
        const green=['#21563b','#3e722a','#95ad35','#fff','#186140','#29753d','#3a8443','#276e33'][i];
        c.fillStyle=green;c.fill(leaf);
        c.strokeStyle='#c1ce64';c.lineWidth=2;c.stroke(leaf);
        c.clip(leaf);
        if(ivy){
          for(let j=0;j<19;j++){
            const x=roll()*184-92,y=41-roll()*163;
            c.fillStyle=['#e6dc71','#c6d55e','#f9e99a','#94b343'][j%4];
            for(let k=0;k<8;k++){
              const u=x+roll()*24-12,v=y+roll()*24-12;
              c.beginPath();c.ellipse(u,v,1+roll()*6,3+roll()*(k?15:35),Math.sign(x)*(.2+roll()*.67),0,TAU);c.fill();
            }
          }
        }
        c.fillStyle='#092a3540';c.fillRect(-116,-h,116,240);
        for(const s of [-1,1])for(let j=1;j<=8;j++){
          const y=-j*h/10;
          c.beginPath();c.moveTo(0,y);
          c.quadraticCurveTo(s*(ivy?67:42),y-(ivy?21:10),s*(ivy?99:49),y-58);
          c.strokeStyle=ivy?'#d5da8099':'#d5da8066';c.lineWidth=1.6;c.stroke();
        }
        c.fillStyle='#f0ea92';c.beginPath();c.moveTo(-2,3);c.lineTo(0,-h);c.lineTo(2,3);c.fill();
        c.fillStyle=ivy?'#ecffef3d':'#e6ffec66';
        c.beginPath();c.moveTo(8,-33);c.quadraticCurveTo(49,-84,18,-164);
        c.quadraticCurveTo(31,-87,8,-33);c.fill();
      }
      c.restore();
    }
  });
}

function fernCorner(cx,cz,out){
  let roll=figRandom(812);
  const points=[],uv=[],colours=[],idx=[],motion=[];
  // Arch each blade along its midrib. Leave room behind the stem for
  // the two lobes of an ivy leaf, and pin the petiole in the breeze.
  function leaf(p,a,tilt,size,id,light,turn=0){
    const ivy=id>=4,flower=id===3;
    const axis=out(a,Math.cos(tilt),Math.sin(tilt));
    const side=out(a+PI/2,1,0).applyAxisAngle(axis,flower?turn:(roll()-.5)*(ivy?.94:1.75));
    const normal=axis.clone().cross(side);
    const start=points.length/3,phase=flower?a:roll()*TAU,rate=flower?1.84:1.55+roll()*.71;
    for(const v of [0,.5,1])for(const u of [-1,0,1]){
      const t=v-(ivy?62:18)/256;
      const q=p.clone().addScaledVector(axis,t*size)
        .addScaledVector(side,u*size*(ivy?.49:.54))
        .addScaledVector(normal,flower?0:size*(.36*t*(.76-t)-.083*Math.abs(u)));
      const b=light*(.67+.55*v+.075*u);
      points.push(q.x,q.y,q.z);
      uv.push(((id%4)+.5+.49*u)/4,((ivy?0:1)+.01+.98*v)/2);
      colours.push(b,b,b);
      motion.push((ivy?.59:.32)*t*t,.66*p.x-.43*p.z+.21*p.y,phase,rate);
    }
    for(const j of [0,1,3,4]){
      const k=start+j;idx.push(k,k+1,k+3,k+3,k+1,k+4);
    }
  }
  function stem(p,q,r,tip,c){
    rod(c,p.toArray(),q.toArray(),r,0,tip,5);
  }
  const [x,z]=laurelCentre,root=V(x,0,z);
  roundSolid(cx+x,cz+z,1.5,9.7,4);
  // Fill the larger crown with more shoots, keeping individual leaves
  // and flower spikes at their original scale. Keep the low skirt leafy.
  const branches=32;
  for(let i=0;i<branches;i++){
    const a=2.4*i,r=Math.sqrt(i/branches),h=5.07-3.89*r*r+.59*(roll()-.5);
    const fork=root.clone().add(out(a,.78*r,h*.35));
    const top=root.clone().add(out(a+.24,1.81*r,h));
    stem(root.clone().add(out(a,.28*r,-.06)),fork,.074,.039,0x765033);
    stem(fork,top,.045,.014,0x866043);
    for(let j=0;j<15;j++){
      const t=j/15,b=a+2.4*j;
      const p=fork.clone().lerp(top,t);
      const q=p.clone().add(out(b,.31+.23*roll(),.63*t-.17+.33*roll()));
      stem(p,q,.012,.005,0x898338);
      const fresh=roll()<.3;
      for(let k=0;k<10;k++){
        const d=b+k*2.4,base=p.clone().lerp(q,.18+.09*k);
        const id=fresh&&k>=8?2:roll()<.56?0:1;
        leaf(base,d,.11+.95*(roll()-.5)+.46*t+(id===2?.55:0),
          .196+.09*roll(),id,.52+.134*base.y+.24*roll());
      }
      if(t>.42 && roll()<.26){
        const angle=b+.38,tilt=1.17+.28*roll(),size=.15+.095*roll();
        // Two views of one spike, sharing a central stem and motion.
        for(const turn of [0,PI/2])leaf(q,angle,tilt,size,3,1.1,turn);
      }
    }
  }

  // Climbers spiral up a coir pole. Shoots reaching the end turn over
  // at different heights, with smaller, more widely spaced leaves below.
  const [u,v]=ivyPole;
  // Preserve the ivy's original pattern independently of the laurel.
  roll=figRandom(1632723036);
  const trail=figRandom(734);
  roundSolid(cx+u,cz+v,.15,6.96,4);
  drum(0x926339,u,1.46,v,.082,2.92,.082,0,0,0,12);
  for(let i=0;i<24;i++)drum(0xb78a52,u,.09+i*.12,v,.085,.014,.085,0,0,0,10);
  for(let j=0;j<5;j++){
    const a=j*TAU/5,h=2.94-.13*j,reach=.47+roll()*.28;
    const base=V(u,0,v);
    function shoot(p,b,size,tilt){
      const q=p.clone().add(out(b,size*.33,size*.22));
      stem(p,q,.008,.005,0x9db241);
      leaf(q,b,tilt,size,4+Math.floor(4*roll()),.84+.25*roll());
    }
    let last=base.clone().add(out(a-7,.096,0));
    for(let k=1;k<=18;k++){
      const b=a+7*(k/18-1),p=base.clone().add(out(b,.096,h*k/18));
      stem(last,p,.013,.012,0x598139);
      shoot(p,b+(k%2?1:-1)*.65,.32+roll()*.15,-.98+.88*roll());
      last=p;
    }
    const drop=.82+roll()*1.34;
    for(let k=1;k<=14;k++){
      const t=(k-.45*trail())/14,b=a+.26*Math.sin(t*6+a);
      const p=base.clone().add(out(b,.096+reach*(1-(1-t)**4),h+.69*t-(drop+.69)*t*t));
      stem(last,p,.01,.008,0x7d9835);
      shoot(p,b+(k%2?1:-1)*(.42+roll()),.4+.11*roll()-.19*t,.28-1.58*t-.48*roll());
      last=p;
    }
  }
  flush(false);
  addCrown('Laurel and ivy',V(cx,4,cz),fernCornerSheet(),points,uv,colours,idx,motion);
}

// Three variations on a twice-divided frond. Paint the small leaflets
// along each pinna, then lay the whole pattern over a folded midrib.
function fernSheet(){
  const roll=figRandom(1882);
  return sheet(1024,1024,c=>{
    c.lineCap='round';
    function vein(x,y,u,v,width,ink){
      c.strokeStyle=ink;c.lineWidth=width;
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
    }
    function pinna(x,y,length,angle,spacing){
      c.save();c.translate(x,y);c.rotate(-angle);
      const n=Math.max(4,Math.round(length/10));
      const curve=length*(.046+.08*roll());
      const axis=t=>-curve*t*t;
      for(let j=0;j<n;j++)for(const side of [-1,1]){
        const t=(j+(side>0?.23:.49))/n,u=t*length;
        const h=Math.min(length*.24,spacing*.52)*(.96+.15*roll())*
          Math.pow(1-t*t,.65)*(.79+.21*Math.min(1,t*6));
        const w=length/n*(.58+.12*roll())*(1-.31*t);
        c.save();c.translate(u,axis(t));c.rotate(-2*curve*t/length);
        c.scale(1,side);c.rotate(-.27-t*.53);
        c.beginPath();c.moveTo(-w*.54,-1);
        c.bezierCurveTo(-w*1.1,h*.68,-w*.96,h*.97,w*.12,h);
        c.bezierCurveTo(w*.92,h*.94,w*.87,h*.5,w*.38,-1);
        c.closePath();
        c.fillStyle=['#7caf39','#67962d','#88af3a','#66962e','#539134'][Math.floor(roll()*5)];
        c.fill();c.strokeStyle='#254d24';c.lineWidth=.85;c.stroke();
        c.beginPath();c.moveTo(0,0);c.lineTo(.12*w,h);
        c.quadraticCurveTo(-w,h,-w*.54,0);c.closePath();
        c.fillStyle='#153e2166';c.fill();
        vein(0,0,.1*w,h*.75,.86,'#e1dd7299');
        c.restore();
      }
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(length*.5,0,length,-curve);
      c.lineWidth=5;c.strokeStyle='#3a6621';c.stroke();
      c.lineWidth=1.8;c.strokeStyle='#bbc65c';c.stroke();
      c.restore();
    }
    for(let i=0;i<3;i++){
      c.save();c.translate((i+.5)*1024/3,1020);
      const pairs=16+i*2,step=831/pairs;
      for(let k=0;k<pairs;k++)for(const side of [-1,1]){
        const t=(k+.5)/pairs;
        const span=143*Math.pow(1-t*t,.82)*(.72+.28*Math.min(t*6,1));
        c.save();c.scale(side,1);
        pinna(0,-134-(k+(side>0?.28:.05))*step,span*(.94+.14*roll()),
          .22+.46*t+.09*roll(),step);
        c.restore();
      }
      pinna(0,-951,59,PI/2,step*.55);
      for(const [w,ink] of [[7,'#355022'],[4.4,'#a6b646'],[1.9,'#ede491']]){
        c.fillStyle=ink;c.beginPath();c.moveTo(-w,4);c.lineTo(-w*.54,-967);
        c.lineTo(w*.45,-967);c.lineTo(w,4);c.fill();
      }
      c.restore();
    }
  });
}
