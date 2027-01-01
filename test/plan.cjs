// Run separately from the 3D tests. Exercise the same documents offline
// as on Vivian. An optional URL points to the root of the plan service.
const { launch } = require('wwwad-core/test/tools/browser.cjs');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const address = process.argv[2] || pathToFileURL(path.resolve('docs/plan/index.html')).href;

async function check(browser,width,height,isMobile) {
  const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('requestfailed',req=>errors.push(req.url()));
  page.setDefaultTimeout(3500);
  const use=selector=>isMobile?page.locator(selector).tap():page.locator(selector).click();
  await page.goto(address+'#lounge');
  await page.waitForSelector('[data-view=lounge][aria-pressed=true]');
  let callouts=0;
  async function checkPins(count){
    callouts+=count;
    assert.equal(await page.locator('.pin').count(),count);
    for(let i=0;i<count;i++){
      await use('.pin[data-id="'+i+'"] rect:last-of-type');
      assert.match(await page.locator('#note h3').innerText(),new RegExp('^'+(i+1)+' ·'));
    }
  }
  for(const [view,count] of [['district',7],['lounge',6],['garden',8],['surface',6]]){
    await use('[data-view='+view+']');
    await page.waitForSelector('[data-view='+view+'][aria-pressed=true]');
    assert.equal(await page.locator('#built').isVisible(),view==='garden');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert(await page.evaluate(()=>!document.querySelector('#map').innerHTML.includes('NaN')));
    await checkPins(count);
    if(view==='garden'){
      // Sample the centre line every 10 cm. Allow for the width of
      // the proposed path and for the visitor on the existing lawn walk.
      assert(await page.evaluate(()=>{
        const path=document.createElementNS('http://www.w3.org/2000/svg','path');
        path.setAttribute('d',gardenPaths[0]);
        const length=path.getTotalLength();
        const roots=[[0,0,4.3],...figFeet];
        for(let i=0;i<length;i+=.1){
          const {x,y}=path.getPointAtLength(i);
          if(roots.some(([u,v,r])=>Math.hypot(u-x,v-y)<r+mainWidth/2+.14))return false;
        }
        return figFeet.length===5 && figFeet.every(([x,z,r])=>Math.hypot(x,z)-r>5.45+.38);
      }));
      await use('#built');
      await checkPins(5);
      assert.match(await page.locator('#caption h2').innerText(),/beneath the branches/);
      await use('#built');
      assert.equal(await page.locator('.pin').count(),count);
    }
    await use('#old');
    assert.equal(await page.locator('#comparison circle').count(),view==='garden'||view==='lounge'?2:6);
    await use('#old');
    await use('#range');
    await use('#map');
    assert(await page.evaluate(()=>Math.hypot(...focusAt)<1));
    await use('#range');
    if(view!=='garden'){
      for(const size of [45,30]){
        await use('[data-size="'+size+'"]');
        assert.equal(await page.evaluate(()=>loungeR*2),size);
        assert(await page.evaluate(()=>Number(clearance())>0));
        assert(await page.evaluate(()=>Math.hypot(towerAt[0]-gardenAt[0],towerAt[1]-gardenAt[1])>loungeR+gardenR));
      }
    }
  }
  await use('[data-view=district]');
  await use('.key [data-id="0"]');
  await use('#note a');
  await page.waitForSelector('[data-view=lounge][aria-pressed=true]');
  await use('footer a');
  await page.waitForSelector('#map[data-layer=plan]');
  for(const layer of ['inside','outside','light','plan']){
    await use('[data-view='+layer+']');
    assert.equal(await page.locator('#map').getAttribute('data-layer'),layer);
  }
  assert.equal(await page.locator('.pin').count(),8);
  await page.goto(new URL('planting.html',address).href);
  await page.waitForSelector('#key button');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await page.locator('.pin').count(),10);
  for(let i=0;i<10;i++){
    await use('.pin[data-i="'+i+'"] circle[fill="transparent"]');
    assert.equal(await page.locator('#key button').nth(i).getAttribute('aria-pressed'),'true');
  }
  await use('#zoom');
  assert.equal(await page.locator('#largerTitle').innerText(),'Mint and rosemary');
  await use('dialog button');
  await use('#now');
  assert.equal(await page.locator('#labels').isVisible(),false);
  await use('#key button:nth-child(2)');
  assert.equal(await page.locator('#title').innerText(),'The holly');
  assert.equal(await page.locator('#labels').isVisible(),true);
  // Use the entire width of the crown at 8 m as a conservative fit.
  // Leave the existing through path and the koi's opening clear.
  assert(await page.evaluate(()=>{
    if(Math.hypot(Math.hypot(...holly)+spread,8)>=20.8)return false;
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');
    line.setAttribute('d',gardenPaths[0]);
    const edges=[[...holly,spread],...roses.map(([x,y])=>[x,y,.79]),
      ...herbBanks.flat().map(p=>[...p,.85]),...posts.map(p=>[...p,.16])];
    for(let i=0;i<line.getTotalLength();i+=.08){
      const {x,y}=line.getPointAtLength(i);
      if(edges.some(([u,v,r])=>Math.hypot(x-u,y-v)<r+mainWidth/2))return false;
    }
    const pool=new Path2D(lilyPool),ctx=document.createElement('canvas').getContext('2d');
    for(const [x,y,r] of pads){
      if(Math.hypot(x-7.08,y+12.94)<r+.95)return false;
      for(let j=0;j<360;j+=5){
        const [u,v]=polar(j,r+.2);
        if(!ctx.isPointInPath(pool,x+u,y+v))return false;
      }
    }
    for(let a=-50;a<=-28;a+=.25)if(ctx.isPointInPath(pool,...polar(a,18.47-.2)))return false;
    return true;
  }));
  assert.deepEqual(errors,[]);
  console.log(width+' px · '+(callouts+10)+' callouts, planting, garden clearances, both sizes, overlays, links and plan B passed');
  await page.close();
}

(async()=>{
  const browser=await launch([]);
  try{
    await check(browser,360,760,true);
    await check(browser,1200,880,false);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
