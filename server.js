'use strict';
const { WebSocketServer } = require('ws'),
  http = require('http'),
  fs = require('fs'),
  crypto = require('crypto'),
  { Match, fresh, edit, reward } = require('./engine');
const rooms = new Map(),
  users = new Map(),
  dir = process.env.DATA_DIR || './data';
fs.mkdirSync(dir, { recursive: true });
const server = http.createServer((req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0]))
    return res.writeHead(404).end();
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream('index.html').pipe(res);
});
const wss = new WebSocketServer({ server, maxPayload: 2048 });
const send = (u, obj) => {
  if (
    u.ws?.readyState === 1 &&
    (!obj.state || obj.state.end || u.ws.bufferedAmount < 250000)
  )
    u.ws.send(
      JSON.stringify(obj, (k, v) =>
        typeof v === 'number' && !Number.isInteger(v)
          ? Math.round(v * 1000) / 1000
          : v,
      ),
    );
};
const save = (u) => {
  fs.writeFileSync(u.path + '.tmp', JSON.stringify(u.p));
  fs.renameSync(u.path + '.tmp', u.path);
};
const all = (r) => [...r.players, ...r.watch];
function lobby(r) {
  for (let u of all(r))
    send(u, {
      room: r.code,
      size: r.n,
      rank: r.rank,
      me: r.players.indexOf(u),
      spectators: r.watch.length,
      list: r.players.map((v) => ({
        name: v.name,
        ready: v.ready,
        on: !!v.ws,
      })),
      active: !!r.game && !r.game.end,
    });
}
function leave(u) {
  let r = u.room;
  if (!r) return;
  if (r.players.includes(u) && r.game && !r.game.end) {
    r.game.finish(1 - (r.players.indexOf(u) % 2));
    frame(r);
  }
  if (r.players.includes(u)) {
    if (r.game?.end) r.game = null;
    r.players.forEach((p) => (p.ready = false));
  }
  u.room = null;
  u.ready = false;
  r.players = r.players.filter((v) => v !== u);
  r.watch = r.watch.filter((v) => v !== u);
  if (!r.players.length) {
    rooms.delete(r.code);
    for (let w of r.watch) {
      w.room = null;
      send(w, { left: true });
    }
  } else lobby(r);
  send(u, { left: true });
}
function frame(r) {
  let g = r.game,
    state = g.state();
  // Keep exact simulation values on the host. Only send visual fields.
  state.u = state.u.map((u) => {
    let {
      id,
      k,
      s,
      x,
      y,
      h,
      max,
      tower,
      age,
      hurt,
      sh,
      at,
      inv,
      walk,
      ev,
      skin,
      st,
      boom,
      burn,
      bleed,
      rate,
      speed,
      slow,
      m,
      cd,
      angle,
      r,
    } = u;
    return {
      id,
      k,
      s,
      x,
      y,
      h,
      max,
      tower,
      age,
      hurt,
      sh,
      at,
      inv,
      walk,
      ev,
      skin,
      st,
      boom,
      burn,
      bleed,
      rate,
      speed,
      slow,
      m,
      cd,
      angle,
      r,
    };
  });
  if (g.end && !r.done) {
    r.done = true;
    r.players.forEach((u, i) => {
      u.ready = false;
      if (g.t >= 20 && g.p[i].d.some((k) => g.p[i].used[k])) {
        reward(u.p, g.p[i], g.end.w === i % 2, r.rank, g.end.w === -1);
        save(u);
      } else if (r.rank && g.end.w === 1 - (i % 2)) {
        u.p.cups = Math.max(0, u.p.cups - 12);
        save(u);
      }
      send(u, { profile: u.p });
    });
  }
  for (let u of all(r)) {
    let i = r.players.indexOf(u),
      p = g.p[i];
    send(u, {
      state,
      hand: p?.d.slice(0, 5),
      energy: p?.e,
      allyEnergy: i >= 0 && r.n === 4 ? Math.floor(g.p[i ^ 2].e) : undefined,
      me: i,
      online: r.players.map((v) => !!v.ws),
    });
  }
}
function command(u, m) {
  let r = u.room;
  if (m.a === 'leave') return leave(u);
  if (m.a === 'ping') return send(u, { pong: m.time });
  if (!r) {
    if (['new', 'queue', 'join', 'watch'].includes(m.a)) {
      let n = m.n === 4 ? 4 : 2,
        rank = m.a === 'queue';
      if (rank)
        r = [...rooms.values()].find(
          (r) => r.rank && !r.game && r.n === n && r.players.length < n,
        );
      if (m.a === 'join' || m.a === 'watch') {
        r = rooms.get(m.code);
        if (
          !r ||
          (m.a === 'join' && (r.rank || r.players.length >= r.n || r.game)) ||
          r.watch.length >= 16
        )
          return send(u, { error: 'Room unavailable or full.' });
      }
      if (!r) {
        let code;
        do {
          code = crypto.randomBytes(3).toString('hex').toUpperCase();
        } while (rooms.has(code));
        r = { code, n, players: [], watch: [], rank };
        rooms.set(code, r);
      }
      u.room = r;
      u.ready = false;
      (m.a === 'watch' ? r.watch : r.players).push(u);
      lobby(r);
      return;
    }
    if (['deck', 'up', 'tower', 'skin', 'path', 'pack'].includes(m.a)) {
      edit(u.p, m);
      save(u);
      send(u, { profile: u.p });
    }
    return;
  }
  let i = r.players.indexOf(u);
  if (i < 0) return;
  if (r.game && !r.game.end) {
    if (
      m.a === 'signal' &&
      r.n === 4 &&
      [4, 14].includes(m.x) &&
      Date.now() >= (u.signalTime || 0)
    ) {
      u.signalTime = Date.now() + 1800;
      for (const ally of [i, i ^ 2])
        send(r.players[ally], { signal: m.x, from: i });
      return;
    }
    if (m.a === 'concede') {
      r.game.finish(1 - (i % 2));
      frame(r);
      return;
    }
    if (m.a === 'play' && !r.game.play(i, m.k, m.x, m.y))
      send(u, { error: 'Invalid placement or energy.' });
    return;
  }
  if (
    m.a === 'partner' &&
    !r.rank &&
    !r.game &&
    i === 0 &&
    r.n === 4 &&
    r.players.length === 4 &&
    [1, 3].includes(m.index)
  ) {
    [r.players[2], r.players[m.index]] = [r.players[m.index], r.players[2]];
    r.players.forEach((p) => (p.ready = false));
    lobby(r);
    return;
  }
  if (m.a === 'ready') {
    u.ready = !u.ready;
    if (r.players.length === r.n && r.players.every((v) => v.ws && v.ready)) {
      r.game = new Match(r.players.map((v) => v.p));
      r.done = false;
      r.start = performance.now();
    }
    lobby(r);
  }
}
wss.on('connection', (ws) => {
  let u,
    count = 0,
    start = Date.now();
  ws.on('error', () => ws.terminate());
  ws.on('message', (raw) => {
    if (Date.now() - start >= 1000) {
      count = 0;
      start = Date.now();
    }
    if (++count > 24) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (!m || typeof m !== 'object') return;
    if (!u) {
      if (typeof m.token !== 'string' || !/^[a-f0-9]{64}$/.test(m.token))
        return ws.close();
      let id = crypto.createHash('sha256').update(m.token).digest('hex'),
        path = dir + '/' + id + '.json';
      u = users.get(id) || {
        path,
        p: fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : fresh(),
        name:
          String(m.name || 'Scout')
            .replace(/[^a-zA-Z0-9 _-]/g, '')
            .slice(0, 16) || 'Scout',
      };
      users.set(id, u);
      u.ws?.close(4001);
      u.ws = ws;
      if (!u.room)
        u.name =
          String(m.name || 'Scout')
            .replace(/[^a-zA-Z0-9 _-]/g, '')
            .slice(0, 16) || 'Scout';
      send(u, { profile: u.p, hello: true, resumed: !!u.room });
      if (u.room) {
        lobby(u.room);
        if (u.room.game) frame(u.room);
      }
    } else if (u.ws === ws) command(u, m);
  });
  ws.on('close', () => {
    if (u?.ws === ws) {
      u.ws = null;
      u.off = Date.now();
      if (u.room) lobby(u.room);
    }
  });
  ws.alive = true;
  ws.on('pong', () => (ws.alive = true));
});
setInterval(() => {
  for (let r of rooms.values()) {
    let g = r.game;
    if (!g || g.end) continue;
    let steps = 0;
    while (
      g.t * 1000 + 50 <= performance.now() - r.start &&
      steps++ < 8 &&
      !g.end
    )
      g.step();
    if (steps) frame(r);
  }
}, 80);
setInterval(() => {
  for (let ws of wss.clients) {
    if (!ws.alive) ws.terminate();
    else {
      ws.alive = false;
      ws.ping();
    }
  }
  for (let [id, u] of users)
    if (!u.ws && Date.now() - u.off > 30000) {
      leave(u);
      users.delete(id);
    }
}, 5000);
server.listen(process.env.PORT || 8080, () =>
  console.log('Scratch Arena running'),
);
