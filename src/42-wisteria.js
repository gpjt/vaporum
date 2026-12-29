// The west walk. Grow the wood round the frame, then let the flowering
// shoots hang freely between the slats. All measurements relative to the fig.
function wisteria(cx,cz,{out,rhythm,vertex,faces,count}){
  const roll=figRandom(618), greens=[0x639034,0x497e34,0x92ac38,0x698e32,0x3f742f];
  const [[west,north],[east],[,south]]=trellisPosts;
  const mid=(east+west)/2, centre=(north+south)/2;
  function twig(a,b,r){
    rod(0x67502c,a.toArray(),b.toArray(),r,0,r*.58,5);
  }
  function wood(path,r,colour,steps){
    stamp(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),steps,r,7),colour,new THREE.Matrix4());
  }

  // One curved midrib, four opposed pairs of folded leaflets and a tip.
  function spray(base,a,l,rise){
    const green=greens[Math.floor(roll()*greens.length)],light=.69+.54*roll();
    const rib=t=>base.clone().add(out(a,l*t,l*t*(rise-.52*t)));
    rhythm(base,l);
    let last=base;
    for(let i=1;i<=5;i++){
      const t=i*.18,p=rib(t),k=count(),width=out(a+PI/2,.006,0);
      for(const s of [-1,1]){
        vertex(last.clone().addScaledVector(width,s),0x92a342,.73,.021*(t-.18)**2);
        vertex(p.clone().addScaledVector(width,s),0xb1b946,.86,.021*t*t);
      }
      faces.push(k,k+1,k+2,k+1,k+2,k+3);
      for(const side of i===5?[0]:[-1,1]){
        const b=a+side*(1.17-.38*t),reach=l*(.27+.1*roll());
        const tip=p.clone().add(out(b,reach,reach*(rise-.83*t-.24*roll())));
        const across=out(b+PI/2,reach*.24,reach*(roll()-.5)*.24);
        const fold=p.clone().lerp(tip,.46),j=count(),f=.021*t*t;
        fold.y+=reach*.15;
        vertex(p,green,.48*light,f);
        vertex(fold.clone().sub(across),green,.82*light,f+.004);
        vertex(fold.clone().add(across),green,.52*light,f+.004);
        fold.y+=reach*.083;
        vertex(fold,green,1.52*light,f+.004);
        vertex(tip,green,light,f+.009);
        faces.push(j,j+1,j+3,j,j+3,j+2,j+1,j+4,j+3,j+3,j+4,j+2);
      }
      last=p;
    }
  }

  // Each pendulous raceme sways as a unit. The open flowers spiral round
  // a pale stalk, fading to cool, tightly folded buds at the bottom.
  function flowers(origin,length){
    const angle=TAU*roll(),n=Math.ceil(length*61),lean=out(angle,.044*length,0);
    rhythm(origin,length);
    const stem=t=>origin.clone().addScaledVector(lean,t*t).addScaledVector(UP,-t*length);
    const sway=t=>length*.042*t*t;
    const k=count();
    for(let i=0;i<=4;i++){
      const p=stem(i/4);
      for(let j=0;j<3;j++){
        vertex(p.clone().add(out(j*TAU/3,.005,0)),0x91a651,.85,sway(i/4));
        if(i){
          const u=k+i*3+j,v=k+i*3+(j+1)%3;
          faces.push(u-3,v-3,u,u,v-3,v);
        }
      }
    }
    for(let i=0;i<n;i++){
      const t=(i+.45)/n,a=angle+2.4*i+.31*roll();
      const p=stem(t),r=(.071+.012*roll())*(1-.73*t*t)*Math.min(1,length*3.1);
      const f=sway(t),j=count(),light=.85+.16*roll();
      function petal(d,w,h,c){
        const q=p.clone().add(out(a,d*r,h*r)).add(out(a+PI/2,w*r,0));
        vertex(q,c,light,f);
      }
      petal(0,0,0,0xc3bbba);
      petal(.66,-.42,.09,0xe5e4fe);
      petal(.93,-.33,.26,0xfffff8);
      petal(1.02,.16,.28,0xfffef2);
      petal(.74,.45,.02,0xf4efff);
      petal(.89,0,-.17,0xffedb5);
      petal(.56,0,-.59,0xb9b8dd);
      petal(1.08,0,-.39,0xfffcf6);
      faces.push(j,j+1,j+6,j,j+6,j+4,j+1,j+2,j+5,j+2,j+3,j+5,
        j+3,j+4,j+5,j+1,j+5,j+7,j+5,j+4,j+7,j+4,j+6,j+7,j+6,j+1,j+7);
    }
  }

  for(const [x,z] of trellisPosts){
    roundSolid(cx+x,cz+z,.16,7,4);
    drum(0xbb8b55,x,1.5,z,.072,3,.072,0,0,0,10);
    drum(teal,x,.082,z,.128,.164);
    drum(gold,x,.16,z,.13,.025);
    const phase=roll()*TAU,sign=x<mid?1:-1;
    const coil=(t,offset)=>V(x,3.06*t,z).add(out(phase+offset+t*9+.36*Math.sin(13*t),.103+.01*Math.cos(16*t),0));
    for(const offset of [0,2.1]){
      const pts=Array.from({length:24},(_,j)=>coil(j/23,offset));
      for(let j=1;j<=6;j++)pts.push(V(x+sign*j*.34,3.14+.073*Math.sin(2*j+phase),z+.12*Math.cos(j+offset)));
      wood(pts,offset?.03:.061,offset?0x865533:0x68432e,45);
    }
    // Alternate short flowering laterals. Turn the lowest ones out
    // towards the lawn to keep the full width of the curve walkable.
    for(let i=0;i<4;i++){
      const t=.32+.155*i+roll()*.13,p=coil(t,0);
      const a=i%2 ? (z>centre?0:PI)-sign*(.58+roll()*.25) : -sign*PI/2+roll()-.5;
      const b=p.clone().add(out(a,.19,.15)),q=b.clone().add(out(a+.23,.21,-.036));
      twig(p,b,.024);twig(b,q,.015);
      for(let j=0;j<5;j++){
        // Fan the foliage away from the path, especially at the south-east bend.
        const angle=-sign*(.35+j*.59)+(x===east && z===south ? 0 : .49*Math.sin(a+j));
        spray(b,angle,.26+.21*roll(),.13+.83*roll());
      }
      flowers(q,.23+.17*roll());
      if(roll()<.48)flowers(b,.17+.14*roll());
    }
  }

  for(const x of [west,east]){
    box(0x95623b,x,2.94,centre,.124,.12,south-north+.51);
    const runner=Array.from({length:11},(_,j)=>
      V(x+.072*Math.sin(1.7*j),3.05+.054*Math.cos(2.2*j),north+(south-north)*j/10));
    wood(runner,.044,0x68432e,22);
    for(const z of [north,south]){
      const dir=x<mid?1:-1;
      rod(0x995d32,[x,2.47,z],[x+.56*dir,3.04,z],.05,0,.05,8);
      box(teal,x,2.87,z,.156,.085,.18);
    }
  }
  // Five bearers and a lighter lattice. Scatter the racemes in uneven
  // groups along the runners so the flowers grow from visible wood.
  for(let i=0;i<=4;i++){
    const z=north+(south-north)*i/4;
    box(0xc79150,mid,3.055,z,east-west+.52,.11,.095);
    for(let j=0;j<11;j++){
      const x=west+(east-west)*j/10;
      if(!i)box(0x92603e,x,3.132,centre,.047,.044,south-north+.49);
      const p=V(x,3.14,z);
      for(let k=0;k<4;k++)spray(p,k*2.4+roll(),.39+.34*roll(),.12+roll()*.93);
    }
    const pts=[];
    for(let j=0;j<=12;j++){
      const x=west+(east-west)*(j+(j===0||j===12?0:.74*(roll()-.5)))/12;
      const outside=i===0||i===4;
      const side=i===0||i===3?-1:1;
      const p=V(x,3.04+.067*Math.sin(1.7*j+i),z+side*(.084+.15*roll()));
      if(j%3===0)twig(V(x,3.14,z),p,.022);
      if(outside||roll()<.42){
        const a=(side===1?0:PI)+1.2*roll()-.6;
        spray(p,a,.31+roll()*.19,.01+.34*roll());
        spray(p,a+1.6,.33+roll()*.25,.27+.8*roll());
      }
      pts.push(p);
      if(roll()<.14)continue;
      flowers(p,Math.min(p.y-2.52,.26+.27*roll()));
      if(roll()<.41){
        const b=p.clone().add(out(roll()*TAU,.145,.04));
        twig(p,b,.009);
        flowers(b,.23+.19*roll());
      }
    }
    wood(pts,.022,0x61452c,24);
  }
}
