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
  await page.goto(new URL('city.html#south/growth',address).href);
  const selected=async(id,layer)=>{
    await page.waitForSelector('#pin-'+id+'[aria-pressed=true]');
    await page.waitForSelector('[data-layer='+layer+'][aria-pressed=true]');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      document.querySelector('#story').textContent.length>0 &&
      !document.querySelector('#map').innerHTML.includes('NaN')));
  };
  await selected('south','growth');
  assert.equal(await page.locator('#drawing .court').count(),40);
  assert.equal(await page.locator('#drawing .old').count(),22);
  assert.equal(await page.locator('#drawing .new').count(),18);
  // The three neighbourhoods have eight courts each. Keep road and
  // track centre lines clear of the 80 m square platforms in the scene.
  assert.deepEqual(await page.evaluate(()=>{
    const courts=Array.from(document.querySelectorAll('#south-ridge .court'),node=>{
      const m=node.parentNode.transform.baseVal.getItem(0).matrix;
      return [m.e,m.f];
    });
    const groups=[0,0,0];
    for(const [x,z] of courts){
      groups[x<-150?0:x>100?2:1]++;
      if(z+40>document.querySelector('#map').viewBox.baseVal.height+
          document.querySelector('#map').viewBox.baseVal.y)return 'clipped court';
    }
    const tracks=routes.filter(s=>s.id==='south'||s.id==='east').map(s=>{
      const line=document.createElementNS('http://www.w3.org/2000/svg','path');
      line.setAttribute('d',s.route);
      return line;
    });
    const road=document.querySelector('#south-ridge path[stroke-dasharray]');
    for(const line of [...tracks,road]){
      const length=line.getTotalLength();
      for(let d=0;d<=length;d++){
        const p=line.getPointAtLength(d);
        if(courts.some(([x,z])=>Math.abs(p.x-x)<45 && Math.abs(p.y-z)<45))
          return ['route too close to a court',p.x,p.y];
      }
    }
    return groups;
  }),[8,8,8]);
  await use('#next');
  await selected('central','growth');
  await use('[data-layer=rail]');
  for(const [id,time] of [['south','08:42'],['east','08:47'],['apron','08:45'],['central','08:40']]){
    await use('#pin-'+id+' rect:last-of-type');
    await selected(id,'rail');
    assert((await page.locator('#stat').innerText()).endsWith(time));
  }
  await use('[data-stop=east]');
  await use('[data-layer=artemis]');
  await selected('east','artemis');
  assert.equal(new URL(page.url()).hash,'#east/artemis');
  await page.reload();
  await selected('east','artemis');
  assert.match(await page.locator('#stat').innerText(),/94°.*364 m/);
  await use('#prev');
  await selected('central','artemis');
  await use('#pin-west rect:last-of-type');
  await use('#next');
  await selected('base','artemis');
  await use('[data-layer=city]');
  await selected('base','city');
  assert.equal(await page.locator('#windows path').count(),0);
  assert(await page.locator('#ridge').isHidden());
  await use('#pin-south rect:last-of-type');
  await selected('south','city');
  await use('#ridge');
  const stationStop=async i=>{
    await page.waitForSelector('#pins [data-index="'+i+'"][aria-pressed=true]');
    assert.equal(await page.locator('#pins .pin:visible').count(),i<6?6:3);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      !document.querySelector('#map').innerHTML.includes('NaN')));
  };
  await stationStop(0);
  for(let i=1;i<6;i++){
    await use('#pins [data-index="'+i+'"] circle:last-of-type');
    await stationStop(i);
  }
  await use('#route');
  assert(await page.locator('#trail').isVisible());
  const upperRoute=await page.locator('#trail').innerHTML();
  await use('[data-floor=rail]');
  await stationStop(6);
  assert(await page.locator('#trail').isVisible());
  assert.notEqual(await page.locator('#trail').innerHTML(),upperRoute);
  await use('#prev');
  await stationStop(5);
  await use('#next');
  await stationStop(6);
  await use('#pins [data-index="7"] circle:last-of-type');
  await stationStop(7);
  assert.equal(new URL(page.url()).hash,'#sleeves');
  await page.reload();
  await stationStop(7);
  assert(await page.locator('#trail').isHidden());
  await use('#key [data-index="8"]');
  await stationStop(8);
  await use('[data-floor=square]');
  await stationStop(0);
  await use('#mimosa');
  const homeStop=async(i,plan)=>{
    await page.waitForSelector('#pins [data-index="'+i+'"][aria-pressed=true]');
    await page.waitForSelector('[data-plan='+plan+'][aria-pressed=true]');
    assert.equal(await page.locator('#pins .pin:visible').count(),plan==='street'?4:2);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      !/NaN|undefined/.test(document.querySelector('main').innerHTML)));
  };
  await homeStop(0,'street');
  await use('#route');
  for(let i=1;i<8;i++){
    if(i===4||i===6)await use('#next');
    else await use('#pins [data-index="'+i+'"] circle:last-of-type');
    await homeStop(i,i<4?'street':i<6?'court':'home');
    assert(await page.locator('#trail').isHidden());
  }
  assert.equal(new URL(page.url()).hash,'#earth');
  await page.reload();
  await homeStop(7,'home');
  assert(await page.locator('#trail').isVisible());
  // The pane must fit between the 4.6 m roof band and the bevel at 6 m.
  // The corridor takes the first 1.1 m from the centre of the wing.
  assert(await page.evaluate(()=>{
    const z=1.1+pane[1],half=29/48;
    return z-half>2.3 && z+half<6 && Math.abs(elevation-76)<.5;
  }));
  await use('#next');
  await homeStop(0,'street');
  await use('[data-plan=court]');
  await homeStop(4,'court');
  await use('#key [data-index="6"]');
  await homeStop(6,'home');
  await use('#prev');
  await homeStop(5,'court');
  await use('footer a');
  await stationStop(5);
  await use('footer a');
  await selected('south','city');
  await use('footer a');
  await page.waitForSelector('[data-view=district][aria-pressed=true]');
  assert.deepEqual(errors,[]);
  console.log(width+' px · '+(callouts+27)+' callouts, planting, garden clearances, both sizes, overlays, links, plan B, city, South Ridge and Mimosa passed');
  await page.close();
}

(async()=>{
  const browser=await launch([]);
  try{
    await check(browser,360,760,true);
    await check(browser,1200,880,false);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
