const $ = (id) => document.getElementById(id),
  app = $('app'),
  fieldCanvas = $('field'),
  sky = $('sky'),
  overlay = $('overlay'),
  grounds = [];
for (let j = 0; j < 3; j++) {
  let c = document.createElement('canvas');
  c.width = 720;
  c.height = 1120;
  ctx = c.getContext('2d');
  ctx.scale(40, 40);
  field(j);
  grounds.push(c);
}
function read(k, d) {
  try {
    return JSON.parse(localStorage.getItem('scratch.v1.' + k)) ?? d;
  } catch {
    return d;
  }
}
function write(k, v) {
  try {
    localStorage.setItem('scratch.v1.' + k, JSON.stringify(v));
  } catch {
    toast('Saving unavailable in this browser.');
  }
}
let prefs = read('prefs', {
    music: 16,
    fx: 52,
    wind: 14,
    numbers: true,
    shake: true,
    name: 'Scout' + Math.floor(Math.random() * 900),
    url: '',
  }),
  local = read('solo', fresh()),
  remote = null,
  screenName = '',
  chosen = 'cat',
  slot = -1,
  room = null,
  sock = null,
  live = false,
  retry,
  pulse,
  latency = 0,
  invite = new URLSearchParams(location.search).get('room') || '',
  pending = null,
  notice;
let P = () => remote || local;
function toast(s) {
  $('toast').textContent = s;
  clearTimeout(notice);
  notice = setTimeout(() => ($('toast').textContent = ''), 2700);
}
let ac,
  beat = 0,
  nextBeat = 0;
document.addEventListener('pointerdown', () => {
  if (!window.AudioContext) return;
  ac ??= new AudioContext();
  if (ac.state === 'suspended') ac.resume();
});
function tone(
  freq,
  d = 0.14,
  vol = 0.06,
  type = 'sine',
  end = freq,
  bus = 'fx',
  delay = 0,
) {
  if (!ac || !prefs[bus]) return;
  let o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime + delay;
  o.type = type;
  o.frequency.value = freq;
  o.frequency.exponentialRampToValueAtTime(end, t + d);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime((vol * prefs[bus]) / 100, t + 0.014);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + d + 0.01);
}
function sound(k) {
  if (k === 'hit') return tone(132, 0.085, 0.043, 'triangle', 49);
  let n = [...k].reduce((n, c) => n * 31 + c.charCodeAt(0), 1) >>> 0;
  if (['victory', 'pack', 'up', 'Evolve', 'defeat'].includes(k))
    return (
      k === 'defeat' ? [392, 330, 262, 196] : [330, 415, 494, 659, 988]
    ).forEach((v, i) =>
      tone(v + (n % 29), 0.37, 0.13, 'triangle', v, 'fx', i * 0.09),
    );
  if (k === 'ruin' || k === 'burst') tone(123, 0.48, 0.1, 'sawtooth', 28);
  else
    tone(
      190 + (n % 460),
      0.24,
      0.084,
      'triangle',
      k === 'energy' ? 1100 : 80 + (n % 830),
    );
}
function music() {
  if (!ac || T < nextBeat) return;
  nextBeat = T + (state?.t >= 120 ? 0.26 : 0.36);
  let f = [
    196, 247, 294, 392, 330, 294, 247, 220, 165, 196, 247, 330, 294, 220, 196,
    147,
  ][beat++ % 16];
  tone(f, 0.5, 0.085, 'triangle', f, 'music');
  if (beat % 4 === 1) {
    tone(f / 2, 1.2, 0.09, 'sine', f / 2, 'music');
    tone(85, 1.4, 0.08, 'sine', 119, 'wind');
  }
}
function header() {
  let p = P();
  return `<header><div class=row><button onclick="profile()">Lv ${level(p)} · ${remote ? 'Online' : 'Practice'}</button><span class=gold>◆ ${p.gold} gold</span><span style="color:#73e5df">♦ ${p.gems}</span></div><div class=row><button onclick="settings()">Settings</button><button title="Fullscreen" onclick="full()">⛶</button></div></header>`;
}
function full() {
  try {
    (document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen()
    ).catch(() => toast('Fullscreen unavailable'));
  } catch {
    toast('Fullscreen unavailable');
  }
}
function page(id, html) {
  screenName = id;
  app.innerHTML = (id === 'room' ? '' : header()) + html;
  app.scrollTop = 0;
  portraits();
}
function panel(id, title, html, back = 'home()', wide = false) {
  page(
    id,
    `<section class="panel stack ${wide ? '' : 'thin'}"><div class=row><h2>${title}</h2><button onclick="${back}">Back</button></div>${html}</section>`,
  );
}
function portraits() {
  document.querySelectorAll('canvas[data-k]').forEach((c) => {
    let k = c.dataset.k;
    portrait(c, k, P().cards[k]?.lv, P().skin);
  });
}
function home() {
  if (!room && !live && sock) disconnect();
  if (room) return lobby();
  page(
    'home',
    `<div class="home stack"><h1 class=brand>SCRATCH<br><strong>ARENA</strong></h1>
 <button class=primary onclick="friends()">Play with Friends</button>
 <div class=row><button class=sea onclick="onlineMenu()">Find match</button><button onclick="practice()">Practice</button></div>
 <div class=row><button onclick="deck()">My deck</button><button onclick="profile()">Rewards</button></div>
 <center class=eyebrow>${['Gull Harbor', 'Amber Reach', 'Winter Quay'][theme()]} &nbsp; • &nbsp; ${remote ? remote.cups + ' trophies' : local.wins + ' practice wins'}</center></div>`,
  );
}
function theme() {
  return P().wins >= 10 ? 2 : P().wins >= 3 ? 1 : 0;
}
function settings() {
  panel(
    'settings',
    'Settings',
    `<label>Player name<input id=name maxlength=16></label>
 <label>Online server <small> · blank for same host</small><input id=url placeholder="wss://your-server.example"></label>
 ${['music', 'fx', 'wind'].map((k, i) => `<label>${['Music', 'Sound effects', 'Ambience'][i]}<input type=range value=${prefs[k]} oninput="prefs.${k}=+this.value;write('prefs',prefs)"></label>`).join('')}
 ${['numbers', 'shake'].map((k, i) => `<label><input style="width:auto" type=checkbox ${prefs[k] ? 'checked' : ''} onchange="prefs.${k}=this.checked;write('prefs',prefs)"> ${['Damage numbers', 'Screen shake'][i]}</label>`).join('')}
 <button class=primary onclick="saveSettings()">Save settings</button><button onclick="guide()">Battle guide</button>`,
  );
  $('name').value = prefs.name;
  $('url').value = prefs.url;
}
function saveSettings() {
  let url = $('url').value.trim();
  if (url && !/^wss?:\/\//.test(url))
    return toast('Use a ws:// or wss:// address.');
  prefs.url = url;
  prefs.name =
    $('name')
      .value.replace(/[^a-zA-Z0-9 _-]/g, '')
      .trim() || 'Scout';
  write('prefs', prefs);
  disconnect();
  home();
}
function guide() {
  panel(
    'guide',
    'Battle guide',
    `<p>Play from the bottom. Tap a card, then the field. Spells can start anywhere. Tide moves up. Use 1–4 to select, and Esc to cancel.</p><p>Destroy the citadel or lead on towers at 3 minutes. A tie starts sudden death for up to 2 minutes, then total tower HP decides. Energy doubles at 1 minute remaining and triples in the final 30 seconds of overtime.</p><p>Blue and red bars show teams. STOP means stunned, CUT is bleeding, BURN is toxin. Arrows show speed changes, a gold bubble absorbs damage and a star marks evolution.</p><p>Practice and online rewards are separate. Open Play with Friends to connect before editing your online deck.</p>`,
    'settings()',
  );
}
function profile() {
  let p = P(),
    day = Math.floor(Date.now() / 86400000);
  panel(
    'profile',
    'Rewards',
    `<div class="stack block"><h3>${remote ? 'Online • ' + p.cups + ' trophies' : 'Practice'} · Level ${level(p)}</h3><progress max=180 value=${level(p) === 50 ? 180 : p.xp % 180}></progress><p>${p.xp} XP · ${p.wins} wins in ${p.games} battles</p></div>
 <h3>Challenges</h3>
 <p>Today · Finish 2 matches for 60 gold <b>${Math.min(2, p.day === day ? p.daily : 0)}/2</b><br>This week · Win 5 for 8 gems <b>${Math.min(5, p.week === Math.floor((day + 3) / 7) ? p.weekly : 0)}/5</b><br>Monthly season · 3 gems per 10 points <b>${p.month === new Date().toISOString().slice(0, 7) ? p.season : 0} pts</b><br>Earn 3 points for a win and 1 for a loss. Rewards apply automatically.</p>
 <h3>Achievements</h3><p>${[1, 10, 50].map((n) => (p.wins >= n ? '✓ ' : '') + n + ' wins').join(' · ')} · 3 gems each<br>3 wins unlock Amber Reach and ShockWave. 10 unlock Winter Quay.</p>
 <h3>Squad colors</h3><div class="row spread">${['Team', 'Gold', 'Orchid'].map((n, i) => `<button style="border-color:${[blue, gold, violet][i]}" onclick="change({a:'skin',i:${i}})">${n}<br>${p.skin === i ? 'Equipped' : p.skins.includes(i) ? 'Equip' : '8 ♦'}</button>`).join('')}</div>`,
  );
}
function cardHTML(k, fn, extra = '', hand = false) {
  let c = C[k];
  return `<button class="card ${c.rarity} ${extra}" onclick="${fn}" title="${c.name} · ${c.info}"><canvas width=200 height=200 data-k=${k}></canvas><i>${c.cost}</i>${hand ? '' : `<em>${P().cards[k].lv}</em>`}<span>${c.name}</span></button>`;
}
function deck() {
  let p = P(),
    c = C[chosen],
    l = p.cards[chosen],
    [g, x, d] = cost(l),
    scroll = screenName === 'deck' ? app.scrollTop : 0;
  panel(
    'deck',
    'My deck',
    `<div class=row><small>${remote ? 'Online' : 'Practice'} · ${(p.deck.reduce((a, k) => a + C[k].cost, 0) / 8).toFixed(1)} avg. energy</small><small>${slot < 0 ? 'Select a slot to replace' : 'Pick a reserve below'}</small></div>
 <div class=grid>${p.deck.map((k, i) => cardHTML(k, `slot=${i};chosen='${k}';deck()`, slot === i ? 'chosen' : '')).join('')}</div>
 <div class="detail block"><canvas width=220 height=220 data-k=${chosen}></canvas><div class=stack><h3>${c.name} · Lv ${l.lv} <small>${c.rarity} · ${c.flags.includes('s') ? 'Spell' : c.flags.includes('h') ? 'Building' : c.flags.includes('f') ? 'Flying' : 'Ground'}</small></h3><p>${c.info}<br><b>${Math.round(c.hp * (1 + 0.009 * (l.lv - 1)))} HP · ${c.dmg} base damage · ${c.cd}s interval</b><br>${l.xp}/${x} XP · ${l.dup}/${d} copies · ${l.lv >= 5 ? (l.master ? 'Mastered' : l.uses + '/50 mastery') : 'Mastery at Lv 5'}</p></div></div>
 <div class=row>${slot >= 0 && !p.deck.includes(chosen) ? `<button class=sea onclick="swap()">Replace ${C[p.deck[slot]].name}</button>` : ''}<button class=primary ${l.lv === 50 || p.gold < g || l.dup < d || l.xp < x ? 'disabled' : ''} onclick="change({a:'up',k:chosen})">Upgrade · ${g} gold</button><button ${p.gold < 20 ? 'disabled' : ''} onclick="change({a:'pack',k:chosen})">4 copies · 20 gold</button></div>
 <small>Packs include this card and 3 random copies. Lv 10 unlocks a new portrait, Lv 15 a path and Lv 20 a star frame.</small>
 ${l.lv >= 15 ? `<div class=row>${[c.flags.includes('s') ? 'Width +10%' : 'Vitality +6%', chosen === 'gen' ? 'Faster production' : 'Power +6%'].map((n, i) => `<button class="${l.path === i + 1 ? 'sea' : ''}" onclick="change({a:'path',k:chosen,i:${i + 1}})">${n}</button>`).join('')}</div>` : ''}
 <h3>Reserves</h3><div class=grid>${keys
   .filter((k) => !p.deck.includes(k))
   .map((k) =>
     cardHTML(k, `chosen='${k}';deck()`, chosen === k ? 'chosen' : ''),
   )
   .join('')}</div>
 <h3>Central tower</h3><p>${C.shock.info} Evolution stuns opposing troops for 2.5s. Both teammates must equip it in pairs.</p><button ${p.wins < 3 ? 'disabled' : ''} onclick="change({a:'tower'})">${p.wins < 3 ? 'ShockWave · Win 3 matches' : p.tower ? 'ShockWave equipped · Switch to Citadel' : 'Equip ShockWave'}</button>`,
    'home()',
    true,
  );
  app.scrollTop = scroll;
}
function swap() {
  let d = [...P().deck];
  d[slot] = chosen;
  slot = -1;
  change({ a: 'deck', d });
}
function change(m) {
  if (remote) send(m);
  else {
    const before = m.a === 'pack' ? JSON.parse(JSON.stringify(local)) : null;
    edit(local, m);
    write('solo', local);
    refresh();
    if (before) showCopies(before);
  }
  sound(m.a);
}
function showCopies(before) {
  const copies = keys.flatMap((k) =>
    Array(Math.max(0, P().cards[k].dup - before.cards[k].dup)).fill(k),
  );
  if (copies.length !== 4) return;
  overlay.hidden = false;
  overlay.className = 'won';
  overlay.innerHTML = `<div class="panel thin stack"><center class=eyebrow>Added to collection</center><h2>Four new copies</h2><div class=reveal>${copies.map((k, i) => `<div style="animation-delay:${i * 0.11}s"><canvas width=200 height=200 data-k="${k}"></canvas>${C[k].name}</div>`).join('')}</div><button class=primary onclick="overlay.hidden=true;overlay.innerHTML=''">Collect</button></div>`;
  portraits();
}
function refresh() {
  if (screenName === 'deck') deck();
  if (screenName === 'profile') profile();
}
