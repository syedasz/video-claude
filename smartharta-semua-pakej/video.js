// SmartHarta: Semua Pakej. Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 39.3;
// Permulaan babak (pintu tertutup penuh pada S + X/2)
const S = { b: 4.25, c: 12.45, d: 18.35, e: 29.1, f: 34.2 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { sewa: .18, resit: 1.43, paip: 2.64, kenal: 4.87, jenama: 5.72, urus: 6.95, satu: 8.78, pemilik: 9.69, ejen: 10.5, syarikat: 11.08, org: 11.67,
  invois: 12.97, ingat: 14.72, tiket: 16.07, laporan: 17.53,
  starter: 19.1, rm: 19.8, sepuluh: 21.9, agent: 23.31, tigapuluh: 23.81, sme: 24.58, limapuluh: 25.31, bisnes: 26.17, seratus: 26.95, semua: 27.75,
  cuba: 29.68, percuma: 30.69, satuH: 31.7, tanpa: 32.52, tiada: 33.48, daftar: 34.78, url: 35.9 };
const NAVY = '#0b1f4b', N2 = '#16326f', INK = '#071433', GOLD = '#c98a0c', GL = '#f0b429', GRN = '#0f6b3a', BLUE = '#1553c0', RED = '#d3222a', CREAM = '#fff7e6', Y = '#ffd25e', GREY = '#5a6782';

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const g = (tf, c, o = 1) => o <= .001 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, w = 800, f = NAVY, e = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" letter-spacing="${(-z * .018).toFixed(2)}" ${e}>${s}</text>`;
const TL = (s, x, y, z, w = 700, f = NAVY) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const D = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c, w, k = 1) => k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k.toFixed(4) + ' 2'}"/>`;
const up = (t, a, c, dy = 50) => { const k = P(t, a, .45); return g(`translate(0 ${((1 - out(k)) * dy).toFixed(1)})`, c, out(cl(k * 1.6))); };
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .45)), r), c, P(t, a, .08));
const check = (r, f, k = 1) => C(0, 0, r, f) + L(`M${-r * .42} ${r * .04}L${-r * .1} ${r * .36}L${r * .45} ${-r * .32}`, '#fff', r * .24, k);
// ---- logo: dilukis semula sebagai vektor daripada poster (pusat 537,446) ----
const logo = (t, a) => { const k = io(P(t, a, .7)), s = out(P(t, a + .25, .5)), h = out(P(t, a + .45, .5)), r = out(P(t, a + .75, .4));
  const arc = (sw, c) => k <= 0 ? '' : `<path d="M537 75A371 371 0 0 ${sw} 537 817" fill="none" stroke="${c}" stroke-width="25" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k + ' 2'}"/>`;
  return '<g transform="translate(-537 -446)">' + C(537, 446, 375, '#fff') + arc(0, NAVY) + arc(1, GOLD)
    + g(`translate(${(1 - s) * -120} 0)`, D('M545 262L490 325H376A36 36 0 0 0 376 397H485A97 97 0 0 1 581 490L510 572Q478 608 440 608H265V592Q268 543 315 543H470A39 39 0 0 0 470 465H371A101.5 101.5 0 0 1 371 262Z', NAVY), s)
    + g(`translate(${(1 - h) * 120} 0)`, D('M588 503Q598 609 520 609H480Q508 598 530 576Z', GOLD) + D('M738 290H803V612H733V480H592Q580 440 555 412H738Z', GOLD), h)
    + g(`translate(0 ${(1 - r) * -90})`, D('M510 332L617 257L722 332V355L617 285L510 353Z', NAVY) + [[593, 329], [622, 329], [593, 359], [622, 359]].map(([x, y]) => R(x, y, 19, 19, 3, GOLD)).join(''), r) + '</g>'; };
const word = (x, y, z, a = NAVY, b = GOLD) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" text-anchor="middle" letter-spacing="${z * .03}"><tspan fill="${a}">SMART</tspan><tspan fill="${b}">HARTA</tspan></text>`;
// ---- peralihan: pintu berkembar tertutup kemudian terbuka ----
const X = .8;
const leaf = d => R(0, 0, 545, 1920, 0, NAVY) + [[90, 230], [90, 1010]].map(([x, y]) => R(x, y, 365, 640, 20, N2) + R(x + 24, y + 24, 317, 592, 12, NAVY)).join('') + R(d ? 0 : 533, 0, 12, 1920, 0, GOLD);
const doors = k => { const c = k < .5 ? io(k * 2) : 1 - io(k * 2 - 1), o = (1 - c) * 560; return `<g transform="translate(${-o} 0)">${leaf(0)}${R(462, 905, 34, 150, 17, GL)}</g><g transform="translate(${540 + o} 0)">${leaf(1)}${R(49, 905, 34, 150, 17, GL)}</g>`; };
// ---- bangunan: setiap tingkap = satu hartanah ----
const bld = (cols, rows, f, lit, dk = '#00000030') => { const w = cols * 64 + 44, h = rows * 78 + 120; let s = R(-w / 2 - 14, -h - 22, w + 28, 34, 10, f) + R(-w / 2, -h, w, h, 6, f) + R(-w / 2, -h + 12, w, 10, 0, dk);
  for (let i = 0; i < cols * rows; i++) { const x = -cols * 32 + (i % cols) * 64 + 10, y = -110 - ((i / cols | 0) + 1) * 78 + 14, e = cl(lit - i); s += R(x, y, 44, 54, 6, '#ffffff38') + (e > 0 ? R(x, y, 44, 54, 6, Y, `opacity="${e.toFixed(2)}"`) + R(x + 20, y, 4, 54, 0, '#c98a0c80') : ''); }
  return s + R(-34, -84, 68, 84, 8, '#fff') + R(-28, -78, 27, 78, 4, INK) + R(1, -78, 27, 78, 4, INK); };
const house = (c, roof) => R(-120, -150, 240, 150, 6, c) + D('M-160 -140L0 -270L160 -140Z', roof) + R(60, -250, 34, 70, 3, roof) + R(-28, -92, 56, 92, 6, INK) + C(16, -46, 5, GL) + [-94, 48].map(x => R(x, -112, 46, 46, 6, Y) + R(x + 21, -112, 4, 46, 0, GOLD) + R(x, -91, 46, 4, 0, GOLD)).join('');
const cloud = (x, y, s, o = .9) => g(at(x, y, s), D('M-90 20A34 34 0 0 1 -80 -40A52 52 0 0 1 16 -56A42 42 0 0 1 84 -24A24 24 0 0 1 92 20Z', '#fff'), o);
const tree = (x, y, z = 1) => g(at(x, y, z), R(-8, -60, 16, 60, 4, '#7a5230') + C(0, -95, 48, '#2f8f5a') + C(-26, -70, 32, '#27804e') + C(26, -70, 32, '#3aa26a'));
const wrench = f => `<g transform="rotate(45)">${R(-15, -40, 30, 130, 15, f)}<path d="M-46 -100A50 50 0 1 0 46 -100L20 -72H-20Z" fill="${f}"/></g>`;
const bell = c => D('M-78 48Q-56 26 -56 -24Q-56 -84 0 -90Q56 -84 56 -24Q56 26 78 48Z', c) + R(-84, 42, 168, 20, 10, GOLD) + C(0, 76, 19, GOLD) + C(0, -94, 12, GOLD);
const drop = 'M0 -26C12 -8 18 2 18 12A18 18 0 0 1 -18 12C-18 2 -12 -8 0 -26Z';

// ---- A: hook. Rumah tiga tingkat, setiap tingkat satu masalah ----
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#night)') + C(965, 165, 48, '#ffe9a8') + [[120, 180], [300, 120], [700, 150], [980, 480], [70, 520], [560, 90]].map(([x, y], i) => C(x, y, 4 + 2 * Math.sin(t * 4 + i), '#fff', 'opacity=".7"')).join('');
  s += T('Urus sewa', 540, 255, 128, 900, '#fff') + T('masih macam ni?', 540, 385, 116, 900, GL);
  s += R(0, 1665, 1080, 255, 0, INK) + D('M60 640L540 440L1020 640V665H60Z', GOLD) + R(100, 660, 880, 1010, 0, '#f3ead8');
  const fl = (i, q, c) => { const y = 685 + i * 330, on = P(t, q - .05, .2); return `<clipPath id="fl${i}"><rect x="125" y="${y}" width="830" height="305" rx="10"/></clipPath><g clip-path="url(#fl${i})">${R(125, y, 830, 305, 10, '#33456f')}${g('', R(125, y, 830, 305, 10, ['#ffe9c2', '#dce9ff', '#d5f1ef'][i]), Math.max(on, .001))}<g transform="translate(0 ${y})" opacity="${(.45 + .55 * on).toFixed(2)}">${c}</g></g>`; };
  const lab = (q, a, b, c) => { const k = back(P(t, q, .35)); return g(at(690, 0, mix(1, 1 + .06 * Math.sin(Math.PI * k), 1)), T(a, 0, 145, 104, 900, P(t, q, .1) ? NAVY : '#fff') + T(b, 0, 245, 104, 900, P(t, q, .1) ? c : '#fff')); };
  const sh = Math.sin(t * 30) * 3 * (t < 1.1 ? 1 : 0);
  s += fl(0, Q.sewa, g(at(290, 160, 1, sh - 4), R(-110, -112, 220, 224, 22, '#fff') + D('M-110 -58V-90A22 22 0 0 1 -88 -112H88A22 22 0 0 1 110 -90V-58Z', RED) + [-55, 55].map(x => R(x - 8, -130, 16, 42, 8, NAVY)).join('') + Array.from({ length: 12 }, (_, i) => R(-88 + (i % 4) * 47, -38 + (i / 4 | 0) * 46, 34, 32, 6, '#e4e9f2')).join('') + L('M-60 -25L60 85M60 -25L-60 85', RED, 20, P(t, .45, .4))) + lab(Q.sewa, 'Sewa', 'lambat?', RED));
  let rc = ''; for (let i = 0; i < 6; i++) { const u = P(t, Q.resit + i * .1, 1.5), x = 230 + (i % 3) * 60 + u * (240 + i * 95), y = 215 - i * 14 - Math.sin(u * 3.1) * 130; rc += g(at(x, y, .9, u * (300 + i * 60) + i * 9 - 20), D('M-36 -52H36V52L24 42L12 52L0 42L-12 52L-24 42L-36 52Z', '#fff', 'stroke="#9fb0cf" stroke-width="3"') + R(-22, -34, 44, 7, 3, NAVY) + R(-22, -18, 30, 6, 3, '#a9b6cf') + R(-22, -4, 36, 6, 3, '#a9b6cf'), 1 - P(u, .8, .2)); }
  s += fl(1, Q.resit, R(170, 262, 260, 43, 6, '#8a5a2b') + D('M200 262V200H400V262Z', '#5b78b8') + lab(Q.resit, 'Resit', 'hilang?', BLUE) + rc);
  const w = P(t, Q.paip, 1.6); let dr = ''; for (let i = 0; i < 9; i++) { const u = (t * 1.9 + i / 9) % 1; dr += g(at(300 + (i - 4) * 13 * u, 130 + u * u * 165, .8 + (i % 3) * .2), D(drop, '#2d8fe0'), t > Q.paip ? 1 : i < 1 ? .6 : 0); }
  s += fl(2, Q.paip, R(125, 62, 160, 44, 0, '#8b97ad') + R(262, 50, 26, 68, 6, '#6c7890') + R(288, 62, 40, 44, 0, '#8b97ad') + R(300, 62, 44, 70, 10, '#8b97ad') + R(290, 108, 64, 24, 6, '#6c7890') + dr + lab(Q.paip, 'Paip', 'bocor?', '#0d6fb8') + D(`M125 ${305 - 55 * w}Q230 ${290 - 55 * w + Math.sin(t * 6) * 8} 330 ${305 - 55 * w}T540 ${305 - 55 * w}T750 ${305 - 55 * w}T960 ${305 - 55 * w}V320H125Z`, '#2d8fe0', 'opacity=".75"'));
  return s + [0, 1].map(i => R(100, 990 + i * 330, 880, 25, 0, GOLD)).join('') + tree(50, 1680, 1.1) + tree(1030, 1680, 1.2);
}
// ---- B: jenama + untuk siapa ----
const man = f => C(0, -34, 26, f) + D('M-46 46V26Q-44 0 -16 -2L0 18L16 -2Q44 0 46 26V46Z', f);
const ICO = [f => D('M-56 0L0 -52L56 0H40V50H12V14H-12V50H-40V0Z', f), f => man(f) + D('M-7 6H7L4 14L10 40L0 50L-10 40L-4 14Z', GL), f => R(-46, -22, 40, 72, 5, f) + R(-2, -54, 50, 104, 5, f) + [[-36, -8], [-36, 14], [10, -40], [28, -40], [10, -18], [28, -18], [10, 4], [28, 4]].map(([x, y]) => R(x, y, 10, 12, 2, GL)).join(''), f => g('translate(-40 6) scale(.72)', man(f), .7) + g('translate(40 6) scale(.72)', man(f), .7) + g('translate(0 4)', man(f))];
const WHO = [['Pemilik', 'pemilik', GRN], ['Ejen', 'ejen', BLUE], ['Syarikat', 'syarikat', GOLD], ['Organisasi', 'org', NAVY]];
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#day)') + cloud(150 + t * 6, 250, .9) + cloud(940 - t * 6, 400, .8);
  const m = io(P(t, Q.satu - .35, .5));
  s += g(at(540, mix(720, 400, m), mix(1.12, .62, m)), logo(t, Q.kenal - .1));
  s += g(at(540, mix(1290, 745, m), mix(1, .8, m)), up(t, Q.jenama - .05, word(0, 0, 122)) + up(t, Q.urus, g('', T('Urus Harta.', -218, 105, 74, 800))) + up(t, Q.urus + .75, T('Lebih Mudah.', 208, 105, 74, 800, GOLD)));
  s += up(t, Q.satu, R(190, 890, 700, 112, 56, NAVY) + T('Satu sistem untuk', 540, 969, 72, 800, '#fff'));
  WHO.forEach(([n, q, c], i) => { const x = 300 + (i % 2) * 480, y = 1195 + (i >> 1) * 340; s += pop(t, Q[q] - .05, x, y, R(-215, -148, 430, 306, 44, '#0b1f4b1c', 'transform="translate(0 14)"') + R(-215, -148, 430, 306, 44, '#fff') + C(0, -40, 84, c) + g('translate(0 -40) scale(.95)', ICO[i]('#fff')) + T(n, 0, 115, 66, 900, c)); });
  return s;
}
// ---- C: ciri. Lif naik, setiap tingkat satu ciri ----
const FE = [['Invois &amp; resit', 'digital', 'invois', '#e8f3ec', GRN], ['Peringatan', 'automatik', 'ingat', '#e5eeff', BLUE], ['Tiket', 'penyelenggaraan', 'tiket', '#fff1d3', GOLD], ['Laporan', 'tersedia', 'laporan', '#e6eaf5', NAVY]];
const FX = [
  (t, a) => { const k = out(P(t, a, .7)), st = P(t, a + .85, .22); return R(-330, -330, 660, 90, 30, INK) + R(-290, -292, 580, 16, 8, '#000') + `<clipPath id="pr"><rect x="-300" y="-284" width="600" height="900"/></clipPath><g clip-path="url(#pr)">${g(`translate(0 ${(1 - k) * -760})`, D('M-245 -284H245V440L204 410L163 440L122 410L81 440L41 410L0 440L-41 410L-81 440L-122 410L-163 440L-204 410L-245 440Z', '#fff', 'stroke="#c9d8cf" stroke-width="4"') + T('INVOIS', 0, -165, 84, 900, GRN) + ['Sewa bulanan', 'Unit A-3', 'Penyewa'].map((n, i) => TL(n, -200, -70 + i * 84, 46, 600) + R(130, -100 + i * 84, 70, 28, 8, '#dfe8e3')).join('') + R(-200, 170, 400, 6, 3, '#c9d8cf'))}</g>` + (st > 0 ? g(at(20, 270, mix(2, 1, back(st, 1.2)), -10), R(-215, -68, 430, 136, 24, '#ffffffee', `stroke="${RED}" stroke-width="12"`) + T('DIBAYAR', 0, 32, 88, 900, RED), cl(st * 3)) : ''); },
  (t, a) => { const r = Math.sin((t - a) * 26) * 18 * Math.exp(-Math.max(0, t - a) * 1.5); return [0, 1].map(i => { const u = ((t - a) * 1.1 + i * .5) % 1; return C(0, -110, 170 + u * 230, 'none', `stroke="${BLUE}" stroke-width="10" opacity="${(.5 * (1 - u)).toFixed(2)}"`); }).join('') + g(at(0, -110, 2.3 * back(P(t, a - .05, .4)), r), bell(GL)) + [['Sewa akan tiba', 'Penyewa diingatkan'], ['Invois dihantar', 'Tanpa perlu ingat sendiri']].map(([h, b], i) => up(t, a + .3 + i * .28, R(-370, 170 + i * 180, 740, 154, 36, '#fff') + g(`translate(-300 ${247 + i * 180})`, check(38, BLUE)) + TL(h, -235, 238 + i * 180, 54, 900) + TL(b, -235, 294 + i * 180, 42, 500, GREY))).join(''); },
  (t, a) => { const d = P(t, a + .85, .25), w = Math.sin((t - a) * 14) * 16 * (1 - d); return g(at(0, 60, back(P(t, a - .05, .45), 1.2), -3), D('M-380 -330H380V-60A50 50 0 0 0 380 40V360H-380V40A50 50 0 0 0 -380 -60Z', '#fff', 'stroke="#ecd59a" stroke-width="6"') + `<path d="M-320 -10H320" stroke="#e2c98a" stroke-width="7" stroke-dasharray="20 18"/>` + C(-210, -180, 104, '#ffeec7') + g(at(-210, -180, .85, w), wrench(GOLD)) + TL('Paip bocor', -70, -185, 74, 900) + TL('Unit B-12', -70, -115, 54, 600, GREY) + g(at(0, 185, 1 + .12 * Math.sin(Math.PI * d)), R(-250, -72, 500, 144, 72, d > .5 ? GRN : '#f3c04a') + T(d > .5 ? 'Selesai' : 'Sedang dibaiki', 0, 24, 70, 900, d > .5 ? '#fff' : INK))); },
  (t, a) => R(-390, -330, 780, 760, 48, '#fff') + T('Ringkasan bulanan', 0, -235, 66, 900) + [.38, .5, .46, .68, .8, 1].map((h, i) => { const b = back(P(t, a + i * .07, .4), 1.2); return R(-325 + i * 112, 330 - 460 * h * b, 82, 460 * h * b, 14, i == 5 ? GL : NAVY); }).join('') + R(-345, 332, 690, 9, 4, '#cfd7e6') + L('M-284 90L-172 30L-60 60L52 -50L164 -110L276 -190', GRN, 14, out(P(t, a + .3, .5)))];
function CC(t) {
  const tr = [1, 2, 3].map(i => io(P(t, Q[FE[i][2]] - .36, .4))), pos = tr[0] + tr[1] + tr[2]; let s = '';
  FE.forEach(([a, b, q, bg, c], i) => { if (Math.abs(i - pos) >= 1) return; const y = (pos - i) * 1920; s += `<g transform="translate(0 ${y.toFixed(1)})">${R(0, -30, 1080, 1980, 0, bg)}${R(0, 1650, 1080, 300, 0, c)}${R(0, 1650, 1080, 16, 0, '#ffffff60')}${R(0, -40, 1080, 56, 0, INK)}${T(a, 540, 345, 118, 900)}${T(b, 540, 470, b.length > 12 ? 108 : 124, 900, c)}<ellipse cx="540" cy="1660" rx="380" ry="26" fill="#00000022"/>${g('translate(540 1050)', FX[i](t, Q[q]))}</g>`; });
  // penunjuk tingkat lif
  s += R(390, 170, 300, 66, 33, INK) + [0, 1, 2, 3].map(i => C(435 + i * 70, 203, Math.round(pos) == i ? 21 : 13, Math.round(pos) == i ? GL : '#5b6b94')).join('');
  return s;
}
// ---- D: pakej. Kamera menyusur jalan, tingkap menyala = bilangan hartanah ----
const PK = [['STARTER', 10, 'RM19.90', GRN, 5, 2, 0, 'starter', 'sepuluh'], ['AGENT', 30, 'RM39', BLUE, 5, 6, 900, 'agent', 'tigapuluh'], ['SME', 50, 'RM79', GOLD, 5, 10, 1800, 'sme', 'limapuluh'], ['BISNES', 100, 'RM149', NAVY, 10, 10, 2850, 'bisnes', 'seratus']];
function DD(t) {
  const z = io(P(t, Q.semua - .1, .7)), mv = [1, 2, 3].map(i => io(P(t, Q[PK[i][7]] - .4, .5)));
  const cx = 900 * mv[0] + 900 * mv[1] + 1050 * mv[2];
  let s = R(0, 0, 1080, 1920, 0, 'url(#day)') + [0, 1, 2, 3, 4, 5].map(i => cloud(200 + i * 420 - cx * .25, 560 + (i % 3) * 130, .9 + (i % 2) * .4)).join('');
  // bangunan: kedudukan skrin bercampur antara susur jalan dan paparan semua
  const gy = mix(1420, 830, z), fx = [140, 350, 560, 850], zz = [1.5, 1.22, .92, .92];
  s += R(0, gy, 1080, 1920 - gy, 0, '#7fc59a') + R(0, gy + 40, 1080, mix(130, 60, z), 0, '#5a6782') + Array.from({ length: 9 }, (_, i) => R(((i * 210 - cx * 1.0) % 1890 + 1890) % 1890 - 300, gy + mix(98, 66, z), 110, 10, 5, '#fff')).join('');
  if (z < 1) for (let i = 0; i < 9; i++) s += g('', tree(i * 450 + 90 - cx, gy + 6, 1.3), 1 - z);
  PK.forEach(([n, v, rm, c, co, ro, wx, q, qn], i) => { const x = mix(540 + wx - cx, fx[i], z), sc = mix(zz[i], .47, z), a = Q[q] - .3, lit = i == 0 ? v * P(t, Q.rm + .2, 2.2) : v * P(t, Q[qn] - .25, .65); if (x < -500 || x > 1600) return; s += g(at(x, gy + 6, sc), bld(co, ro, c, z > 0 ? v : lit)); });
  // papan nama setiap pakej
  if (z < 1) PK.forEach(([n, v, rm, c, , , wx, q, qn], i) => { const x = 540 + wx - cx; if (Math.abs(x - 540) > 880) return; const cnt = Math.round(i ? v * P(t, Q[qn] - .25, .65) : v * P(t, Q.rm + .2, 2.2)), hp = i ? P(t, Q[q] + .1, .3) : P(t, Q.rm - .05, .35);
    s += g(`translate(${x - 540} ${-z * 500})`, R(250, 185, 580, 128, 64, c) + T(n, 540, 280, 92, 900, '#fff') + (hp > 0 ? g(at(540, 455, mix(1.5, 1, back(hp, 1.2))), `<text text-anchor="middle" font-weight="900" font-size="156" fill="${c}" letter-spacing="-4">${rm}<tspan font-size="62" dx="14" font-weight="800">/bulan</tspan></text>`, cl(hp * 3)) : '') + g('', R(110, 1560, 860, 150, 40, '#fff') + `<text x="540" y="1664" text-anchor="middle" font-size="72" font-weight="800" fill="${NAVY}">Sehingga <tspan font-weight="900" font-size="100" fill="${c}">${cnt}</tspan> hartanah</text>`, cl(cnt)), 1 - cl(z * 3)); });
  if (z > 0) { s += g(`translate(0 ${(1 - z) * -200})`, T('Pilih pakej anda', 540, 285, 122, 900), cl(z * 2 - 1));
    PK.forEach(([n, v, rm, c], i) => { const x = 288 + (i % 2) * 504, y = 1115 + (i >> 1) * 330; s += pop(t, Q.semua + .3 + i * .1, x, y, R(-236, -146, 472, 306, 38, '#0b1f4b22', 'transform="translate(0 12)"') + R(-236, -146, 472, 306, 38, '#fff') + D('M-236 -66V-108A38 38 0 0 1 -198 -146H198A38 38 0 0 1 236 -108V-66Z', c) + T(n, 0, -84, 58, 900, '#fff') + `<text y="40" text-anchor="middle" font-weight="900" font-size="84" fill="${c}" letter-spacing="-3">${rm}<tspan font-size="36" dx="6">/bulan</tspan></text>` + T(`Sehingga ${v} hartanah`, 0, 116, 42, 700)); }); }
  return s;
}
// ---- E: percuma 1 hartanah ----
function E(t) {
  const o = P(t, Q.percuma - .1, .4), ob = back(o, 1.3), sh = Math.sin(t * 28) * 5 * P(t, Q.cuba + .2, .7) * (1 - o);
  let s = R(0, 0, 1080, 1920, 0, 'url(#gold)') + `<g transform="translate(540 1120) rotate(${t * 9})" opacity=".35">` + Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-120 -1500H120Z" fill="#fff" transform="rotate(${i * 30})"/>`).join('') + '</g>';
  s += o <= 0 ? up(t, Q.cuba - .05, T('Nak cuba dulu?', 540, 345, 132, 900)) : '';
  if (o > 0) s += g(at(540, 325, mix(2, 1, ob), -3), R(-430, -118, 860, 220, 50, RED) + T('PERCUMA', 0, 48, 160, 900, '#fff'), cl(o * 4)) + up(t, Q.satuH - .25, T('untuk 1 hartanah', 540, 560, 108, 900));
  // rumah melompat keluar dari kotak hadiah
  const hy = mix(1180, 1010, ob);
  if (o > 0) s += g(at(540, hy, 1.25 * cl(ob, 0, 1.1), Math.sin(t * 5) * 1.5), house('#fff', NAVY));
  s += g(at(540, 1400, back(P(t, S.e + .45, .45)), sh * .4), R(-240, -300, 480, 300, 14, '#fff') + R(-240, -300, 480, 300, 14, '#0b1f4b0d') + R(-38, -300, 76, 300, 0, GL) + g(at(o > 0 ? 320 * ob : 0, -300 - (o > 0 ? 40 - 270 * ob * ob : 0), 1, o * 62 + sh), R(-268, -84, 536, 92, 14, '#fff') + R(-268, -84, 536, 92, 14, '#0b1f4b14') + R(-38, -84, 76, 92, 0, GL) + D('M0 -84C-150 -210 -190 -60 0 -84C150 -210 190 -60 0 -84Z', GL, `stroke="${GOLD}" stroke-width="8"`) + C(0, -88, 24, GOLD)));
  if (o > 0) for (let i = 0; i < 34; i++) { const u = t - Q.percuma, a = i * 2.4, v = 500 + (i * 97 % 420); s += g(at(540 + Math.cos(a) * v * out(cl(u / 1.4)), 1000 - Math.abs(Math.sin(a)) * v * out(cl(u / 1.2)) + 260 * u * u, 1, u * 260 + i * 40), R(-12, -20, 24, 40, 5, [NAVY, RED, '#fff', GRN, BLUE][i % 5]), 1 - P(u, 1.9, .5)); }
  const chip = (q, y, h, ic) => pop(t, Q[q] - .05, 540, y, R(-400, -66, 800, 132, 66, NAVY) + g('translate(-325 0)', ic) + T(h, 45, 26, 74, 900, '#fff'));
  s += chip('tanpa', 1500, 'Tanpa komitmen', check(42, GRN)) + chip('tiada', 1652, 'Tiada kad kredit', R(-44, -30, 88, 60, 10, GL) + R(-44, -16, 88, 14, 0, INK) + L('M-46 38L46 -38', RED, 13, P(t, Q.tiada + .2, .3)));
  return s;
}
// ---- F: seruan tindakan ----
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#day)') + cloud(170 + (t - S.f) * 10, 230, .9) + cloud(930 - (t - S.f) * 8, 520, .8);
  s += g(at(540, 450, .74), logo(t, S.f + .45)) + up(t, S.f + .75, word(540, 860, 134)) + up(t, S.f + .95, `<text x="540" y="950" text-anchor="middle" font-size="68" font-weight="800" fill="${NAVY}">Urus Harta. <tspan fill="${GOLD}">Lebih Mudah.</tspan></text>`);
  [[140, 0], [345, 1], [560, 2], [860, 3]].forEach(([x, i]) => { const [, v, , c, co, ro] = PK[i], k = out(P(t, S.f + .5 + i * .12, .55)); s += g(at(x, 1584 + (1 - k) * 420, .32), bld(co, ro, c, v * P(t, Q.url + .3, 1.1))); });
  s += R(0, 1580, 1080, 340, 0, '#7fc59a') + R(0, 1640, 1080, 120, 0, '#5a6782') + Array.from({ length: 7 }, (_, i) => R(i * 190 - 60, 1695, 100, 10, 5, '#fff')).join('');
  s += tree(250, 1592, .8) + tree(700, 1592, .8) + tree(1040, 1592, .9);
  const a = 'smartharta.com', n = Math.round(a.length * P(t, Q.url, .85)), pu = 1 + (t > 37.2 ? .025 * Math.sin((t - 37.2) * 6) : 0);
  s += pop(t, Q.daftar - .05, 540, 1050, R(-300, -56, 600, 112, 56, GL) + T('Daftar sekarang', 0, 23, 68, 900));
  s += g(at(540, 1188, back(P(t, Q.url - .3, .4)) * pu), R(-410, -66, 820, 142, 66, '#0b1f4b22', 'transform="translate(0 10)"') + R(-410, -66, 820, 132, 66, NAVY) + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-328 0)"><circle r="33"/><ellipse rx="14" ry="33"/><path d="M-33 0H33M-28 -16H28M-28 16H28"/></g>` + TL(a.slice(0, n) + (t < 37.4 && Math.floor(t * 3) % 2 ? '|' : ''), -262, 27, 84, 900, '#fff'));
  return s;
}
const lg = (id, a, b, m = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="${m}" stop-color="${b}"/></linearGradient>`;
const DEFS = '<defs>' + lg('night', INK, '#2a4a94') + lg('day', '#cfe3ff', '#fffaf0', .7) + lg('gold', '#ffe7ab', '#f5b93a') + '</defs>';
function frame(t) {
  const N = [['b', B], ['c', CC], ['d', DD], ['e', E], ['f', F]]; let f = A, k = -1;
  for (const [q, h] of N) { if (t >= S[q] + X / 2) f = h; if (t >= S[q] && t < S[q] + X) k = P(t, S[q], X); }
  return DEFS + f(t) + (k >= 0 ? doors(k) : '');
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = document.fonts.load('800 40px Fig').then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
