// Follow actual review links, including a reload. Passing the survey
// through the test settings instead would bypass the address on startup.
const assert = require('node:assert/strict');
const path = require('node:path');
const { site, launch, serve, watch } = require('wwwad-core/test/tools/browser.cjs');
const scene = site();

async function review(browser, phone) {
  const page = await browser.newPage({
    viewport: phone ? {width: 390, height: 780} : {width: 900, height: 560},
    isMobile: phone, hasTouch: phone
  });
  const errors = [];
  watch(page, errors);
  await serve(page, scene);
  await page.addInitScript(flag => { window[flag] = {manual:true}; }, scene.flag);
  async function visit(query) {
    if (query) await page.goto(scene.origin + query);
    else await page.reload();
    await page.waitForFunction(() => window.__ready, null, {timeout:120000});
    await page.evaluate(() => __dbg.loaded());
    assert.equal(await page.evaluate(() => __dbg.net.client), null);
  }
  const caption = () => page.textContent('#surveyHere');
  const press = id => page.locator('#survey' + id).click();
  const shot = name => page.screenshot({path:path.join(scene.shots, 'survey-' + name + '.jpg')});

  if (phone) {
    await visit('?survey=inspection');
    assert.equal(await page.evaluate(() => __dbg.P.x), 13); // portrait framing
    await press('Next');
    assert.equal(await caption(), '5 / 13   Up the tower');
    const height = await page.evaluate(() => {
      __dbg.view({survey:'hoist', elapsed:9});
      return __dbg.scene.getObjectByName('Glazing cradle').position.y;
    });
    assert.ok(Math.abs(height - 7.36) < .03, 'halfway up after nine seconds');
    await press('Here');
    const replay = await page.evaluate(() => {
      const p = __dbg.P;
      __dbg.view({walk:[p.x,p.z], yaw:80, pitch:24, under:0});
      return [__dbg.scene.getObjectByName('Glazing cradle').position.y, __dbg.camera.zoom];
    });
    assert.ok(replay[0] < height, 'caption rewound the lift');
    assert.equal(replay[1], 1); // only the landscape framing uses 1.14
    await shot('phone');
    await press('Next');
    assert.equal(await page.evaluate(() => __dbg.camera.zoom), .74);
    await page.evaluate(() => __dbg.view({survey:'firstpane', elapsed:9}));
    assert.equal(await page.evaluate(() => __dbg.camera.zoom), .74);
    await shot('window');
    await press('Prev');
    await press('Prev');
    assert.equal(page.url(), scene.origin + '?survey=inspection');

    await visit('?artemis=bar');
    await press('Prev');
    assert.equal(page.url(), scene.origin + '?artemis=bar&stop=coffee');
    await press('Next');
    assert.equal(page.url(), scene.origin + '?artemis=bar');
  } else {
    // "crossing" also names the landscape tour's underpass.
    await visit('?survey=tanker&zoom=2#position=on');
    await page.evaluate(() => __dbg.view({survey:'crossing'}));
    assert.equal(page.url(), scene.origin + '?survey=tanker&zoom=2&stop=crossing#position=on');
    await visit();
    assert.equal(await caption(), '4 / 6   Crossing the plain');
    assert.equal(await page.evaluate(() => __dbg.camera.zoom), 1.6);
    assert.equal(await page.locator('#surveyChoice a').getAttribute('href'), scene.origin + '?zoom=2#position=on');
    // The test field runs directly from t. Draw the reloaded camera two
    // seconds into the crossing, without jumping to the stop again.
    await page.evaluate(() => {
      const {x,z,yaw,pitch} = __dbg.P;
      __dbg.view({walk:[x,z], yaw:yaw*180/Math.PI, pitch:pitch*180/Math.PI, t:185});
    });
    await shot('desktop');
    assert.deepEqual(await page.evaluate(() => {
      __dbg.view({walk:[55,9], t:12.25});
      const t = __dbg.clock;
      __dbg.view({place:8, t:0});
      return [t, __dbg.clock, __dbg.P.gy];
    }), [12.25, 0, 0]);
  }
  // These are the same four wings per court in any view, even
  // before visiting the city carousel. Only the camera changes.
  async function checkTown() {
    assert.deepEqual(await page.evaluate(() => {
      const wings=[];
      __dbg.scene.traverseVisible(node=>{
        if(['South Ridge','Mare Central','East Works'].includes(node.name))
          wings.push([node.name,node.children.find(m=>m.isInstancedMesh)?.count]);
      });
      return wings;
    }), [['South Ridge',24*4],['Mare Central',12*4],['East Works',4*4]]);
  }
  await checkTown();
  await visit('?survey=city');
  await checkTown();
  assert.equal(await caption(), '1 / 7   South window');
  assert.equal(await page.locator('#surveyChoice button').count(),0);
  // Both ends of the skyline can be compared at the same magnification.
  await press('Prev');
  assert.equal(page.url(), scene.origin + '?survey=city&stop=west');
  assert.equal(await page.evaluate(() => __dbg.camera.zoom), phone ? 1.65 : 4);
  await press('Prev');
  assert.equal(page.url(), scene.origin + '?survey=city&stop=outcrop');
  assert.equal(await page.evaluate(() => __dbg.camera.zoom), phone ? 1.65 : 4);
  await visit('?survey=square&stop=advert');
  assert.equal(await caption(), '4 / 11   Open house');
  // Every viewpoint must be on the new deck and clear of furniture.
  for(let i=0;i<11;i++){
    const offset=await page.evaluate(()=>{
      const {x,z,gy}=__dbg.P;
      const end=__dbg.trace([[x,z],[x+.07,z]],gy);
      return [gy,end.stopped];
    });
    assert.deepEqual(offset,[14.5,null],await caption());
    await press('Next');
  }
  assert.equal(page.url(), scene.origin + '?survey=square&stop=advert');
  await visit('?survey=central');
  assert.equal(await caption(), '1 / 5   North window');
  await press('Prev');
  assert.equal(page.url(), scene.origin + '?survey=central&stop=below');
  assert.equal(await page.evaluate(() => __dbg.P.gy), 0);
  await press('Next');
  assert.deepEqual(await page.evaluate(() => [__dbg.P.gy,__dbg.camera.zoom]), [15,1]);
  await visit('?survey=eastworks');
  assert.equal(await caption(), '1 / 5   East window');
  await press('Next');
  assert.equal(page.url(), scene.origin + '?survey=eastworks&stop=foundry');
  await press('Prev');
  assert.equal(page.url(), scene.origin + '?survey=eastworks');
  assert.deepEqual(await page.evaluate(() => [__dbg.P.gy,__dbg.camera.zoom]), [15,1]);
  await visit('?survey=citymap');
  assert.equal(await caption(), '1 / 5   City services');
  assert.equal(await page.evaluate(() => __dbg.P.gy), 4);
  // The frame loop is off. Draw each stop before capturing the board.
  await page.evaluate(() => __dbg.view({survey:'citymap'}));
  await shot(phone ? 'citymap-phone' : 'citymap-desktop');
  await press('Prev');
  await press('Prev');
  assert.equal(page.url(), scene.origin + '?survey=citymap&stop=southbound');
  assert.equal(await caption(), '4 / 5   Southbound');
  await page.evaluate(() => __dbg.view({survey:'southbound'}));
  await shot(phone ? 'southbound-phone' : 'southbound-desktop');
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await launch();
  try {
    await review(browser, false);
    await review(browser, true);
    console.log('Survey links, navigation, replay, framing and shot times passed');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
