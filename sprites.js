let ctx,
  T = 0;
const ink = '#172139',
  cream = '#fff1cb',
  gold = '#ffbf37',
  red = '#ee5648',
  blue = '#299be1',
  teal = '#43e5d6',
  violet = '#c981ff',
  white = '#fff',
  dark = '#353652',
  team = [blue, red];
function draw(p, c, b, o = ink) {
  ctx.fillStyle = c;
  ctx.fill(p);
  if (b) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = b;
    ctx.strokeStyle = o;
    ctx.stroke(p);
  }
}
function oval(x, y, w, h, c, b, o) {
  let p = new Path2D();
  p.ellipse(x, y, w, h, 0, 0, 7);
  draw(p, c, b, o);
}
function box(x, y, w, h, c, b, r = 0) {
  let p = new Path2D();
  p.roundRect(x, y, w, h, r);
  draw(p, c, b);
}
function poly(c, b, ...a) {
  let p = new Path2D();
  p.moveTo(a[0], a[1]);
  for (let i = 2; i < a.length; i += 2) p.lineTo(a[i], a[i + 1]);
  p.closePath();
  draw(p, c, b);
}
function line(c, b, ...a) {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  for (let i = 2; i < a.length; i += 2) ctx.lineTo(a[i], a[i + 1]);
  ctx.lineCap = 'round';
  ctx.lineWidth = b;
  ctx.strokeStyle = c;
  ctx.stroke();
}
function at(x, y, s, fn, a = 0, sy = s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(s, sy);
  fn();
  ctx.restore();
}
function label(str, x, y, size, c = white, b = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 50, size / 50);
  x = y = 0;
  b *= 50 / size;
  ctx.textAlign = 'center';
  ctx.font = '900 50px sans-serif';
  ctx.lineJoin = 'round';
  if (b) {
    ctx.lineWidth = b;
    ctx.strokeStyle = ink;
    ctx.strokeText(str, x, y);
  }
  ctx.fillStyle = c;
  ctx.fillText(str, x, y);
  ctx.restore();
}
function star(x, y, r, c = gold) {
  poly(
    c,
    0,
    x,
    y - r,
    x + r * 0.24,
    y - r * 0.25,
    x + r,
    y,
    x + r * 0.24,
    y + r * 0.25,
    x,
    y + r,
    x - r * 0.24,
    y + r * 0.25,
    x - r,
    y,
    x - r * 0.24,
    y - r * 0.25,
  );
}
function crown(x, y, s) {
  at(x, y, s, () => {
    poly(gold, 3, -19, -13, -8, -5, 0, -19, 9, -5, 19, -13, 15, 6, -15, 6);
    line(cream, 3, -12, 0, 12, 0);
    star(0, -4, 6, red);
  });
}
function fort(k, col, ev) {
  box(-36, -14, 72, 53, '#868cab', 4, 5);
  box(-30, -14, 49, 49, '#e4d3ad');
  box(-30, 11, 49, 5, '#c0b397');
  for (let j of [-1, 1]) {
    box(j * 30 - 8, -22, 16, 56, '#b4b3b8', 3, 3);
    box(j * 30 - 11, -24, 22, 13, cream, 3);
    poly(col, 3, j * 30 - 14, -24, j * 30, -45, j * 30 + 14, -24);
  }
  box(-13, 7, 26, 33, ink, 2, 11);
  line(gold, 2, -6, 18, -6, 35);
  line(gold, 2, 5, 18, 5, 35);
  box(-30, -28, 60, 26, cream, 4, 3);
  box(-25, -21, 50, 9, ink);
  if (k !== 'fort') {
    poly(col, 4, -33, -26, -14, -47, 14, -47, 33, -26);
    crown(0, -40, 1);
  }
  if (k === 'shock') {
    for (let j of [-1, 1]) {
      oval(j * 9, -16, 6, 3, ev ? gold : teal);
      box(j * 39 - 10, -7, 20, 26, ev ? gold : col, 3, 6);
    }
  } else oval(0, -14, 10, 9, dark, 3);
  poly(col, 3, -14, -6, 14, -6, 12, 7, 0, 14, -12, 7);
  star(0, 2, 8, gold);
}
function actor(
  k,
  s = 0,
  id = 1,
  ev = false,
  walk = false,
  swing = 0,
  skin = 0,
) {
  let c = C[k].color,
    t = T * 5 + id,
    b = Math.sin(t),
    step = walk ? Math.sin(t * 3) * 7 : 0,
    accent = [team[s], gold, '#e67cff'][skin],
    bird = ['bird', 'pho'].includes(k),
    duck = ['duck', 'baby'].includes(k),
    robe = ['death', 'witch', 'mask', 'clock', 'ice'].includes(k),
    rock = k === 'rock',
    water = k === 'wave' || k === 'sea';
  if (['king', 'fort', 'shock'].includes(k)) return fort(k, team[s], ev);
  if (k === 'tide') {
    for (let j = 0; j < 3; j++)
      at(j * 18 - 27, 18 - j * 14, 1, () => {
        poly(
          [blue, '#26cada', teal][j],
          3,
          -23,
          10,
          -12,
          -15,
          2,
          -29,
          21,
          -31,
          32,
          -20,
          17,
          -22,
          10,
          -14,
          16,
          -3,
          31,
          6,
          4,
          14,
        );
        line(white, 5, -17, -10, 1, -29, 22, -29, 29, -22);
      });
    return;
  }
  if (k === 'orb') {
    for (let j = 0; j < 6; j++)
      at(
        0,
        0,
        1,
        () => poly(violet, 2, -7, -19, 0, -42, 15, -31, 25, -9, 7, -24),
        T + j * 1.047,
      );
    oval(0, 0, 21, 21, ink, 4, violet);
    star(0, 0, 16, white);
    return;
  }
  if (k === 'egg') {
    oval(0, 6, 25, 35, cream, 4);
    star(0, 0, 15, gold);
    return;
  }
  if (k === 'gen' || k === 'tur') {
    box(-31, -16, 62, 53, '#ab6c46', 4, 6);
    for (let j of [-1, 1]) box(j * 25 - 6, -18, 12, 52, gold, 3);
    box(-36, -22, 72, 18, accent, 4, 4);
    if (k === 'gen')
      at(
        0,
        -14,
        1,
        () => {
          for (let i = 0; i < 4; i++)
            at(
              0,
              0,
              1,
              () => poly(cream, 3, 0, 0, -5, -38, 13, -38, 12, -9),
              (i * Math.PI) / 2,
            );
          oval(0, 0, 10, 10, violet, 3);
        },
        T,
      );
    else {
      oval(0, -21, 23, 19, dark, 4);
      box(4, -27, 36, 17, '#728198', 4, 3);
      oval(39, -19, 6, 10, ink);
    }
    star(0, 15, 11, gold);
    return;
  }
  if (k === 'lime' || k === 'tiny') {
    at(
      0,
      34,
      1 - b * 0.08,
      () => {
        oval(0, -28, 39, 34, c, 4);
        oval(-5, -34, 31, 22, '#bded67');
        oval(-19, -49, 9, 5, white);
        for (let j of [-1, 1]) oval(6 + j * 12, -26, 4, 7, ink);
        line(ink, 3, 1, -17, 6, -14, 12, -17);
      },
      0,
      1 + b * 0.1,
    );
    return;
  }
  if (bird)
    for (let j of [-1, 1])
      at(
        j * 13,
        -1,
        j,
        () => {
          poly(
            k === 'pho' ? red : '#784531',
            4,
            0,
            2,
            20,
            -7,
            46,
            -40,
            44,
            -14,
            35,
            -6,
            44,
            -10,
            34,
            6,
            22,
            9,
            31,
            10,
            16,
            19,
            3,
            16,
          );
          poly('#fff7', 0, 5, 3, 32, -15, 23, -2, 34, -5, 17, 7);
        },
        Math.sin(T * 10) * 0.4 * j,
        1,
      );
  if (k === 'fire')
    for (let j = -1; j <= 1; j++)
      at(
        j * 17 - 9,
        -22,
        ev ? 1.35 : 0.93,
        () => {
          box(-7, -17, 14, 42, ev ? violet : cream, 3);
          poly(ev ? gold : red, 3, -11, -17, 0, -34, 11, -17);
          line(red, 4, -4, 1, 5, -6);
        },
        j * 0.23 - 0.2,
      );
  if (!bird) poly(accent, 3, -16, -6, -38, 29 + b * 4, -8, 24, 1, 8);
  for (let j of [-1, 1]) {
    line(ink, 10, j * 10, 13, j * 14, 32 + j * step);
    box(j * 14 - 8, 27 + j * step, 20, 11, rock ? c : dark, 3, 4);
  }
  if (robe) poly(c, 4, -16, -5, 15, -5, 25, 33, 6, 27, -3, 34, -26, 30);
  else if (k === 'tox') line(ink, 9, 0, -4, 0, 24);
  else
    box(
      rock ? -31 : -19,
      -9,
      rock ? 62 : 38,
      36,
      duck ? cream : k === 'z' ? ['#b45b40', '#536687', '#80558b'][id % 3] : c,
      4,
      9,
    );
  line(accent, 7, -15, 3, 14, 9);
  star(0, 8, 8, gold);
  for (let j of [-1, 1]) {
    at(
      j * (rock ? 34 : 26) + (j === 1 ? swing * 15 : 0),
      13 + j * step * 0.45 - (j === 1 ? swing * 14 : 0),
      1,
      () => {
        line(ink, 10, -j * 16, -10, 0, 0);
        if (
          j === 1 &&
          [
            'sea',
            'wave',
            'death',
            'mask',
            'witch',
            'clock',
            'eng',
            'ice',
            'tox',
          ].includes(k)
        ) {
          line(ink, 8, 0, 21, 0, -48);
          line(gold, 4, 0, 21, 0, -48);
          if (water) {
            poly(
              gold,
              3,
              -13,
              -64,
              -6,
              -50,
              0,
              -71,
              6,
              -50,
              13,
              -64,
              10,
              -41,
              0,
              -35,
              -10,
              -41,
            );
            star(0, -45, 8, teal);
          } else if (k === 'death')
            poly(
              '#bcc6db',
              3,
              -4,
              -55,
              15,
              -55,
              32,
              -39,
              32,
              -17,
              20,
              -36,
              -4,
              -42,
            );
          else if (k === 'ice') line(teal, 6, -6, -45, 13, -24, -5, 13);
          else if (k === 'eng') box(-16, -51, 32, 14, '#808794', 3);
          else if (k === 'tox') {
            box(-9, -29, 18, 33, dark, 4);
            poly(
              '#75e83b',
              3,
              -5,
              -28,
              -14,
              -46,
              -4,
              -43,
              1,
              -69 + b * 6,
              8,
              -48,
              15,
              -52,
              8,
              -28,
            );
            star(0, -39, 12, cream);
          } else {
            oval(0, -48, 12, 12, violet, 3);
            star(0, -48, 10, white);
          }
        }
        if ((k === 'knight' || k === 'guard') && j === -1) {
          poly(
            k === 'guard' ? gold : '#b9edff',
            4,
            -20,
            -16,
            16,
            -16,
            14,
            6,
            0,
            20,
            -17,
            5,
          );
          star(-2, -2, 12, accent);
        }
        if (k === 'cat')
          for (let l = -1; l <= 1; l++)
            poly(cream, 2, 0, l * 6 - 5, j * 23, l * 9 - 10, 0, l * 6 + 3);
        box(
          rock ? -14 : -8,
          rock ? -15 : -8,
          rock ? 28 : 16,
          rock ? 31 : 16,
          rock ? c : duck ? gold : dark,
          3,
          5,
        );
      },
      j * 0.22 + swing * 0.95,
    );
  }
  at(
    0,
    -15 + b * 1.6,
    1,
    () => {
      if (k === 'cat' || k === 'eng')
        for (let j of [-1, 1]) {
          poly(c, 4, j * 24, 2, j * 30, -34, j * 3, -17);
          poly('#ffb38c', 0, j * 21, -8, j * 25, -25, j * 12, -16);
        }
      if (water)
        poly(
          c,
          4,
          -21,
          9,
          -36,
          -19,
          -24,
          -15,
          -28,
          -37,
          -10,
          -30,
          3,
          -45 + b * 4,
          12,
          -29,
          26,
          -34,
          20,
          -10,
          29,
          13,
          0,
          32,
        );
      if (robe)
        poly(
          c,
          4,
          -29,
          15,
          -26,
          -12,
          -10,
          -29,
          11,
          -35,
          26,
          -11,
          29,
          15,
          0,
          24,
        );
      let face =
        robe || k === 'tox' || k === 'knight' || water || k === 'guard'
          ? ink
          : duck
            ? gold
            : k === 'bird'
              ? cream
              : c;
      box(-24, -19, 49, 39, face, 4, rock ? 6 : 16);
      if (k === 'cat' || k === 'ram') oval(5, 11, 17, 10, cream);
      if (k === 'ram')
        for (let j of [-1, 1]) {
          oval(j * 22, -9, 14, 15, gold, 4);
          oval(j * 22, -7, 6, 8, '#95563a', 2);
        }
      if (k === 'mask') {
        poly('#d89954', 3, -22, -16, 0, -9, 23, -16, 18, 13, 0, 26, -19, 10);
        line(cream, 3, -6, -10, 0, 10, 6, -10);
      }
      if (k === 'witch')
        poly(
          dark,
          4,
          -36,
          -13,
          -15,
          -20,
          1,
          -49,
          14,
          -37,
          8,
          -37,
          20,
          -19,
          33,
          -12,
        );
      if (['duck', 'guard', 'knight', 'bird', 'fire'].includes(k)) {
        poly(
          ev ? gold : accent,
          3,
          -26,
          0,
          -23,
          -20,
          -7,
          -28,
          13,
          -25,
          25,
          -14,
          26,
          -7,
          1,
          -10,
          -16,
          -7,
          -18,
          1,
        );
        line(cream, 3, -15, -17, -3, -22);
      }
      if (water || k === 'clock') crown(0, -20, 0.87);
      for (let j of [-1, 1]) {
        let x = 4 + j * 11;
        oval(
          x,
          1,
          7,
          8,
          face === ink ? (water ? teal : k === 'death' ? red : gold) : white,
          1.8,
        );
        if (face !== ink) oval(x + 2, 2, 3, 5, ink);
        if (k !== 'baby' && k !== 'z')
          line(face === ink ? c : ink, 4, x - j * 6, -3, x + j * 7, -8);
      }
      if (duck || bird) poly(gold, 3, -5, 8, 10, 5, 31, 11, 14, 20, -4, 16);
      else if (k === 'cat') {
        poly(ink, 0, 0, 0, 6, 10, 6, 5, 11);
        line(ink, 2, -3, 12, 2, 14, 6, 11, 10, 14, 16, 11);
      } else if (k === 'z' || k === 'copy') {
        box(-7, 10, 20, 6, ink);
        box(1, 10, 5, 4, cream);
      } else if (rock) line(gold, 2, -17, -17, -10, -10, -18, 1, -13, 12);
    },
    step * 0.009,
  );
  if (water)
    for (let i = 0; i < 5; i++)
      oval(
        Math.cos(T * 3 + i * 1.26) * 33,
        26 + Math.sin(T * 3 + i * 1.26) * 7,
        11,
        4,
        teal,
        2,
        white,
      );
}
function portrait(canvas, k, lv = 1, skin = 0) {
  let old = ctx;
  ctx = canvas.getContext('2d');
  let w = canvas.width;
  at(w / 2, w / 2, w / 100, () => {
    box(-51, -51, 102, 102, C[k].color);
    for (let i = 0; i < 12; i++)
      at(0, 0, 1, () => poly('#fff3', 0, 0, 0, 65, 0, 65, 15), i * 0.524);
    if (lv >= 20)
      for (let j = 0; j < 10; j++)
        star(Math.sin(j * 8) * 39, Math.cos(j * 5) * 40, 6);
    at(
      0,
      13,
      lv >= 10 ? -1.29 : 1.08,
      () => actor(k, 0, 2, lv >= 20, false, 0.14, skin),
      -0.12,
      lv >= 10 ? 1.29 : 1.08,
    );
  });
  ctx = old;
}
function landscape(w, h) {
  let g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#3286b1');
  g.addColorStop(0.6, '#ffeab2');
  g.addColorStop(0.61, '#5bc4c0');
  g.addColorStop(1, '#195283');
  box(0, 0, w, h, g);
  at(w * 0.69, h * 0.57, Math.max(w / 1450, h / 900), () => {
    oval(0, -170, 195, 195, '#ffebac');
    for (let i = -7; i < 8; i++) {
      let x = i * 144 + Math.sin(T * 0.12 + i) * 17,
        y = -220 + Math.sin(i * 16) * 93;
      for (let j = -2; j <= 2; j++)
        oval(x + 36 * j, y, 55, 50 - 17 * Math.abs(j), '#fff7dd');
      let p = 70 + Math.cos(i * 43) * 55;
      poly('#6299a1', 0, x - 160, 25, x - 14, -p, x + 11, -p - 6, x + 145, 25);
      poly('#8eb1ac', 0, x - 160, 25, x - 14, -p, x + 11, -p - 6, x - 50, 25);
    }
    for (let i = 1; i < 105; i++) {
      let x = Math.sin(76 * i) * 1100 + Math.sin(T + i) * 8;
      line('#fffdad88', 3, x, 32 + i * 3, x + 20 + (i % 42), 32 + i * 3);
    }
    for (let j of [-1, 1]) {
      let x = j * 302;
      poly('#294d61', 0, x - 139, 70, x - 85, -94, x + 80, -96, x + 124, 70);
      for (let l = -2; l <= 2; l++) {
        box(x + l * 36 - 20, -80 + Math.abs(l) * 10, 39, 131, '#537579', 3, 9);
        oval(x + l * 36, -72 + Math.abs(l) * 9, 38, 15, '#82ad52');
      }
      at(x, -145, 1.8, () => fort('king', j === 1 ? red : blue));
      line(ink, 5, x, -225, x, -300);
      poly(
        j === 1 ? red : blue,
        3,
        x,
        -300,
        x + 66,
        -295 + Math.sin(T * 4) * 5,
        x + 51,
        -280,
        x + 65,
        -263,
        x,
        -266,
      );
    }
    oval(0, 320, 520, 170, '#20404e');
    oval(0, 280, 510, 116, '#40685b');
    oval(0, 254, 482, 95, '#82ae53');
    for (let i = 0; i < 32; i++) {
      let x = Math.sin(i * 16) * 464;
      poly(
        '#bfd858',
        0,
        x,
        244,
        x - 13,
        212 + (i % 22),
        x,
        233,
        x + 12,
        208 + (i % 23),
        x + 7,
        244,
      );
    }
    for (let [k, x, y, s] of [
      ['wave', 52, -70, 4.65],
      ['duck', -190, 62, 3.6],
      ['cat', 167, 103, 4.1],
      ['lime', -28, 171, 2.65],
    ])
      at(
        x,
        y + Math.sin(T * 2 + x) * 4,
        s,
        () => actor(k, 0, x, false, false, 0.09),
        x * 0.00077,
        s,
      );
  });
}
