let game,
  state,
  prev,
  received = 0,
  seat = 0,
  hand = [],
  energy = 0,
  sel = null,
  aim = null,
  events = [],
  acc = 0,
  last = 0,
  resultPending = false,
  showAt = 0,
  botTime = 0;
function practice() {
  disconnect();
  stop();
  let bot = fresh();
  bot.deck = pick([
    starter,
    'duck z mask cat tide sea guard lime'.split(' '),
    'wave ice ram fire orb pho eng cat'.split(' '),
  ]);
  game = new Match([local, bot]);
  begin(0);
  sync();
}
function begin(i) {
  seat = i;
  const pair = !!room && room.size === 4 && i >= 0;
  $('partner').hidden = !pair;
  $('match').classList.toggle('pairs', pair);
  app.hidden = true;
  $('match').hidden = false;
  screenName = 'fight';
  hand = [];
  energy = 0;
  sel = null;
  aim = null;
  events = [];
  acc = 0;
  botTime = 1.6;
  for (let k of ['energyRow', 'bar', 'hand']) $(k).hidden = i < 0;
  $('hint').textContent =
    i < 0
      ? 'Spectating • Blue defends the bottom.'
      : 'Pick a card, then tap the field. Defend your bottom towers.';
}
function stop() {
  game = state = prev = null;
  events = [];
  resultPending = false;
  overlay.hidden = true;
  $('match').hidden = true;
  app.hidden = false;
}
function sync() {
  let p = game.p[0],
    snapshot = game.state();
  snapshot.u = snapshot.u.map((u) => ({ ...u }));
  receive({ state: snapshot, hand: p.d.slice(0, 5), energy: p.e, me: 0 });
}
function ai() {
  let p = game.p[1],
    choices = p.d.slice(0, 4).filter((k) => C[k].cost <= p.e);
  if (!choices.length) return;
  let threat = game.u
    .filter((u) => !u.s && !u.tower)
    .sort((a, b) => a.y - b.y)[0];
  let flyers = threat && C[threat.k].flags.includes('f');
  let crowded = threat && game.near({ ...threat, s: 1 }, 2.6).length >= 3;
  let response = choices.filter((k) =>
    flyers
      ? C[k].flags.includes('a') || k === 'tide'
      : crowded
        ? ['wave', 'tide', 'orb', 'tox'].includes(k)
        : false,
  );
  if (
    !threat &&
    p.e < 4 &&
    game.t < 120 &&
    game.u.some((u) => u.s === 1 && !u.tower)
  )
    return;
  let k = pick(response.length ? response : choices),
    x = threat && threat.y < 17 ? threat.x : pick([4, 14]),
    y =
      threat && threat.y < 11 ? clamp(threat.y - 2, 2, 12) : pick([8, 11, 12]);
  if (threat && y < 11 && C[k].flags.includes('r'))
    y = Math.max(2, threat.y - C[k].range * 0.86);
  let damaged = game.u.find(
    (u) => u.s === 0 && u.k === 'fort' && u.h < u.max * 0.5,
  );
  if (!threat && damaged) x = damaged.x;
  if (C[k].flags.includes('s')) {
    if (!threat && choices.some((k) => !C[k].flags.includes('s')))
      k = choices.find((k) => !C[k].flags.includes('s'));
    else {
      x = threat?.x || x;
      y = threat?.y || 21;
      if (k === 'tide') y = Math.max(0, y - 1);
    }
  }
  game.play(1, k, x, y);
}
function receive(m) {
  let a = m.state;
  prev = state;
  state = a;
  received = performance.now();
  for (let e of a.fx) {
    events.push({
      ...e,
      time: performance.now() / 1000,
      life:
        a.end && e.k === 'ruin'
          ? 1.65
          : e.k === 'Evolve'
            ? 1.35
            : e.k === 'ruin'
              ? 1
              : 0.56,
    });
    if (!['goo', 'fall'].includes(e.k))
      sound(
        e.k === 'drop' || e.k === 'cast'
          ? e.k + e.n
          : e.k === 'burst'
            ? 'burst'
            : e.k,
      );
  }
  if (m.allyEnergy !== undefined)
    $('ally').textContent = 'Ally · ' + m.allyEnergy + '/10';
  if (m.hand) {
    if (Math.floor(m.energy) > Math.floor(energy) && energy) sound('energy');
    energy = m.energy;
    if (hand.join() !== m.hand.join()) {
      hand = m.hand;
      sel = null;
      $('hand').innerHTML = hand
        .slice(0, 4)
        .map((k, i) => cardHTML(k, `selectCard(${i})`, '', true))
        .join('');
      portraits();
    }
    $('energy').textContent = 'Energy ' + Math.floor(energy) + ' / 10';
    $('next').textContent = 'Next · ' + C[hand[4]].name;
    $('bar').firstElementChild.style.width = energy * 10 + '%';
    handStyle();
  }
  let seconds = Math.max(0, Math.ceil((a.t >= 180 ? 300 : 180) - a.t));
  $('clock').textContent =
    (a.t >= 180 ? 'OT ' : '') +
    Math.floor(seconds / 60) +
    ':' +
    String(seconds % 60).padStart(2, '0') +
    (a.t >= 270 ? ' ×3' : a.t >= 120 ? ' ×2' : '');
  $('net').textContent = game
    ? 'Practice • AI'
    : (seat < 0 ? 'Watch' : seat % 2 ? 'Red' : 'Blue') +
      ' · ' +
      (m.online?.includes(false)
        ? 'Player offline'
        : latency
          ? latency + ' ms'
          : 'Live');
  if (a.end && !prev?.end) {
    let win = a.end.w === seat % 2,
      draw = a.end.w < 0;
    if (game && a.t >= 20 && Object.keys(game.p[0].used).length) {
      reward(local, game.p[0], win, false, draw);
      write('solo', local);
    }
    resultPending = true;
    showAt =
      performance.now() + (a.fx.some((e) => e.k === 'ruin') ? 1560 : 850);
    sound(draw || seat < 0 ? 'done' : win ? 'victory' : 'defeat');
  }
}
function results() {
  resultPending = false;
  let a = state,
    win = a.end.w === seat % 2,
    draw = a.end.w < 0;
  overlay.className = win && !draw && seat >= 0 ? 'won' : 'lost';
  overlay.hidden = false;
  overlay.innerHTML = `<div class="panel thin stack"><center class=eyebrow>${Math.floor(a.t / 60)}m ${Math.floor(a.t % 60)}s · Match complete</center><center><h2 class=gold>${draw ? 'Draw' : seat < 0 ? (a.end.w ? 'Red wins' : 'Blue wins') : win ? 'Victory!' : 'Defeat'}</h2></center>
 ${a.score.map((s, i) => `<div class="block row"><b>${i ? 'Red' : 'Blue'}</b> ${Math.floor(s / 100000)} ${Math.floor(s/100000)===1?"tower":"towers"} · ${s % 100000} HP<small style="width:100%">${a.summary[i].cards} ${a.summary[i].cards===1?"card":"cards"} · ${a.summary[i].energy} energy · ${a.summary[i].damage} tower damage</small></div>`).join('')}
 ${seat < 0 ? '' : `<p>${a.t < 20 ? 'Short match · No rewards' : 'Balance · ' + P().gold + ' gold · ' + P().gems + ' gems · ' + P().xp + ' XP'}</p><button class=primary onclick="rematch()">${game || room?.list.length === room?.size ? 'Rematch' : 'New room'}</button>`}
 <button onclick="leaveRoom()">Main menu</button></div>`;
}
function rematch() {
  if (game) return practice();
  if (!room || room.list.length < room.size) {
    leaveRoom();
    return friends();
  }
  stop();
  lobby();
  send({ a: 'ready' });
}
function exitMatch() {
  if (!state) return;
  if (!state.end && seat >= 0) {
    if (!confirm('Concede this match?')) return;
    if (game) {
      game.finish(1);
      sync();
      return;
    }
    if (live) {
      send({ a: 'concede' });
      return;
    }
  }
  leaveRoom();
}
function handStyle() {
  [...$('hand').children].forEach((el, i) => {
    el.classList.toggle('chosen', hand[i] === sel);
    el.classList.toggle('dim', energy < C[hand[i]].cost);
  });
}
function selectCard(i) {
  if (!state || state.end || seat < 0) return;
  sel = sel === hand[i] ? null : hand[i];
  handStyle();
  sound('select');
  $('hint').textContent = sel
    ? C[sel].name + ' · ' + C[sel].info
    : 'Choose a card.';
  aim = { x: 9, y: 17 };
}
function point(e) {
  let r = fieldCanvas.getBoundingClientRect();
  aim = {
    x: (18 * (e.clientX - r.left)) / r.width,
    y: (28 * (e.clientY - r.top)) / r.height,
  };
}
fieldCanvas.onpointermove = point;
fieldCanvas.onpointerdown = point;
fieldCanvas.onpointerup = (e) => {
  if (!state || state.end || !sel) return;
  point(e);
  if (aim.x < 0 || aim.x > 18 || aim.y < 0 || aim.y > 28) return;
  let { x, y } = aim;
  if (energy < C[sel].cost) return toast('Need ' + C[sel].cost + ' energy');
  if (!C[sel].flags.includes('s') && y < 15)
    return toast('Deploy on your side of the river');
  if (game) {
    if (!game.play(0, sel, x, y)) return toast('Move away from buildings');
    sync();
  } else send({ a: 'play', k: sel, x, y: seat % 2 ? 28 - y : y });
  sel = null;
  handStyle();
  $('hint').textContent = 'Choose a card or press 1–4.';
};
window.onkeydown = (e) => {
  if (!state || e.repeat) return;
  if ('1234'.includes(e.key)) selectCard(+e.key - 1);
  if (e.key === 'Escape') {
    sel = null;
    handStyle();
  }
};
let skyTime = -1;
function loop(now) {
  let dt = Math.min(0.2, (now - last) / 1000);
  last = now;
  T = now / 1000;
  music();
  if (game && !state.end) {
    acc += dt;
    while (acc >= 0.05 && !game.end) {
      acc -= 0.05;
      if (game.t >= botTime) {
        ai();
        botTime = game.t + 0.8 + Math.random() * 1.4;
      }
      game.step();
      sync();
    }
  }
  if (state) {
    if (state.end && !resultPending) {
      requestAnimationFrame(loop);
      return;
    }
    if (!live && !game) $('net').textContent = 'Reconnecting…';
    if (resultPending && now >= showAt) results();
    events = events.filter((e) => T - e.time < e.life);
    ctx = fieldCanvas.getContext('2d');
    render(
      state,
      prev,
      clamp((now - received) / (game ? 50 : 80), 0, 1),
      seat === 1 || seat === 3,
      aim,
      sel,
      events,
      theme(),
      prefs.numbers,
      prefs.shake,
    );
  } else if (T - skyTime > (screenName === 'home' ? 0.06 : 0.4)) {
    skyTime = T;
    let w = innerWidth,
      h = innerHeight;
    if (sky.width !== w || sky.height !== h) {
      sky.width = w;
      sky.height = h;
    }
    ctx = sky.getContext('2d');
    if (w < h) {
      let scale = Math.min(w / 725, h / 1100);
      box(0, 0, w, h, '#3286b1');
      at(
        w * 0.5 - 1450 * 0.69 * scale,
        h * 0.46 - 900 * 0.57 * scale,
        scale,
        () => landscape(1450, 900),
      );
    } else landscape(w, h);
  }
  requestAnimationFrame(loop);
}
if (invite) friends();
else home();
requestAnimationFrame(loop);
