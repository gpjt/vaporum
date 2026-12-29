// Paint the three box lids, end labels and the folding assembly sheet.
// Run after npm run build. The only models used are Vaporum's own.
const {site,launch,serve}=require('wwwad-core/test/tools/browser.cjs');
const {writeFileSync}=require('node:fs');
(async()=>{
  const base=site(),browser=await launch();
  try{
    const page=await browser.newPage();
    await serve(page,base,{noStatic:true});
    await page.addInitScript(flag=>window[flag]={manual:true,server:null},base.flag);
    await page.goto(base.origin);
    await page.waitForFunction(()=>window.__ready);
    const url=await page.evaluate(paintKits);
    const bytes=Buffer.from(url.split(',')[1],'base64');
    writeFileSync('static/pictures/kits.webp',bytes);
    console.log(bytes.length,'bytes');
  }finally{await browser.close()}
})();

function paintKits(){
  const {THREE:T,scene}=__dbg;
  const w=768,h=432,band=112;
  const page=document.createElement('canvas');
  page.width=w;page.height=3*(h+band)+h;
  const c=page.getContext('2d',{willReadFrequently:true});
  const pi=Math.PI;
  let seed=79;
  function roll(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
  function rect(col,x,y,b,d){c.fillStyle=col;c.fillRect(x,y,b,d)}
  function oval(col,x,y,r,s=r){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,s,0,0,2*pi);c.fill();
  }
  function label(col,str,x,y,size,limit,style='bold',face='sans-serif'){
    c.fillStyle=col;c.font=style+' '+size+'px '+face;c.fillText(str,x,y,limit);
  }
  function glow(x,y,r,col){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');oval(g,x,y,r);
  }
  // Light the same mouldings from the side for the box painting.
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  renderer.setSize(2*w,2*h);
  const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:14,specular:0x5b4a32});
  function machine(i,diagram=false){
    const subject=scene.getObjectByName(['Ferry hull','Harvester 1','Gas tanker'][i]);
    const art=new T.Scene(),group=new T.Group();
    group.add(new T.Mesh(subject.geometry,paint));
    for(const child of subject.children)if(child.isInstancedMesh){
      const wheels=child.clone();wheels.material=paint;group.add(wheels);
    }
    const key=new T.DirectionalLight(0xffedbe,4.2),rim=new T.DirectionalLight(0xffa455,3.8);
    key.position.set(6,5,1);rim.position.set(-4,1,-6);
    art.add(group,key,rim,new T.HemisphereLight(0xb9c3ff,0xd78f7c,1.04));
    const camera=new T.PerspectiveCamera(33,w/h,.1,220);
    camera.position.fromArray([[14,2,34],[41,10,24],[15,5,9]][i]);
    camera.lookAt(0,[7.1,7.3,3][i],0);
    camera.rotateZ(diagram?0:[.37,.085,-.055][i]);
    renderer.render(art,camera);
    const el=document.createElement('canvas');el.width=w;el.height=h;
    const brush=el.getContext('2d');
    brush.imageSmoothingQuality='high';
    brush.drawImage(renderer.domElement,0,0,w,h);
    return el;
  }
  const cream='#fff3ce',ink='#192339',ruby='#d33718';
  const names=['Lunar Ferry','Helium-3 Harvester','Gas Tanker'];
  const scales=[24,48,24],colours=['#b63421','#e79411','#008787'];
  function brand(x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);c.transform(1,0,-.22,1,0,0);
    rect(cream,-4,-4,184,62);rect(ruby,0,0,176,54);
    label(cream,'APOGEE',5,42,45,165,'900');
    c.restore();
  }
  for(let i=0;i<3;i++){
    c.save();c.translate(0,i*h);c.beginPath();c.rect(0,0,w,h);c.clip();
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,['#070e26','#1f1933','#130e2f'][i]);
    g.addColorStop(.7,['#2463a0','#903b34','#096892'][i]);
    g.addColorStop(.88,'#f8ae55');rect(g,0,0,w,h);
    for(let n=0;n<330;n++)oval('#fffde5ae',w*roll(),roll()*300,.22+roll()**5);
    // Airbrushed planets and a low raking light behind the ridge.
    if(i===0){
      glow(658,149,150,'#83deff66');oval('#ceedff',658,149,87);
      c.save();c.beginPath();c.arc(658,149,85,0,2*pi);c.clip();
      rect('#388cbc',560,55,200,190);c.translate(658,149);c.rotate(-.43);
      for(let j=0;j<320;j++){
        const x=roll()*166-83,y=roll()*168-84;
        oval('#fffae76a',x,y+8*Math.sin(.06*x),roll()*21,roll()*3);
      }
      oval('#0a2242dd',-32,15,99,94);c.restore();
    }
    const xSun=[152,655,163][i],ySun=[327,183,187][i];
    glow(xSun,ySun,235,'#ff9944ef');glow(xSun,ySun,102,'#ffdc62');
    oval('#fffccf',xSun,ySun,25);
    for(let layer=0;layer<4;layer++){
      const colour=['#f7b976','#bb6751','#764451','#3d3451'][layer];
      let y=0;
      for(let x=0;x<w;x++){
        y=y*.95+3*(roll()-.5);
        const ridge=(i?184:294)+layer*38+y+22*Math.sin(x*.021+layer*7)+16*Math.cos(.045*x+layer*4);
        rect(colour,x,ridge,1.3,h);
        rect('#ffefb266',x,ridge,1.3,roll()*4);
      }
    }
    if(i){
      rect(i===1?'#a56444':'#94737a',0,296,w,154);
      for(let n=0;n<1700;n++)rect(n%3?'#ffc47850':'#38253466',w*roll(),296+roll()*124,roll()*29,roll()*3);
      oval('#27152adb',379,347,328,46);
    }
    c.save();c.translate([19,0,-15][i],i?15:-8);
    const model=machine(i);
    c.shadowColor='#210e31';c.shadowBlur=3;c.shadowOffsetX=-2;c.shadowOffsetY=3;
    c.drawImage(model,0,0);c.restore();
    c.globalCompositeOperation='screen';
    if(!i){
      c.save();c.translate(374,344);c.rotate(.37);
      for(let j=0;j<280;j++){
        const x=roll()*48-24;
        rect('#89eaff19',x,roll()*8,2,roll()*168);
      }
      glow(0,4,103,'#ff9b43');glow(0,0,55,'#fffebe');c.restore();
    }else{
      for(let j=0;j<75;j++)glow(515+roll()*250,305+roll()*50,12+roll()*85,'#ffb7631f');
    }
    c.restore();
    c.save();c.translate(0,i*h);
    brand(20,18,.91);
    c.shadowColor=ink;c.shadowBlur=4;c.shadowOffsetY=2;
    label(cream,names[i].toUpperCase(),i===1?204:18,i===1?56:114,42,i===1?501:310,'italic 900');
    c.shadowBlur=0;c.shadowOffsetY=0;
    rect(cream,0,393,w,39);rect(colours[i],0,393,197,39);
    label(i===1?ink:cream,'LUNAR SERIES',16,421,23,163);
    label(ink,'1:'+scales[i]+'   •   PRECISION SCALE MODEL',216,421,22,423);
    label(ink,'Nº 0'+(i+1),673,421,23,86);
    c.restore();
    c.save();c.translate(0,3*h+i*band);
    rect(cream,0,0,w,band);rect(colours[i],0,0,8,band);
    brand(29,30,.87);
    label(ink,names[i],200,68,46,412,'italic 900');
    rect(colours[i],637,0,131,band);
    label(i===1?ink:cream,'1:'+scales[i],653,55,42,100);
    label(i===1?ink:cream,'KIT   0'+(i+1),657,91,23,92);
    c.restore();
  }
  // Blue assembly ink on old ivory stock, folded down the middle.
  c.translate(0,3*(h+band));rect(cream,0,0,w,h);
  label(ink,'01   LUNAR FERRY',24,45,32,325);
  label(ink,'SECTION A    /    CABIN',410,45,27,323);
  rect(ink,23,61,721,3);
  const portrait=machine(0,true);
  c.save();c.filter='grayscale(1) contrast(1.6)';c.globalAlpha=.74;
  c.drawImage(portrait,-74,60,520,292);c.restore();
  c.strokeStyle=ink;c.lineWidth=3;
  for(let i=0;i<4;i++){
    const y=114+i*62;
    c.strokeRect(442,y,55,27);c.strokeRect(517,y,55,27);
    c.beginPath();c.ellipse(655,y+13,42,13,0,0,pi*2);c.stroke();
    c.setLineDash([6,8]);c.beginPath();c.moveTo(655,y+25);c.lineTo(655,y+60);c.stroke();c.setLineDash([]);
    label(ink,'A'+(i+1),443,y-7,18,42);
    for(let x=24;x<744;x+=384)rect(ink,x,355+i*14,301+roll()*49,4);
  }
  const paper=c.getImageData(0,0,w,page.height);
  for(let n=0;n<paper.data.length;n+=4){
    const noise=(roll()+roll()-1)*9;
    for(let j=0;j<3;j++)paper.data[n+j]+=noise;
  }
  c.putImageData(paper,0,0);
  return page.toDataURL('image/webp',.83);
}
