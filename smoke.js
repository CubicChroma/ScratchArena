// Optional browser test. Install Playwright and Chromium first.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ['--disable-gpu', '--no-sandbox', '--no-zygote', '--single-process'],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } }),
      errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(require('url').pathToFileURL(__dirname + '/index.html').href);
    let click = (s) => p.getByText(s, { exact: true }).click();
    await click('My deck');
    await p.locator('.card').first().click();
    await p.locator('.card').nth(8).click();
    await click('Replace Scratchy');
    await p.reload();
    assert.equal(await p.evaluate(() => local.deck[0]), 'tox');
    await click('Practice');
    await p.keyboard.press('1');
    await p.locator('#field').click({ position: { x: 82, y: 377 } });
    await p.waitForFunction(() => state.t > 1);
    assert.equal(await p.evaluate(() => game.p[0].used.tox), 1);
    await p.evaluate(() => {
      for (let j = 0; j < 6000 && !game.end; j++) {
        if (j % 30 === 0) {
          ai();
          game.play(0, pick(game.p[0].d.slice(0, 4)), pick([4, 14]), 16);
        }
        game.step();
        if (j % 50 === 0) {
          let a = game.state();
          ctx = fieldCanvas.getContext('2d');
          render(
            a,
            null,
            1,
            false,
            null,
            null,
            a.fx.map((e) => ({ ...e, time: T - 0.2, life: 1 })),
            0,
            true,
            true,
          );
        }
      }
      sync();
    });
    await p.waitForSelector('#overlay:not([hidden])');
    await click('Rematch');
    await p.waitForFunction(() => state.t > 0 && !state.end);
    await p.reload();
    assert.equal(await p.evaluate(() => local.games), 1);
    await click('My deck');
    await click('4 copies · 20 gold');
    assert.equal(await p.locator('.reveal canvas').count(), 4);
    await click('Collect');
    assert.deepEqual(errors, []);
    console.log(
      'Offline build, deck persistence, full battle, rewards and rematch passed',
    );
  } finally {
    await browser.close();
  }
})();
