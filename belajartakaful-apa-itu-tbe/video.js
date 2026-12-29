// BelajarTakaful video 2: Apa Itu TBE? Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 37;
// Mula peralihan garisan (garisan logo bertemu di tengah, kemudian skrin terbuka ke atas dan bawah)
const S = { b: 3.5, c: 9.4, d: 15.05, e: 20.85, f: 28.4, g: 30.1 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { ejen: .62, kenal: 1.86, t: 2.26, b: 2.42, e: 2.58, dulu: 2.74,
  t2: 4.2, b2: 4.38, e2: 4.6, takaful: 5.16, basic: 5.88, exam: 6.28, periksa: 7.42, asas: 8.04,
  calon: 10.1, lulus: 11.62, tbe: 11.94, baru: 12.98, daftar: 13.62, ejen2: 14.3,
  semua: 16.0, partA: 17.1, A: 17.42, asas2: 18.14, ubat: 19.6,
  pilih: 22.27, partB: 23.69, B: 23.9, am: 24.55, atau: 25.69, partC: 26.07, C: 26.3, keluarga: 27.03,
  dah: 29.1, laluan: 29.54, jom: 30.6, sedia: 31.6, url: 32.6, com: 33.75 };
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
// ---- A: hook. Tiga blok T B E jatuh di hadapan calon ----
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, EL) + C(540, 1130, 480, W);
  s += g(at(540, 1205 + Math.sin(t * 2) * 5, 1.55), calon(t, t < Q.kenal ? 1 : 2, ''));
  const b = P(t, Q.kenal - .2, .25);
  s += g(at(870, 800 + Math.sin(t * 2.4) * 12, 1, 6), R(-120, -160, 240, 320, 28, W, `stroke="${E1}" stroke-width="8" stroke-dasharray="26 18"`) + R(-34, -184, 68, 36, 12, G) + g('translate(0 -30)', orang(GR, 1.35)) + T('EJEN?', 0, 104, 60, 900, E1), 1 - b);
  ['T', 'B', 'E'].forEach((c, i) => { const k = P(t, [Q.t, Q.b, Q.e][i] - .26, .3), q = P(t, [Q.t, Q.b, Q.e][i] + .04, .22); if (k > 0) s += g(at(270 + i * 270, 1560 + (1 - out(k)) * 560 - Math.sin(Math.PI * q) * 24, 1.12, (i - 1) * 3), jubin(c, i == 1 ? E1 : Y, i == 1 ? W : K)); });
  const o = 1 - b;
  s += g(`translate(0 ${-b * 60})`, T('Nak jadi', 540, 290, 122, 900, K) + R(75, 352, 930, 156, 78, E1) + T('ejen takaful?', 540, 463, 122, 900, W), o);
  return s + up(t, Q.kenal - .05, T('Kenal TBE', 540, 330, 166, 900, E1)) + up(t, Q.dulu - .08, T('dulu!', 540, 480, 150, 900, K));
}
// ---- B: huruf mengembang menjadi nama penuh ----
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, E2); for (let i = 0; i < 9; i++) s += R(0, 180 + i * 200, 1080, 4, 0, '#0f5642');
  s += R(118, 0, 6, 1920, 0, '#1a6a53');
  s += up(t, S.b + .4, T('TBE ialah', 540, 330, 130, 900, W));
  [['T', 'akaful', Q.t2, Q.takaful], ['B', 'asic', Q.b2, Q.basic], ['E', 'xamination', Q.e2, Q.exam]].forEach(([c, w, a, b], i) => { const y = 640 + i * 250, m = io(P(t, Q.takaful - .35, .4)), x = mix(540 + (i - 1) * 270, 190, m), yy = mix(880, y, m), k = out(P(t, b - .03, .4));
    s += g(at(x, yy, back(P(t, S.b + .4 + i * .08, .35)) * mix(1.1, .92, m) * (1 + .16 * Math.sin(Math.PI * P(t, a - .05, .28)))), jubin(c, i == 1 ? W : Y, i == 1 ? E1 : K));
    if (k > 0) s += `<clipPath id="wb${i}"><rect x="300" y="${y - 130}" width="${780 * k}" height="260"/></clipPath><g clip-path="url(#wb${i})"><text x="${312 - (1 - k) * 80}" y="${y + 46}" font-size="136" font-weight="900" fill="${W}" letter-spacing="-3">${w}</text></g>`; });
  s += pop(t, Q.periksa - .05, 540, 1405, R(-450, -88, 900, 176, 88, Y) + T('Peperiksaan', 0, 38, 118, 900, K)) + up(t, Q.asas - .05, T('asas takaful', 540, 1590, 118, 900, Y));
  return s;
}
// ---- C: tangga. Lulus TBE, daftar, ejen ----
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, BG) + C(800, 760, 300, YL); const st = [[170, 260, Y, K, ['Lulus', 'TBE']], [455, 440, E1, W, ['Daftar']], [740, 620, E2, W, ['Ejen']]], BY = 1700;
  s += R(0, BY, 1080, 220, 0, GL);
  st.forEach(([x, h, c, f, w], i) => { const k = back(P(t, S.c + .3 + i * .12, .5), 1), on = P(t, [Q.lulus, Q.daftar, Q.ejen2][i] - .05, .3); s += `<g transform="translate(0 ${((1 - k) * 800).toFixed(1)})">` + R(x, BY - h, 285, h + 6, 0, c) + R(x - 7, BY - h - 10, 299, 34, 12, i == 0 ? YD : i == 1 ? '#0a5a42' : '#072f24') + w.map((n, j) => T(n, x + 142, BY - h + 115 + j * 78, 74, 900, f)).join('') + '</g>';
    if (on > 0) s += g(at(x + (i ? 142 : 240), BY - h + (i ? 185 : 212), back(on)), check(34, i == 0 ? E1 : Y, on)); });
  // kedudukan calon: tanah -> anak tangga
  const py = [BY, BY - 270, BY - 450, BY - 630], px = [75, 312, 597, 882], hop = [Q.lulus - .3, Q.daftar - .3, Q.ejen2 - .3], en = P(t, Q.calon - .35, .9);
  let x = 0, y = 0, i0 = 0; hop.forEach((h, i) => { if (t >= h) i0 = i + 1; });
  const wx = mix(-120, 75, en); if (i0 == 0) { s += g(at(wx, BY, 1.25), fig(t, en < 1 ? 1 : 0, E1, 0)); }
  else { const k = P(t, hop[i0 - 1], .36), x0 = i0 == 1 ? 75 : px[i0 - 1], y0 = py[i0 - 1]; x = mix(x0, px[i0], io(k)); y = mix(y0, py[i0], k) - Math.sin(Math.PI * k) * 150; s += g(at(x, y, 1.25), fig(t, 0, E1)); }
  if (t > Q.ejen2) { s += pop(t, Q.ejen2 + .02, 882, BY - 632 - 110, R(-30, -20, 60, 74, 8, W, `stroke="${K}" stroke-width="5"`) + g('translate(0 14)', orang(E1, .42))); for (let i = 0; i < 6; i++) { const a = -Math.PI + i * .628; s += pop(t, Q.ejen2 + .05 + i * .03, 870 + Math.cos(a) * 160, 930 + Math.sin(a) * 175, star(24, Y), i * 25); } }
  return s + lines(t, 330, 116, K, [['Calon baharu', Q.calon - .15, Q.lulus - .2], ['Lulus TBE dulu', Q.lulus - .05, Q.baru - .15], ['Baru boleh', Q.baru - .02, 99]]) + up(t, Q.daftar - .05, T('daftar jadi ejen', 540, 465, 116, 900, E1));
}
// ---- D: Part A ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, Y) + C(540, 790, 420, '#ecc06a'); const k = back(P(t, S.d + .35, .5), 1.1), o = io(P(t, Q.partA - .15, .4));
  s += up(t, S.d + .4, T('Semua bermula', 540, 290, 116, 900, K)) + up(t, Q.partA - .1, T('dengan Part A', 540, 420, 126, 900, E2));
  s += g(at(540, 800 + (1 - k) * 900, 1), R(-250, -210, 220, 90, 24, E2) + R(-270, -170, 540, 420, 34, E2) + g(`translate(0 ${mix(30, -70, o)})`, R(-215, -140, 430, 330, 20, W) + [0, 1, 2].map(i => R(-170, -100 + i * 40, 340 - i * 60, 14, 7, GR)).join('')) + D(`M${-270 - o * 26} ${-70 + o * 50}Q0 ${-90 + o * 50} ${270 + o * 26} ${-70 + o * 50}L270 220A34 34 0 0 1 236 254H-236A34 34 0 0 1 -270 220Z`, E1) + g(at(0, 100 + o * 14, back(P(t, Q.A - .1, .4)) * 1), T('A', 0, 88, 250, 900, W)));
  const card = (a, y, d, ic, l1, l2) => { const q = out(P(t, a - .1, .4)); return q <= 0 ? '' : g(`translate(${((1 - q) * d * 1000).toFixed(1)} 0)`, R(70, y, 940, 210, 44, W) + g(at(190, y + 105), C(0, 0, 76, EL) + ic) + TL(l1, 300, y + 100, 78, 900, K) + TL(l2, 300, y + 162, 48, 700, E1)); };
  const nadi = P(t, Q.ubat, .7);
  s += card(Q.asas2, 1150, -1, [[0, -30, E1], [-36, 26, YD], [36, 26, G]].map(([x, y, c]) => g(at(x, y), orang(c, .56))).join(''), 'Asas takaful', 'konsep dan prinsip');
  s += card(Q.ubat, 1390, 1, D('M0 48C-70 0 -52 -52 -22 -48Q-6 -46 0 -28Q6 -46 22 -48C52 -52 70 0 0 48Z', RED) + L('M-46 2H-16L-6 -18L8 18L16 2H46', W, 8, nadi), 'Perubatan', 'dan kesihatan');
  return s;
}
// ---- E: simpang laluan Part B atau Part C ----
const kereta = () => D('M-92 22V-4Q-90 -20 -66 -22L-42 -58H30L62 -22Q92 -18 92 4V22Z', E1) + D('M-52 -24L-34 -48H-8V-24ZM4 -24V-48H24L44 -24Z', EL) + C(-52, 24, 20, K) + C(52, 24, 20, K) + C(-52, 24, 8, W) + C(52, 24, 8, W);
const rumah = () => R(-52, -14, 104, 74, 6, Y) + D('M-72 -8L0 -70L72 -8Z', E2) + R(-14, 18, 28, 42, 4, E2);
const keluarga = () => g('translate(-62 0)', orang(E1, 1.25)) + g('translate(62 0)', orang(YD, 1.25)) + g('translate(-18 26)', orang(G, .7)) + g('translate(24 26)', orang(E2, .7));
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, E1); const r = io(P(t, S.e + .35, .7)), f1 = io(P(t, Q.pilih - .1, .6));
  s += L('M540 2000V1640', '#0a3a2c', 190, r) + L('M540 1660C540 1500 280 1520 280 1290', '#0a3a2c', 170, f1) + L('M540 1660C540 1500 800 1520 800 1290', '#0a3a2c', 170, f1);
  for (let i = 0; i < 3; i++) s += R(534, 1740 + i * 70, 12, 38, 6, Y, `opacity="${r}"`);
  const pk = t >= Q.partC - .1 ? 1 : t >= Q.partB - .1 ? -1 : 0, tx = pk < 0 ? io(P(t, Q.partB - .1, .5)) * -1 : pk > 0 ? mix(-1, 1, io(P(t, Q.partC - .15, .5))) : 0;
  const cd = (x, a, h, sub, ic, q2, c) => { const k = back(P(t, a - .1, .45), 1.2), act = (x < 540) == (tx < 0) && tx != 0 ? 1 : 0; return k <= 0 ? '' : g(at(x, 890, k * (1 + act * .02)), R(-236, -370, 472, 740, 44, '#0003', 'transform="translate(8 14)"') + R(-236, -370, 472, 740, 44, W, `stroke="${act ? Y : W}" stroke-width="14"`) + D('M-229 -190V-326A37 37 0 0 1 -192 -363H192A37 37 0 0 1 229 -326V-190Z', c) + T(h, 0, -246, 100, 900, c == Y ? K : W) + g(at(0, 0, back(P(t, q2 - .1, .4))), ic) + up(t, q2 - .05, T('Takaful', 0, 210, 74, 800, G) + T(sub, 0, 302, 100, 900, E2), 30)); };
  [[284, Q.partB, 'B'], [796, Q.partC, 'C']].forEach(([x, a, c], i) => { s += g('', pop(t, Q.pilih + .1 + i * .15, x, 890, R(-222, -356, 444, 712, 44, '#0a5a42', `stroke="${EL}" stroke-width="8" stroke-dasharray="30 22"`) + T('?', 0, 100, 300, 900, Y)), 1 - P(t, a, .12)); });
  s += cd(284, Q.partB, 'Part B', 'am', g('translate(-70 0) scale(1.1)', kereta()) + g('translate(110 -8) scale(1.05)', rumah()), Q.am, Y) + cd(796, Q.partC, 'Part C', 'keluarga', g('scale(1.25)', keluarga()), Q.keluarga, E2);
  s += g(at(540 + tx * 210, 1720 - Math.abs(tx) * 130, 1.15), fig(t, r < 1 || (Math.abs(tx) < 1 && tx != 0) ? 1 : 0, W));
  return s + up(t, S.e + .45, T('Lepas tu,', 540, 270, 100, 800, EL)) + pop(t, Q.pilih - .1, 540, 400, T('pilih laluan anda', 0, 0, 112, 900, Y));
}
// ---- F: laluan mana? ----
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, YL) + C(540, 1140, 470, W);
  s += g(at(540, 1225 + (1 - back(P(t, S.f + .3, .45), 1)) * 900, 1.55), calon(t, 2, 'fail'));
  [['A + B', 200, Y, K, S.f + .45], ['A + C', 880, E1, W, S.f + .6]].forEach(([n, x, c, f, a], i) => { s += pop(t, a, x, 880 + Math.sin(t * 5 + i * 3) * 14, R(-150, -84, 300, 168, 50, c) + T(n, 0, 32, 92, 900, f), (i ? 5 : -5)); });
  return s + up(t, S.f + .35, T('Dah tahu', 540, 300, 116, 900, K)) + pop(t, Q.laluan - .1, 540, 445, R(-400, -84, 800, 168, 84, E2) + T('laluan mana?', 0, 36, 116, 900, W));
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, E2); const a = S.g + .35, u = 'belajartakaful.com', n = Math.round(u.length * P(t, Q.url, 1.2));
  for (let i = 0; i < 4; i++) s += C(540, 610, 430 + i * 110 + Math.sin(t * 2 + i) * 6, 'none', `stroke="#0f5a45" stroke-width="5"`);
  s += pop(t, S.g + .22, 540, 610, C(0, 0, 400, W)) + g(at(540, 610, .58), logo(t, { garis: a, ring: a + .1, B: a + .25, T: a + .5, atas: a + .25, bawah: a + .45 }));
  s += up(t, Q.jom - .05, T('Jom, mula buat', 540, 1130, 100, 900, W)) + up(t, Q.sedia - .05, T('persediaan', 540, 1250, 132, 900, Y));
  s += pop(t, Q.url - .2, 540, 1410, R(-476, -84, 952, 168, 84, W) + `<text x="0" y="33" text-anchor="middle" font-size="98" font-weight="900" fill="${E1}" letter-spacing="-1.5">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`);
  const hit = P(t, 34.8, .4), c = io(P(t, 34.2, .55));
  s += up(t, Q.com + .15, T('Semak syarat terkini TBE dengan MTA', 540, 1625, 48, 700, EL), 30);
  if (hit > 0 && hit < 1) s += C(965, 1445, 30 + hit * 130, 'none', `stroke="${Y}" stroke-width="12" opacity="${1 - hit}"`);
  if (c > 0) s += g(at(mix(1180, 965, c), mix(1900, 1445, c), 1.5 * (1 - .15 * Math.sin(Math.PI * hit))), D('M0 0L0 74L18 58L30 88L46 81L33 52L58 50Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"'));
  return s;
}
function frame(t) {
  const N = [['b', B, Y], ['c', CC, E1], ['d', DD, E1], ['e', E, Y], ['f', F, E1], ['g', H, Y]]; let f = A, pv = null, q = 0, c = Y;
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
