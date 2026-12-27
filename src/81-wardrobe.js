// Temporary local wardrobe. Use the same drawing path as live visitors
// without joining, changing the saved swatch or moving a network visitor.
const wardrobeView=new URLSearchParams(location.search).get('avatars')==='1';
function openWardrobe(){
  document.body.dataset.mode='wardrobe';
  const tools=$('wardrobe'), controls=$('wardrobeControls');
  tools.hidden=false;
  const visitor={x:0,y:4,z:0,s:1,tall:1,yaw:0,speed:0,bob:0};
  const solo=[visitor];
  let selected=0,outside=false,suited=false,close=false,turning=false,walking=false,angle=-.26;
  const swatches=WWWAD_SWATCHES.map((colour,i)=>{
    const swatch=document.createElement('button');
    swatch.type='button';
    swatch.style.setProperty('--swatch',colour);
    swatch.setAttribute('aria-label',cast[i].name);
    swatch.onclick=()=>{selected=i;refresh();};
    $('castColours').append(swatch);
    return swatch;
  });
  const shadow=card(shade,0,.014,0,1.31,1.29,0,-PI/2,true);
  const target=V();
  let viewYaw;
  function fit(){
    // Centre the camera on the usable area above the control panel.
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const landscape=w>660 && h<560;
    const right=landscape?controls.getBoundingClientRect().left:w;
    const top=landscape?0:$('wardrobeTop').getBoundingClientRect().bottom;
    const bottom=landscape?h:controls.getBoundingClientRect().top;
    const scale=cast[selected].height;
    const distance=close?1.27:3.3;
    const height=close?(suited?.94:.76):2.22;
    const span=h*Math.max(height/(bottom-top),(close?.81:1.55)/right);
    target.set(visitor.x,visitor.y+(close?1.56*scale:.942),visitor.z);
    camera.position.set(target.x+Math.sin(viewYaw)*distance,target.y+(close?.014:.29),target.z+Math.cos(viewYaw)*distance);
    camera.lookAt(target);
    camera.fov=2*Math.atan(span/(2*distance))*180/PI;
    camera.setViewOffset(w,h,(w-right)/2,(h-top-bottom)/2,w,h);
  }
  function refresh(){
    visitor.colour=WWWAD_SWATCHES[selected];
    swatches.forEach((s,i)=>s.setAttribute('aria-pressed',selected===i));
    $('castLabel').textContent='0'+(selected+1)+'   /   '+cast[selected].name;
    $('castInside').setAttribute('aria-pressed',!outside);
    $('castOutside').setAttribute('aria-pressed',outside);
    $('castSuit').setAttribute('aria-pressed',suited);
    $('castWalk').disabled=REDUCED;
    $('castWalk').setAttribute('aria-pressed',walking);
    $('castTurn').setAttribute('aria-pressed',turning);
    $('castClose').setAttribute('aria-pressed',close);
    if(outside){
      visitor.x=21;visitor.y=0;visitor.z=19.5;viewYaw=-.48;
    }else{
      visitor.x=-1.95;visitor.y=4;visitor.z=20.73;viewYaw=-1.05;
    }
    shadow.visible=suited;
    shadow.position.set(visitor.x,visitor.y+.014,visitor.z);
    fit();
  }
  $('castInside').onclick=()=>{outside=suited=false;refresh();};
  $('castOutside').onclick=()=>{outside=suited=true;refresh();};
  $('castSuit').onclick=()=>{suited=!suited;refresh();};
  $('castClose').onclick=()=>{close=!close;refresh();};
  $('castWalk').onclick=()=>{walking=!walking;refresh();};
  $('castTurn').onclick=()=>{turning=!turning;refresh();};
  $('castFront').onclick=()=>{turning=false;angle=0;refresh();};
  let drag;
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,angle};
    turning=false;
    $('castTurn').setAttribute('aria-pressed',false);
  });
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId) angle=drag.angle+(e.clientX-drag.x)*TAU/Math.min(600,canvas.clientWidth);
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  addEventListener('resize',fit);
  if(window.ResizeObserver){
    const observer=new ResizeObserver(fit);
    observer.observe(canvas);observer.observe(controls);
  }
  refresh();
  animated.push((t,dt)=>{
    if(turning) angle+=dt*TAU/12;
    visitor.yaw=viewYaw+PI+angle;
    const pace=walking ? .8*walkRate/crossingTime : 0;
    visitor.speed+=(pace-visitor.speed)*(1-Math.exp(-dt*5));
    drawVisitors(solo,suited);
  });
}
