// Meet across the conversation pit with the two most different builds,
// then repeat on the Moon. Use core's local Google stand-in and a private
// temporary blocklist, never the deployed service or a real account.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { startServer, asUser } = require('wwwad-core/test/server.cjs');
const { site, launch, serveLibrary, watch } = require('wwwad-core/test/tools/browser.cjs');
const scene = site();
const violet = '#b06bff', amber = '#ffb02e';
const pit = [[-17.67, -38.9], [-17.67, -40.9]];
const surface = [[55, 10], [55, 8]];

async function main() {
  const server = await startServer({ place: scene.place, page: scene.page, blocked: [] });
  const errors = [], browsers = [];
  async function visitor(name, colour, i) {
    const browser = await launch();
    browsers.push(browser);
    const context = await browser.newContext({ viewport: { width: 900, height: 610 } });
    await asUser(context, name.toLowerCase() + '@example.org');
    const page = await context.newPage();
    watch(page, errors, name + ' ');
    await serveLibrary(page);
    await page.addInitScript(flag => { window[flag] = { manual: true }; }, scene.flag);
    await page.goto(server.http + 'auth/google/login');
    await page.waitForFunction(() => window.__ready && __dbg.net.account, null, { timeout: 120000 });
    await page.evaluate(([walk, yaw]) => __dbg.view({walk, yaw}), [pit[i], i * 180]);
    await page.click('#chat .wwwad-join');
    assert.equal(await page.isVisible('.wwwad-who-figure'), false);
    await page.fill('#name', name);
    await page.click('#swatches [data-colour="' + colour + '"]');
    await page.click('#who .wwwad-go');
    await page.waitForFunction(c => __dbg.net.present && __dbg.net.drawnAs?.colour === c, colour);
    return page;
  }
  async function meet(pair, spots, ground, expected, label) {
    for (const [i, page] of pair.entries()) {
      await page.evaluate(([walk, yaw]) => __dbg.view({ walk, yaw }), [spots[i], i * 180]);
    }
    for (const [i, page] of pair.entries()) {
      await page.waitForFunction(([x, z]) => {
        const target = __dbg.visitors()[0]?.target;
        return target && Math.abs(target[0] - x) < .01 && Math.abs(target[2] - z) < .01;
      }, spots[1 - i]);
      const eyes = await page.evaluate(([walk, yaw, ground, otherHeight]) => {
        __dbg.net.frame(0); // settle the other person's pose after a jump
        __dbg.view({ walk, yaw, pitch: 0, ui: 0 });
        if (__dbg.P.gy !== ground || __dbg.net.drawn !== 1) throw Error('Wrong floor or missing companion');
        if (__dbg.scene.getObjectByName('suit shell').count !== (ground === 0 ? 1 : 0)) throw Error('Wrong outfit');
        if (ground !== 0) {
          // Measure the visible eyes, including the lean of the figure.
          // A level view should put an equally tall friend's eyes at centre.
          const face = __dbg.scene.getObjectByName('visitor eyes');
          const centre = new __dbg.THREE.Box3().setFromObject(face, true).getCenter(new __dbg.THREE.Vector3());
          const dx = centre.x - __dbg.camera.position.x, dy = centre.y - ground - otherHeight;
          if (Math.hypot(dx, dy) > .01) throw Error(`Eyes off target by ${dx}, ${dy} metres`);
        }
        return __dbg.camera.position.y - ground;
      }, [spots[i], i * 180, ground, expected[1 - i]]);
      const suffix = label === 'level' ? (i ? 'south' : 'north') : (i ? 'amber' : 'violet');
      const file = 'eyes-' + label + '-' + suffix + '.jpg';
      console.log(file, 'viewer eye height', eyes.toFixed(3));
      assert.ok(Math.abs(eyes - expected[i]) < .003);
      await page.screenshot({path: path.join(scene.shots, file), quality: 92});
    }
  }
  try {
    assert.ok(!JSON.parse(fs.readFileSync(scene.place, 'utf8')).avatars);
    const short = await visitor('Vi', violet, 0), tall = await visitor('Sam', amber, 1);
    await meet([short, tall], pit, 14.55, [1.524, 1.690], 'pit');
    await meet([short, tall], surface, 0, [1.512, 1.680], 'surface');

    // With feet fixed, switch in both directions. The test walker snaps
    // directly to the target which it eases towards in a normal visit.
    const height = t => short.evaluate(lockTime => {
      __dbg.view({walk: [-15, -14], under: 1, ui: 1, lockTime});
      return +__dbg.camera.position.y.toFixed(3);
    }, t);
    for (const [t, eye] of [[44.99,1.512],[45,1.524],[104.99,1.524],[105,1.512]]) {
      assert.equal(await height(t), eye);
    }
    await short.click('#chat .wwwad-me');
    await short.click('#swatches [data-colour="' + amber + '"]');
    assert.equal(await height(105), 1.512);
    await short.click('#who .wwwad-go');
    await short.waitForFunction(c => __dbg.net.drawnAs?.colour === c, amber);
    assert.equal(await height(105), 1.680);
    assert.equal(await height(45), 1.690);
    await meet([short, tall], [[-8, 12], [-8, 10]], 4, [1.690, 1.690], 'level');

    // Updating the temporary list takes effect on the next connection.
    fs.appendFileSync(server.listFile, 'Vi@example.org\n');
    await short.reload();
    await short.waitForFunction(() => window.__ready && __dbg.net.signIn && __dbg.net.state === 'open', null, { timeout: 120000 });
    assert.equal(await short.evaluate(() => __dbg.net.account), null);
    assert.ok(await tall.evaluate(() => __dbg.net.present));
    assert.deepEqual(errors, []);
    console.log('Eye heights, airlock, colour change and blocklist passed');
  } finally {
    for (const browser of browsers) await browser.close();
    await server.stop();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
