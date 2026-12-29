// The letter two friends are looking at in the Arrivals conversation.
// Leave the stamped envelope on the table even if the picture never arrives.
function lunarLetter(){
  const envelope=sheet(640,448,(c,w,h)=>{
    c.fillStyle='#fffae6';c.fillRect(0,0,w,h);
    for(let i=-504;i<w;i+=36){
      c.fillStyle=i%72?'#ca3428':'#224d86';
      c.fill(new Path2D('M'+i+' 0h24l448 448h-24Z'));
    }
    c.fillStyle='#c2dfeb';c.fillRect(13,13,w-26,h-26);
    c.fillStyle='#21477d';c.fillRect(41,40,208,65);
    c.fillStyle='#fff9de';c.font='bold 27px sans-serif';c.fillText('LUNAR MAIL',55,82);
    c.fillStyle='#314975';c.font='italic 35px cursive';
    c.fillText('Vaporum Base',213,246);c.fillText('Mare Vaporum',201,303);
    c.fillText('Moon',220,365);
    // A small blue Earth over the gold lunar mountains, under the cancellation.
    c.fillStyle='#fff9de';c.fillRect(484,32,118,124);
    c.fillStyle='#173561';c.fillRect(490,38,106,112);
    c.fillStyle='#58bcda';c.beginPath();c.arc(558,77,26,0,TAU);c.fill();
    c.fillStyle='#ffa42b';c.fill(new Path2D('M490 115l36 -20 36 28 34 -15V150H490Z'));
    c.strokeStyle=c.fillStyle='#332634cc';c.lineWidth=4;
    for(const r of [62,54]){c.beginPath();c.arc(429,109,r,0,TAU);c.stroke()}
    c.font='bold 22px monospace';c.fillText('EARTH',395,116);
    for(let i=0;i<4;i++)c.stroke(new Path2D('M487 '+(88+i*14)+'q20 -14 40 0t40 0t40 0'));
  });
  box(0x9b927a,.032,.7805,-.069,.314,.002,.22,0,0,.13);
  card(envelope,.03,.782,-.072,.314,.22,.13,-PI/2).name='Lunar mail';

  // Two folds divide the page into quarters. Keep the centre ridge and
  // curled corners in the mesh, with a little shade on the far facets.
  local(0,.786,.14,-.055,()=>{
    const contact=sheet(300,210,c=>{
      c.fillStyle=c.shadowColor='#572710';
      c.shadowBlur=6;c.fillRect(15,15,270,180);
    });
    const shadow=card(contact,.003,-.002,.005,.60,.42,0,-PI/2,true);
    shadow.material.opacity=.29;
    shadow.visible=false;
    const page=new THREE.PlaneGeometry(.54,.36,12,8),p=page.attributes.position;
    const shade=[];
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)/.27,v=p.getY(i)/.18;
      const curl=Math.pow(Math.abs(u*v),6);
      // Bring the two vertices either side of each crease close to it.
      if(Math.abs(u)<.2)p.setX(i,.004*Math.sign(u));
      if(Math.abs(v)<.3)p.setY(i,.004*Math.sign(v));
      p.setZ(i,.009*(1-Math.abs(u))+.006*Math.abs(v)+.012*curl);
      const light=(v>0?.99:v<0?.93:.62)*(u>0?.93:u<0?1:1.28)+.08*curl;
      shade.push(light,light,light);
      page.attributes.uv.setXY(i,.5+p.getX(i)/.54,.5+p.getY(i)/.36);
    }
    page.setAttribute('color',new THREE.Float32BufferAttribute(shade,3));
    const letter=new THREE.Mesh(page,new THREE.MeshBasicMaterial({vertexColors:true}));
    letter.name='How to become an astronaut';
    letter.applyMatrix4(frameMatrix.clone().multiply(pose(0,0,0,-PI/2,0,0)));
    letter.visible=false;
    scene.add(letter);
    picture('jump-jet.webp').then(map=>{
      map.anisotropy=4;letter.material.map=map;letter.visible=shadow.visible=true;
    },()=>{});
  });
}
