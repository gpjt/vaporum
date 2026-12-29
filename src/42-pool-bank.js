// The open water just in front of these pads is where the koi surface.
// Add both pads to the existing drifting mesh. Each has a turned-up rim
// with narrow drainage notches and branching ribs on its upper surface.
const greatPads=[[5.1,-15.27,.85],[7.05,-14.98,.75]];
function greatLily(x,z,r){
  const pos=[],col=[],faces=[],tone=new THREE.Color();
  const radial=(a,d,y)=>[x+r*d*Math.cos(a),y,z+r*d*Math.sin(a)];
  function point(p,c){
    pos.push(...p);tone.set(c);col.push(tone.r,tone.g,tone.b);
  }
  const rings=[[.001,.346,0x718033],[.09,.355,0x94ae37],[.76,.343,0x719633],
    [.95,.354,0x93aa33],[.978,.387,0xadc046],[.99,.455,0xb6c54f],
    [1,.46,0xd3c654],[1.006,.442,0x9a4821],[1,.318,0x65342a]];
  const n=96;
  for(let i=0;i<n;i++){
    const a=TAU*i/n,wave=.009*Math.sin(a*7+x)+.006*Math.sin(a*13);
    const gap=i%24===0;
    for(const [j,[d,y,c]] of rings.entries()){
      const k=pos.length/3,m=((i+1)%n)*rings.length+j;
      point(radial(a+x,d*(1+wave),y+wave*d-.09*(gap&&j>3&&j<8)),c);
      if(j)faces.push(k-1,m-1,k,m-1,m,k);
    }
  }
  function rib(a,b,w){
    const k=pos.length/3,dx=b[0]-a[0],dz=b[2]-a[2],f=w/Math.hypot(dx,dz);
    for(const p of [a,b])for(const s of [-1,1])
      point([p[0]-s*dz*f,p[1],p[2]+s*dx*f],0xb8c359);
    faces.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  for(let i=0;i<24;i++){
    const a=i*TAU/24+x;
    rib(radial(a,.07,.361),radial(a,.955,.371),.006);
    for(const s of [-1,1])for(const t of [.36,.58,.76])
      rib(radial(a,t,.365),radial(a+s*.112,t+.17,.363),.0035);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.setIndex(faces);g.computeVertexNormals();
  stamp(g,0xffffff,new THREE.Matrix4());
  drum(0xbbaf45,x,.352,z,.069,.018,.05,0,0,0,12);
}

// Distances along the outside bank use the same polar coordinates as
// the plan. Keep the whole bed level, just above the cream pool lip.
const bankPoint=(a,r,h=0)=>V(r*Math.cos(a*PI/180),h,r*Math.sin(a*PI/180));
const sandHeight=.48;
const stones=[[-44,19.1,.42,1.08],[-41.7,19.43,.25,.46],[-35,19.25,.36,.49]];
function rakeSand(){
  const roll=figRandom(561);
  return sheet(1536,352,(c,w,h)=>{
    c.fillStyle='#edd6a6';c.fillRect(0,0,w,h);
    for(let i=0;i<68000;i++){
      c.fillStyle=i%2?'#9b79513b':'#fffad55c';
      c.fillRect(w*roll(),h*roll(),1+roll()*3,1+roll()*2);
    }
    function groove(draw){
      for(const [d,colour,width] of [[2,'#9b754b',5],[-3,'#fff6d8',5],[0,'#c59f67',2]]){
        c.save();c.translate(0,d);c.beginPath();draw();
        c.lineWidth=width;c.strokeStyle=colour;c.stroke();c.restore();
      }
    }
    // Bend each tine's line round both islands, then circle the stones.
    const islands=[[w*7.04/22,181,173,110],[w*15/22,170,113,91]];
    for(let i=-6;i<=6;i++){
      groove(()=>{
        for(let x=0;x<=w;x+=3){
          let y=h/2+(i+.5)*26+2.5*Math.sin(x*.021+.14*i);
          for(const [u,v,a,b] of islands){
            const dx=(x-u)/(a*1.4);
            if(Math.abs(dx)>=1)continue;
            const weight=1-dx*dx;
            y+=weight*(i<0?v-b-12+8*i-y:v+b+12+10*i-y);
          }
          c.lineTo(x,y);
        }
      });
    }
    for(const [x,y,a,b] of islands){
      c.fillStyle='#ebd6a6';c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill();
      for(let j=0;j<4;j++)groove(()=>c.ellipse(x,y,a-j*21,b-j*21,0,0,TAU));
    }
    for(const [a,r,k] of stones){
      const x=w*(a+50)/22,y=h*(20.08-r)/1.66;
      const shade=c.createRadialGradient(x+7,y,26,x+7,y,k*311);
      shade.addColorStop(0,'#483128');shade.addColorStop(1,'#674b2400');
      c.fillStyle=shade;c.fillRect(x-146,y-146,292,292);
    }
  });
}

function gravelBank(cx,cz){
  const points=[],uv=[],faces=[],wall=[],side=[];
  const n=48;
  for(let i=0;i<=n;i++){
    const t=i/n,a=-50+22*t;
    for(const r of [18.42,20.08]){
      const p=bankPoint(a,r,sandHeight),j=points.length/3;
      points.push(...p.toArray());uv.push(t,j%2);
      wall.push(p.x,0,p.z,...p.toArray());
      if(i){
        const k=2*j;
        if(j%2)side.push(k-4,k-3,k,k,k-3,k+1);
        else side.push(k-4,k,k-3,k,k+1,k-3);
      }
    }
    const j=i*2;
    if(i)faces.push(j-2,j,j-1,j,j+1,j-1);
    else side.push(0,1,2,2,1,3);
    if(i===n)side.push(j*2,j*2+2,j*2+1,j*2+2,j*2+3,j*2+1);
    if(i%2===0)for(const r of [18.81,19.69]){
      const p=bankPoint(a,r);
      roundSolid(cx+p.x,cz+p.z,.465,4+sandHeight+.034,4);
    }
  }
  const surface=new THREE.BufferGeometry(),edge=new THREE.BufferGeometry();
  surface.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  surface.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  surface.setIndex(faces);
  const sand=new THREE.Mesh(surface,new THREE.MeshBasicMaterial({map:rakeSand()}));
  sand.name='Raked sand';sand.position.set(cx,4,cz);scene.add(sand);
  edge.setAttribute('position',new THREE.Float32BufferAttribute(wall,3));
  edge.setIndex(side);edge.computeVertexNormals();
  stamp(edge,0x735640,new THREE.Matrix4());
  for(const r of [18.42,20.08]){
    const curve=new THREE.CatmullRomCurve3(Array.from({length:13},(_,i)=>bankPoint(-50+i*22/12,r,sandHeight)));
    stamp(new THREE.TubeGeometry(curve,n,.032,6),0x997044,new THREE.Matrix4());
  }
  for(const a of [-50,-28])rod(0x997044,...[18.42,20.08].map(r=>bankPoint(a,r,sandHeight).toArray()),.034);
}

function mossStone(a,r,size,height){
  const roll=figRandom(1376+a*10);
  const p=bankPoint(a,r,sandHeight-.16);
  const rock=new THREE.IcosahedronGeometry(1,3);
  const pos=rock.attributes.position,tones=[],colour=new THREE.Color(),idx=[];
  // Shear the exposed faces and break the top along a sloping plane.
  // Run the moss through the same deformation so it hugs the rock.
  function face(x,y,z){
    const shelf=a===-35;
    const rough=1+.09*Math.sin(x*11+y*3)*Math.cos(8*z+3)+.09*z;
    const h=Math.min(y,.73+(shelf?-.18:.41)*z+.17*x);
    return V(size*(Math.max(-.71,x*rough)-.24*y),height*(h+.63)*.8,
      size*(z*(shelf?1.52:1.04)*rough+(shelf?-.15:.24)*y));
  }
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    pos.setXYZ(i,...face(x,y,z).toArray());
    const moss=y+.24*x+.24*Math.cos(z*7+x*5)>.47;
    colour.set(moss?0x849940:0x595455).multiplyScalar(.77+.32*y+.13*Math.cos(y*18+z*4));
    tones.push(colour.r,colour.g,colour.b);idx.push(i);
  }
  rock.setIndex(idx);rock.computeVertexNormals();
  rock.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  stamp(rock,0xffffff,pose(p.x,p.y,p.z,0,-a*PI/180,0));
  const puff=new THREE.SphereGeometry(1,6,4);
  for(let i=0;i<93;i++){
    const t=i*2.4,d=.95*Math.sqrt(roll()),x=d*Math.cos(t),z=d*Math.sin(t),y=Math.sqrt(1-d*d);
    if(y+.3*x+.12*Math.sin(z*8)<.49)continue;
    const s=size*(.08+roll()*.16);
    const q=face(x,y,z).applyAxisAngle(UP,-a*PI/180).add(p);
    stamp(puff,roll()<.45?0x839b31:0x657d33,pose(...q.toArray()).scale(V(s,s*.52,s)));
  }
}

function japaneseGarden(cx,cz,blade){
  gravelBank(cx,cz);
  for(const stone of stones)mossStone(...stone);
  bankPlants(cx,cz,blade);
}

// Paint small sprays on a single sheet. The maple has long, divided
// fingers and the azaleas have a mass of small glossy oval leaves.
function bankSprays(){
  const roll=figRandom(5613);
  return sheet(1024,1024,c=>{
    function mapleLeaf(x,y,r,angle,col){
      c.save();c.translate(x,y);c.rotate(angle);
      c.fillStyle=col;c.strokeStyle='#681b1569';c.lineWidth=1.5;
      c.beginPath();
      for(let j=-3;j<=3;j++){
        const d=r*(1-.056*j*j),a=j*.61;
        c.save();c.rotate(a);
        c.lineTo(-.044*r,-.14*r);
        for(const s of [-1,1]){
          if(s===1)c.lineTo(0,-d);
          for(let k=0;k<4;k++){
            const t=s<0?.29+k*.16:.77-k*.16;
            c.lineTo(s*d*.155*Math.sin(t*PI),-t*d);
            c.lineTo(s*d*.094*Math.sin(t*PI),-(t+.06)*d);
          }
        }
        c.restore();
      }
      c.lineTo(0,0);c.fill();c.stroke();
      c.strokeStyle='#ffcb6077';c.lineWidth=1.3;
      for(let i=-2;i<=2;i++){
        c.beginPath();c.moveTo(0,0);
        c.lineTo(Math.sin(i*.61)*r*.61,-Math.cos(i*.61)*r*.61);c.stroke();
      }
      c.restore();
    }
    function blossom(x,y,r){
      c.save();c.translate(x,y);c.rotate(roll()*TAU);
      for(let i=0;i<5;i++){
        c.rotate(TAU/5);c.fillStyle=i<2?'#f0e2d5':'#fffdf4';
        c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-r*.64,-r*.55,-r*.64,-r,0,-r);
        c.bezierCurveTo(r*.62,-r,r*.49,-r*.47,0,0);c.fill();
        c.fillStyle='#b5945499';
        if(i===3)for(let k=0;k<10;k++){
          c.beginPath();c.arc((roll()-.5)*r*.43,-(.28+.39*roll())*r,1.56,0,TAU);c.fill();
        }
      }
      c.beginPath();c.arc(0,0,r*.18,0,TAU);c.fillStyle='#dbb958';c.fill();
      c.restore();
    }
    for(let i=0;i<4;i++){
      c.save();c.translate(256+(i%2)*512,256+Math.floor(i/2)*512);
      for(let j=0;j<12;j++){
        const a=j*2.4,r=107+roll()*77,x=Math.cos(a)*r,y=Math.sin(a)*r;
        c.strokeStyle=i<2?'#763724':'#45542a';c.lineWidth=4;
        c.beginPath();c.moveTo(0,0);c.lineTo(x,y);c.stroke();
        for(let k=0;k<8;k++){
          const t=.14+.117*k,u=x*t+roll()*43-21,v=y*t+roll()*43-21;
          if(i<2){
            const palette=i===0?['#a62111','#de3215','#f45416','#eb2d0b']:['#e6410e','#ff741a','#ff9d20','#db2512'];
            mapleLeaf(u,v,32+25*roll(),a+PI/2+roll()*2.2-1.1,palette[Math.floor(4*roll())]);
          }else{
            for(let l=0;l<4;l++){
              const b=a+1.57*l;
              c.fillStyle=['#30572a','#729136','#456934','#254934'][l];
              c.beginPath();c.ellipse(u+26*Math.cos(b),v+26*Math.sin(b),34,15,b,0,TAU);c.fill();
            }
          }
        }
      }
      if(i===2)for(let j=0;j<18;j++){
        const r=164*Math.sqrt(roll());
        blossom(r*Math.cos(j*2.4),r*Math.sin(j*2.4),32+roll()*26);
      }
      c.restore();
    }
  });
}

// Three staggered rows in the original strip, leaving a lane by the water.
// Reuse the open tubes. The joint collars hide the ends of the sections.
function bambooGroves(cx,cz,blade){
  const roll=figRandom(1718);
  const cane=new THREE.CylinderGeometry(.97,1,1,5,1,true);
  const collar=new THREE.CylinderGeometry(1.13,1.25,1,5,1,true);
  const twig=new THREE.CylinderGeometry(.4,1,1,3,1,true);
  function segment(geo,p,q,r,c){
    const dir=q.clone().sub(p),length=dir.length();
    const turn=new THREE.Quaternion().setFromUnitVectors(UP,dir.normalize());
    stamp(geo,c,new THREE.Matrix4().compose(p.clone().lerp(q,.5),turn,V(r,length,r)));
  }
  for(const [start,span] of [[-69.45,8.75],[-27,10.35]]){
    for(let i=0;i<48;i++){
      const row=i%3,a=start+(i+.72*roll())*span/48,r=19.44+row*.18+roll()*.1;
      const h=3+roll()*2.44,w=.029+roll()*.037,lean=.24+roll()*.77;
      const green=[0x658033,0x829838,0xb5b944,0x547833][i%4];
      const root=bankPoint(a,r);
      roundSolid(cx+root.x,cz+root.z,w,h+4,4);
      const joint=t=>bankPoint(a+1.45*Math.sin(i*7)*t*t,r-lean*t*t,h*t);
      const n=Math.ceil(h/.39);
      for(let j=1;j<=n;j++){
        const t=j/n,p=joint(t),q=joint((j-1)/n),d=w*(1-.61*t*t);
        segment(cane,q,p,d,green);
        segment(collar,p.clone().lerp(q,.065),p,d,0xc0bc5e);
        if(t<.27 || (j<n && roll()>.61))continue;
        const b=a+(j%2?1:-1)*(100+roll()*34);
        const tip=p.clone().add(bankPoint(b,.27+roll()*.47,.42*roll()));
        segment(twig,p,tip,.01,0x678234);
        for(let l=0;l<7;l++){
          const c=b+(l%2?1:-1)*roll()*68;
          const base=p.clone().lerp(tip,.24+l*.12);
          const end=base.clone().add(bankPoint(c,.23+roll()*.31,.11-.44*roll()));
          blade(base,end,bankPoint(c+90,.025+roll()*.015,.009),.07,
            [0x416b31,0x65943d,0x839d2f,0x49783b][l%4],.76+roll()*.39);
        }
      }
    }
  }
}

function bankPlants(cx,cz,blade){
  const roll=figRandom(1779995159);
  const points=[],uv=[],colours=[],idx=[],motion=[];
  function spray(p,a,tilt,size,id,light){
    const radial=bankPoint(a,1),side=bankPoint(a+90,1);
    const along=radial.multiplyScalar(Math.cos(tilt)).addScaledVector(UP,Math.sin(tilt));
    const k=points.length/3,phase=roll()*TAU,speed=1.68+roll()*.76;
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
      const q=p.clone().addScaledVector(side,(x-.5)*size).addScaledVector(along,(y-.5)*size);
      q.multiplyScalar(Math.min(1,20.54/q.length()));
      const b=light*(.74+.39*y);
      points.push(q.x,q.y,q.z);uv.push(((id%2)+x)/2,(1-Math.floor(id/2)+y)/2);
      colours.push(b,b,b);motion.push((.35+y)*size*.48,p.x-p.z,phase,speed);
    }
    idx.push(k,k+1,k+2,k,k+2,k+3);
  }
  function twig(p,q,r,t,c=0x5c3626){rod(c,p.toArray(),q.toArray(),r,0,t,6)}
  // Keep the maple and azaleas independent of changes to the bamboo.
  bambooGroves(cx,cz,blade);
  // White azaleas nest in moss at either end of the raked strip.
  const cushion=new THREE.SphereGeometry(1,9,6);
  function mound(p,r,h,c){
    stamp(cushion,c,pose(...p.toArray()).scale(V(r,h,r)));
  }
  for(const [a,r,scale] of [[-47.86,19.21,.85],[-30.61,19.48,1.13]]){
    const foot=bankPoint(a,r,sandHeight);
    for(let i=0;i<7;i++){
      const p=foot.clone().add(bankPoint(i*137,i?.36*scale:0,i?.08+.14*Math.sin(i*a):.4*scale));
      const b=p.clone();b.y=sandHeight;
      mound(b,.31+.06*Math.cos(i),.15,0x697f2f);
      mound(p.clone().addScaledVector(UP,.13),.31,.32,0x395326);
      for(let j=0;j<17;j++){
        const t=j/17;
        const q=p.clone().add(bankPoint(137*j,.35*Math.sqrt(1-t*t),.12+.32*t));
        spray(q,137*j,-1.3+t*1.1,.42+roll()*.23,roll()<.52*scale?2:3,.74+.42*t);
      }
    }
  }
  // An off-centre trunk and several flat, overlapping shelves of colour.
  const base=bankPoint(-54,19.04),trunk=[base,base.clone().add(V(-.2,.53,.14)),
    base.clone().add(V(.08,1.02,.16)),base.clone().add(V(-.24,1.57,.31)),
    base.clone().add(V(-.16,2.1,.36))];
  roundSolid(cx+base.x,cz+base.z,.21,6.15,4);
  for(let i=0;i<4;i++)twig(trunk[i],trunk[i+1],.136-.023*i,.117-.023*i);
  for(let i=0;i<12;i++){
    const t=i/12,a=-25+i*137.5,r=(1.61-.95*t)*(.8+.25*roll());
    const p=trunk[1+Math.floor(t*4)];
    const q=p.clone().add(bankPoint(a,r*.51,.46+roll()*.38));
    const tip=q.clone().add(bankPoint(a+24,r*.49,.02+roll()*.22));
    twig(p,q,.055,.036);twig(q,tip,.04,.019);
    for(let j=0;j<8;j++){
      const b=j*137.5+i*30;
      const start=q.clone().lerp(tip,roll());
      const end=tip.clone().add(bankPoint(b,.24+roll()*.39,roll()*.38-.04));
      end.multiplyScalar(Math.min(1,20.32/end.length()));
      twig(start,end,.015,.006);
      for(let l=0;l<4;l++){
        const v=bankPoint(l*90+b,.16,.23*roll()-.04);
        spray(end.clone().add(v),b+l*68,roll()*1.75-1.18,.54+roll()*.36,
          roll()<.26?1:0,.51+.19*end.y+.17*roll());
      }
    }
  }
  // Low hummocks and sedges soften the transition from lawn to gravel.
  for(const [a,r] of [[-54,19.04],[-51,19.35],[-65,19.43],[-24,19.41],[-28,18.86]]){
    for(let i=0;i<14;i++){
      const p=bankPoint(a+4*roll()-2,r+roll()*.59-.31);
      mound(p,.14+roll()*.28,.08+roll()*.13,i%2?0x6d8927:0x839936);
      for(let j=0;j<9;j++){
        const q=p.clone().add(bankPoint(j*137,.13+.24*roll(),.08+roll()*.27));
        blade(p,q,bankPoint(j*137+90,.024),.16,j%2?0x427846:0x8eab39,.87);
      }
    }
  }
  addCrown('Maple and azaleas',V(cx,4,cz),bankSprays(),points,uv,colours,idx,motion);
}
