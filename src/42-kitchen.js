// One sheet for the kitchen garden. Each pair of cells is one crop,
// with alternate sprays to break up the pattern along a row.
function kitchenSheet(){
  const roll=figRandom(9827);
  return sheet(1024,1024,c=>{
    function stem(x,y,u,v,w,colour){
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);
      c.lineWidth=w;c.strokeStyle=colour;c.stroke();
    }
    function flower(x,y,r,colour){
      c.save();c.translate(x,y);c.rotate(roll()*TAU);
      for(let j=0;j<5;j++){
        c.rotate(TAU/5);c.fillStyle=colour;c.beginPath();
        c.ellipse(0,-r*.55,r*.4,r*.61,0,0,TAU);c.fill();
      }
      c.fillStyle='#ffae13';c.beginPath();c.arc(0,0,r*.31,0,TAU);c.fill();
      c.restore();
    }
    function leaf(x,y,angle,h,w,kind){
      const palette=[
        ['#519421','#95c63b'],['#355d50','#7b9553'],['#215934','#438535'],
        ['#41732a','#779834'],['#347442','#67a333'],['#307333','#74a83f'],['#427526','#80a338']
      ][kind];
      const tooth=[.116,0,0,.32,.14,0,.035][kind];
      c.save();c.translate(x,y);c.rotate(angle);
      for(const s of [-1,1]){
        c.save();c.scale(s,1);
        c.beginPath();c.moveTo(0,0);
        for(let j=1;j<=28;j++){
          const t=j/28;
          let width=Math.sin(PI*t)**(kind===5?.64:.83);
          if(kind===3)width*=1+.21*Math.sin(t*23);
          if(kind===5)width*=1.44-t;
          if(kind===2)width*=1.22-.55*t;
          const d=w*width*(j%2?1:1-tooth);
          c.lineTo(d,-h*(kind===5?t-.18*Math.sin(TAU*t):t));
        }
        c.closePath();c.fillStyle=palette[s>0?1:0];c.fill();
        c.strokeStyle='#233f2388';c.lineWidth=1.4;c.stroke();
        c.clip();
        for(let i=1;i<7;i++){
          const v=-h*i/8;
          c.beginPath();c.moveTo(0,v);c.quadraticCurveTo(w*.72,v-h*.07,w,v-h*.25);
          c.strokeStyle='#e2ee8480';c.lineWidth=h*.014;c.stroke();
        }
        c.restore();
      }
      stem(0,0,0,-h*.92,h*.021,'#bed672');
      c.restore();
    }
    for(let i=0;i<16;i++){
      const species=i>>1;
      c.save();c.translate(i%4*256+128,Math.floor(i/4)*256+248);
      c.beginPath();c.rect(-125,-245,250,250);c.clip();
      if(species===0){
        // Mint. Opposite pairs on a bent stem, crinkled and toothed.
        for(let j=-1;j<=1;j++){
          const x=j*59,h=j?132+roll()*48:178;
          stem(0,0,x,-h,5,'#507133');
          for(let k=1;k<=5;k++)for(const s of [-1,1]){
            const a=j*.25+s*(.73+.67*roll());
            leaf(x*k/5,-h*k/5,a,64-k*4+10*roll(),18+roll()*9,0);
          }
          leaf(x,-h,j*.32,54,22,0);
          if(i&&j===0)for(let k=0;k<19;k++)flower(x+roll()*16-8,-h-3*k,5,'#e3ceff');
        }
      }else if(species===1){
        // Rosemary. Narrow two-tone needles, paler on the underside.
        for(let j=-2;j<=2;j++){
          const x=j*43,h=220-j*j*18-roll()*34;
          stem(0,0,x,-h,6,'#755534');
          for(let k=2;k<27;k++){
            const t=k/27;
            for(const s of [-1,1]){
              const a=j*.23+s*(.33+.79*roll()),l=25+roll()*22;
              stem(t*x,-h*t,t*x+l*Math.sin(a),-h*t-l*Math.cos(a),4.4,
                ['#193f32','#415e43','#71936d','#abc090'][Math.floor(roll()*4)]);
            }
            if(i%2&&roll()<.12)flower(t*x,-t*h,5+roll()*3,'#ababff');
          }
        }
      }else if(species===2){
        leaf(0,0,.07,228,58,2);
      }else if(species<7){
        const n=[0,0,0,3,2,1,3][species];
        const h=species===5?109:149;
        stem(0,0,0,-h-2,4.2,'#779536');
        for(let j=1;j<=n;j++)for(const s of [-1,1]){
          const size=species===5?111:56+30*j/n;
          leaf(0,-h*(j-.3)/n,s*(1.47-.43*j/n+roll()*.24),size,size*(species===5?.44:.36),species);
        }
        leaf(0,-h,.1*roll(),species===5?127:91,species===5?49:38,species);
      }else{
        // Flowering laterals of the runner bean.
        stem(0,0,0,-200,5,'#7c992f');
        for(let j=1;j<=12;j++){
          const x=(j%2?1:-1)*(57-3*j);
          stem(0,-16*j,x,-16*j+9,3,'#8e952a');
          flower(x,-16*j+9,24-j*.74,i%2?'#ee2f0c':'#db180c');
          flower(x+7,-16*j+4,10,'#ff961a');
        }
      }
      if(i%2&&species>=2&&species<7&&species!==5){
        for(let j=0;j<4;j++)flower(32*Math.sin(j*2.4),-100+24*Math.cos(j*2.4),15,
          species===3?'#ffd21a':species===6?'#e4bcfa':'#ffffe8');
      }
      c.restore();
    }
  });
}

// Bend a spray out from the stem and let the tip follow the breeze.
// Group the two herb borders separately from the trays for culling.
let kitchenMap; // The cuttings in Arrivals share the garden’s mint.
function kitchenLeaves(cx,cz){
  const map=kitchenMap??=kitchenSheet(),roll=figRandom(501);
  return name=>{
    const points=[],uv=[],colours=[],idx=[],motion=[];
    function spray(p,a,tilt,size,id,light=1){
      const k=points.length/3,phase=roll()*TAU,rate=1.75+roll()*.78;
      const along=V(Math.sin(a),0,Math.cos(a)),side=V(Math.cos(a),0,-Math.sin(a));
      const twist=roll()-.5;
      for(const v of [0,.5,1])for(const s of [-1,1]){
        const t=v-.03;
        const q=p.clone().addScaledVector(along,size*t*Math.cos(tilt))
          .addScaledVector(side,s*size*.48);
        q.y+=size*(t*Math.sin(tilt)+s*twist*.31+.39*t*(1-t)*Math.cos(tilt));
        const b=light*(.56+.61*v+s*.07);
        points.push(q.x,q.y,q.z);
        uv.push(((id%4)+.5+.49*s)/4,(3-Math.floor(id/4)+.01+.98*v)/4);
        colours.push(b,b,b);motion.push(size*t*t*1.69,p.x-p.z,phase,rate);
        if(v && s===1){
          const n=k+v*4;
          idx.push(n-2,n-1,n,n-1,n+1,n);
        }
      }
    }
    return {spray,finish:()=>addCrown(name,V(cx,4,cz),map,points,uv,colours,idx,motion)};
  };
}

function herbPlants(cx,cz,batch,out){
  const roll=figRandom(548);
  function bush(spray,p,species,size){
    const count=Math.ceil(size*61);
    for(let i=0;i<count;i++){
      const t=i/count,a=i*2.4+size*6;
      const foot=p.clone().add(out(a,size*.44*t,0));
      const l=size*(.81+.39*roll())*(1-.32*t);
      spray(foot,a,1.4-.81*t+.23*roll(),l,2*species+(roll()<.28?1:0),.74+roll()*.56);
    }
  }
  const banks=batch('Mint and rosemary');
  for(const [j,row] of herbBanks.entries()){
    for(let i=1;i<row.length;i++){
      const [x,z]=row[i-1],[u,v]=row[i];
      for(let k=0;k<=4;k++){
        if(k===0&&i>1)continue;
        const t=k/4,species=+(j===0?i+t>1.46:j===1);
        const p=V(x+(u-x)*t,0,z+(v-z)*t);
        roundSolid(cx+p.x,cz+p.z,.305,4.63,4);
        bush(banks.spray,p,species,(species?.69:.52)+roll()*.16);
        if(!species)bush(banks.spray,p.clone().add(out(roll()*TAU,.36,0)),0,.3);
      }
    }
  }
  banks.finish();
  return bush;
}

// Crops rooted in the existing trays. The picking aisles are 90 cm wide.
// Keep the fruit and the ends of the supports inside the rails.
function kitchenGarden(cx,cz,out){
  const batch=kitchenLeaves(cx,cz);
  const bush=herbPlants(cx,cz,batch,out);
  const {spray,finish}=batch('Kitchen crops');
  const roll=figRandom(3228);
  const sphere=new THREE.SphereGeometry(1,8,6),pip=new THREE.SphereGeometry(1,4,3);
  const cane=new THREE.CylinderGeometry(.76,1,1,5,1,true);
  function stem(p,q,w,c=0x5e7726){
    const d=q.clone().sub(p),l=d.length();
    stamp(cane,c,new THREE.Matrix4().compose(p.clone().lerp(q,.5),
      new THREE.Quaternion().setFromUnitVectors(UP,d.normalize()),V(w,l,w)));
  }
  function fruit(p,c,r,h=r){
    stamp(sphere,c,pose(...p.toArray()).scale(V(r,h,r)));
  }
  // Sections measured down from the stalk. A pepper has rounded
  // shoulders and a blunt tip, the pod is long, flatter and hooked.
  function pod(p,bean){
    const shape=bean?[[0,.004],[.02,.013],[.12,.017],[.23,.013],[.28,.006],[.299,.001]]:
      [[0,.009],[.011,.029],[.03,.034],[.081,.031],[.121,.022],[.137,.01],[.139,.001]];
    const lean=roll()-.5;
    const positions=[],faces=[];
    for(const [j,[y,r]] of shape.entries())for(let i=0;i<8;i++){
      const a=i*PI/4,k=j*8+i,b=j*8+(i+1)%8;
      positions.push(r*Math.cos(a)+y*y*(bean?.82:.61),-y,
        r*Math.sin(a)*(bean?.49:1)+lean*y*.55);
      if(j)faces.push(k-8,b-8,k,k,b-8,b);
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    g.setIndex(faces);g.computeVertexNormals();
    stamp(g,bean?0x67902a:roll()<.14?0xcd2710:0x1d6528,
      pose(...p.toArray(),0,TAU*roll(),0),bean?0:.24);
  }
  function berry(p){
    fruit(p,0xb41937,.022,.028);
    for(let i=0;i<26;i++){
      const t=i/26,y=.025-.054*t,r=.02*Math.sqrt(1-(2*t-1)**2);
      const q=p.clone().add(out(i*2.4,r,y));
      stamp(pip,i%4===0?0xff4553:0xdc1733,pose(...q.toArray()).scale(V(.009,.009,.009)));
    }
  }
  function truss(p,a,crop){
    let last=p;
    const n=crop===3?5:crop===4?4:2;
    for(let j=0;j<n;j++){
      const q=last.clone().add(out(a+.79*Math.sin(j*4),j?.027:.093,-(j?.047:.025)));
      stem(last,q,.004);
      const b=q.clone().add(out(a+(j%2?1:-1)*1.12,crop===3?.058:.032,-.029));
      stem(q,b,.003);
      if(crop===3){
        const r=.063-.005*j;
        fruit(b.clone().addScaledVector(UP,-.74*r),[0xe42f0c,0xfc4914,0xf9880d,0xafbd35][Math.max(0,j-1)],r,r*.87);
        for(let l=0;l<5;l++)stem(b,b.clone().add(out(l*1.257,r*.57,-.006)),.006);
      }else if(crop===4)berry(b.clone().addScaledVector(UP,-.02));
      else pod(b,crop===5);
      last=q;
    }
  }
  for(const [index,x] of foodRows.entries()){
    if(index===1||index===2){
      const h=index===1?2.36:2.79;
      for(const z of [13.61,17.55]){
        stem(V(x,.99,z),V(x,h,z),.026,teal);
        drum(gold,x,h,z,.039,.096,.039,0,0,0,8);
      }
      stem(V(x,h,13.61),V(x,h,17.55),.021,ivory);
      for(const y of [1.32,1.76,2.14])stem(V(x,y,13.61),V(x,y,17.55),.006,sand);
    }
    for(let j=0;j<8;j++){
      const z=13.7+j*.534;
      if(index===0){
        for(const s of [-1,1])bush(spray,V(x+s*.246,1.025,z),+(j>=4),.35+roll()*.13);
        continue;
      }
      const crop=index===3?6:index*2+ +(j>=4);
      const count=crop===2||crop===6?2:1;
      for(let k=0;k<count;k++){
        const dx=count===1?0:k?.23:-.23;
        const foot=V(x+dx,1.023,z);
        const h=[0,0,.62,1.21,1.36,1.77,.42][crop]*(.86+.15*roll());
        const levels=[0,0,9,13,16,19,8][crop];
        if(count===1)stem(foot,V(x,index===1?2.36:2.79,z),.006,0xd1ae62);
        let last=foot;
        for(let l=0;l<levels;l++){
          const t=(l+1)/levels,a=l*2.4+j;
          const p=foot.clone().add(out(crop===5?t*16:a,.05,h*t));
          stem(last,p,.013-.006*t);last=p;
          const d=count===1?.136:.087;
          const q=p.clone().add(out(a,d,.048));
          stem(p,q,.005);
          const len=(count===1?.34:.24)*(.77+.4*roll());
          spray(q,a,roll()*.92-.45,len,2*crop+(roll()<.2?1:0),.78+.38*roll());
          if(crop===3||crop===5)spray(p,a+1.68,.37+.31*Math.sin(l),len,2*crop,.88);
          if(crop===6||crop===2)spray(p,a+1.15,.42,len,2*crop,.89);
          if(crop===5&&l%3===0)spray(q,a+.62,1.03,.245,14+j%2,1.28);
          if(crop!==6 && l>1 && l%4===2){
            const b=(l%8===2?1:-1)*PI/2;
            const bunch=p.clone().add(out(count===1?b:a,.124,.01));
            stem(p,bunch,.005);
            truss(bunch,count===1?b:a,crop);
          }
        }
      }
    }
  }
  finish();flush(false);
}
