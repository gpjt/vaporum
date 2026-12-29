// The three concourse windows face north. Draw from the aisle looking
// in, with x increasing to the right and the glass at z = 0.
function printedFaces(height){
  // Keep the whole display in one draw. Each face picks out a piece of
  // the same printed sheet, even the two halves of the instructions.
  const positions=[],indices=[],uv=[];
  function label(x,y,z,w,h,top,rows,rx=0,left=0,right=1){
    const m=frameMatrix.clone().multiply(pose(x,y,z,rx,0,0));
    const i=positions.length/3;
    for(const dy of [-1,1])for(const dx of [-1,1]){
      const p=V(dx*w/2,dy*h/2,0).applyMatrix4(m);
      positions.push(p.x,p.y,p.z);
      uv.push(dx<0?left+.003:right-.003,1-(top+(dy<0?rows-2:2))/height);
    }
    indices.push(i,i+1,i+2,i+1,i+3,i+2);
  }
  function finish(name,map){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    const m=new THREE.MeshBasicMaterial({map});
    const print=new THREE.Mesh(geo,m);
    print.name=name;scene.add(print);
    return m;
  }
  return {label,finish};
}

function shopSign(name,background,mark){
  const header=sheet(1280,236,c=>{
    c.fillStyle=background;c.fillRect(0,0,1280,236);
    c.save();c.translate(0,20);mark(c);c.restore();
    c.font='italic 900 184px sans-serif';c.fillStyle='#fff3c9';
    c.fillText(name,274,170,978);
    const start=322+c.measureText(name).width;
    if(start<1130)for(let j=0;j<3;j++){
      c.fillStyle=['#ffd250','#ff9127','#ec5525'][j];
      c.fillRect(start,73+j*34,1280-start,26);
    }
  });
  panel(ink,0,2.955,-.03,3.99,.84,.22,.11);
  panel(sand,0,2.955,.084,3.94,.79,.05,.083,1);
  card(header,0,2.955,.115,3.83,.705);
  const blade=sheet(256,224,c=>{
    c.fillStyle=background;c.fillRect(0,0,256,224);c.translate(0,15);mark(c);
  });
  local(-1.85,2.955,.53,PI/2,()=>{
    panel(ink,0,0,0,.883,.78,.128,.09);
    panel(gold,0,0,0,.853,.74,.145,.081);
    for(const s of [-1,1])card(blade,0,0,s*.076,.79,.69,s>0?0:PI);
  });
}

function kiosk(colour,trim){
  box(ivory,0,1.58,-1.96,3.99,3.16,1.34);
  box(ink,0,1.59,-1.26,3.87,2.96,.14);
  for(const s of [-1,1]){
    box(ivory,s*1.93,1.6,-.71,.14,3.2,1.38);
    box(trim,s*1.84,1.6,-.61,.045,2.36,1.17);
  }
  box(colour,0,.487,-.644,3.79,.815,1.201);
  box(navy,0,.09,-.65,3.89,.18,1.13);
  box(ivory,0,2.823,-.69,3.86,.79,1.28);
  frameOpening(0,1.662,-.047,3.91,1.837,.093,.198,.115,colour);
  frameOpening(0,1.662,-.041,3.76,1.686,.022,.13,.115,sand,1);
  box(0xffedb5,0,2.406,-.65,3.53,.036,.78,2);
  box(trim,0,.917,-.581,3.68,.083,1.229);
  box(bone,0,.966,-.575,3.68,.024,1.226);
}
