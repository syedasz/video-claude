// BelajarTakaful video 3: Part A, B dan C, Apa Bezanya? Motion 9:16, watak lelaki. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 39;
// Mula peralihan garisan (garisan logo bertemu di tengah, kemudian skrin terbuka ke atas dan bawah)
const S = { b: 4.9, c: 10.3, d: 14.95, e: 20.2, f: 26.7, g: 31.85, h: 34.1 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { A: 1.36, B: 1.9, C: 2.74, mana: 3.41,
  partA: 5.65, tapak: 6.72, konsep: 7.55, ubat: 8.63, sihat: 9.5,
  partB: 11.02, am: 11.77, contoh: 12.83, kereta: 13.61, rumah: 14.33,
  partC: 15.68, takC: 16.46, keluarga: 17.0, termasuk: 17.88, berkaitan: 18.9,
  senang: 20.95, ingat: 21.63, am2: 22.25, A1: 23.17, B1: 23.83, kel2: 24.4, A2: 25.65, C2: 26.2,
  nak: 27.42, lulus: 28.48, laluan: 29.13, kemudian: 30.03, tambah: 30.62, lagi: 31.4,
  jadi: 32.57, pilih: 33.43, mula: 34.57, url: 35.63, com: 36.83 };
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
const jubin = (c, f = Y, k = K) => R(-112, -106, 224, 224, 40, '#0003') + R(-112, -112, 224, 224, 40, f) + T(c, 0, 66, 184, 900, k);
// ---- calon badan penuh, 0,0 = tapak kaki. w = kelajuan langkah ----
const fig = (t, w = 0, bj = E1, m = 1) => { const a = Math.sin(t * 13) * 20 * w; return L(`M-13 -70L${-13 - a} -6`, K, 15) + L(`M13 -70L${13 + a} -6`, K, 15) + L(`M${-19 - a} -4H${-2 - a}`, K, 11) + L(`M${7 + a} -4H${25 + a}`, K, 11)
  + D('M-34 -166L-54 -56Q0 -40 54 -56L34 -166Z', bj) + L(`M-30 -150L${-54 + a * .6} -96`, bj, 20) + L(`M30 -150L${54 + a * .6} -96`, bj, 20) + D('M-42 -210C-44 -276 44 -276 42 -210C44 -178 50 -160 46 -142Q0 -122 -46 -142C-50 -160 -44 -178 -42 -210Z', Y) + EE(0, -210, 28, 32, SK) + D('M-29 -220Q0 -262 29 -220Q0 -238 -29 -220Z', YD) + C(-10, -209, 3.6, K) + C(10, -209, 3.6, K) + (m ? L('M-9 -194Q0 -185 9 -194', K, 3.5) : L('M-8 -192H8', K, 3.5)); };
const orang = (f, s = 1) => g(`scale(${s})`, C(0, -30, 22, f) + D('M-36 40A36 40 0 0 1 36 40Z', f));
const kereta = () => D('M-92 22V-4Q-90 -20 -66 -22L-42 -58H30L62 -22Q92 -18 92 4V22Z', E1) + D('M-52 -24L-34 -48H-8V-24ZM4 -24V-48H24L44 -24Z', EL) + C(-52, 24, 20, K) + C(52, 24, 20, K) + C(-52, 24, 8, W) + C(52, 24, 8, W);
const rumah = () => R(-52, -14, 104, 74, 6, Y) + D('M-72 -8L0 -70L72 -8Z', E2) + R(-14, 18, 28, 42, 4, E2);
const keluarga = () => g('translate(-62 0)', orang(E1, 1.25)) + g('translate(62 0)', orang(YD, 1.25)) + g('translate(-18 26)', orang(G, .7)) + g('translate(24 26)', orang(E2, .7));
// ---- watak lelaki separuh badan: 0,0 = tengah muka. m: 0 risau, 1 senyum, 2 yakin. pose: 'fikir' | 'tunjuk' | 'telefon' | '' . lk = arah pandangan -1..1 ----
const SL = '#d99a6c', SD = '#bd7f53', RB = '#1c1512';
const lelaki = (t, m, pose, bj = E1, lk = 0) => { const bl = ((t + 1) % 3.1) < .11 ? .1 : 1, bd = bj == E1 ? '#0a5a42' : '#c48f26', x = lk * 7; let s = '';
  s += R(-40, 60, 80, 140, 20, SD) + D('M-235 480C-238 290 -170 208 -62 182L0 214L62 182C170 208 238 290 235 480Z', bj) + D('M-38 168H38V180L0 226L-38 180Z', SD) + D('M-40 172L0 222L40 172L70 182L22 262L0 226L-22 262L-70 182Z', W) + L('M0 262V480', bd, 5) + C(0, 310, 7, W) + C(0, 380, 7, W) + R(80, 320, 74, 84, 8, bd) + L('M80 338H154', bj, 5);
  s += '<g transform="translate(0 36)">' + EE(0, -48, 82, 66, RB) + C(-80, 8, 17, SD) + C(80, 8, 17, SD) + D('M-78 -30C-78 -104 78 -104 78 -30V18C78 68 42 98 0 98C-42 98 -78 68 -78 18Z', SL);
  s += D('M-88 -2C-104 -118 -48 -146 18 -140C92 -136 106 -72 88 -2L75 -10C76 -48 62 -60 30 -58C-12 -54 -46 -60 -60 -80C-70 -58 -75 -40 -75 -10Z', RB);
  s += EE(-30 + x, 6, 7.5, 9.5 * bl, K) + EE(30 + x, 6, 7.5, 9.5 * bl, K) + L(`M${-2 + x} 16Q${7 + x} 30 ${-4 + x} 33`, SD, 5);
  s += m == 0 ? L(`M${-46 + x} -16L${-18 + x} -26`, RB, 9) + L(`M${46 + x} -22L${18 + x} -22`, RB, 9) + L(`M${-16 + x} 62Q${2 + x} 54 ${18 + x} 60`, K, 6) : L(`M${-46 + x} -20Q-31 -30 ${-17 + x} -22`, RB, 9) + L(`M${46 + x} -20Q31 -30 ${17 + x} -22`, RB, 9) + (m == 2 ? D(`M${-27 + x} 48Q${x} 84 ${27 + x} 48Z`, W, `stroke="${K}" stroke-width="5" stroke-linejoin="round"`) : L(`M${-22 + x} 54Q${x} 72 ${22 + x} 54`, K, 6));
  s += '</g>'; if (pose == 'fikir') s += L('M-190 330L-150 445L70 425', bd, 64) + C(85, 424, 31, SL) + L('M192 330L168 430L80 160', bd, 62) + L('M96 224L78 172', SL, 48) + L('M74 160L42 136', SL, 24);
  if (pose == 'tunjuk') { const w = Math.sin(t * 4) * 6; s += L('M-190 330L-196 470', bd, 64) + L(`M190 330L262 230L${240 + w} 90`, bd, 62) + L(`M${242 + w} 96L${238 + w} 50`, SL, 46) + L(`M${236 + w} 40L${232 + w} -30`, SL, 22); }
  if (pose == 'telefon') s += L('M-190 330L-160 430L-54 356', bd, 62) + L('M190 330L160 430L54 356', bd, 62) + R(-58, 235, 116, 190, 18, K) + R(-50, 244, 100, 172, 12, '#33554a') + C(0, 330, 22, Y) + C(-58, 354, 27, SL) + C(58, 354, 27, SL);
  return s; };
// ---- lelaki badan penuh, 0,0 = tapak kaki ----
const figL = (t, w = 0, bj = E1, up1 = 0) => { const a = Math.sin(t * 13) * 20 * w, sn = bj == E2 ? G : '#22332d'; return L(`M-14 -88L${-14 - a} -8`, sn, 21) + L(`M14 -88L${14 + a} -8`, sn, 21) + L(`M${-20 - a} -4H${-2 - a}`, K, 11) + L(`M${8 + a} -4H${26 + a}`, K, 11)
  + R(-11, -186, 22, 26, 6, SD) + D('M-40 -164Q0 -182 40 -164L36 -78H-36Z', bj) + L(`M-36 -152L${-54 + a * .6} -98`, bj, 19) + (up1 ? L(`M36 -152L62 -186L${66 + Math.sin(t * 9) * 8} -226`, bj, 19) + C(66 + Math.sin(t * 9) * 8, -236, 11, SL) : L(`M36 -152L${54 + a * .6} -98`, bj, 19) + C(54 + a * .6, -90, 10, SL)) + C(-54 + a * .6, -90, 10, SL)
  + EE(0, -216, 30, 35, SL) + D('M-33 -214C-40 -266 40 -268 33 -214C28 -240 -14 -232 -24 -240Q-30 -230 -33 -214Z', RB) + C(-10, -212, 3.6, K) + C(10, -212, 3.6, K) + L('M-9 -199Q0 -190 9 -199', K, 3.5); };
// ---- A: hook. Tiga pintu ----
const pintu = (h, c, f, o) => R(-150, -330, 300, 660, 20, '#0002') + R(-138, -318, 276, 648, 14, YL) + `<g transform="translate(-138 0) scale(${(1 - .45 * o).toFixed(3)} 1)">` + R(0, -318, 276, 648, 14, c) + R(28, -110, 220, 400, 12, 'none', `stroke="${f}" stroke-opacity=".35" stroke-width="7"`) + C(238, 30, 14, f) + T(h, 138, -150, 170, 900, f) + '</g>';
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, BG) + R(0, 1130, 1080, 790, 0, EL);
  [['A', Y, K, Q.A], ['B', E1, W, Q.B], ['C', E2, W, Q.C]].forEach(([h, c, f, q], i) => { const k = P(t, q - .08, .4), b = 1 + .07 * Math.sin(Math.PI * k); s += g(at(190 + i * 350, 880, b), pintu(h, c, f, io(k) * .8)); });
  s += g(at(540, 1345 + Math.sin(t * 2) * 5, 1.4, Math.sin(t * 1.4) * 1.2), lelaki(t, 0, 'fikir', E1, t < Q.A ? 0 : t < Q.B ? -1 : t < Q.C ? 0 : 1));
  const q = P(t, Q.mana - .1, .4);
  [[250, 1340, -14], [835, 1300, 12], [905, 1540, 20]].forEach(([x, y, r], i) => { s += pop(t, Q.mana + i * .14, x, y + Math.sin(t * 3 + i) * 9, T('?', 0, 50, 170 - i * 20, 900, [YD, E1, YD][i]), r); });
  return s + T('Part A, B atau C?', 540, 290, 118, 900, K) + g(at(540, 430, 1 + .1 * Math.sin(Math.PI * q)), R(-400, -78, 800, 156, 78, q > 0 ? Y : E1) + T('Ambil mana satu?', 0, 32, 92, 900, q > 0 ? K : W));
}
// ---- B: Part A ialah tapak ----
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, E1); for (let i = 1; i < 11; i++) s += R(i * 98, 520, 3, 1400, 0, '#14785a'); for (let i = 0; i < 14; i++) s += R(0, 560 + i * 98, 1080, 3, 0, '#14785a');
  s += L('M130 1400V860L540 610L950 860V1400', EL, 9, io(P(t, S.b + .4, 1.1))) + R(0, 1590, 1080, 330, 0, '#0a3a2c');
  const k = P(t, Q.tapak - .3, .3), im = P(t, Q.tapak, .25), sh = im > 0 && im < 1 ? Math.sin(im * 20) * 8 * (1 - im) : 0;
  if (k > 0) s += g(at(540, 1495 - (1 - k * k) * 1100 + sh), R(-460, -95, 920, 190, 22, Y) + R(-460, 55, 920, 40, 18, YD) + T('TAPAK', 0, 34, 118, 900, K));
  [['Konsep takaful', Q.konsep, W, K], ['Perubatan', Q.ubat, EL, E2], ['Kesihatan', Q.sihat, Y, K]].forEach(([n, q, c, f], i) => { const m = P(t, q - .25, .28), y = 1330 - i * 140; if (m > 0) s += g(at(650, y - (1 - m * m) * 700), R(-300, -64, 600, 128, 18, c) + T(n, 0, 26, 74, 900, f), Math.min(1, m * 4)); });
  const e = P(t, S.b + .35, .8), fy = t < Q.tapak ? 1590 : 1400, hop = Math.sin(Math.PI * P(t, Q.tapak - .2, .45)) * 150;
  s += g(at(mix(-120, 205, e), mix(1590, 1400, io(P(t, Q.tapak - .15, .35))) - hop, 1.75), figL(t, e < 1 ? 1 : 0, W, t > Q.konsep ? 1 : 0));
  return s + up(t, Q.partA - .1, T('Part A', 540, 330, 190, 900, W)) + up(t, Q.tapak - .1, T('tapak semua calon', 540, 460, 96, 900, Y));
}
// ---- C: Part B takaful am ----
const perisai = (k = 1) => D('M0 -62Q30 -40 58 -42V4Q54 48 0 72Q-54 48 -58 4V-42Q-30 -40 0 -62Z', W, `stroke="${E2}" stroke-width="8"`) + L('M-24 6L-6 24L28 -16', OK, 14, k);
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, Y) + C(190, 870, 105, '#f4d48c') + D('M0 1330Q270 1130 540 1290T1080 1210V1920H0Z', '#d39d35') + R(0, 1520, 1080, 400, 0, K) + R(0, 1500, 1080, 26, 0, W);
  for (let i = -1; i < 7; i++) s += R(i * 200 + (t * -260 % 200) * (t < Q.kereta + .3 ? 1 : 0), 1690, 110, 16, 6, Y);
  const h = back(P(t, Q.rumah - .12, .45), 1.1), c = out(P(t, Q.kereta - .35, .7)), m = P(t, S.c + .4, .8);
  if (h > 0) s += g(at(780, 1500, h), g('translate(0 -258) scale(4.3)', D('M-72 -8L0 -70L72 -8Z', E2) + R(-54, -10, 108, 70, 2, W) + R(-14, 18, 28, 42, 3, E1) + R(-44, 4, 22, 22, 3, EL) + R(24, 4, 22, 22, 3, EL)));
  s += g(at(mix(-120, 540, m), 1505, 1.6), figL(t, m < 1 ? 1 : 0, E1, t > Q.kereta ? 1 : 0));
  if (c > 0) s += g(at(mix(-400, 300, c), 1600 + Math.sin(t * 30) * 3 * (1 - c), 2.9), kereta());
  s += pop(t, Q.kereta + .45, 300, 1350, perisai(P(t, Q.kereta + .55, .3)), 0, 1.35) + pop(t, Q.rumah + .3, 780, 1120, perisai(P(t, Q.rumah + .4, .3)), 0, 1.35);
  return s + up(t, Q.partB - .1, T('Part B', 540, 340, 190, 900, K)) + pop(t, Q.am - .1, 540, 480, R(-340, -76, 680, 152, 76, E2) + T('Takaful am', 0, 34, 104, 900, W)) + pop(t, Q.contoh - .05, 540, 640, T('Contoh: kereta dan rumah', 0, 0, 66, 800, K));
}
// ---- D: Part C takaful keluarga ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, EL) + R(0, 1430, 1080, 490, 0, '#b9d8ca'); const o = back(P(t, Q.keluarga - .1, .5), 1.1), base = 1440;
  for (let i = 0; i < 26; i++) { const x = rnd(i) * 1080, y = ((rnd(i + 40) * 1000 + t * 900) % 1000) + 560, blk = o > .5 && Math.abs(x - 540) < 440 && y > 800; if (!blk && y < 1430) s += L(`M${x} ${y}l-8 40`, '#8fc0ac', 7); }
  const m = i => back(P(t, S.d + .35 + i * .1, .4), 1.1);
  s += g(at(330, base, 1.95 * m(0)), figL(t, 0, E1, 0)) + g(at(745, base, 1.95 * m(1)), fig(t, 0, W)) + g(at(480, base, 1.25 * m(2)), figL(t + 1, 0, Y, t > Q.termasuk ? 1 : 0)) + g(at(615, base, 1.15 * m(3)), fig(t + 2, 0, E2));
  if (o > 0) s += R(533, 760, 14, 330, 6, G) + g(at(540, 860, 1).replace('scale(1.0000)', `scale(${o.toFixed(3)} ${mix(.5, 1, o).toFixed(3)})`), D('M-440 0C-420 -330 420 -330 440 0Q367 -56 293 0Q220 -56 147 0Q73 -56 0 0Q-73 -56 -147 0Q-220 -56 -293 0Q-367 -56 -440 0Z', E1) + D('M-147 0C-140 -200 -60 -248 0 -248C60 -248 140 -200 147 0Q73 -56 0 0Q-73 -56 -147 0Z', Y) + C(0, -250, 14, G));
  const k = back(P(t, Q.berkaitan - .15, .4), 1.1), a = io(P(t, Q.berkaitan, .7)), arc = (r, a0, a1, c) => { const p = q => `${r * Math.sin(q)} ${-r * Math.cos(q)}`; return D(`M0 0L${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}Z`, c); };
  if (k > 0) s += g(at(540, 1575, k), R(-460, -88, 920, 176, 44, W) + g('translate(-360 0)', C(0, 0, 62, GR) + (a > .01 ? arc(62, 0, 3.4 * a, E1) + arc(62, 3.4 * a, 3.4 * a + 1.6 * a, Y) : '')) + TL('Termasuk takaful', -270, -12, 56, 700, G) + TL('berkaitan pelaburan', -270, 52, 72, 900, E2));
  return s + up(t, Q.partC - .1, T('Part C', 540, 330, 190, 900, E2)) + pop(t, Q.takC - .05, 540, 465, R(-430, -74, 860, 148, 74, E1) + T('Takaful keluarga', 0, 33, 100, 900, W));
}
// ---- E: formula ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, E2); for (let i = 0; i < 5; i++) s += C(1080, 1920, 300 + i * 190, 'none', 'stroke="#0f5a45" stroke-width="6"');
  const row = (y, q, n, qa, qb, c, bc, bf, ic) => { const k = back(P(t, q - .15, .4), 1); if (k <= 0) return ''; const pl = (x, a, z) => pop(t, a, x, 95, T(z, 0, 40, 120, 900, G));
    return g(at(540, y, k), R(-470, -245, 940, 490, 52, W) + T(n, 0, -125, 96, 900, E2) + pop(t, qa - .08, -330, 80, jubin('A', Y, K), 0, .92) + pl(-187, qa + .2, '+') + pop(t, qb - .08, -45, 80, jubin(c, bc, bf), 0, .92) + pl(98, qb + .12, '=') + pop(t, qb + .18, 300, 85, ic)); };
  s += row(790, Q.am2, 'Takaful am', Q.A1, Q.B1, 'B', E1, W, g('translate(-68 16) scale(.92)', kereta()) + g('translate(82 0) scale(.88)', rumah()));
  s += row(1335, Q.kel2, 'Takaful keluarga', Q.A2, Q.C2, 'C', E2, W, g('scale(1.2)', keluarga()));
  return s + up(t, Q.senang - .05, T('Senang nak', 540, 290, 116, 900, W)) + pop(t, Q.ingat - .08, 540, 425, T('ingat!', 0, 0, 150, 900, Y));
}
// ---- F: nak dua-dua ----
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, YL) + C(540, 1420, 480, W); const l = back(P(t, Q.lulus - .1, .4), 1), ad = out(P(t, Q.tambah - .1, .45)), sf = io(P(t, Q.tambah - .3, .35)) * -165, y = 800;
  s += g(at(540, 1380 + (1 - back(P(t, S.f + .3, .45), 1)) * 800, 1.3), lelaki(t, 2, t > Q.lulus - .2 ? 'tunjuk' : '', E1, t > Q.tambah ? 1 : 0));
  s += pop(t, S.f + .45, 375 + sf, y, jubin('A', Y, K)) + pop(t, S.f + .55, 540 + sf, y, T('+', 0, 42, 130, 900, G)) + pop(t, S.f + .6, 705 + sf, y, jubin('B', E1, W));
  if (l > 0) s += g(at(540 + sf, y), R(-310, -150, 620, 300, 60, 'none', `stroke="${E1}" stroke-width="10" stroke-dasharray="30 20" opacity="${Math.min(1, l)}"`)) + pop(t, Q.laluan - .1, 540 + sf, y + 150, R(-190, -48, 380, 96, 48, E1) + g('translate(-128 0)', check(28, Y)) + T('Lulus', 34, 20, 60, 900, W));
  if (ad > 0) s += g(at(mix(1300, 895, ad), y, 1.06, (1 - ad) * 60), jubin('C', E2, W)) + pop(t, Q.tambah + .15, 735, y, T('+', 0, 36, 110, 900, YD));
  s += up(t, Q.lagi - .1, T('Boleh juga A + C dulu, kemudian B', 540, 1085, 54, 800, E2), 24);
  return s + lines(t, 330, 136, K, [['Nak dua-dua?', Q.nak - .1, Q.lulus - .15], ['Lulus satu', Q.lulus - .05, Q.kemudian - .12], ['Kemudian tambah', Q.kemudian - .02, 99]]).replace(/font-size="136"([^>]*>Kemudian)/, 'font-size="112"$1') + lines(t, 475, 126, E1, [['laluan dulu', Q.laluan - .1, Q.kemudian - .12], ['satu part lagi', Q.tambah - .05, 99]]);
}
// ---- G: skrin terbelah dua ----
function GG(t) {
  const k = out(P(t, S.g + .3, .45)), v = Math.sin((t - Q.jadi) * 5) * (t > Q.jadi ? 1 : 0); let s = R(0, 0, 540, 1920, 0, Y) + R(540, 0, 540, 1920, 0, E1) + R(536, 560, 8, 1360, 0, W);
  s += g(at(mix(-300, 250, k), 860, 1 + .05 * Math.max(0, -v)), T('A + B', 0, 0, 140, 900, K) + T('Takaful am', 0, 90, 72, 800, K) + g('translate(-70 220) scale(1.25)', kereta()) + g('translate(110 200) scale(1.1)', rumah().replaceAll(Y, W))) + g(at(mix(1380, 830, k), 860, 1 + .05 * Math.max(0, v)), T('A + C', 0, 0, 140, 900, W) + T('Takaful', 0, 90, 72, 800, W) + T('keluarga', 0, 164, 72, 800, W) + g('translate(0 262) scale(1.2)', keluarga().replaceAll(E1, W).replaceAll(E2, EL).replaceAll(G, YL)));
  s += g(at(540, 1370 + (1 - back(P(t, S.g + .3, .45), 1)) * 800, 1.35), lelaki(t, 1, 'fikir', E1, v).replaceAll(E1, E2));
  return s + R(0, 0, 1080, 560, 0, BG) + up(t, Q.jadi - .05, T('Anda pilih', 540, 300, 130, 900, K)) + pop(t, Q.pilih - .05, 540, 435, R(-370, -80, 740, 160, 80, E2) + T('yang mana?', 0, 35, 112, 900, W));
}
// ---- H: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.h + .2, u = 'belajartakaful.com', n = Math.round(u.length * P(t, Q.url, 1.2));
  s += C(540, 1560, 540, EL) + g(at(540, 430, .44), logo(t, { garis: a, ring: a + .05, B: a + .2, T: a + .4, atas: a + .2, bawah: a + .35 }));
  s += g(at(540, 1430 + (1 - back(P(t, S.h + .35, .5), 1)) * 900, 1.1), lelaki(t, 2, 'telefon'));
  s += up(t, Q.mula - .05, T('Mula berlatih', 540, 830, 140, 900, E1));
  s += pop(t, Q.url - .2, 540, 985, R(-476, -84, 952, 168, 84, E2) + `<text x="0" y="33" text-anchor="middle" font-size="98" font-weight="900" fill="${W}" letter-spacing="-1.5">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`);
  s += up(t, Q.com + .15, T('Semak syarat terkini TBE dengan MTA', 540, 1135, 48, 700, G), 30);
  const hit = P(t, 37.5, .4), c = io(P(t, 36.9, .55));
  if (hit > 0 && hit < 1) s += C(965, 1020, 30 + hit * 130, 'none', `stroke="${YD}" stroke-width="12" opacity="${1 - hit}"`);
  if (c > 0) s += g(at(mix(1180, 965, c), mix(1700, 1020, c), 1.5 * (1 - .15 * Math.sin(Math.PI * hit))), D('M0 0L0 74L18 58L30 88L46 81L33 52L58 50Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"'));
  return s;
}
function frame(t) {
  const N = [['b', B, Y], ['c', CC, E1], ['d', DD, Y], ['e', E, Y], ['f', F, E1], ['g', GG, Y], ['h', H, Y]]; let f = A, pv = null, q = 0, c = Y;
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
