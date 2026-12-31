// The visitor district sits on a graded floor inside a worn impact bowl.
// Relief is visual. The apron and railway cutting have their own walking surfaces.
const floorRadius=75, crestRadius=89, mareStart=100;
const lunarDust={value:null};
const easeRange=(a,b,x)=>strideEase((x-a)/(b-a));
const mound=x=>Math.exp(-x*x);
function ripple(x,z){
  return .49*Math.sin(x+.73*Math.cos(z*1.72))+.31*Math.cos(1.34*z-.87*x)+.2*Math.sin(2.43*x+1.91*z);
}

// Fine relief is painted once into a sheet. A few craterlets have
// bright rims with rays on one side, others are barely visible.
// Light falls from the SW. The far inside lip catches the light.
function dustSheet(){
  const map=sheet(1024,1024,(c,n)=>{
    c.fillStyle='#808080';c.fillRect(0,0,n,n);
    function fleck(x,y,r,light){
      c.fillStyle=light?'#f0e9dd':'#151424';
      c.beginPath();c.ellipse(x,y,r,r*.75,-.53,0,TAU);c.fill();
    }
    for(let i=0;i<1900;i++){
      const x=n*rand(),y=n*rand(),r=1.1+rand()**7*10;
      c.globalAlpha=.05+rand()*.16;
      fleck(x,y,r*1.4,rand()<.52);
    }
    for(let i=0;i<440;i++){
      const r=1.7+rand()**8*29, age=rand();
      const x=rand()*n,y=rand()*n;
      if(Math.min(x,y,n-x,n-y)<r*1.64)continue;
      c.save();
      c.translate(x,y);c.rotate(-.61);c.scale(1,.83+rand()*.32);
      const g=c.createRadialGradient(0,0,.12*r,0,0,r*1.53);
      for(const [u,t] of [[0,'#262436'],[.46,'#3b3a47'],[.57,'#aaa7a2'],[.68,'#bdbbb2'],[1,'#a4a19a00']])g.addColorStop(u,t);
      c.globalAlpha=.14+.46*age;c.fillStyle=g;c.fillRect(-2*r,-2*r,4*r,4*r);
      for(const side of [-1,1]){
        c.fillStyle=side>0?'#fff9ea':'#08061a';
        c.beginPath();c.arc(0,0,.84*r,side>0?-1.42:PI-1.42,side>0?1.42:PI+1.42);
        c.quadraticCurveTo(side*.1*r,0,.12*side*r,-side*r*.83);c.fill();
        c.beginPath();c.arc(0,0,r*.91,side>0?1.95:-1.19,side>0?4.4:1.04);
        c.strokeStyle=c.fillStyle;c.lineWidth=.14*r;c.stroke();
      }
      for(let j=0;j<r*3;j++){
        const a=rand()*TAU,d=r*(.84+rand()**3*1.6);
        c.globalAlpha=age*rand()*.66;
        fleck(d*Math.sin(a),d*Math.cos(a),.45+rand()**3*r*.065,rand()<.64);
      }
      c.restore();
    }
    for(let i=0;i<23500;i++){
      const x=n*rand(),z=n*rand(),r=.36+rand()**7*1.36;
      c.globalAlpha=rand()*.63;
      fleck(x+r,z-r*.66,r*1.3,false);
      fleck(x,z,r,true);
    }
  });
  map.colorSpace=THREE.NoColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  return map;
}

// Centre angle, half-width, depth of exposure. A few benches of
// fractured rock, with long, quieter stretches of regolith between.
const scars=[[.26,.29,.88],[-.65,.18,.72],[-1.85,.26,.61],[2.98,.33,1],[1.37,.19,.47],[2.16,.14,.56]];
function exposure(a){
  let weight=0;
  for(const [centre,width,strength] of scars)weight+=strength*mound(2*Math.sin((a-centre)*.5)/width);
  return weight;
}
function crestHeight(a){
  const south=easeRange(.77,.96,Math.sin(a));
  const waviness=1.21*Math.sin(5*a-.65)+.76*Math.sin(9*a+.83)+.39*Math.sin(21*a-.4)+.17*Math.cos(54*a);
  const ridge=11.65-4.24*south-2.03*mound(2*Math.sin((a+1.08)*.5)/.25)+waviness*(1-.46*south);
  // A low saddle due north frames the collectors from the lounge.
  const north=2*Math.sin((a+1.66)*.5);
  return ridge+(11.05-ridge)*easeRange(.22,.085,Math.abs(north));
}
function wallHeight(a,r){
  const dx=r*Math.cos(a),dz=r*Math.sin(a);
  const crest=crestHeight(a), top=crestRadius+2.3*Math.sin(a*4)+1.4*Math.cos(a*11);
  const toe=floorRadius+.54*Math.sin(a*8)**2, t=clamp((r-toe)/(top-toe),0,1);
  // A concave foot of fines and a rounded rollover into the ejecta.
  const ledge=exposure(a);
  const bench=ledge*(.91*easeRange(.43,.58,t)-1.12*easeRange(.58,.8,t));
  const shoulder=easeRange(top-2,mareStart,r);
  const rough=.63*ripple(dx*.47,dz*.47)+.32*ripple(dx*1.1,dz*1.1)+.14*ripple(dx*2.7,dz*2.7);
  const fluting=.63*Math.sin(22*a+t*3.1)+.45*Math.cos(36*a-2*t)+.21*Math.sin(a*75+t*6);
  const cutting=(dz<0?1.18:4.2)*easeRange(mareStart,mareStart-4,r)*mound((Math.abs(dz)-88)/4.3)*mound(((dx+25)/6.7)**2);
  return -.03+cutting+(crest*(.27*t+.73*strideEase(t))+bench+fluting*Math.sin(PI*t)+rough*easeRange(0,.37,t))*(1-shoulder)+8.53*shoulder;
}

// Broken five-sided slabs. Unlike a regular polyhedron, each has
// a flat fracture plane and a narrower, tilted, chipped upper face.
function basaltPieces(){
  // Small chips in the apron need only a broken peak and four faces.
  const chip=new THREE.ConeGeometry(1,1.42,4,1,true);
  chip.translate(0,.15,0);
  const pieces=[];
  for(let k=0;k<11;k++){
    const lo=[],hi=[],vertices=[];
    const slope=rand()*.65-.32;
    for(let j=0;j<5;j++){
      const a=TAU*(j+.45*rand())/5,x=Math.sin(a),z=Math.cos(a);
      lo.push([x,-.65,z]);
      hi.push([x*(.58+.37*rand())+.12,.54+rand()*.52+slope*x,z*(.62+.26*rand())]);
    }
    for(let j=0;j<5;j++){
      const i=(j+1)%5;
      vertices.push(...lo[j],...lo[i],...hi[j],...hi[j],...lo[i],...hi[i]);
      if(j>0 && j<4)vertices.push(...hi[0],...hi[j],...hi[i]);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setIndex(Array.from({length:vertices.length/3},(_,i)=>i));
    geo.computeVertexNormals();
    pieces.push(geo);
  }
  return (x,y,z,rx,ry,rz,w,h,d,c)=>{
    const slab=pieces[Math.floor(rand()*pieces.length)];
    // Omit loose rock after drawing it from the random sequence. Keep
    // the rest of the landscape unchanged when extending the paving.
    if(Math.hypot(x-turnX,z-turnZ)<turnRadius+w || freightPaving(x,z,w))return;
    if(Math.abs(x+25)<3.25+w && Math.abs(z)>tunnelMouth && Math.abs(z)<tunnelEnd && y-h<5.13)return;
    stamp(w<.145?chip:slab,c,pose(x,y,z,rx,ry,rz).scale(V(w,h,d)),3);
  };
}

const rimScars=[[43,-6,3.5],[37,25,4.7],[21,-41,4.4],[-4,-45,3.4],
  [-42,15,4],[-32,-31,5.1],[12,44,3.6],[-17,43,3.8]].map(([x,z,r])=>{
  const k=1+(floorRadius-42)/Math.hypot(x,z);
  return [x*k,z*k,r];
});
function imprint(x,z,r){
  let height=0,tone=0;
  for(const [cx,cz,radius] of rimScars){
    const d=Math.hypot(x-cx,z-cz)/radius;
    if(d>1.8)continue;
    const rim=mound((d-.93)/.22),bowl=Math.max(0,1-d*d);
    const relief=easeRange(floorRadius,floorRadius+2,r);
    height+=relief*(.53*rim-1.02*bowl);
    tone+=(.17*rim-.34*bowl)*(.39+.61*relief);
  }
  return {height,tone};
}

function lunarLandscape(){
  seed=196912;
  lunarDust.value=dustSheet();
  const stone=basaltPieces();
  // A skirt of low relief around the level service apron.
  const values=[],colours=[],indices=[];
  const tone=new THREE.Color(),basalt=new THREE.Color(0x85808a);
  function sample(a,r){
    const x=r*Math.cos(a),z=r*Math.sin(a);
    let y=r<=floorRadius?-.03:wallHeight(a,r);
    const impact=imprint(x,z,r);
    y+=impact.height;
    // At the covered way the rock meets the roof. Behind it keep
    // the natural ridge, with headroom over the full length of track.
    if(Math.abs(x+25)<4.2 && Math.abs(z)<tunnelEnd+1){
      // Seat the first row above the opening within the roof slab.
      // Let the slope rise away from it even on the taller north rim.
      y=Math.abs(z)<77.4?-.03:4.95+Math.max(0,y-4.95)*easeRange(78.4,81,Math.abs(z));
    }
    const ledge=exposure(a)*mound((y/crestHeight(a)-.61)/.21);
    const patch=ripple(x*.21,z*.21)+.52*ripple(x*1.34,z*1.34);
    const slope=easeRange(floorRadius,floorRadius+3,r)*(1-easeRange(crestRadius,mareStart-2,r));
    tone.set(0xbab4ae).lerp(basalt,ledge*slope);
    tone.multiplyScalar((.89+impact.tone+.15*patch+(.06+.13*slope)*(rand()-.5))*(1-.26*mound((r-floorRadius-.6)/1.32)));
    values.push(x,y,z);
    colours.push(tone.r,tone.g,tone.b);
  }
  const rings=[];
  for(let r=floorRadius;r<=crestRadius;r+=.5)rings.push(r);
  rings.push(90.5,92,94,96,98,mareStart);
  const segments=384;
  for(let j=0;j<rings.length;j++)for(let i=0;i<segments;i++){
    const r=rings[j], k=j*segments+i,l=j*segments+(i+1)%segments;
    sample(TAU*i/segments,r);
    if(j)indices.push(k-segments,l-segments,k,l-segments,l,k);
  }
  // Open the steep step between floor and roof inside the lining.
  // Keep the index slots so the eight sectors still start on a spoke.
  for(let i=0;i<indices.length;i+=3){
    const k=3*indices[i];
    if(Math.abs(values[k]+25)>4.2 || Math.abs(Math.abs(values[k+2])-77.4)>1.5)continue;
    const tri=[k,3*indices[i+1],3*indices[i+2]];
    if(tri.every(j=>Math.abs(values[j]+25)<3.22) &&
       tri.some(j=>values[j+1]<0) && tri.some(j=>values[j+1]>4.6))
      indices[i+1]=indices[i+2]=indices[i];
  }
  lunarMesh(values,colours,indices,true,segments);
  const pits=gradedFloor(segments,stone);
  // Interpolate on the same triangles that are drawn. Small chips
  // would otherwise hang in mid-air at the edges of a steep ledge.
  function faceY(a,r){
    const u=((a/TAU+1)%1)*segments,lo=Math.floor(u),hi=(lo+1)%segments;
    const j=rings.findIndex(v=>v>=r), w=(r-rings[j-1])/(rings[j]-rings[j-1]), f=u-lo;
    const y=(row,i)=>values[(row*segments+i)*3+1];
    if(f+w<=1)return y(j-1,lo)*(1-f-w)+y(j-1,hi)*f+y(j,lo)*w;
    return y(j,hi)*(f+w-1)+y(j-1,hi)*(1-w)+y(j,lo)*(1-f);
  }
  // The larger rocks are rooted in the face. Follow individual
  // fractures laterally, then scatter smaller fragments downslope.
  const dark=[0x645e66,0x776e70,0x595665,0x898186,0x716e73];
  function fragment(a,r,s,slab=false){
    const x=r*Math.cos(a),z=r*Math.sin(a),y=faceY(a,r);
    const c=dark[Math.floor(rand()*dark.length)];
    stone(x,y-s*.12,z,slab?-.1:-.42*rand(),PI/2-a+(rand()-.5)*(slab?.42:2.9),rand()*.52-.26,
      s*(slab?1.75:1),s*(slab?.52:.4+rand()*.59),s*(slab?.86:.72),c);
  }
  for(const [mid,span,strength] of scars){
    for(let j=0;j<5;j++){
      const a=mid+span*(rand()*2-1),r=floorRadius+2.6+rand()*6.2;
      for(let k=-4;k<=4;k++){
        if(rand()<.18)continue;
        fragment(a+k*.014,r+Math.cos(k*.8)*.39,.31+rand()*.83*strength,true);
      }
      for(let k=0;k<53;k++){
        fragment(a+(rand()-.5)*.24,floorRadius+.22+rand()*(r-floorRadius+.4),.065+rand()**3*.62*strength);
      }
    }
    flush().name='Rim fragments';
  }
  for(let i=0;i<2000;i++){
    const a=TAU*rand(),r=(floorRadius-.02)*Math.sqrt(rand()),x=r*Math.cos(a),z=r*Math.sin(a);
    if(byCrossing(x,z)||onServiceRoad(x,z)||Math.abs(x+25)<3||Math.abs(x+15)<3.35&&z<1&&z>-18)continue;
    const size=.033+rand()**5*(.091+.18*easeRange(floorRadius-8,floorRadius,r));
    if(pits.some(([cx,cz,s])=>(cx-x)**2+(cz-z)**2<s*s))continue;
    stone(x,-.027,z,rand()*.3,a+rand(),rand()-.5,size,size*(.32+.54*rand()),.74*size,
      [0x887f80,0x9c9090,0x726e76,0xb4ada7][i%4]);
  }
  flush();
  highlands(segments);
}

// Keep a single set of normals across the seams. Each sector has
// separate indices and bounds so the phone can skip the other side
// of the crater. Only the flat apron needs to be drawn as a whole.
function lunarMesh(values,colours,indices,casts,segments=0,name='Graded floor'){
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(values,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  geo.setAttribute('finish',new THREE.Float32BufferAttribute(new Float32Array(values.length/3).fill(3.4),1));
  geo.setIndex(indices);geo.computeVertexNormals();
  const sectors=segments?8:1;
  for(let i=0;i<sectors;i++){
    const part=new THREE.BufferGeometry();
    for(const [key,attr] of Object.entries(geo.attributes))part.setAttribute(key,attr);
    if(segments){
      const ix=[],width=segments*6/sectors;
      for(let j=i*width;j<indices.length;j+=segments*6)ix.push(...indices.slice(j,j+width));
      part.setIndex(ix);
    }else part.setIndex(geo.index);
    const bounds=new THREE.Box3(),v=V();
    for(const k of part.index.array)bounds.expandByPoint(v.fromBufferAttribute(part.attributes.position,k));
    part.boundingSphere=bounds.getBoundingSphere(new THREE.Sphere());
    const mesh=new THREE.Mesh(part,pigments);
    mesh.castShadow=mesh.receiveShadow=casts;
    mesh.name=segments?(casts?'Inner wall ':'Mare beyond rim ')+i:name;
    scene.add(mesh);
  }
}

// Earcut joins the holes with some very thin triangles up to 130 m
// long. They flicker as they cross the near plane. Flip shared edges
// to improve the smallest angles, preserving every rim and opening.
function settleApron(ix,pos){
  const stride=pos.length/3, edges=new Map();
  const next=i=>i%3===2?i-2:i+1;
  const x=i=>pos[3*i],z=i=>pos[3*i+2];
  const area=(a,b,c)=>(z(b)-z(a))*(x(c)-x(a))-(x(b)-x(a))*(z(c)-z(a));
  const dot=(a,b,c)=>(x(a)-x(c))*(x(b)-x(c))+(z(a)-z(c))*(z(b)-z(c));
  for(let pass=0;pass<32;pass++){
    let changed=false;
    edges.clear();
    for(let i=0;i<ix.length;i++){
      const a=ix[i],b=ix[next(i)],j=edges.get(b*stride+a);
      if(j===undefined){edges.set(a*stride+b,i);continue;}
      const c=ix[next(next(i))],d=ix[next(next(j))];
      if(area(c,d,b)<=0 || area(d,c,a)<=0)continue;
      // The opposite angles must sum to more than a half turn.
      if(dot(a,b,c)*area(b,a,d)+dot(b,a,d)*area(a,b,c)>=-1e-8)continue;
      edges.delete(a*stride+b);edges.delete(b*stride+a);
      edges.delete(c*stride+a);edges.delete(d*stride+b);
      ix[i]=d;ix[j]=c;
      changed=true;
    }
    if(!changed)break;
  }
}

function byCrossing(x,z,margin=.36){
  return Math.abs(x+25)<14+margin && Math.abs(z-crossingZ)<2+margin;
}
// Cut shallow, partly filled impacts into the flat ground. Reuse the
// vertices around each opening for the transition into its bowl.
function gradedFloor(n,stone){
  const keep=seed;
  seed=121969;
  const dents=[[36,15,1.8],[31,14,.6],[33,-6,1.2],[-32,-13,2.1],[-5,35,1.6],[18,-16,1.4],
    [38,42,5.6],[32,53,1.72],[-53,-8,4.7],[-44,28,2.9],[-3,62,3],[-10,65,1.1],
    [52,-43,2.4],[47,-45,1.05],[5,-56,2.2]];
  for(let i=0;i<236;i++){
    const a=rand()*TAU,r=floorRadius*Math.sqrt(rand()),x=r*Math.cos(a),z=r*Math.sin(a);
    const size=.21+rand()**3*1.35;
    if(r+size*1.55>floorRadius-.2 || byCrossing(x,z,1.6*size) || Math.abs(x+25)<5 || Math.abs(x+15)<5 && z<4 && z>-19)continue;
    if(r<27 || Math.abs(x-25)<5 && z>0 && z<26)continue;
    if([0,1,2,3,4,5,6,7].some(j=>onServiceRoad(x+size*1.55*Math.cos(j*PI/4),z+size*1.55*Math.sin(j*PI/4))))continue;
    if(dents.some(([cx,cz,s])=>Math.hypot(x-cx,z-cz)<(s+size)*1.6))continue;
    dents.push([x,z,size]);
  }
  const pos=[],col=[],ix=[],holes=[],tone=new THREE.Color();
  function point(x,y,z,shade=1){
    tone.set(0xbab4ae).multiplyScalar(shade*(.88+.12*ripple(x*.21,z*.21)));
    pos.push(x,y,z);col.push(tone.r,tone.g,tone.b);
    return new THREE.Vector2(x,z);
  }
  const border=Array.from({length:n},(_,i)=>point(floorRadius*Math.cos(i*TAU/n),-.03,floorRadius*Math.sin(i*TAU/n),.79));
  for(const [x,z,r] of dents){
    const count=r>2?28:r>1?16:10;
    holes.push(Array.from({length:count},(_,i)=>{
      const a=i*TAU/count;
      return point(x+r*1.54*Math.cos(a),-.03,z+r*1.54*Math.sin(a));
    }));
  }
  // Last hole is rectangular, with its own floor in railwayCrossing().
  holes.push([[-39,-1.8],[-11,-1.8],[-11,1.8],[-39,1.8]].map(([x,z])=>point(x,-.03,crossingZ+z)));
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(border,holes))ix.push(a,c,b);
  settleApron(ix,pos);
  let edge=n;
  for(const [j,[x,z,r]] of dents.entries()){
    // Grade any old impact under the turning circle flat. Keep its
    // vertices and random draws so other craters retain their shapes.
    const paved=Math.hypot(x-turnX,z-turnZ)<turnRadius+1.55*r || freightPaving(x,z,1.55*r);
    const loop=holes[j],m=loop.length,depth=(paved?0:Math.min(.09,.16*r))*(.6+.4*rand());
    let last=edge;
    const skew=.86+.26*rand();
    for(const [width,height,shade] of [[1.14,.19,1],[.96,.56,1.32],[.73,-.28,.68],[.43,-.86,.55]]){
      const k=pos.length/3;
      for(let i=0;i<m;i++){
        const a=i*TAU/m, radius=r*width*(1+.09*ripple(i*.5,j));
        point(x+radius*Math.cos(a),-.03+depth*height*(.84+.32*rand()),z+skew*radius*Math.sin(a),shade);
        const b=(i+1)%m;
        ix.push(last+i,k+i,last+b,k+i,k+b,last+b);
      }
      last=k;
    }
    const centre=pos.length/3;
    point(x,-.03-depth,z,.56);
    for(let i=0;i<m;i++)ix.push(last+i,centre,last+(i+1)%m);
    edge+=m;
    for(let i=0;i<8*r;i++){
      const a=rand()*TAU,d=r*(1.07+rand()*.45),s=.022+.085*rand()**3;
      stone(x+d*Math.cos(a),-.022,z+d*Math.sin(a),0,a,rand()*.5,s,s*.71,s*.76,0x897d7b);
    }
  }
  flush();
  lunarMesh(pos,col,ix,true);
  seed=keep;
  return dents;
}
