'use strict';
const C = {},
  clamp = (n, a, b) => Math.max(a, Math.min(n, b)),
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
  pick = (a) => a[Math.floor(Math.random() * a.length)];
function card(
  k,
  name,
  color,
  cost,
  hp,
  dmg,
  cd,
  speed,
  range,
  info,
  flags = '',
  rarity = 'Rare',
) {
  C[k] = {
    k,
    name,
    color: '#' + color,
    cost,
    hp,
    dmg,
    cd,
    speed,
    range,
    info,
    flags,
    rarity,
  };
}
card(
  'wave',
  'Wave God',
  '1ba7cd',
  5,
  1500,
  150,
  5,
  1.5,
  4,
  'Piercing waves push 1.2 tiles. Death floods a 5-tile radius for 5s, slowing foes and speeding allies by 20%.',
  'a',
  'Legendary',
);
card(
  'tide',
  'Tide',
  '317ee6',
  4,
  0,
  140,
  0,
  0,
  0,
  'Sweeps 9 tiles toward the enemy, pushing 1.2 tiles. Each target takes one hit.',
  's',
);
card(
  'cat',
  'Scratchy',
  'ec7634',
  3,
  650,
  70,
  2.5,
  2,
  0.75,
  'Claws refresh a 5s bleed, capped at 25 base damage per application. Then 5s immunity.',
  '',
  'Common',
);
card(
  'tox',
  'Skillet',
  '81b533',
  4,
  350,
  150,
  5,
  1.65,
  2.8,
  'Splash attack. Every 8s nearby foes burn for 50 every 2s over 6s.',
);
card(
  'sea',
  'Poseidon',
  '5450b3',
  5,
  500,
  50,
  5,
  1.7,
  2,
  'Every second strike deals 120. Opens a 4-tile rift for 15s, dealing 50 every 2.5s, up to 300.',
  '',
  'Legendary',
);
card(
  'duck',
  'Super Duck',
  'f1a62a',
  4,
  450,
  200,
  3,
  1.65,
  1,
  'Four 80 HP ducklings arrive after 2s and every 60s. They last 30s.',
  '',
  'Epic',
);
card(
  'bird',
  'Eagle',
  'aa633d',
  4,
  550,
  125,
  2.3,
  2.5,
  1,
  'Every fifth hit has a 25% chance to charge a stunning sonic boom. Drops slowing yolk on death.',
  'af',
  'Epic',
);
card(
  'death',
  'Death',
  '575073',
  5,
  600,
  110,
  3,
  2.45,
  1,
  '10% chance to reap a troop within 5 tiles with ≤700 max HP on entry. Heals 8% of victims’ max HP on strike kills.',
  '',
  'Legendary',
);
card(
  'rock',
  'Titan',
  '928679',
  5,
  1400,
  130,
  5,
  1.35,
  1,
  'Stomps at towers. Survives at 1 HP once, untargetable for 6s with +50 damage. Area hits still work.',
  'b',
  'Epic',
);
card(
  'fire',
  'FireWork',
  'd44942',
  3,
  750,
  90,
  2,
  1.6,
  4.1,
  'Ground only. Evolves with 450 HP, 125 damage and two 30-point rockets. Explodes on final defeat.',
  'r',
  'Epic',
);
card(
  'mask',
  'Voodoo',
  '9549ac',
  5,
  850,
  60,
  0.5,
  1.4,
  3.1,
  'Curse rises to 4× as HP falls, refreshed every 2s. Summons a laser witch who warps at 30% HP and leaves a tornado and void.',
  'ar',
  'Legendary',
);
card(
  'z',
  'Zombies',
  '65976b',
  5,
  150,
  70,
  2.4,
  1.55,
  0.75,
  'Six walkers share one quake. First survivor at ≤50 HP calls three hunters who favor heavy foes.',
  '',
);
card(
  'lime',
  'Slime',
  '68bb39',
  2,
  350,
  100,
  1,
  1.75,
  0.7,
  'Leaves sticky goo and splits into two little slimes at 35% power.',
  '',
  'Common',
);
card(
  'knight',
  'Mirror Knight',
  '719fba',
  4,
  890,
  110,
  1.8,
  1.6,
  1,
  'Reflects 35% of direct projectile damage back at the shooter.',
);
card(
  'ice',
  'Frost Archer',
  '5ac2dd',
  3,
  340,
  68,
  1.4,
  1.6,
  5,
  'Three consecutive arrows on one foe freeze it for 1.5s.',
  'ar',
);
card(
  'eng',
  'Goblin Engineer',
  'ba8543',
  4,
  390,
  65,
  1.6,
  1.6,
  1,
  'Builds a 24s anti-air sentry on deployment.',
);
card(
  'ram',
  'Thunder Ram',
  '4976bf',
  4,
  780,
  150,
  2.6,
  3.1,
  1,
  'Rushes buildings. First impact delivers 110 splash damage and a short stun.',
  'b',
);
card(
  'orb',
  'Gravity Orb',
  '8748c5',
  3,
  0,
  35,
  0,
  0,
  0,
  'Pulls troops inward for 3s. Deals 35 damage each second.',
  's',
);
card(
  'guard',
  'Guardian',
  'd59239',
  4,
  800,
  85,
  2,
  1.55,
  1,
  'Grants nearby allies a 180-point shield for 6s on arrival.',
);
card(
  'copy',
  'Mimic',
  'd36178',
  4,
  400,
  75,
  1.6,
  2,
  1,
  'Copies the last opposing troop at 80% HP and strength. Defaults to a melee fighter.',
  '',
  'Epic',
);
card(
  'pho',
  'Phoenix',
  'eb5831',
  5,
  680,
  115,
  1.9,
  2,
  3.2,
  'Leaves a fragile egg. Protect it for 5s to revive once.',
  'afr',
  'Legendary',
);
card(
  'clock',
  'Timekeeper',
  '36958a',
  3,
  430,
  62,
  1.6,
  1.55,
  4,
  'Enemies within 4 tiles attack 35% slower.',
  'ar',
);
card(
  'gen',
  'Energy Mill',
  'b960ad',
  4,
  650,
  0,
  0,
  0,
  0,
  'Produces one energy every 6s for 38s. Defend it to profit.',
  'h',
);
card(
  'tur',
  'Lookout',
  '88755d',
  3,
  440,
  65,
  1.1,
  0,
  5.4,
  'A sentry that targets ground and air for 24s.',
  'har',
);
const keys = Object.keys(C),
  starter = 'cat fire lime wave tide bird rock ice'.split(' ');
card('baby', 'Duckling', 'f1bb32', 0, 80, 100, 2.7, 2, 0.65, '');
card('tiny', 'Droplet', '76ca40', 0, 122.5, 35, 1, 2, 0.6, '');
card('witch', 'Witch', 'a04bc6', 0, 310, 65, 1.5, 1.7, 4, '', 'ar');
card('egg', 'Egg', 'ffd990', 0, 210, 0, 0, 0, 0, '', 'h');
card('fort', 'Beacon', '477aaa', 0, 2700, 82, 1.2, 0, 6, '', 'har');
card('king', 'Citadel', '446796', 0, 5000, 110, 1.3, 0, 6, '', 'har');
card(
  'shock',
  'ShockWave',
  '4769cb',
  0,
  5000,
  150,
  4,
  0,
  6,
  'Stuns for 1s. Evolves with 3500 HP, 200 damage and 2s stun.',
  'ha',
);
function fresh() {
  return {
    xp: 0,
    gold: 0,
    gems: 0,
    wins: 0,
    games: 0,
    cups: 0,
    deck: [...starter],
    cards: Object.fromEntries(
      keys.map((k) => [k, { lv: 1, xp: 0, dup: 0, uses: 0 }]),
    ),
    tower: false,
    skin: 0,
    skins: [0],
    season: 0,
  };
}
function level(p) {
  return Math.min(50, 1 + Math.floor(p.xp / 180));
}
function cost(c) {
  return [25 + c.lv * 5, 12 + c.lv * 2, Math.ceil(c.lv / 10)];
}
function edit(p, m) {
  let c = keys.includes(m.k) && p.cards[m.k];
  if (
    m.a === 'deck' &&
    Array.isArray(m.d) &&
    m.d.length === 8 &&
    new Set(m.d).size === 8 &&
    m.d.every((k) => keys.includes(k))
  )
    p.deck = m.d;
  if (m.a === 'tower' && p.wins >= 3) p.tower = !p.tower;
  if (m.a === 'skin' && [0, 1, 2].includes(m.i)) {
    if (!p.skins.includes(m.i) && p.gems >= 8) {
      p.gems -= 8;
      p.skins.push(m.i);
    }
    if (p.skins.includes(m.i)) p.skin = m.i;
  }
  if (c && m.a === 'path' && c.lv >= 15) c.path = m.i === 1 ? 1 : 2;
  if (c && m.a === 'up') {
    let [g, x, d] = cost(c);
    if (c.lv < 50 && p.gold >= g && c.xp >= x && c.dup >= d) {
      c.lv++;
      c.xp -= x;
      c.dup -= d;
      p.gold -= g;
    }
  }
  if (c && m.a === 'pack' && p.gold >= 20) {
    p.gold -= 20;
    c.dup++;
    for (let i = 0; i < 3; i++) p.cards[pick(keys)].dup++;
  }
}
function reward(p, q, won, ranked, draw) {
  let day = Math.floor(Date.now() / 86400000),
    week = Math.floor((day + 3) / 7),
    month = new Date().toISOString().slice(0, 7);
  if (p.day !== day) {
    p.day = day;
    p.daily = 0;
  }
  if (p.week !== week) {
    p.week = week;
    p.weekly = 0;
  }
  if (p.month !== month) {
    p.month = month;
    p.season = 0;
  }
  p.games++;
  p.daily++;
  p.season += won ? 3 : 1;
  if (won) {
    p.wins++;
    p.weekly++;
  }
  p.xp += won ? 100 : 55;
  p.gold += won ? 50 : 25;
  p.gems += +won;
  if (p.daily === 2) p.gold += 60;
  if (won && p.weekly === 5) p.gems += 8;
  if ([1, 10, 50].includes(p.wins) && won) p.gems += 3;
  if (p.season % 10 < (won ? 3 : 1)) p.gems += 3;
  if (ranked && !draw) p.cups = Math.max(0, p.cups + (won ? 25 : -12));
  for (let k of p.deck) {
    let c = p.cards[k];
    c.xp += 5 + (q.used[k] || 0) * 3;
    c.uses += q.used[k] || 0;
    if (c.lv >= 5 && !c.master && c.uses >= 50) {
      c.master = true;
      p.gems += 4;
    }
  }
  for (let i = 0; i < 4; i++) p.cards[pick(p.deck)].dup++;
}
class Match {
  constructor(profiles) {
    this.t = 0;
    this.id = 0;
    this.u = [];
    this.z = [];
    this.b = [];
    this.events = [];
    this.last = [];
    this.groups = {};
    this.towerDamage = [0, 0];
    this.p = profiles.map((p, i) => ({
      side: i % 2,
      e: 5,
      d: [...p.deck],
      used: {},
      p,
    }));
    for (let s of [0, 1])
      for (let x of [4, 14, 9])
        this.add(
          x === 9
            ? profiles.filter((_, i) => i % 2 === s).every((p) => p.tower)
              ? 'shock'
              : 'king'
            : 'fort',
          s,
          x,
          s ? (x === 9 ? 2 : 5) : x === 9 ? 26 : 23,
          1,
          { tower: true, r: x === 9 ? 1.25 : 1 },
        );
  }
  fx(k, a, n = '', s = a.s) {
    this.events.push({ k, x: a.x, y: a.y, n, s });
  }
  add(k, i, x, y, f = 1, opt = {}) {
    let c = C[k],
      u = {
        id: ++this.id,
        k,
        i,
        s: i % 2,
        x,
        y,
        f,
        h: c.hp * f,
        max: c.hp * f,
        r: c.flags.includes('h')
          ? 0.72
          : ['rock', 'wave'].includes(k)
            ? 0.58
            : 0.39,
        cd: 0.48,
        age: 0,
        spec: k === 'duck' ? 2 : 0,
        hits: 0,
        m: 1,
        ...opt,
      };
    this.u.push(u);
    this.bound(u);
    return u;
  }
  play(i, k, x, y) {
    let p = this.p[i];
    if (
      this.end ||
      !p ||
      !keys.includes(k) ||
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      x < 0 ||
      x > 18 ||
      y < 0 ||
      y > 28
    )
      return false;
    let a = p.d.indexOf(k),
      c = C[k],
      s = p.side;
    if (
      a < 0 ||
      a > 3 ||
      p.e < c.cost ||
      (!c.flags.includes('s') &&
        ((s ? 28 - y : y) < 15 ||
          this.u.some(
            (u) =>
              u.h > 0 &&
              C[u.k].flags.includes('h') &&
              dist(u, { x, y }) < u.r + 0.6,
          )))
    )
      return false;
    p.e -= c.cost;
    p.d.push(...p.d.splice(a, 1));
    p.used[k] = (p.used[k] || 0) + 1;
    let l = p.p.cards[k],
      f = 1 + 0.009 * (l.lv - 1),
      v = { x, y, s, i, f, k };
    this.fx('drop', v, k);
    if (c.flags.includes('s') && l.path === 2) v.f *= 1.06;
    if (k === 'tide')
      this.shot(
        v,
        { x, y: y + (s ? 1 : -1) },
        (140 + Math.min(1, l.lv - 1) * 10 + Math.max(0, l.lv - 2) * 1.2) *
          (l.path === 2 ? 1.06 : 1),
        9,
        l.path === 1 ? 2.8 : 2.55,
        1.2 + 0.01 * (l.lv - 1),
      );
    else if (k === 'orb') this.zone('orb', v, l.path === 1 ? 3.3 : 3, 3);
    else {
      if (k === 'copy' && this.last[1 - s]) {
        k = this.last[1 - s];
        f *= 0.8;
      } else if (k !== 'copy' && !c.flags.includes('h')) this.last[s] = k;
      let g = ++this.id;
      for (let j = 0; j < (k === 'z' ? 6 : 1); j++) {
        let u = this.add(
          k,
          i,
          x + (k === 'z' ? (j % 3) - 1 : 0),
          y + (j >= 3 ? 0.85 : 0),
          f,
          { g, lv: l.lv, skin: p.p.skin },
        );
        if (l.path === 1) u.h = u.max *= 1.06;
        if (l.path === 2) {
          u.f *= 1.06;
          if (k === 'gen') u.fast = 1;
        }
        if (k === 'death' && Math.random() < 0.1) {
          let e = this.near(u, 5).find(
            (t) => !C[t.k].flags.includes('h') && t.max <= 700,
          );
          if (e) {
            this.fx('Soul', e);
            this.hit(e, e.h + (e.sh || 0), u);
          }
        }
        if (k === 'guard')
          for (let t of this.u)
            if (!t.tower && t.s === s && dist(u, t) < 3.5) {
              t.sh = 180;
              t.until = this.t + 6;
            }
        if (k === 'eng') this.add('tur', i, x + 1, y, f);
        if (k === 'mask') this.add('witch', i, x - 1, y, f);
      }
    }
    return true;
  }
  bound(u) {
    u.x = clamp(u.x, u.r, 18 - u.r);
    u.y = clamp(u.y, u.r, 28 - u.r);
    if (
      Math.abs(u.y - 14) < 1 &&
      !C[u.k].flags.includes('f') &&
      Math.min(Math.abs(u.x - 4), Math.abs(u.x - 14)) > 1.16
    )
      u.y = u.y < 14 ? 13 : 15;
  }
  near(u, r) {
    return this.u.filter((v) => v.h > 0 && v.s !== u.s && dist(v, u) <= r);
  }
  zone(k, u, r, d, x = u.x, y = u.y) {
    this.z.push({ k, x, y, s: u.s, i: u.i, f: u.f, r, d, age: 0, seen: {} });
    this.fx(k, { x, y, s: u.s });
  }
  stun(u, d) {
    if (!C[u.k].flags.includes('h') && !(u.safe > this.t)) {
      u.st = this.t + d;
      u.safe = u.st + 0.8;
    }
  }
  push(v, a, r) {
    if (!C[v.k].flags.includes('h')) {
      let d = dist(v, a) || 1;
      v.dx = ((v.x - a.x) / d) * r;
      v.dy = ((v.y - a.y) / d) * r;
    }
  }
  hit(v, n, a, direct = false) {
    if (!v || v.h <= 0) return;
    if (v.tower && !a.tower)
      n *= a.k === 'mask' ? 0.18 : ['tide', 'orb'].includes(a.k) ? 0.35 : 1;
    let b = Math.min(v.sh || 0, n);
    v.sh = (v.sh || 0) - b;
    n -= b;
    if (v.tower) this.towerDamage[1 - v.s] += Math.min(n, v.h);
    v.h -= n;
    v.hurt = this.t + 0.14;
    if (n >= 5) this.fx('hit', v, Math.round(n));
    let k = v.k;
    if (v.h > 0) {
      if (k === 'witch' && !v.warp && v.h <= v.max * 0.3) {
        let e = this.near(v, 40)
          .filter((e) => !C[e.k].flags.includes('h'))
          .sort((a, b) => a.h - b.h)[0];
        if (e) {
          v.warp = 1;
          this.fx('Warp', v);
          v.x = e.x;
          v.y = e.y;
          this.fx('Warp', v);
        }
      }
      if (k === 'z' && !v.child && v.h <= 50 * v.f && !this.groups['z' + v.g]) {
        this.groups['z' + v.g] = 1;
        this.fx('Rise', v);
        for (let j = -1; j <= 1; j++)
          this.add('z', v.i, v.x + j, v.y, v.f, { child: 1, g: v.g });
      }
      return;
    }
    if (!v.ev && ['rock', 'fire', 'shock'].includes(k)) {
      v.ev = 1;
      this.fx('Evolve', v, k);
      v.cd = 0.25;
      if (k === 'rock') {
        v.h = 1;
        v.inv = this.t + 6;
      } else {
        v.h = v.max = (k === 'shock' ? 3500 : 450) * v.f;
        if (k === 'shock') for (let e of this.near(v, 40)) this.stun(e, 2.5);
      }
      return;
    }
    if (a.k === 'death' && direct && a.h > 0 && !C[k].flags.includes('h')) {
      a.h = Math.min(a.max, a.h + v.max * 0.08);
      this.fx('Harvest', a);
    }
    this.fx(v.tower ? 'ruin' : 'fall', v, k);
    if (v.tower && k !== 'fort') this.finish(1 - v.s);
    if (k === 'wave') this.zone('flood', v, 5, 5);
    if (k === 'bird') {
      this.zone('yolk', v, 2.4, 5);
      this.fx('crack', v);
    }
    if (k === 'witch') {
      this.zone('twist', v, 2, 3);
      this.zone('void', v, 2, 10);
    }
    if (k === 'fire') this.blast(v, 2, 50);
    if (k === 'lime')
      for (let j of [-1, 1]) this.add('tiny', v.i, v.x + j * 0.5, v.y, v.f);
    if (k === 'pho' && !v.rev) this.add('egg', v.i, v.x, v.y, v.f);
  }
  blast(u, r, n, st = 0, push = 0) {
    this.fx(['z', 'rock', 'ram'].includes(u.k) ? 'quake' : 'burst', u, r);
    for (let v of this.near(u, r)) {
      this.hit(v, n * u.f, u);
      if (st) this.stun(v, st);
      if (push) this.push(v, u, push);
    }
  }
  shot(u, v, n, len = 0, r = 0, push = 0, offset = 0) {
    let d = dist(u, v) || 1;
    this.b.push({
      id: ++this.id,
      k: u.k,
      s: u.s,
      x: u.x + offset,
      y: u.y,
      dx: (v.x - u.x) / d,
      dy: (v.y - u.y) / d,
      n,
      len,
      r,
      push,
      u,
      v,
      seen: {},
    });
  }
  project(b) {
    let { u, v, k } = b;
    if (b.len) {
      let step = k === 'tide' ? 0.42 : 0.34;
      b.x += b.dx * step;
      b.y += b.dy * step;
      b.len -= step;
      for (let e of this.near(b, b.r + 1))
        if (
          !b.seen[e.id] &&
          Math.abs((e.x - b.x) * b.dx + (e.y - b.y) * b.dy) < 0.6 &&
          Math.abs((e.x - b.x) * b.dy - (e.y - b.y) * b.dx) < b.r
        ) {
          b.seen[e.id] = 1;
          this.hit(e, b.n, u);
          this.push(e, { x: e.x - b.dx, y: e.y - b.dy }, b.push);
        }
      return b.len > 0;
    }
    if (v.h <= 0 || v.inv > this.t) return false;
    let d = dist(b, v),
      step = k === 'witch' ? 1.4 : 0.63;
    if (d > step) {
      b.x += ((v.x - b.x) * step) / d;
      b.y += ((v.y - b.y) * step) / d;
      return true;
    }
    this.hit(v, b.n, u, true);
    if (k === 'ice') {
      u.chain = u.prev === v.id ? u.chain + 1 : 1;
      u.prev = v.id;
      if (u.chain >= 3) {
        this.stun(v, 1.5);
        u.chain = 0;
      }
    }
    if (v.k === 'knight') this.hit(u, b.n * 0.35, v);
    return false;
  }
  zones() {
    for (let u of this.u) {
      u.speed = 1;
      u.rate = 1;
      u.slow = 0;
      if (u.until < this.t) u.sh = 0;
    }
    for (let z of this.z) {
      z.age++;
      let { k, r } = z;
      for (let v of this.u) {
        if (
          v.h <= 0 ||
          dist(z, v) > r ||
          (k === 'rift' && Math.abs(v.x - z.x) > 1)
        )
          continue;
        if (z.s === v.s) {
          if (k === 'flood') v.speed = v.rate = 1.2;
          continue;
        }
        if (k === 'flood' || k === 'goo')
          v.speed = Math.min(v.speed, k === 'goo' ? 0.75 : 0.65);
        if (k === 'yolk') v.slow = 0.2;
        if (k === 'orb') this.push(v, z, -Math.min(0.2, dist(z, v)));
        if (k === 'void' && !z.seen[v.id]) {
          z.seen[v.id] = 1;
          this.hit(v, 75, z);
        }
        if (k === 'rift' && !(v.rift > this.t) && !(z.seen[v.id] >= 6)) {
          v.rift = this.t + 2.49;
          z.seen[v.id] = (z.seen[v.id] || 0) + 1;
          this.hit(v, 50, z);
        }
        if (z.age % 20 === 0 && ['twist', 'yolk', 'orb'].includes(k))
          this.hit(v, k === 'twist' ? 15 : k === 'orb' ? 35 * z.f : 25, z);
      }
    }
    for (let u of this.u)
      if (u.k === 'clock' && u.h > 0)
        for (let v of this.near(u, 4)) v.rate = 0.65;
    this.z = this.z.filter((z) => z.age < z.d * 20);
  }
  act(u) {
    let { k, i, x, y, s, f } = u,
      c = C[k],
      now = this.t;
    u.age++;
    u.walk = false;
    if (u.bleed && u.age % 2 === 0 && now <= u.bleed && u.left > 0) {
      let n = Math.min(u.left, u.tick);
      u.left -= n;
      this.hit(u, n, { k: 'bleed' });
    }
    if (u.burn && now >= u.burn) {
      this.hit(u, 50, { k: 'burn' });
      u.burn = --u.burns ? now + 2 : 0;
    }
    if (u.h <= 0) return;
    if (u.dx || u.dy) {
      u.x += u.dx * 0.35;
      u.y += u.dy * 0.35;
      u.dx *= 0.65;
      u.dy *= 0.65;
      this.bound(u);
      if (Math.abs(u.dx) + Math.abs(u.dy) < 0.001) u.dx = u.dy = 0;
      x = u.x;
      y = u.y;
    }
    if (k === 'egg' && u.age >= 100) {
      u.h = 0;
      this.add('pho', i, x, y, f, { rev: 1 });
      this.fx('Revive', u);
      return;
    }
    if (u.age >= ({ tur: 480, baby: 600, gen: 760 }[k] || Infinity)) {
      u.h = 0;
      this.fx('fall', u, k);
      return;
    }
    if (u.st > now) return;
    u.cd -= 0.05 * u.rate;
    u.spec -= 0.05;
    if (k === 'gen' && u.age % (u.fast ? 108 : 120) === 0) {
      this.p[i].e = Math.min(10, this.p[i].e + 1);
      this.fx('+1', u);
    }
    if (!c.dmg) return;
    if (k === 'mask' && u.spec <= 0) {
      u.m = 1 + 3 * clamp(1 - u.h / u.max, 0, 1);
      u.spec = 2;
    }
    if (k === 'lime' && u.spec <= 0) {
      this.zone('goo', u, 0.85, 2);
      u.spec = 0.55;
    }
    if (k === 'duck' && u.spec <= 0) {
      for (let j = 0; j < 4; j++)
        this.add('baby', i, x + (j % 2 ? 1 : -1), y + (j > 1 ? 1 : -1), f);
      u.spec = 60;
      this.fx('Flock', u);
    }
    if (u.boom) {
      if (now >= u.boom) {
        this.blast(u, 3, 100, 2, 1.2);
        u.boom = 0;
      }
      return;
    }
    let v = null,
      best = Infinity;
    for (let e of this.u) {
      let flags = C[e.k].flags;
      if (
        e.h <= 0 ||
        s === e.s ||
        e.inv > now ||
        (flags.includes('f') && !c.flags.includes('a')) ||
        (c.flags.includes('b') && !flags.includes('h'))
      )
        continue;
      let d = dist(u, e) - e.r;
      if (
        !e.tower &&
        d <= (u.target === e.id ? 7 : 5.6) &&
        !u.tower &&
        u.child &&
        e.max >= 500
      )
        d -= 3;
      else if (!e.tower && d > Math.max(c.range + 1, 6)) continue;
      let score =
        d -
        (u.target === e.id && (!c.flags.includes('h') || d <= c.range)
          ? 1.35
          : 0);
      if (score < best) {
        best = score;
        v = e;
      }
    }
    if (!v) return;
    u.target = v.id;
    u.angle = Math.atan2(v.y - y, v.x - x);
    let d = dist(u, v);
    if (d > (k === 'tox' ? 3 : c.range + v.r)) {
      if (!c.speed) return;
      let tx = v.x,
        ty = v.y;
      if (
        !c.flags.includes('f') &&
        (y - 14) * (ty - 14) <= 0 &&
        Math.abs(y - 14) >= 0.95
      ) {
        tx =
          Math.abs(x - 4) + Math.abs(v.x - 4) <=
          Math.abs(x - 14) + Math.abs(v.x - 14)
            ? 4
            : 14;
        if (Math.abs(x - tx) > 1) ty = y < 14 ? 12.7 : 15.3;
        else ty = y < 14 ? 15.4 : 12.6;
      } else if (Math.abs(y - 14) < 1 && !c.flags.includes('f')) {
        tx = x < 9 ? 4 : 14;
        ty = ty < 14 ? 12.6 : 15.4;
      }
      let a = Math.atan2(ty - y, tx - x),
        step = ((k === 'ram' && u.ram ? 1.5 : c.speed) * u.speed - u.slow) / 20;
      if (!c.flags.includes('f')) {
        for (let obstacle of this.u) {
          if (
            obstacle === v ||
            !C[obstacle.k].flags.includes('h') ||
            obstacle.h <= 0
          )
            continue;
          let dx = obstacle.x - x,
            dy = obstacle.y - y,
            forward = dx * Math.cos(a) + dy * Math.sin(a),
            cross = dy * Math.cos(a) - dx * Math.sin(a),
            margin = obstacle.r + u.r;
          if (
            forward > 0 &&
            forward < margin + 0.65 &&
            Math.abs(cross) < margin
          ) {
            a -=
              (cross >= 0 ? 1 : -1) *
              Math.min(
                1.28,
                Math.atan2(
                  margin - Math.abs(cross) + 0.22,
                  Math.max(0.08, forward - margin * 0.66),
                ),
              );
            break;
          }
        }
      }
      u.x += Math.cos(a) * step;
      u.y += Math.sin(a) * step;
      u.walk = true;
      this.bound(u);
      return;
    }
    if (u.cd > 0) return;
    if (k === 'cat') this.fx('claws', v);
    if (k === 'shock' || k === 'witch')
      this.events.push({ k: 'beam', x, y, s, n: [v.x, v.y, k] });
    u.hits++;
    u.at = now;
    u.cd = k === 'fire' && u.ev ? 3 : c.cd;
    let n =
      (k === 'fire' && u.ev
        ? 125
        : k === 'shock' && u.ev
          ? 200
          : k === 'sea' && u.hits % 2 === 0
            ? 120
            : c.dmg) *
        f *
        u.m +
      (u.inv > now ? 50 : 0);
    if (['wave', 'shock', 'sea', 'fire', 'witch'].includes(k))
      this.fx('cast', u, k);
    if (k === 'wave') this.shot(u, v, n, 6, 1.35, 1.2);
    else if (c.flags.includes('r')) {
      this.shot(u, v, n);
      if (k === 'fire' && u.ev)
        for (let j of [-1, 1]) this.shot(u, v, 30 * f, 0, 0, 0, j * 0.65);
    } else if (k === 'tox') {
      this.blast(u, 3, 150);
      if (u.spec <= 0) {
        u.spec = 8;
        this.zone('toxin', u, 3, 1);
        for (let e of this.near(u, 3)) {
          if (!e.burn) e.burn = now + 2;
          e.burns = 3;
        }
      }
    } else this.hit(v, n, u, true);
    if (k === 'shock') {
      this.stun(v, u.ev ? 2 : 1);
      this.fx('burst', v, 1.5);
    }
    if (k === 'cat' && (!v.bleed || v.bleed >= now || now >= v.bleed + 5)) {
      v.bleed = now + 5;
      v.tick = 1 + Math.floor((u.lv || 1) / 12);
      v.left = 25 * v.tick;
    }
    if (k === 'bird' && u.hits % 5 === 0 && Math.random() < 0.25) {
      u.boom = now + 2;
      this.fx('Sonic', u);
    }
    if (k === 'sea' && u.spec <= 0) {
      this.zone('rift', u, 2, 15, x, y + (s ? 2 : -2));
      u.spec = 15;
    }
    if (k === 'ram' && !u.ram) {
      u.ram = 1;
      this.blast(u, 2, 110, 1);
    }
    if (v.tower && (k === 'rock' || k === 'z') && !this.groups[u.g]) {
      this.groups[u.g] = 1;
      this.blast(u, 2, k === 'z' ? 85 : 50);
    }
  }
  finish(w) {
    if (!this.end) this.end = { w, t: this.t };
  }
  score() {
    return [0, 1].map((s) =>
      this.u.reduce(
        (a, u) =>
          a + (u.tower && u.s === s && u.h > 0 ? 100000 + Math.ceil(u.h) : 0),
        0,
      ),
    );
  }
  step() {
    if (this.end) return;
    this.t = Math.round((this.t + 0.05) * 20) / 20;
    for (let p of this.p)
      p.e = Math.min(
        10,
        p.e + (this.t >= 270 ? 3 : this.t >= 120 ? 2 : 1) / 54,
      );
    this.zones();
    this.b = this.b.filter((b) => this.project(b));
    for (let u of [...this.u]) if (u.h > 0) this.act(u);
    this.u = this.u.filter((u) => u.h > 0);
    for (let a of this.u)
      if (C[a.k].speed)
        for (let b of this.u) {
          if (
            a === b ||
            C[a.k].flags.includes('f') !== C[b.k].flags.includes('f')
          )
            continue;
          let d = dist(a, b),
            gap = (a.r + b.r) * 0.88 - d;
          if (gap > 0) {
            let t = d ? Math.atan2(a.y - b.y, a.x - b.x) : a.id;
            a.x += Math.cos(t) * gap * 0.5;
            a.y += Math.sin(t) * gap * 0.5;
            this.bound(a);
          }
        }
    if (this.t >= 180) {
      let [a, b] = this.score();
      if (Math.floor(a / 1e5) !== Math.floor(b / 1e5) || this.t >= 300)
        this.finish(a === b ? -1 : a > b ? 0 : 1);
    }
  }
  state() {
    return {
      t: this.t,
      u: this.u,
      z: this.z.map(({ seen, ...z }) => z),
      b: this.b.map(({ u, v, seen, ...b }) => b),
      fx: this.events.splice(0),
      end: this.end,
      score: this.score(),
      summary: this.end
        ? [0, 1].map((side) => {
            const team = this.p.filter((p) => p.side === side);
            const uses = team.flatMap((p) => Object.entries(p.used));
            return {
              damage: Math.round(this.towerDamage[side]),
              cards: uses.reduce((n, [k, v]) => n + v, 0),
              energy: uses.reduce((n, [k, v]) => n + C[k].cost * v, 0),
            };
          })
        : undefined,
    };
  }
}
if (typeof module !== 'undefined')
  module.exports = { Match, fresh, edit, reward, keys, C };
