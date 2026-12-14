const { chromium } = require('playwright');
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  try {
    let [a, b2] = await Promise.all([b.newPage(), b.newPage()]);
    let url = 'http://127.0.0.1:8080/';
    for (let p of [a, b2]) {
      p.setDefaultTimeout(30000);
      p.on('pageerror', (e) => console.log(e.stack));
    }
    let click = (p, s) => p.getByText(s, { exact: true }).click();
    await a.goto(url);
    await click(a, 'Play with Friends');
    await click(a, 'Create 1v1');
    let code = await a.locator('#code').innerText();
    await b2.goto(url + '?room=' + code);
    await click(b2, 'Join');
    for (let p of [a, b2]) await click(p, 'Ready up');
    for (let p of [a, b2]) {
      await p.locator('#hand button').first().click();
      await p.locator('#field').click({ position: { x: 100, y: 440 } });
    }
    await a.waitForFunction(() => state.u.length >= 8);
    console.log(
      'Browser game started',
      await a.evaluate(() => state.u.map((u) => u.k)),
    );
    await b2.evaluate(() => sock.close());
    await b2.waitForFunction(() => !live);
    await b2.waitForFunction(() => live);
    await a.evaluate(() => send({ a: 'concede' }));
    await b2.waitForSelector('#overlay:not([hidden])');
    console.log(await b2.locator('#overlay').innerText());
    for (let p of [a, b2]) await click(p, 'Rematch');
    await b2.waitForFunction(() => state && !state.end && state.t > 0);
    console.log('Online rematch confirmed');
  } finally {
    await b.close();
  }
})();
