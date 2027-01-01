// South Ridge is scenery beyond the passenger station. Positions in
// docs/plan/city.js use the same metres east and south of the crater.
function southRidge(){
  const base=8.5;
  // A single strip round a wing. Let the mipmaps take over as the rows
  // of windows shrink to a pixel. A few flats have their lights on.
  const walls=pigments.clone();
  walls.onBeforeCompile=pigments.onBeforeCompile;
  walls.map=sheet(1024,144,c=>{
    c.fillStyle='#ffefcb';c.fillRect(0,0,1024,144);
    for(let floor=0;floor<5;floor++){
      const y=12+floor*26;
      c.fillStyle='#293745';c.fillRect(0,y,1024,14);
      for(let j=0;j<40;j++){
        const v=Math.sin(57*j+floor*13.7);
        c.fillStyle=v>.73?'#ffd297':v<-.8?'#436076':'#2e465d';
        c.fillRect(j*25.6+1,y+1,23,11);
        c.fillStyle='#fff0cc';c.fillRect(j*25.6,y-1,j%5===0?6:2,16);
      }
    }
  });
  const points=[],indices=[],uv=[],normals=[];
  // Five floors, 48 m by 15 m overall. Bevel the roof into the hull.
  const outline=[];
  for(const s of [1,-1])for(let i=0;i<=6;i++){
    const a=PI*i/6;
    outline.push([16.5*s,s*Math.sin(a),s*Math.cos(a)]);
  }
  for(const [j,[y,r,ny,v]] of [[0,7.5,0,0],[13.8,7.5,0,1],[15,6,.96,1]].entries()){
    for(let i=0;i<=outline.length;i++){
      const [x,nx,nz]=outline[i%outline.length],k=points.length/3,m=outline.length+1;
      points.push(x+r*nx,y,r*nz);
      normals.push(nx*Math.sqrt(1-ny*ny),ny,nz*Math.sqrt(1-ny*ny));
      uv.push((Math.floor(i/7)+i%7*.07)/2,v);
      if(i && j)indices.push(k-m-1,k-m,k,k-m-1,k,k-1);
      if(j===2 && i>1 && i<outline.length)indices.push(k-i,k-1,k);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(points.length).fill(1),3));
  geo.setAttribute('finish',new THREE.Float32BufferAttribute(new Float32Array(points.length/3),1));
  geo.setIndex(indices);
  // Chip an uneven outline into each stone. Keep a little of the
  // light on the facets, but soften the joins with the original normals.
  function fragment(x,y,z,r){
    const piece=new THREE.IcosahedronGeometry(1,r>1.25?1:0);
    const p=piece.attributes.position,n=piece.attributes.normal;
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
      const d=1+.38*ripple(x+2*a+b,z+3*c-b);
      p.setXYZ(i,a*d+.31*b,b*d,c*d);
    }
    const smooth=n.clone();
    piece.computeVertexNormals();
    for(let i=0;i<n.array.length;i++)n.array[i]=.46*n.array[i]+.54*smooth.array[i];
    piece.setIndex(Array.from({length:p.count},(_,i)=>i));
    stamp(piece,0x837f82,pose(x,y-r*.29,z,.2*ripple(z,x),ripple(x,z),.15).scale(V(r,r*.61,r*.59)),3);
  }
  // Two spurs of old crater wall on either side of the station approach.
  // The long fingers running down the faces share the mare's dust and
  // rock colours. Sink the skirts into the existing ground at the edges.
  function spur(cx,cz,side){
    const pos=[],ix=[],col=[],tone=new THREE.Color();
    const east=side>0,cols=east?124:96,rows=east?66:50;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols*2-1, v=j/rows*2-1;
      const x=cx+84*u,z=cz+44*v;
      const grain=ripple(x*.33,z*.33),drift=ripple(x*.092,z*.092);
      const a=u*side+.17*v+.06*drift;
      const b=v+.17*Math.sin(a*7)+.09*drift;
      // The western spur rises sharply by the station, then trails
      // away in a long shoulder towards the open plain.
      const peak=east?
        10*mound((a+.29)/.42)+16*mound((a-.08)/.27)+7*mound((a-.49)/.26):
        9*mound((a+.12)/.19)+16*mound((a-.085)/.31)+6*mound((a-.54)/.31);
      const face=mound(b/.64)*(peak+3*drift+1.3*grain+1.2*Math.cos(39*a+2*b));
      let y=base-3+(face+3)*easeRange(1,.72,Math.max(Math.abs(u),Math.abs(v)));
      tone.set(0xbcb8b4).multiplyScalar(.98+.14*drift+.08*grain);
      if(east){
        // Two shoulders with a shallow cleft between them. The dark
        // beds dip gently across the face and peter out under the dust.
        const crown=mound(b/.46);
        y+=crown*(3.7*mound((a-.16)/.12)-2.9*mound((a-.018)/.082)+1.4*grain);
        // A seam cut by the slope. Its exposed edge breaks into ribs
        // and dwindles to rubble where the scree covers the lower face.
        const chips=ripple(x*1.12,z*.91);
        const cracks=ripple(x*.63+.25*z,z*.22);
        const bed=y-base+.10*(x-cx)+.85*drift+.56*chips;
        const shelf=mound((bed-14.4)/2.1)*mound((a-.02)/.5)
          +mound((bed-9.2)/1.6)*mound((a-.32)/.38);
        // The seam runs back under the dust on the western shoulder.
        const cover=easeRange(-.22,-.07,b)*easeRange(-.08,-.17,a);
        const ledge=shelf*easeRange(-.55,.38,cracks+.48*grain)*(1-cover);
        const scree=mound((b+.48)/.25)*mound(a/.51)*Math.max(0,cracks+chips-.38);
        y+=.58*shelf+ledge*(1.85+.9*chips)+.9*scree;
        tone.multiplyScalar(1-.24*shelf-.45*ledge-.32*scree);
        // Carry the foot of the eastern ledge down to the next rib.
        // Only small chips show through the dust along its lip.
        const toe=mound((x-cx-29)/4.5)*mound((z-cz+29)/4);
        y+=1.4*toe;
        // Follow the outcrops and the debris immediately below them.
        if(b<0 && (ledge>.42 || scree>.14)){
          const scatter=ripple(x*9,z*13);
          const r=(.48+scatter)*(1+.92*ledge)*easeRange(.85,.12,toe);
          if(scatter>.18 && r>.4)fragment(x,y,z,r);
        }
      }else{
        // In the shade the broken lip of one slanting bed shows
        // through. Keep the fragments low on the apron below it.
        const cracks=ripple(x*.52-.19*z,z*.28);
        const lip=mound((y-base-12+9*a+grain)/1.45)*mound((a+.06)/.48);
        const ribs=lip*easeRange(-.23,.54,cracks+.48*grain);
        const apron=mound((b+.51)/.18)*mound((a+.14)/.32);
        y+=.7*lip+1.6*ribs+apron*cracks+.95*mound(b/.48)*cracks;
        tone.multiplyScalar(1-.19*lip-.57*ribs-.11*apron*(1+cracks));
        if(b<-.3 && b>-.72 && apron>.38 && cracks>.16 && y<base+10){
          const scatter=ripple(x*9,z*13);
          if(scatter>.1)fragment(x,y,z,(.58+scatter)*(.65+.55*apron));
        }
      }
      pos.push(x,y,z);
      col.push(tone.r,tone.g,tone.b);
      const k=j*(cols+1)+i;
      if(i&&j)ix.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1);
    }
    const rock=new THREE.BufferGeometry();
    rock.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    rock.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    rock.setIndex(ix);
    rock.computeVertexNormals();
    stamp(rock,ivory,new THREE.Matrix4(),3.4);
  }
  // Keep the two high-detail slopes separate for frustum culling.
  const town=new THREE.Group();
  town.name='South Ridge';
  for(const side of [-1,1]){
    spur(side<0?-132:91,side<0?172:164,side);
    town.add(flush(false));
  }
  // Eight courts round the station and eight beyond each spur.
  // All 96 wings share a single draw call.
  const wings=new THREE.InstancedMesh(geo,walls,24*4);
  town.add(wings);
  let index=0;
  box(0xaba197,-25,base-.65,382,898,1,400,3.4);
  for(const side of [-1,1]){
    let last=[-25,base+6,342];
    for(let i=0;i<4;i++){
      const x=-25+side*(64+i*84+(i?51:0)),z=[342,326,314,298][i];
      const band=[red,gold,teal,red][i];
      const rise=[7,6,9,8][i];
      const y=base+rise+1.8*(1+side*(i%2?1:-1));
      if(i===1){
        // Cross the hollow at the front of the neighbourhood, on
        // piers. The far street would be invisible behind the flats.
        const a=[last[0],base+12,last[2]-84],b=[x,base+12,z-84];
        rod(ivory,a,b,3,0,3,10);
        rod(teal,[a[0],a[1],a[2]-2.75],[b[0],b[1],b[2]-2.75],.72,0,.72,6);
        for(const t of [.34,.5,.66]){
          const px=a[0]+t*(x-a[0]),pz=a[2]+t*(b[2]-a[2]);
          drum(sand,px,a[1],pz,3.24,1.15,3.24,0,0,PI/2,10);
          drum(alloy,px,base+5,pz,1.3,11,1,0,0,0,6);
          box(teal,px,base+9,pz,3.6,1.6,6);
        }
      }else rod(ivory,last,[x,y+6,z],3,0,3,8);
      last=[x,y+6,z];
      // Eight courts in each neighbourhood. Leave room for the
      // nursery between the last two pairs behind the station.
      const end=[2,0,1,1][i];
      const street=j=>z+j*84+(j===2?18:0);
      rod(ivory,[x,y+6-rise,street(-1)],[x,y+6+rise*end,street(end)],2.5,0,2.5,8);
      for(let j=-1;j<=end;j++)local(x,y+j*rise,street(j),0,()=>{
        box(0xa79886,0,-15,0,80,30,80,3.4);
        for(let k=0;k<4;k++)local(0,0,0,k*PI/2,()=>{
          wings.setMatrixAt(index++,frameMatrix.clone().multiply(pose(0,0,27.5,0,0,0)));
          box(band,0,15.2,27.5,32,1,4.6);
        });
        // The shared winter garden rises above its ring of flats.
        drum(ivory,0,5,0,13,10,13,0,0,0,12);
        tank(0x67b7af,0,10,0,13,11,13);
        drum(band,0,20.8,0,3.1,1,2.4,0,0,0,8);
      });
    }
  }
  local(-25,base,342,0,()=>{
    drum(ivory,0,7,0,24,14,24,0,0,0,24);
    drum(red,0,12,0,24.3,2,24.3);
    drum(navy,0,16,0,23.6,4,23.6);
    for(let i=0;i<24;i++)local(0,0,0,i*PI/12,()=>box(ivory,0,16,23.6,.9,4,1));
    tank(ivory,0,18,0,25,6,25);
    drum(teal,0,24,0,8,2,7);
    drum(ivory,0,31,0,.8,13,.4,0,0,0,6);
  });
  town.add(flush(false));
  scene.add(town);
}
