// Fixed Earth telescope. The pivot and the centre of the corrector plate
// lie on the same axis as the Earth card in the sky.
const scopeBase=V(-10.05,15,-29.85), objective=V();
let telescope;
function earthTelescope(contact,postAt){
  const orange=0xe46320, bronze=0xba752f, graphite=0x32313b, steel=0xadb3ba;
  const azimuth=Math.atan2(toEarth.x,toEarth.z), tilt=Math.acos(toEarth.y);
  const x=scopeBase.x-towerX,z=scopeBase.z-towerZ;
  postAt(x,z,.365,2.25);
  contact(x,z,1.34,1.34);
  local(x,0,z,azimuth,()=>{
    // Bolted foot, flared pedestal and a slim azimuth scale.
    drum(graphite,0,.033,0,.369,.062,.36,0,0,0,40);
    profile(ivory,[[.06,.36,.36],[.10,.35,.35],[.13,.31,.31],[.161,.214,.214],
      [.23,.156,.156],[.4,.136,.136],[.942,.119,.119],[1.026,.156,.156],
      [1.052,.22,.22],[1.099,.244,.244]],0,36);
    drum(bronze,0,.173,0,.204,.014,.19,1);
    drum(steel,0,1.107,0,.244,.03,.245,1);
    drum(graphite,0,1.14,0,.24,.046);
    drum(orange,0,1.166,0,.238,.012);
    drum(ivory,0,1.204,0,.239,.065,.222);
    for(let i=0;i<60;i++)local(0,0,0,i*TAU/60,()=>{
      box(i%5?bone:gold,0,1.147,.24,.004,i%5?.011:.024,.004);
      if(i%10===0)drum(steel,0,.122,.302,.017,.025,.017,1,0,0,6);
    });

    // Single swept arm. The far side of the optical tube stays open.
    profile(ivory,[[1.229,.198,.176,0,-.013],[1.29,.168,.143,0,-.051],
      [1.38,.108,.107,0,-.122],[1.55,.069,.089,0,-.176],
      [1.85,.064,.125,0,-.195],[1.938,.058,.103,0,-.195],
      [1.991,.048,.048,0,-.195],[2,.001,.001,0,-.195]],0,28);
    function hub(c,x,w,r,f=0){drum(c,x,1.905,0,r,w,r,f,0,PI/2,36);}
    hub(graphite,-.164,.194,.101);
    hub(steel,-.258,.035,.111,1);
    hub(graphite,-.282,.023,.09);
    hub(orange,-.299,.022,.066);
    hub(bronze,-.314,.011,.029,1);

    // Earth nameplate with a small sunlit crescent.
    const plate=sheet(512,144,c=>{
      c.fillStyle='#252c3e';c.fillRect(0,0,512,144);
      c.fillStyle='#f69135';c.beginPath();c.arc(76,72,48,0,TAU);c.fill();
      c.fillStyle='#252c3e';c.beginPath();c.arc(62,57,51,0,TAU);c.fill();
      c.fillStyle='#fff0cc';c.font='bold 80px Arial,sans-serif';c.letterSpacing='8px';
      c.fillText('EARTH',151,101,336);
      c.fillStyle='#dcad72';
      for(const u of [16,496])for(const v of [15,129]){c.beginPath();c.arc(u,v,4,0,TAU);c.fill();}
    });
    local(0,.965,.14,0,()=>{
      panel(bronze,0,0,0,.366,.112,.036,.012,1);
      card(plate,0,0,.019,.35,.098);
    },-.36);

    local(.082,1.905,0,0,()=>{
      const section=(c,lo,hi,r,f=0,top=r)=>drum(c,0,(lo+hi)/2,0,r,hi-lo,top,f,0,0,40);
      section(graphite,-.255,-.188,.15,0,.16);
      section(steel,-.188,-.169,.159,1);
      section(orange,-.169,.177,.152);
      section(ivory,.177,.208,.159);
      section(graphite,.208,.263,.165);
      section(steel,.263,.273,.163,1);
      // Blue coated corrector and the central secondary mirror housing.
      section(0x224d68,.273,.274,.148,1);
      section(graphite,.274,.289,.055);
      section(steel,.289,.293,.039,1);
      hoop(graphite,0,.277,0,.155,.009,PI/2,0,0,40);
      for(const h of [-.141,.148])hoop(bone,0,h,0,.152,.004,PI/2);
      for(let j=0;j<8;j++)local(0,0,0,j*PI/4,()=>{
        for(const h of [-.216,.234])drum(alloy,0,h,.16,.008,.012,.008,1,PI/2,0,8);
      });
      // Rear cell, focus knob and a star diagonal turned towards the windows.
      section(steel,-.305,-.255,.054,1);
      drum(graphite,.096,-.294,.014,.029,.086);
      drum(bronze,.096,-.334,.014,.03,.011,.03,1);
      panel(graphite,0,-.332,0,.098,.099,.104,.018);
      for(const [c,from,to,r] of [[steel,.05,.106,.039],[graphite,.106,.155,.048],
        [bronze,.155,.169,.049],[rubber,.169,.21,.054],[0x27445a,.21,.212,.037]])
        drum(c,0,-.332,(from+to)/2,r,to-from,r,1,PI/2);
      hoop(rubber,0,-.332,.218,.048,.01);
      objective.set(0,.30,0).applyMatrix4(frameMatrix);
    },tilt);
  });
  telescope=flush(false);
  telescope.name='Earth telescope';
}

// A local view through the actual roof. Only borrow the camera for the
// draw, leaving position, facing, voice and presence with the visitor.
const scopeView=$('scopeView'),scopeHint=$('scopeHint');
const scopeDirection=V(),scopeTarget=V(),walkEye=V(),walkRotation=new THREE.Quaternion();
function scopeNear(){
  return walker.mode==='walk' && P.gy===15 && !earthStudy &&
    Math.hypot(P.x-scopeBase.x,P.z-scopeBase.z)<3;
}
function scopeFrame(){
  const near=scopeNear();
  if(!scopeView.hidden && (!near || Math.hypot(P.vx,P.vz)>.35))leaveScope();
  let offer=false;
  if(near && scopeView.hidden){
    scopeDirection.copy(scopeBase).addScaledVector(UP,1.58).sub(camera.position).normalize();
    offer=camera.getWorldDirection(scopeTarget).dot(scopeDirection)>.90;
  }
  if(scopeHint.hidden===offer)scopeHint.hidden=!offer;
}
function enterScope(){
  if(!scopeNear())return;
  scopeHint.hidden=true;
  scopeView.hidden=false;
  document.body.classList.add('atScope');
  scopeView.focus({preventScroll:true});
}
function leaveScope(){
  if(scopeView.hidden)return;
  scopeView.hidden=true;
  document.body.classList.remove('atScope');
  if(document.activeElement===scopeView)canvas.focus({preventScroll:true});
}
function renderThroughScope(settle){
  const zoom=camera.zoom;
  walkEye.copy(camera.position);walkRotation.copy(camera.quaternion);
  camera.position.copy(objective);
  camera.lookAt(scopeTarget.copy(objective).add(toEarth));
  fitEarth();camera.updateProjectionMatrix();
  drawStudy(settle);
  camera.position.copy(walkEye);camera.quaternion.copy(walkRotation);
  camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld();
}
function bindTelescope(){
  scopeView.onclick=leaveScope;
  scopeHint.onclick=enterScope;
  addEventListener('keydown',e=>{
    if(e.code==='Escape')leaveScope();
    if(e.target===canvas && e.code==='KeyE' && !e.repeat && !scopeHint.hidden)enterScope();
  });
  // Leave both halves of a phone's walking controls alone on a drag.
  const ray=new THREE.Raycaster(),tap=new THREE.Vector2();
  let pointer=null;
  canvas.addEventListener('pointerdown',e=>{
    if(e.isPrimary && e.button===0 && scopeNear()){
      pointer=e.pointerId;
      tap.set(e.clientX,e.clientY);
    }
  });
  canvas.addEventListener('pointercancel',()=>{pointer=null});
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId===pointer && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8)pointer=null;
  });
  canvas.addEventListener('pointerup',e=>{
    if(e.pointerId!==pointer)return;
    pointer=null;
    const rect=canvas.getBoundingClientRect();
    tap.set(2*(tap.x-rect.left)/rect.width-1,1-2*(tap.y-rect.top)/rect.height);
    ray.setFromCamera(tap,camera);
    if(ray.intersectObject(telescope,false).length)enterScope();
  });
}
