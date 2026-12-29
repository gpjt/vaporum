// Four shrubs seen from the east walk. Work from dark inner petals to
// pale rolled edges. One rhythm per flower keeps the whole cup together.
function roseGarden(cx,cz,{out,rhythm,vertex,blade,faces,count}){
  const roll=figRandom(518);
  // Heart, face, rim, open flower radius, height and tilt of the stems.
  const varieties=[
    [0x680b22,0xc61128,0xff4846,.104,1.36,.27],
    [0xc99063,0xffedd9,0xfffef2,.084,1.59,.48],
    [0xae2549,0xf26c8b,0xffccc7,.092,1.24,.54],
    [0xd76408,0xffb31b,0xffec6c,.098,1.11,.32]
  ];
  function rose(p,a,open,[heart,face,rim,r]){
    const axis=out(a,.27+.65*roll(),1).normalize();
    const u=out(a+PI/2,1,0),v=axis.clone().cross(u);
    const size=r*(.84+.3*roll());
    const spot=(angle,d,h)=>p.clone().addScaledVector(axis,h*size)
      .addScaledVector(u,size*d*Math.cos(angle)).addScaledVector(v,size*d*Math.sin(angle));
    rhythm(p,size);
    const layers=open<.25?6:open<.7?12:19;
    const turn=roll()*TAU;
    for(let i=0;i<layers;i++){
      const t=i/(layers-1),angle=turn+i*2.4;
      const lean=open*t,lip=.11+.22*t+lean*lean*.82;
      const height=1.03+.29*open-.66*lean*lean+.15*roll();
      const width=1.34-.55*t+.15*roll();
      const first=count();
      // Petal sections flare out from the receptacle, turn inwards at
      // the shoulders and fold back at the edge as the bloom opens.
      for(let row=0;row<4;row++)for(let j=-2;j<=2;j++){
        const f=j/2,y=row/3,reach=[.025,.18+t*.16+.12*lean,lip*.79+.09,lip][row];
        const d=reach*(1-.23*f*f)+.035*f*open;
        const h=height*y*(1-.23*f*f)+.047*Math.sin(5*f+angle)*y*y;
        const colour=row===0||(row===1&&t<.3)?heart:row===3&&t>.25?rim:face;
        vertex(spot(angle+width*f+.22*y,d,h),colour,(.38+.66*y)*(.49+.74*t)*(1-.18*f),.011*y);
        if(row && j>-2){
          const k=first+5*row+j+2;
          faces.push(k-6,k-5,k,k-6,k,k-1);
        }
      }
    }
    for(let j=0;j<5;j++){
      const b=j*TAU/5,k=count();
      vertex(spot(b,0,-.17),0x35551e,1);
      for(const s of [-1,1])vertex(spot(b+s*.59,.25,.23),0x4c7934,1,.002);
      vertex(spot(b,.37+.31*open,.81-.76*open),0x8eaa48,1,.005);
      faces.push(k,k+1,k+2,k+1,k+3,k+2);
    }
  }
  const shoot=new THREE.CylinderGeometry(.56,1,1,5,1,true);
  function stem(p,q,w,c){
    const d=q.clone().sub(p),l=d.length();
    stamp(shoot,c,new THREE.Matrix4().compose(p.clone().lerp(q,.5),
      new THREE.Quaternion().setFromUnitVectors(UP,d.normalize()),V(w,l,w)));
  }
  function leaves(p,b){
    const q=p.clone().add(out(b,.182,roll()*.17-.05));
    stem(p,q,.005,0x697934);
    const c=roll()<.23?0x688937:roll()<.45?0x26583a:0x32662d;
    for(const pair of [1,2,3]){
      const root=p.clone().lerp(q,pair/3);
      for(const s of pair===3?[0]:[-1,1]){
        const a=b+s*(1.3-.18*pair),l=.086+.021*pair;
        const tip=root.clone().add(out(a,l,roll()*.12-.052));
        blade(root,tip,out(a+PI/2,l*.314,.014),.024,c,.67+roll()*.58);
      }
    }
  }
  for(const [index,[x,z]] of roses.entries()){
    const variety=varieties[index],root=V(x,0,z);
    roundSolid(cx+x,cz+z,.48,4.25+variety[4],4);
    for(let j=0;j<11;j++){
      const a=j*2.4+index,r=.12+.48*Math.sqrt(j/11),h=variety[4]*(1.04-.43*j/11+.22*(roll()-.5));
      const knee=root.clone().add(out(a,.47*r,h*.31));
      const top=root.clone().add(out(a+.24,r,h*.82));
      stem(root,knee,.021,0x68512d);stem(knee,top,.013,0x52632b);
      for(let l=0;l<6;l++){
        const b=a+l*2.4,start=knee.clone().lerp(top,l*.18);
        const end=start.clone().add(out(b,.11+.14*roll(),.21*roll()));
        stem(start,end,.007,0x507036);leaves(end,b+.34);leaves(end,b-1.11);
      }
      for(let k=0;k<(index===1?3:2);k++){
        const b=a+k*2.4;
        const bud=top.clone().add(out(b,.14+roll()*variety[5]*.27,h*(k?.08:.18)+.058*roll()));
        stem(top,bud,.006,0x597c32);
        leaves(top.clone().lerp(bud,.36),b+1.6);
        rose(bud,b,k===0?.81+.19*roll():roll()>.58?.13:.49+.31*roll(),variety);
      }
    }
  }
}
