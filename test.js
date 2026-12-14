const assert = require('node:assert/strict'),
  { Match, fresh, keys } = require('./engine'),
  { spawn } = require('node:child_process'),
  fs = require('fs'),
  crypto = require('crypto');
const dir = fs.mkdtempSync('./test-data-'),
  port = 9833;
const server = spawn(process.execPath, ['server.js'], {
  env: { ...process.env, PORT: port, DATA_DIR: dir },
  stdio: ['ignore', 'pipe', 'inherit'],
});
const sleep = (t) => new Promise((r) => setTimeout(r, t));
async function until(test) {
  for (let i = 0; i < 120; i++) {
    if (test()) return;
    await sleep(40);
  }
  throw Error('Timed out ' + test);
}
async function client(token = crypto.randomBytes(32).toString('hex')) {
  let ws = new WebSocket('ws://127.0.0.1:' + port);
  let c = {
    token,
    ws,
    send: (a, data = {}) => ws.send(JSON.stringify({ a, ...data })),
  };
  ws.onmessage = (e) => {
    let m = JSON.parse(e.data);
    Object.assign(c, m);
  };
  ws.onopen = () => ws.send(JSON.stringify({ token }));
  await until(() => c.hello);
  return c;
}
async function run() {
  let game = new Match([fresh(), fresh()]);
  assert(!game.play(0, 'cat', 4, 5));
  assert(!game.play(0, 'cat', NaN, 15));
  assert(!game.play(0, 'rock', 4, 15));
  assert(game.play(0, 'wave', 4, 16));
  assert(!game.play(0, 'cat', 5, 18));
  let u = game.u.at(-1);
  game.hit(u, 2000, game.u[5]);
  assert.equal(game.z[0].k, 'flood');
  for (let k of keys) {
    let p = fresh();
    p.deck = [k, ...keys.filter((i) => i !== k).slice(0, 7)];
    let m = new Match([p, p]);
    assert(m.play(0, k, 4, 16));
    assert(m.play(1, k, 4, 12));
    for (let j = 0; j < 400; j++) m.step();
    assert(!JSON.stringify(m.state()).includes('NaN'));
  }
  for (let x of [4, 14]) {
    let m = new Match([fresh(), fresh()]);
    m.play(0, 'cat', x, 27);
    let u = m.u.at(-1);
    for (let i = 0; i < 200; i++) m.step();
    assert(u.y < 14);
  }
  let tie = new Match([fresh(), fresh()]);
  for (let i = 0; i < 6000; i++) tie.step();
  assert.equal(tie.end.w, -1);
  console.log('Card simulations and placement checks passed');
  let [a, b, c, d, s] = await Promise.all(
    Array.from({ length: 5 }, () => client()),
  );
  a.send('new', { n: 4 });
  await until(() => a.room);
  for (let u of [b, c, d, s]) {
    u.send(u === s ? 'watch' : 'join', { code: a.room });
    await until(() => u.room);
  }
  a.send('partner', { index: 1 });
  await until(() => b.me === 2 && c.me === 1);
  a.send('partner', { index: 1 });
  await until(() => b.me === 1 && c.me === 2);
  for (let u of [a, b, c, d]) u.send('ready');
  await until(() => s.state && d.state);
  a.send('play', { k: 'wave', x: 4, y: 16, energy: 99 });
  a.send('play', { k: 'cat', x: 6, y: 16 });
  s.send('play', { k: 'cat', x: 7, y: 16 });
  await until(() => s.state.u.length === 7 && a.energy < 1);
  a.send('signal', { x: 14 });
  await until(() => c.signal === 14);
  assert(!s.signal && !d.signal && !b.signal);
  assert.equal(c.allyEnergy, 0);
  assert.equal(d.me, 3);
  assert(!s.hand);
  a.ws.close();
  await sleep(200);
  a = await client(a.token);
  await until(() => a.state);
  assert.equal(a.me, 0);
  assert(a.energy < 2);
  c.send('leave');
  await until(() => [a, b, d, s].every((u) => u.state.end));
  assert.equal(s.state.summary[0].energy, 5);
  assert([a, b, d, s].every((u) => u.state.end.w === 1));
  console.log(
    '2v2, spectator, reconnect, energy and synchronized results passed',
  );
  let [x, y] = await Promise.all([client(), client()]);
  for (let u of [x, y]) u.send('queue', { n: 2 });
  await until(() => x.room && x.room === y.room);
  x.send('ready');
  y.send('ready');
  await until(() => y.state);
  x.send('result', { cups: 1000, w: 0 });
  await sleep(200);
  assert(!y.state.end);
  assert.equal(x.profile.cups, 0);
  x.send('concede');
  await until(() => y.state.end && x.state.end);
  assert.equal(y.state.end.w, 1);
  x.send('ready');
  y.send('ready');
  await until(() => !x.state.end && !y.state.end);
  assert.equal(x.state.u.length, 6);
  console.log('Public 1v1, rematch and untrusted results passed');
}
server.stdout.once('data', () =>
  run()
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    })
    .finally(() => {
      server.kill();
      fs.rmSync(dir, { recursive: true, force: true });
    }),
);
