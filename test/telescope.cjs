// Run after a build. Exercise the instrument through the canvas, including
// the touch controls that share it. The scene clock is stepped by view().
const assert=require('node:assert/strict');
const {site,launch,serve}=require('wwwad-core/test/tools/browser.cjs');

async function visit(browser,touch){
  const scene=site(), kind=touch?'phone':'desktop';
  const width=touch?390:980, height=touch?810:640;
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await serve(page,scene);
  await page.addInitScript(flag=>window[flag]={manual:true,server:null,survey:'telescope'},scene.flag);
  await page.goto(scene.origin+'index.html');
  await page.waitForFunction(()=>window.__ready);
  const draw=()=>page.evaluate(()=>{
    const {P}=__dbg;
    __dbg.view({walk:[P.x,P.z],yaw:P.yaw*180/Math.PI,pitch:P.pitch*180/Math.PI});
    return [P.x,P.gy,P.z,P.yaw,P.pitch].map(n=>n.toFixed(5));
  });
  const button=page.locator('#scopeView');
  const tap=(x,y)=>touch?page.touchscreen.tap(x,y):page.mouse.click(x,y);
  const shot=name=>page.screenshot({path:'shots/telescope-'+kind+'-'+name+'.jpg',quality:92});
  const before=await draw();
  await shot('approach');
  // Aim for the tube rather than the prompt.
  const [x,y]=await page.evaluate(()=>{
    const p=new __dbg.THREE.Vector3(-9.97,16.91,-29.82).project(__dbg.camera);
    return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2];
  });
  await tap(x,y);
  assert(await button.isVisible(),kind+' telescope did not open');
  assert.deepEqual(await draw(),before);
  await shot('earth');
  if(touch)await tap(width/2,height/2);
  else await page.keyboard.press('Escape');
  assert(await button.isHidden());
  assert.deepEqual(await draw(),before);
  await page.mouse.move(x,y);await page.mouse.down();
  await page.mouse.move(x+30,y);await page.mouse.up();
  assert(await button.isHidden(),'a drag opened the telescope');
  await page.locator('#scopeHint').click();
  assert(await button.isVisible());
  await page.keyboard.down('KeyS');
  await draw();await draw();await page.keyboard.up('KeyS');
  assert(await button.isHidden(),'walking did not leave the eyepiece');
  assert.deepEqual(errors,[]);
  console.log(kind+' telescope passed');
  await page.close();
}
(async()=>{
  const browser=await launch();
  try{await visit(browser,true);await visit(browser,false);}
  finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
