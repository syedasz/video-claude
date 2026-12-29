// BelajarTakaful: Mula Dari Mana? Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 38;
// Mula peralihan garisan (garisan logo bertemu di tengah, kemudian skrin terbuka ke atas dan bawah)
const S = { b: 4.15, c: 9.4, d: 13.4, e: 18.3, f: 23.7, g: 29.95, h: 32.35 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { exam: .58, tbe: 1.1, tapi: 2.02, taktahu: 2.66, mula: 3.44, mana: 3.98,
  jom: 4.7, belajar: 5.39, takaful: 5.72, tempat: 6.66, ejen: 7.24, sedia: 8.08,
  cuba: 9.95, latihan: 10.4, partA: 11.5, A: 11.83, partC: 12.47, C: 12.71,
  tonton: 13.94, video: 14.6, faham: 15.54, konsep: 16.02, satu1: 17.1, satu2: 17.42, satu3: 17.72,
  uji: 19.7, kuiz: 20.6, salah: 21.33, lagi: 22.0, faham2: 22.75,
  online: 24.31, talian: 24.95, masa: 25.75, rumah: 27.2, tren: 28.0, rehat: 28.85,
  dewan: 30.95, yakin: 31.65, mula2: 32.7, url: 33.75, com: 34.95 };
const K = '#17332a', G = '#4d4d4d', W = '#fff', Y = '#e3b04b', YD = '#c48f26', YL = '#fbeccb', BG = '#fbf7ec', E1 = '#0f6b4f', E2 = '#0b4636', EL = '#d6ebe1', GR = '#c8cfca', GL = '#e8ece8', OK = '#1f9d55', RED = '#d3353a', SK = '#e9b48c';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const rnd = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const g = (tf, c, o = 1) => o <= .001 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, w = 800, f = K, e = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" letter-spacing="${(-z * .02).toFixed(2)}" ${e}>${s}</text>`;
const TL = (s, x, y, z, w = 700, f = K) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${f}" ${e}/>`;
const D = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c, w, k = 1) => k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k.toFixed(4) + ' 2'}"/>`;
const up = (t, a, c, dy = 50) => { const k = P(t, a, .45); return g(`translate(0 ${((1 - out(k)) * dy).toFixed(1)})`, c, out(cl(k * 1.6))); };
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .45)), r), c, P(t, a, .08));
const check = (r, f, k = 1) => C(0, 0, r, f) + L(`M${-r * .42} ${r * .04}L${-r * .1} ${r * .36}L${r * .45} ${-r * .32}`, W, r * .24, k);
const star = (r, f) => D('M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z', f, `stroke="${f}" stroke-width="${r * .18}" stroke-linejoin="round"`);
const chip = (t, a, s, bg, f, w) => pop(t, a, 540, 245, R(-w / 2, -56, w, 112, 56, bg) + T(s, 0, 22, 62, 800, f));
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .18); return i > 0 && o < 1 ? g(`translate(0 ${((1 - out(i)) * 60 - out(o) * 50).toFixed(1)})`, T(s, 540, y, z, 900, f), i * (1 - o)) : ''; }).join('');
const wr = (s, cx, cy) => g(`translate(${cx} ${cy})`, s);
const EE = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const fade = (t, a, b, d = .2) => P(t, a, d) * (1 - P(t, b, d));
// ---- logo asal sebagai strok, pusat 0,0, jejari 540. o = masa mula setiap bahagian ----
const logo = (t, o, c = G) => { const p = (q, a, d) => q.map(([s, w], i) => L(s, c, w, io(P(t, a + i * d * .55, d)))).join('');
  const hu = (q, a) => q.map((s, i) => L(s, c, 6.5, out(P(t, a + i * .05, .3)))).join('');
  return g('translate(-592.8 -587.2)', p(LG_.GARIS, o.garis, .3) + p(LG_.RING, o.ring, .55) + p(LG_.RING2, o.ring + .15, .55) + p(LG_.B, o.B, .22) + p(LG_.T, o.T, .25) + hu(LG_.ATAS, o.atas) + hu(LG_.BAWAH, o.bawah)); };
const FULL = { garis: -9, ring: -9, B: -9, T: -9, atas: -9, bawah: -9 };
// ---- calon: 0,0 = tengah muka. m: 0 risau, 1 senyum, 2 yakin. pose: 'pipi' | 'telefon' | 'fail' ----
const calon = (t, m, pose, hj = Y, bj = E1) => { const bl = (t % 2.7) < .11 ? .1 : 1, dk = hj == Y ? YD : '#0a5a42'; let s = '';
  s += D('M-215 470C-220 270 -150 190 0 175C150 190 220 270 215 470Z', bj);
  s += D('M-118 -10C-122 -150 122 -150 118 -10C116 60 140 130 165 215C80 290 -80 290 -165 215C-140 130 -116 60 -118 -10Z', hj) + L('M-96 128C-40 190 60 200 128 168', dk, 7) + L('M-128 190C-60 236 40 246 110 222', dk, 6);
  s += EE(0, 0, 78, 92, SK) + D('M-82 -28C-70 -108 70 -108 82 -28C50 -74 -50 -74 -82 -28Z', dk);
  s += EE(-30, 2, 7.5, 9.5 * bl, K) + EE(30, 2, 7.5, 9.5 * bl, K) + EE(-48, 30, 13, 8, '#e79a80', 'opacity=".55"') + EE(48, 30, 13, 8, '#e79a80', 'opacity=".55"') + L('M-2 12Q5 24 -4 26', '#c98a64', 4);
  s += m == 0 ? L('M-44 -18L-18 -28', K, 6) + L('M44 -18L18 -28', K, 6) + L('M-16 52Q0 40 16 52', K, 6) : L('M-44 -24Q-31 -32 -18 -25', K, 6) + L('M44 -24Q31 -32 18 -25', K, 6) + (m == 2 ? D('M-24 40Q0 74 24 40Z', W, `stroke="${K}" stroke-width="5" stroke-linejoin="round"`) : L('M-20 44Q0 62 20 44', K, 6));
  const bd = hj == Y ? '#0a5a42' : YD;
  if (pose == 'pipi') s += L('M-178 330L-190 440L-88 96', bd, 62) + C(-80, 70, 32, SK) + L('M178 330L150 440L60 425', bd, 62) + C(46, 425, 32, SK);
  if (pose == 'telefon') s += L('M-178 330L-150 420L-52 352', bd, 60) + L('M178 330L150 420L52 352', bd, 60) + R(-58, 235, 116, 190, 18, K) + R(-50, 244, 100, 172, 12, '#33554a') + C(0, 330, 22, Y) + C(-58, 350, 26, SK) + C(58, 350, 26, SK);
  if (pose == 'fail') s += R(-95, 235, 190, 235, 14, W, `stroke="${K}" stroke-width="6"`) + R(-95, 235, 190, 48, 14, Y) + T('TBE', 0, 272, 40, 900, K) + [0, 1, 2].map(i => R(-66, 312 + i * 44, 120 - i * 18, 14, 7, GR)).join('') + L('M-178 330L-160 440L-60 420', bd, 60) + C(-50, 418, 29, SK) + L('M178 330L160 440L60 420', bd, 60) + C(50, 418, 29, SK);
  return s; };
const book = (w, c, s) => R(-w / 2, -38, w, 76, 12, c) + R(-w / 2 + 26, -38, 12, 76, 0, '#ffffff55') + (s ? T(s, 14, 15, 42, 800, c == Y ? K : W) : R(-w / 2 + 70, -6, w - 130, 12, 6, '#ffffff66'));
// ---- A: hook. Buku bertimbun, garisan fikiran berselirat ----
const KUSUT = 'M150 960C330 960 330 640 500 640C680 640 700 840 540 850C380 860 390 690 560 690C740 690 690 890 520 880C360 870 440 620 610 650C770 680 640 820 560 780C480 740 560 700 620 760C680 820 730 960 930 960';
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, BG) + C(540, 1240, 470, YL);
  s += L(KUSUT, G, 9, io(P(t, Q.tapi, 1.5)));
  s += g(at(540, 1080 + Math.sin(t * 2) * 5, 1.12, Math.sin(t * 1.3) * 1.2), calon(t, 0, 'pipi'));
  [['?', 250, 850, 130, 2.66], ['?', 850, 830, 160, 2.95], ['?', 540, 600, 120, 3.44]].forEach(([c, x, y, z, a], i) => { s += pop(t, a, x, y + Math.sin(t * 3 + i) * 10, T(c, 0, z * .35, z, 900, i == 1 ? RED : YD), (i - 1) * 12); });
  s += R(60, 1530, 960, 400, 0, E2) + R(30, 1500, 1020, 54, 20, E1);
  const bk = [[215, E1, 'Takaful'], [225, Y, 'Syariah'], [205, G, ''], [230, E2, 'Polisi'], [200, Y, ''], [220, E1, 'Fiqh']];
  bk.forEach(([w, c, n], i) => { const k = P(t, -.4 + i * .28, .35), y = 1462 - i * 78; if (k > 0) s += g(at(880 + (i % 2 ? 12 : -10), y - (1 - k * k) * 900, 1, i % 2 ? 2 : -2), book(w, c, n)); });
  [[230, Y, 'Nota'], [215, E2, ''], [225, E1, 'Istilah'], [205, G, '']].forEach(([w, c, n], i) => { const k = P(t, .1 + i * .32, .35); if (k > 0) s += g(at(190 + (i % 2 ? -10 : 8), 1462 - i * 78 - (1 - k * k) * 900, 1, i % 2 ? -2 : 1.5), book(w, c, n)); });
  s += g(at(540, 1476), D('M-150 24L-128 -34Q-60 -48 0 -26Q60 -48 128 -34L150 24Q60 4 0 26Q-60 4 -150 24Z', W, `stroke="${K}" stroke-width="6" stroke-linejoin="round"`) + L('M0 -26V26', K, 5));
  const on = P(t, Q.mula - .05, .12);
  s += T('Nak ambil TBE?', 540, 300, 122, 900, K) + g(at(540, 440, 1 + .1 * Math.sin(Math.PI * P(t, Q.mula - .05, .4))), R(-425, -80, 850, 152, 76, on ? Y : E1) + T('Mula dari mana?', 0, 32, 104, 900, on ? K : W));
  return s;
}
// ---- B: jenama. Garisan kusut menjadi garisan logo ----
const ikon = [() => R(-36, -48, 72, 96, 8, W, `stroke="${E1}" stroke-width="7"`) + [0, 1, 2].map(i => C(-18, -22 + i * 24, 6, Y) + R(-4, -26 + i * 24, 28, 8, 4, E1)).join(''), () => R(-52, -38, 104, 76, 14, E1) + D('M-14 -20L22 0L-14 20Z', W), () => R(-46, -46, 92, 92, 18, Y) + L('M-22 2L-6 20L24 -18', K, 12)];
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.b + .3;
  s += C(-40, 1800, 380, 'none', `stroke="${EL}" stroke-width="46"`) + C(1120, 130, 300, 'none', `stroke="${YL}" stroke-width="46"`);
  s += g(at(540, 680, .74 * (1 + .015 * Math.sin(t * 2))), logo(t, { garis: a - .1, ring: a + .1, B: Q.belajar - .12, atas: Q.belajar, T: Q.takaful, bawah: Q.takaful + .08 }));
  const jm = fade(t, Q.jom - .05, Q.tempat - .25, .18); if (jm > 0) s += g(at(540, 1370, back(P(t, Q.jom - .05, .35))), T('Jom!', 0, 0, 200, 900, E1), jm);
  s += up(t, Q.tempat - .05, T('Tempat bakal', 540, 1250, 108, 900, K)) + up(t, Q.ejen - .05, T('ejen takaful', 540, 1368, 128, 900, E1));
  s += pop(t, Q.sedia - .05, 540, 1490, R(-350, -66, 700, 132, 66, Y) + T('buat persediaan', 0, 28, 82, 900, K));
  ikon.forEach((f, i) => { s += pop(t, Q.sedia + .35 + i * .12, 330 + i * 210, 1645, g('scale(.95)', f())); });
  return s;
}
// ---- C: soalan latihan Part A dan Part C ----
const kertas = (h, n, t, a, ink) => { let s = R(-222, -400, 444, 800, 22, '#0002', 'transform="translate(10 14)"') + R(-222, -400, 444, 800, 22, W) + D('M-222 -260V-378A22 22 0 0 1 -200 -400H200A22 22 0 0 1 222 -378V-260Z', ink) + T(h, 0, -304, 84, 900, ink == Y ? K : W);
  for (let i = 0; i < n; i++) { const y = -200 + i * 116, c = (i * 7 + (ink == Y ? 1 : 3)) % 4, k = P(t, a + i * .13, .14); s += T(i + 1, -180, y + 14, 38, 800, G) + R(-146, y - 8, [300, 260, 320, 240, 290][i % 5], 15, 7, GR);
    for (let j = 0; j < 4; j++) s += C(-122 + j * 84, y + 50, 25, j == c && k > 0 ? ink : W, `stroke="${j == c && k > 0 ? ink : GR}" stroke-width="5"`) + (j == c && k > 0 ? '' : T('ABCD'[j], -122 + j * 84, y + 61, 30, 700, G)) + (j == c ? L(`M${-133 + j * 84} ${y + 51}l9 9l15 -18`, ink == Y ? K : W, 7, k) : ''); }
  return s; };
const pensel = () => D('M0 0L22 -52L190 -330L240 -300L72 -22L18 6Z', Y, `stroke="${K}" stroke-width="7" stroke-linejoin="round"`) + D('M0 0L22 -52L72 -22L18 6Z', '#f4dcb8', `stroke="${K}" stroke-width="7" stroke-linejoin="round"`) + D('M190 -330L206 -356Q236 -366 254 -330L240 -300Z', RED, `stroke="${K}" stroke-width="7" stroke-linejoin="round"`);
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, E1) + C(540, 1080, 500, '#14785a'); const m = back(P(t, Q.partA - .2, .5), 1.1), en = back(P(t, S.c + .3, .5), 1.1), m2 = back(P(t, Q.partC - .15, .45), 1.1);
  s += g(at(540, 1090 + (1 - en) * 1200, 1.12 * (1 - P(m, .5, .5) * .0), 0), '');
  if (m2 > 0) s += g(at(mix(1500, 788, m2), 1110, 1.02, 3 * m2), kertas('Part C', 5, t, Q.partC + .05, Y));
  s += g(at(mix(540, 292, m), mix(1100, 1080, m) + (1 - en) * 1300, mix(1.2, 1.02, m), -3 * m), kertas(m > .3 ? 'Part A' : 'TBE', 5, t, Q.latihan - .35, E2));
  const w = P(t, Q.latihan - .35, .8), pk = 1 - io(P(t, Q.partA - .25, .3)); if (en > .5 && pk > 0) s += g(at(mix(560, 640, (w * 5) % 1) + (1 - pk) * 700, mix(930, 1470, w), 1.05), pensel());
  if (t > Q.partA) s += pop(t, Q.A - .05, 292, 1590, C(0, 0, 74, W) + T('A', 0, 38, 108, 900, E1)) + pop(t, Q.C - .05, 788, 1590, C(0, 0, 74, Y) + T('C', 0, 38, 108, 900, K));
  return s + T('Soalan latihan', 540, 300, 126, 900, W) + pop(t, S.c + .45, 540, 445, R(-300, -64, 600, 128, 64, Y) + T('untuk TBE', 0, 28, 88, 900, K));
}
// ---- D: rakaman video, konsep satu demi satu ----
const KON = [["Ta'awun", 'Saling membantu'], ["Tabarru'", 'Sumbangan ikhlas'], ['Wakalah', 'Perwakilan']];
const guru = t => { const w = Math.sin(t * 5) * 8; return D('M-130 330C-134 190 -90 130 0 122C90 130 134 190 130 330Z', E2) + R(-24, 74, 48, 62, 14, '#c98d63') + D('M-24 122L0 158L24 122L14 112H-14Z', W) + EE(0, 0, 66, 78, '#c98d63') + D('M-68 -14C-80 -104 84 -108 68 -14C58 -50 -40 -40 -68 -14Z', '#17120f') + D('M-66 -44L-58 -112Q0 -124 58 -112L66 -44Q0 -62 -66 -44Z', '#101614') + C(-25, 2, 6.5, K) + C(25, 2, 6.5, K) + L('M-46 2A20 20 0 0 1 -5 2A20 20 0 0 1 -46 2M5 2A20 20 0 0 1 46 2A20 20 0 0 1 5 2M-5 0H5', K, 4) + D(`M-18 34Q0 ${44 + Math.abs(w)} 18 34Z`, '#7a2f28') + L(`M104 250L170 ${170 + w}L214 ${84 + w}`, '#0a5a42', 44) + C(218, 72 + w, 24, '#c98d63'); };
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, BG); const en = back(P(t, S.d + .25, .5), 1), play = P(t, Q.video, .25), x = 80, y = mix(700, 560, io(P(t, Q.konsep - .4, .4))), w = 920, h = 560;
  let v = R(x - 16, y - 16, w + 32, h + 110, 40, K) + `<clipPath id="vd"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#vd)">` + R(x, y, w, h, 0, EL) + R(x + 400, y + 50, 470, 330, 16, W, `stroke="${E1}" stroke-width="10"`) + T('Takaful', x + 635, y + 135, 68, 900, E1) + L(`M${x + 480} ${y + 165}H${x + 790}`, Y, 10, out(P(t, Q.video + .3, .5)));
  v += [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * 2.094, k = back(P(t, Q.faham - .2 + i * .14, .35)); return g(at(x + 635 + Math.cos(a) * 62, y + 285 + Math.sin(a) * 50, k), C(0, 0, 30, [Y, E1, G][i]) + C(0, -7, 9, W) + D('M-16 17A16 14 0 0 1 16 17Z', W)); }).join('') + g(at(x + 210, y + 230, 1.12), guru(play < 1 ? 0 : t)) + '</g>';
  v += R(x + 100, y + h + 34, w - 220, 16, 8, '#ffffff44') + R(x + 100, y + h + 34, (w - 220) * (.06 + .75 * P(t, Q.video, 3.6)), 16, 8, Y) + (play > 0 ? R(x + 34, y + h + 22, 12, 40, 4, W) + R(x + 56, y + h + 22, 12, 40, 4, W) : D(`M${x + 34} ${y + h + 20}L${x + 72} ${y + h + 42}L${x + 34} ${y + h + 64}Z`, W));
  if (play < 1) v += g(at(540, y + h / 2, 1 + play * .8), C(0, 0, 92, E1) + D('M-28 -44L50 0L-28 44Z', W), 1 - play);
  s += g(at(0, (1 - en) * 1300), v);
  KON.forEach(([a, b], i) => { const q = [Q.satu1, Q.satu2, Q.satu3][i], k = out(P(t, q - .1, .35)); if (k > 0) s += g(`translate(${((1 - k) * (i % 2 ? 900 : -900)).toFixed(1)} 0)`, R(64, 1262 + i * 132, 952, 116, 30, [Y, E1, W][i], i == 2 ? `stroke="${E1}" stroke-width="7"` : '') + C(132, 1320 + i * 132, 38, i == 1 ? Y : E2) + T(i + 1, 132, 1337 + i * 132, 48, 900, i == 1 ? K : W) + TL(a, 196, 1340 + i * 132, 62, 900, i == 1 ? W : K) + `<text x="984" y="${1336 + i * 132}" font-size="44" font-weight="700" fill="${i == 1 ? W : K}" text-anchor="end">${b}</text>`); });
  const kw = fade(t, Q.konsep - .05, Q.satu1 - .25, .15); if (kw > 0) s += g('', T('Konsep penting', 540, 1420, 104, 900, E1), kw);
  return s + T('Rakaman video', 540, 300, 126, 900, K) + lines(t, 435, 88, E1, [['tonton dan faham', Q.tonton, Q.faham - .15], ['satu demi satu', Q.satu1 - .1, 99]]);
}
// ---- E: kuiz. Jawapan salah, cuba lagi, betul ----
const OPT = ['Keuntungan', 'Saling membantu', 'Pinjaman'];
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, Y) + C(540, 1090, 520, '#ecc06a'); const en = back(P(t, S.e + .25, .55), 1), bad = P(t, Q.salah, .15) * (1 - P(t, Q.lagi, .15)), ok = P(t, Q.faham2 - .1, .15), sh = bad > 0 && t < Q.salah + .45 ? Math.sin(t * 60) * 12 : 0;
  const X = 210, Y0 = 540, w = 660, h = 1090; let p = R(X, Y0, w, h, 74, '#0d1f19') + R(X + 22, Y0 + 22, w - 44, h - 44, 54, W) + R(480, Y0 + 44, 120, 24, 12, '#0d1f19');
  p += T('Kuiz', 540, Y0 + 150, 72, 900, E1) + R(X + 60, Y0 + 180, w - 120, 16, 8, GL) + R(X + 60, Y0 + 180, (w - 120) * mix(.3, .6, io(ok)), 16, 8, E1);
  p += up(t, Q.uji - .4, T("Apa maksud", 540, Y0 + 290, 60, 700, G) + T("Ta'awun?", 540, Y0 + 380, 96, 900, K), 30);
  OPT.forEach((o, i) => { const k = back(P(t, Q.uji - .1 + i * .14, .4)), isB = i == 0 && bad > 0, isO = i == 1 && ok > 0, f = isB ? RED : isO ? OK : '#f1f5f1', c = isB || isO ? W : K; p += g(at(540, Y0 + 505 + i * 146, k * (1 + (isO ? .05 * Math.sin(Math.PI * P(t, Q.faham2 - .1, .35)) : 0))), R(-275, -60, 550, 120, 32, f, isB || isO ? '' : `stroke="${GR}" stroke-width="4"`) + T('ABC'[i], -228, 18, 50, 900, isB || isO ? W : E1) + `<text x="-186" y="17" font-size="46" font-weight="800" fill="${c}">${o}</text>` + (isB ? L('M206 -18L242 18M242 -18L206 18', W, 11) : isO ? L('M208 2L224 18L252 -17', W, 12, P(t, Q.faham2, .2)) : '')); });
  const ex = back(P(t, Q.faham2 + .15, .35)); if (ex > 0) p += g(at(540, Y0 + 975, ex), T('Betul!', 0, 0, 84, 900, OK));
  const rt = fade(t, Q.lagi, Q.faham2 - .25, .12); if (rt > 0) p += g(at(540, Y0 + 965, 1, -360 * io(P(t, Q.lagi, .6))), L('M34 -34A48 48 0 1 0 48 6', E1, 14) + D('M12 -46L60 -52L48 -8Z', E1), rt);
  s += g(at(sh, (1 - en) * 1400), p);
  const tap = (a, i) => { const k = P(t, a, .35); return k > 0 && k < 1 ? C(715, Y0 + 545 + i * 146, 20 + 90 * k, 'none', `stroke="${K}" stroke-width="10" opacity="${1 - k}"`) : ''; };
  const m1 = io(P(t, Q.kuiz, .5)), m2 = io(P(t, Q.lagi + .2, .4)), fx = mix(1150, 715, m1), fy = mix(1850, Y0 + 552, m1) + m2 * 146; s += tap(Q.salah - .08, 0) + tap(Q.faham2 - .18, 1);
  if (m1 > 0) s += g(at(fx, fy, 1.55, -14), D('M-14 0A14 14 0 0 1 14 0V62L62 74Q82 80 80 104L72 168H-8L-46 104Q-52 86 -34 84L-14 98Z', SK, `stroke="${K}" stroke-width="6" stroke-linejoin="round"`));
  if (ok > 0) for (let i = 0; i < 16; i++) { const a = i * .393, k = out(P(t, Q.faham2, .8)); s += g(at(540 + Math.cos(a) * 640 * k, 1080 + Math.sin(a) * 720 * k, 1, t * 200 + i * 40), i % 2 ? star(24, W) : R(-14, -14, 28, 28, 5, E1), 1 - P(t, Q.faham2 + .45, .4)); }
  return s + lines(t, 370, 158, K, [['Uji diri!', S.e + .35, Q.salah - .1], ['Salah?', Q.salah - .02, Q.lagi - .08], ['Cuba lagi', Q.lagi, Q.faham2 - .15]]) + up(t, Q.faham2 - .02, T('Sampai faham', 540, 370, 136, 900, K), 60);
}
// ---- F: dalam talian, ikut masa sendiri. Bulatan logo menjadi jam dan tingkap ----
const tempat = [
  t => R(-440, -440, 880, 880, 0, '#f3e6c8') + R(-330, -330, 270, 300, 14, W) + R(-314, -314, 238, 268, 8, '#23456b') + C(-150, -245, 34, YL) + L('M-195 -314V-46M-314 -180H-76', W, 12) + R(200, -300, 14, 330, 6, G) + D('M140 -190L166 -310H250L276 -190Z', Y) + R(-400, 130, 800, 330, 90, '#b8604f') + R(-440, 250, 130, 220, 50, '#a04f40') + R(310, 250, 130, 220, 50, '#a04f40'),
  t => R(-440, -440, 880, 880, 0, '#dfe8ea') + R(-420, -290, 840, 300, 40, '#9fd0e6') + `<clipPath id="tw"><rect x="-420" y="-290" width="840" height="300" rx="40"/></clipPath><g clip-path="url(#tw)">` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = ((i * 190 - t * 900) % 1520 + 1520) % 1520 - 640; return R(x, -150 - rnd(i) * 90, 120, 400, 6, i % 2 ? '#6fa9c4' : '#5b93ad'); }).join('') + '</g>' + R(-14, -290, 28, 300, 0, '#dfe8ea') + R(-440, -372, 880, 18, 9, G) + [-300, -150, 150, 300].map((x, i) => g(at(x, -363, 1, Math.sin(t * 5 + i) * 7), R(-5, 0, 10, 74, 4, G) + C(0, 104, 32, 'none', `stroke="${E1}" stroke-width="13"`))).join('') + R(-440, 190, 880, 260, 40, E1),
  t => R(-440, -440, 880, 880, 0, '#e4efe2') + C(-230, -190, 150, '#7db58c') + C(-330, -80, 120, '#6aa57a') + R(-245, -80, 26, 300, 6, '#8a6442') + C(260, -240, 62, Y) + [0, 1, 2].map(i => L(`M${230 + i * 34} ${-20 - 0}q14 -22 0 -44t0 -44`, '#9aa79f', 7, .5 + .5 * Math.sin(t * 3 + i) ** 2)).join('')];
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, E2); const cx = 540, cy = 1010, en = back(P(t, S.f + .3, .5), 1), m = io(P(t, Q.rumah - .3, .35)), sw = io(P(t, Q.masa - .1, 1.2));
  for (let i = 0; i < 4; i++) s += C(cx, cy, 460 + i * 90, 'none', `stroke="#0f5a45" stroke-width="5"`);
  let c = C(0, 0, 430, BG);
  if (m < 1) { for (let i = 0; i < 12; i++) c += `<g transform="rotate(${i * 30})">${R(-7, -400, 14, i % 3 ? 34 : 60, 7, i % 3 ? GR : E1)}</g>`;
    c += g(at(0, 0, back(P(t, Q.online, .4)) * 1), R(-150, -235, 300, 470, 44, K) + R(-134, -219, 268, 438, 32, W) + R(-134, -219, 268, 110, 32, E1) + T('BT', 0, -142, 66, 900, W) + ikon.map((f, i) => g(at(-60, -52 + i * 96, .68), f()) + R(-6, -62 + i * 96, 104 - i * 14, 18, 9, GR)).join('')) + `<g transform="rotate(${-60 + sw * 420})">${R(-8, -345, 16, 90, 8, Y)}${C(0, -352, 22, Y)}</g>`; }
  const kk = [Q.rumah, Q.tren, Q.rehat].map((q, i) => i ? io(P(t, q - .15, .28)) : m), mv = i => i < 2 ? kk[i + 1] : 0;
  tempat.forEach((f, i) => { if (kk[i] > 0 && mv(i) < 1) c += `<g transform="translate(${((1 - kk[i]) * 880).toFixed(1)} 0)">${f(t)}</g>`; });
  if (m > 0) c += g(at(0, mix(700, -20, back(P(t, Q.rumah - .2, .4), 1)) + (t > Q.tren && t < Q.rehat ? Math.sin(t * 22) * 4 : 0), .98), calon(t, 1, 'telefon'));
  if (kk[2] > 0) c += g(at(230, 260 + (1 - kk[2]) * 300, 1.1), D('M-60 -60H60L48 60A20 20 0 0 1 28 76H-28A20 20 0 0 1 -48 60Z', W, `stroke="${E1}" stroke-width="7"`) + L('M60 -34H84A24 24 0 0 1 84 26H54', E1, 11) + R(-54, -44, 108, 20, 8, '#b06a34')) + R(-440, 340, 880, 120, 0, '#8a6442');
  s += g(at(cx, cy, en), `<clipPath id="bw"><circle r="430"/></clipPath><g clip-path="url(#bw)">${c}</g>` + C(0, 0, 436, 'none', `stroke="${Y}" stroke-width="16"`));
  [['Di rumah', Q.rumah, Q.tren], ['Dalam tren', Q.tren, Q.rehat], ['Waktu rehat', Q.rehat, 99]].forEach(([n, a, b]) => { const k = back(P(t, a - .08, .35)), o = P(t, b - .16, .14); if (k > 0 && o < 1) s += g(at(540, 1530, k), R(-330, -76, 660, 152, 76, Y) + T(n, 0, 32, 92, 900, K), 1 - o); });
  return s + lines(t, 330, 104, W, [['Belajar dalam', Q.online - .1, Q.masa - .15], ['Ikut masa', Q.masa - .02, 99]]) + lines(t, 455, 130, Y, [['talian', Q.talian - .1, Q.masa - .15], ['anda sendiri', Q.masa + .2, 99]]);
}
// ---- G: masuk dewan dengan yakin ----
function GG(t) {
  let s = R(0, 0, 1080, 1920, 0, EL); const o = io(P(t, Q.dewan - .45, .6)), k = back(P(t, S.g + .35, .5), 1);
  s += R(0, 1500, 1080, 420, 0, '#b9d8ca') + R(150, 520, 780, 990, 20, E2) + R(190, 640, 700, 870, 0, YL);
  s += '<clipPath id="dw"><rect x="190" y="640" width="700" height="870"/></clipPath><g clip-path="url(#dw)">';
  for (let i = -4; i <= 4; i++) s += D(`M540 1000L${540 + i * 190 - 50} 1510H${540 + i * 190 + 50}Z`, '#fff', 'opacity=".35"');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3 + r; i++) { const x = 540 + (i - (2 + r) / 2) * (130 + r * 26), y = 930 + r * 120; s += R(x - 42, y, 84, 14, 4, YD) + R(x - 34, y + 14, 8, 46, 0, YD) + R(x + 26, y + 14, 8, 46, 0, YD) + R(x - 16, y - 8, 32, 8, 2, W); }
  s += '</g>';
  [-1, 1].forEach(d => { const w = 350 * (1 - .82 * o), x = d < 0 ? 190 : 890 - w; s += D(d < 0 ? `M190 640H${190 + w}V${1510 + o * 50}L190 1510Z` : `M890 640H${890 - w}V${1510 + o * 50}L890 1510Z`, E1, `stroke="${E2}" stroke-width="8"`) + C(d < 0 ? 190 + w - 34 * (1 - o * .6) : 890 - w + 34 * (1 - o * .6), 1090, 15, Y); });
  s += R(230, 545, 620, 76, 16, W) + T('Dewan Peperiksaan', 540, 600, 54, 800, E2);
  s += g(at(540, mix(2100, 1260, k) - Math.abs(Math.sin(t * 6)) * 10, 1.45), calon(t, 2, 'fail'));
  for (let i = 0; i < 5; i++) s += pop(t, Q.yakin + i * .07, [170, 910, 130, 950, 850][i], [900, 830, 1180, 1130, 700][i], star([34, 44, 26, 30, 22][i], Y), i * 20);
  return s + T('Masuk dewan', 540, 290, 122, 900, K) + pop(t, Q.yakin - .1, 540, 420, R(-330, -72, 660, 144, 72, E1) + T('lebih yakin', 0, 32, 100, 900, W));
}
// ---- H: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.h + .25, u = 'belajartakaful.com', n = Math.round(u.length * P(t, Q.url, 1.25));
  s += C(-60, 1780, 420, 'none', `stroke="${EL}" stroke-width="56"`) + C(1130, 160, 330, 'none', `stroke="${YL}" stroke-width="56"`);
  s += g(at(540, 580, .62), logo(t, { garis: a, ring: a + .1, B: a + .25, T: a + .55, atas: a + .3, bawah: a + .5 }));
  s += up(t, Q.mula2 - .05, T('Mula sekarang', 540, 1120, 136, 900, E1));
  s += pop(t, Q.url - .25, 540, 1290, R(-476, -86, 952, 172, 86, E2) + `<text x="0" y="33" text-anchor="middle" font-size="98" font-weight="900" fill="#fff" letter-spacing="-1.5">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`);
  const hit = P(t, 35.95, .4), c = io(P(t, 35.35, .55));
  s += pop(t, Q.com, 540, 1505, g(`scale(${1 - .06 * Math.sin(Math.PI * hit)})`, R(-370, -80, 740, 160, 80, Y) + T('Cuba soalan TBE', 0, 30, 86, 900, K)));
  if (hit > 0 && hit < 1) s += C(880, 1545, 30 + hit * 130, 'none', `stroke="${YD}" stroke-width="12" opacity="${1 - hit}"`);
  if (c > 0) s += g(at(mix(1180, 880, c), mix(1900, 1545, c), 1.5 * (1 - .15 * Math.sin(Math.PI * hit))), D('M0 0L0 74L18 58L30 88L46 81L33 52L58 50Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"'));
  return s;
}
function frame(t) {
  const N = [['b', B, Y], ['c', CC, Y], ['d', DD, Y], ['e', E, E1], ['f', F, Y], ['g', GG, E1], ['h', H, Y]]; let f = A, pv = null, q = 0, c = Y;
  for (const [k, h, l] of N) if (t >= S[k]) { pv = f; f = h; q = S[k]; c = l; }
  if (pv && t < q + .62) { const a = out(P(t, q, .22)) * 540, h = io(P(t, q + .2, .42)) * 975; let s = pv(t);
    if (h > 0) s += `<clipPath id="bk"><rect x="0" y="${960 - h}" width="1080" height="${2 * h}"/></clipPath><g clip-path="url(#bk)">${f(t)}</g>`;
    return s + [-h, h].map(y => R(0, 960 + y - 7, a, 14, 0, c) + R(1080 - a, 960 + y - 7, a, 14, 0, c)).join(''); }
  return f(t);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = document.fonts.load('800 40px Fig').then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
