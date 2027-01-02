// The same factory-built flats in all three districts. Share
// geometry and pigments, but let each district be culled separately.
function gardenCourts(){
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

  return (town,count)=>{
    const wings=new THREE.InstancedMesh(geo,walls,count*4);
    town.add(wings);
    let index=0;
    return (x,y,z,band,entrance=0)=>local(x,y,z,0,()=>{
      // Recess the threshold where the station streets meet the plinth.
      if(entrance){
        for(const s of [-1,1])box(0xa79886,0,-15,s*21.6,80,30,36.8,3.4);
        box(0xa79886,entrance*2.5,-15,0,75,30,6.4,3.4);
      }else box(0xa79886,0,-15,0,80,30,80,3.4);
      for(let k=0;k<4;k++)local(0,0,0,k*PI/2,()=>{
        wings.setMatrixAt(index++,frameMatrix.clone().multiply(pose(0,0,27.5,0,0,0)));
        box(band,0,15.2,27.5,32,1,4.6);
      });
      // The shared winter garden rises above its ring of flats.
      drum(ivory,0,5,0,13,10,13,0,0,0,12);
      tank(0x67b7af,0,10,0,13,11,13);
      drum(band,0,20.8,0,3.1,1,2.4,0,0,0,8);
    });
  };
}
