// PulseOps: Website Down. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 35.5;
// Mula peralihan nadi (garis nadi melintas, kemudian skrin terbelah)
const S = { b: 5.2, c: 10.15, d: 13.85, e: 18.85, f: 23.25, g: 28.65 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { down: .74, pukul: 1.32, siapa: 2.63, anda: 3.93, pelanggan: 4.8,
  pulse: 6.54, ops: 7.09, pantau: 7.58, beri: 8.3, lindungi: 9.56,
  pantau2: 11.24, website: 11.6, siang: 12.45, malam: 13.28,
  kesihatan: 14.35, nampak: 15.44, cpu: 16.48, memori: 17.38, disk: 18.28,
  ssl: 19.34, domain: 20.25, hampir: 20.7, tamat: 20.97, ingat: 22.09, awal: 22.65,
  masalah: 24.25, amaran: 24.96, sampai: 25.85, tele: 26.48, wa: 27.21, email: 28.05,
  mula: 29.13, percuma: 29.5, lima: 30.62, layari: 31.66, url: 32.21, asia: 33.1 };
const K = '#0a1633', N = '#03102e', N2 = '#0b2152', G = '#51607f', W = '#fff', B = '#0b63f6', CY = '#00c2ff', BL = '#e4f0ff', GR = '#c3cee0', GL = '#e8edf5', OK = '#12a150', RED = '#e5273a', AM = '#ffab1a';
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
const PP = [['#e8b48c', '#2a1c16', 0, 'Aina'], ['#c98d63', '#17120f', 1, 'Farid'], ['#f3cba6', '#241a18', 2, 'Mei'], ['#9b6540', '#110d0b', 1, 'Kumar'], ['#dca47a', '#0b63f6', 3, 'Siti'], ['#d99f74', '#1c1512', 1, 'Hakim']];
const av = (i, r, bg, md = 0) => { const [sk, h, k] = PP[i % 6], id = `v${i % 6}${md}${Math.round(r)}`; let c;
  if (k == 0) c = D('M-46 60V-10A46 48 0 0 1 46 -10V60Z', '#4d4d4d') + `<ellipse cy="-4" rx="29" ry="34" fill="${sk}"/>`;
  else if (k == 3) c = D('M-46 60V-10A46 48 0 0 1 46 -10V60Z', '#0b63f6') + `<ellipse cy="-4" rx="29" ry="34" fill="${sk}"/>`;
  else c = (k == 2 ? D('M-42 44V-14A42 44 0 0 1 42 -14V44Z', h) : '') + R(-12, 20, 24, 30, 8, sk) + `<ellipse cy="-6" rx="31" ry="36" fill="${sk}"/>` + (k == 2 ? D('M-34 -8Q-30 -44 4 -42Q34 -40 34 -8Q14 -14 4 -30Q-8 -12 -34 -8Z', h) : D('M-35 -8Q-42 -54 2 -52Q44 -50 35 -8Q30 -26 18 -30Q-10 -24 -26 -30Q-33 -22 -35 -8Z', h));
  return `<g transform="scale(${r / 60})"><clipPath id="${id}"><circle r="60"/></clipPath><circle r="60" fill="${bg}"/><g clip-path="url(#${id})">${D('M-52 70Q-50 40 0 38Q50 40 52 70Z', k == 0 ? '#4d4d4d' : k == 3 ? '#0b63f6' : ['', '#2b4a8f', '#c2385a', '#33333a', '', '#1d6b57'][i % 6])}${c}${md == 1 ? L('M-17 -5Q-11 1 -5 -5M5 -5Q11 1 17 -5', K, 3.5) + `<ellipse cy="14" rx="5" ry="6" fill="${K}"/>` : C(-11, -4, 4, K) + C(11, -4, 4, K) + (md == 2 ? L('M-18 -16L-6 -12M18 -16L6 -12', K, 3.5) + L('M-9 18Q0 9 9 18', K, 4) : L('M-9 12Q0 20 9 12', K, 4))}</g></g>`; };
// ---- logo asal dalam vektor, pusat 0,0, gelang luar jejari 550. o = masa mula setiap bahagian ----
let mid = 0;
const grd = (id, [x1, y1, x2, y2, st]) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([c, p]) => `<stop offset="${p}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const logo = (t, o) => { const m = ++mid; let s = '<defs>' + LG_.map((q, i) => q.g ? grd(`g${m}_${i}`, q.g) : '').join('') + '</defs>';
  const pt = i => `<path d="${LG_[i].d}" fill="${LG_[i].g ? `url(#g${m}_${i})` : '#2a3a5e'}" fill-rule="evenodd"/>`;
  const arc = (k, id, cx, cy, r, w, rot, c) => k <= 0 ? '' : k >= 1 ? c : `<mask id="${id}${m}" maskUnits="userSpaceOnUse" x="-640" y="-640" width="1280" height="1280"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="${w}" pathLength="1" stroke-dasharray="${k} 2" transform="rotate(${rot} ${cx} ${cy})"/></mask><g mask="url(#${id}${m})">${c}</g>`;
  s += arc(io(P(t, o.ring, .8)), 'r', 0, 0, 541, 90, -90, pt(0)) + arc(io(P(t, o.arc, .7)), 'a', -4, -120, 297, 80, -180, pt(2) + pt(6) + pt(3));
  [[5, 0, -260], [4, -200, 160], [7, 220, 160]].forEach(([i, dx, dy], n) => { const k = out(P(t, o.p + n * .08, .45)); s += g(`translate(${dx * (1 - k)} ${dy * (1 - k)})`, pt(i), cl(k * 1.4)); });
  const pu = io(P(t, o.pulse, .6)); if (pu > 0) s += `<clipPath id="p${m}"><rect x="-330" y="-220" width="${600 * pu}" height="220"/></clipPath><g clip-path="url(#p${m})">${pt(1)}</g>`;
  for (let i = 8; i < 16; i++) { const b = LG_[i].b, cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, k = back(P(t, (i < 13 ? o.n1 + (i - 8) * .06 : o.n2 + (i - 13) * .07), .35), 1.4); if (k > 0) s += `<g transform="translate(${cx} ${cy + (1 - k) * 60}) scale(${Math.max(k, .001).toFixed(3)}) translate(${-cx} ${-cy})">${pt(i)}</g>`; }
  const tg = out(P(t, o.tag, .5)); if (tg > 0) s += `<clipPath id="t${m}"><rect x="-340" y="340" width="${680 * tg}" height="60"/></clipPath><g clip-path="url(#t${m})">${pt(16)}</g>`;
  return s; };
const chip = (t, a, s, bg, f, w) => pop(t, a, 540, 245, R(-w / 2, -56, w, 112, 56, bg) + T(s, 0, 22, 62, 800, f));
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .18); return i > 0 && o < 1 ? g(`translate(0 ${((1 - out(i)) * 60 - out(o) * 50).toFixed(1)})`, T(s, 540, y, z, 900, f), i * (1 - o)) : ''; }).join('');
// ---- nadi: bentuk denyut sama seperti garis dalam logo ----
const BT = [[0, 0], [.13, -.36], [.32, .62], [.62, -1], [.86, .34], [1, 0]];
const beat = u => { if (u <= 0 || u >= 1) return 0; for (let i = 1; i < 6; i++) if (u < BT[i][0]) { const a = BT[i - 1], b = BT[i]; return mix(a[1], b[1], (u - a[0]) / (b[0] - a[0])); } return 0; };
// garis berjalan ke kiri; alive(x) menentukan sama ada denyut masih ada
const ecg = (t, y, amp, per, c, w, alive = () => 1) => { let d = ''; for (let x = -20; x <= 1100; x += 5) { const u = (((x + t * 420) % per) + per) % per / 210; d += `${d ? 'L' : 'M'}${x} ${(y + beat(u) * amp * alive(x)).toFixed(1)}`; } return L(d, c, w); };
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(mix(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16).padStart(2, '0')).join('');
const stars = (t, o = 1) => { let s = ''; for (let i = 0; i < 46; i++) s += C(rnd(i) * 1080, rnd(i + 99) * 1900, 2 + rnd(i + 7) * 4, '#9cc4ff', `opacity="${(o * (.25 + .35 * Math.abs(Math.sin(t * 1.5 + i)))).toFixed(2)}"`); return s; };
// ---- ikon ----
const bellI = (f, c) => D('M-46 34Q-34 18 -34 -10A34 36 0 0 1 34 -10Q34 18 46 34Z', f) + C(0, -48, 9, f) + D('M-15 44A15 15 0 0 0 15 44Z', c || f);
const shieldP = 'M0 -62L52 -42V0Q50 42 0 66Q-50 42 -52 0V-42Z';
const lock = (f, h = W) => L('M-26 -8V-34A26 26 0 0 1 26 -34V-8', f, 13) + R(-44, -8, 88, 70, 14, f) + C(0, 22, 9, h) + R(-4, 22, 8, 22, 4, h);
const globe = (c, w) => `<g fill="none" stroke="${c}" stroke-width="${w}"><circle r="56"/><ellipse rx="24" ry="56"/><path d="M-56 0H56M-48 -28H48M-48 28H48"/></g>`;
const scr = (f, l) => R(-58, -48, 116, 80, 12, f) + R(-12, 32, 24, 16, 0, f) + R(-32, 46, 64, 11, 5, f) + L('M-42 -8H-20L-12 -22L0 14L12 -30L20 -8H42', l, 7);
const cross = (r, w) => L(`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`, W, w);
// laman web contoh, 820x560 berpusat 0,0. k = 0 hidup, 1 mati
const site = (k, t) => { const a = mixc(B, '#8a94a8', k), b = mixc(CY, '#aab3c3', k), c = mixc(BL, '#dfe3ea', k);
  let s = R(-410, -264, 820, 560, 34, '#00000040') + R(-410, -280, 820, 560, 34, W) + D('M-410 -200V-246A34 34 0 0 1 -376 -280H376A34 34 0 0 1 410 -246V-200Z', k > .5 ? '#5b6478' : K) + [0, 1, 2].map(i => C(-366 + i * 38, -240, 11, i ? '#7f8dab' : b)).join('') + R(-240, -262, 520, 44, 22, '#ffffff22') + TL('Website anda', -210, -227, 34, 600, '#dbe6ff');
  s += R(-380, -172, 760, 220, 22, c) + R(-344, -136, 330, 36, 18, a) + R(-344, -82, 250, 24, 12, GR) + R(-344, -34, 170, 52, 26, a) + g(at(220, -62, 1.25), scr(a, b));
  [0, 1, 2].forEach(i => { s += R(-380 + i * 260, 74, 240, 176, 20, c) + C(-326 + i * 260, 126, 28, i == 1 ? a : b) + R(-354 + i * 260, 174, 180, 20, 10, GR) + R(-354 + i * 260, 208, 120, 18, 9, GR); });
  return s; };
// ---- A: hook. Website tumbang pukul 3 pagi, nadi jadi rata ----
function A(t) {
  const d = P(t, Q.down, .12), sh = Math.sin(t * 70) * 14 * (1 - P(t, Q.down, .45)) * d, tilt = -4 * out(P(t, Q.down, .3)), fall = 22 * out(P(t, Q.down, .3));
  let s = R(0, 0, 1080, 1920, 0, N) + stars(t); const q = P(t, Q.siapa - .15, .3), on = P(t, Q.siapa - .15, .18);
  s += g(`translate(0 ${-out(q) * 60})`, T('Website down', 540, 300, 122, 900, W) + g(at(540, 425, 1 + .1 * Math.sin(Math.PI * P(t, Q.pukul, .4))), R(-330, -78, 660, 144, 26, t > Q.down ? RED : B) + T('pukul 3 pagi', 0, 32, 100, 900, W)), 1 - on);
  if (on > 0) s += up(t, Q.siapa - .05, T('Siapa yang', 540, 300, 122, 900, W) + T('tahu dulu?', 540, 430, 122, 900, CY));
  s += g(at(540 + sh, 830 + fall, .98, tilt), site(d, t) + (d > 0 ? g(at(0, 0, back(P(t, Q.down, .4))), R(-300, -120, 600, 250, 34, RED) + g(at(0, -50), C(0, 0, 44, '#ffffff2e') + cross(18, 11)) + T('Tak dapat dibuka', 0, 82, 68, 800, W)) : ''));
  const fx = 1100 - (t - Q.down) * 420 * 2.4; // titik mati bergerak dari kanan ke kiri
  s += ecg(t, 1262, 82, 380, t > Q.down ? RED : CY, 11, x => t < Q.down ? 1 : x < fx ? 1 : 0);
  // jam 3 pagi, kemudian anda (tidur) dan pelanggan (sudah nampak)
  const ck = P(t, Q.siapa + .5, .35), cb = back(P(t, .05, .4)); const spin = 1 - out(P(t, 0, 1.6));
  if (ck < 1) s += g(at(540, 1492, Math.max(.7, cb) * 1.05 * (1 - io(ck))), C(0, 0, 160, W) + C(0, 0, 160, 'none', `stroke="${B}" stroke-width="18"`) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${R(-5, -134, 10, i % 3 ? 16 : 30, 5, i % 3 ? GR : K)}</g>`).join('') + `<g transform="rotate(${90 - spin * 160})">${R(-9, -82, 18, 92, 9, K)}</g><g transform="rotate(${-spin * 1500})">${R(-6, -118, 12, 130, 6, B)}</g>` + C(0, 0, 15, K));
  const z = i => { const u = ((t * .7 + i / 3) % 1); return g(at(330 + u * 90 + i * 6, 1360 - u * 90, .6 + u * .6), T('Z', 0, 0, 66, 900, CY), Math.sin(Math.PI * u)); };
  s += pop(t, Q.anda - .08, 280, 1450, C(0, 0, 146, B) + av(1, 134, BL, 1)) + pop(t, Q.anda + .02, 280, 1648, T('Anda', 0, 0, 74, 900, W)); if (t > Q.anda + .2) s += [0, 1, 2].map(z).join('');
  s += pop(t, Q.pelanggan - .1, 800, 1450, C(0, 0, 146, RED) + av(4, 134, BL, 2)) + pop(t, Q.pelanggan, 800, 1648, T('Pelanggan', 0, 0, 74, 900, W)) + pop(t, Q.pelanggan + .1, 915, 1338, C(0, 0, 46, W) + T('!', 0, 26, 76, 900, RED));
  return s;
}
// ---- B: jenama. Nadi hidup semula di dalam huruf P ----
function BB(t) {
  const a = S.b, m = io(P(t, Q.pantau - .5, .5)); let s = R(0, 0, 1080, 1920, 0, W) + C(540, mix(900, 620, m), 620 + Math.sin(t * 3) * 8, '#f1f7ff');
  s += g(at(540, mix(900, 640, m), mix(.92, .8, m)), logo(t, { pulse: a + .3, p: a + .55, arc: a + .8, ring: a + .75, n1: Q.pulse - .08, n2: Q.ops - .05, tag: Q.pantau - .1 }));
  s += lines(t, 1255, 124, K, [['Pantau', Q.pantau - .05, Q.beri - .15], ['Beri amaran', Q.beri - .02, Q.lindungi - .2], ['Lindungi', Q.lindungi - .05, 99]]);
  [[Q.pantau, () => scr(W, B)], [Q.beri, () => bellI(W)], [Q.lindungi, () => D(shieldP, W) + L('M-22 0L-5 18L25 -18', B, 12)]].forEach(([q, f], i) => { const on = P(t, q - .05, .2), h = Math.sin(Math.PI * P(t, q - .05, .4)); const x = 220 + i * 320;
    if (i) s += L(`M${x - 208} 1465H${x - 112}`, on > 0 ? B : GR, 12, P(t, Q.pantau - .05 + i * .08, .2)); s += pop(t, Q.pantau - .2 + i * .08, x, 1465, C(0, 0, 112, on > 0 ? (i == 1 ? CY : B) : '#cdd8ea') + g(at(0, 0, 1.12 + h * .25, i == 1 ? Math.sin(t * 28) * 16 * (1 - P(t, q, .9)) * (on > 0) : 0), f())); });
  return s;
}
// ---- C: pantau website, siang dan malam ----
function CC(t) {
  const n = io(P(t, Q.malam - .4, .55)), bg = mixc('#bfe2ff', N, n); let s = R(0, 0, 1080, 1920, 0, bg) + stars(t, n);
  const su = out(P(t, S.c + .3, .7)), mo = out(P(t, Q.malam - .3, .5));
  s += g(at(830, mix(900, 660, su) + n * 380), C(0, 0, 150 + Math.sin(t * 5) * 6, '#ffd76655') + C(0, 0, 112, AM), 1 - n) + g(at(250, 1000 - mo * 360), C(0, 0, 100, '#f3f7ff') + C(38, -22, 82, bg), mo);
  s += D('M0 1180Q270 1060 560 1170T1080 1120V1920H0Z', mixc('#5aaeff', '#0b2a66', n)) + D('M0 1420Q330 1290 620 1410T1080 1360V1920H0Z', mixc(B, '#071a45', n));
  const bt = i => S.c + .75 + i * .55; for (let i = 0; i < 6; i++) { const u = P(t, bt(i), 1); if (u > 0 && u < 1) s += R(540 - 430 - u * 150, 1060 - 300 - u * 150, 860 + u * 300, 600 + u * 300, 60 + u * 90, 'none', `stroke="${n > .5 ? CY : W}" stroke-width="${14 * (1 - u)}" opacity="${1 - u}"`); }
  const k = back(P(t, S.c + .35, .5), 1.1); s += g(at(540, 1060 + (1 - k) * 700, 1), site(0, t) + pop(t, Q.website, 372, -248, check(74, OK, P(t, Q.website + .12, .25))));
  // jalur semakan: satu bar bagi setiap semakan
  s += up(t, S.c + .7, R(110, 1450, 860, 150, 34, W) + Array.from({ length: 24 }, (_, i) => { const u = back(P(t, S.c + .9 + i * .115, .25)); return R(146 + i * 33, 1490, 21, 70, 8, GL) + (u > 0 ? R(146 + i * 33, 1525 - 35 * u, 21, 70 * u, 8, OK) : ''); }).join(''));
  return s + chip(t, S.c + .35, 'Website', B, W, 340) + lines(t, 430, 124, n > .5 ? W : K, [['Dipantau', Q.pantau2 - .25, Q.siang - .15], ['Siang', Q.siang - .02, Q.malam - .25], ['dan malam', Q.malam - .1, 99]]);
}
// ---- D: kesihatan server ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, B) + C(540, 830, 480, '#ffffff12') + C(540, 830, 360, '#ffffff12'); const en = i => back(P(t, S.d + .35 + i * .12, .45), 1.1);
  for (let i = 0; i < 4; i++) { const k = en(i), y = 640 + i * 124; s += g(at(540, y - (1 - k) * 400), R(-290, -54, 580, 108, 22, N) + C(-236, 0, 15, '#2ee67f', `opacity="${(.5 + .5 * Math.sin(t * 9 + i * 2)).toFixed(2)}"`) + R(-196, -11, 200, 22, 11, '#1f3a78') + R(-196, -11, 200 * (.35 + .25 * Math.sin(t * 2.2 + i * 1.7)), 22, 11, CY) + [0, 1, 2, 3].map(j => R(60 + j * 48, -24, 26, 48, 7, '#1f3a78')).join(''), cl(k * 3)); }
  const sc = (t - Q.kesihatan) / 1.1, sy = 570 + 512 * (sc % 1); if (t > Q.kesihatan && t < Q.cpu + .3) s += R(200, sy - 60, 680, 60, 0, '#00c2ff44') + R(190, sy, 700, 9, 4, W);
  const wire = P(t, Q.nampak, .5); [210, 540, 870].forEach(x => { s += L(`M540 1066V1130H${x}V1200`, '#9fd0ff', 10, wire); });
  [['CPU', Q.cpu, .46, '#2ee67f', () => R(-34, -34, 68, 68, 10, W) + R(-17, -17, 34, 34, 5, B) + [-20, 0, 20].map(v => R(v - 4, -50, 8, 100, 3, W) + R(-50, v - 4, 100, 8, 3, W)).join('')], ['Memori', Q.memori, .62, CY, () => R(-56, -30, 112, 52, 8, W) + [-36, -12, 12, 36].map(v => R(v - 8, -18, 16, 26, 3, B)).join('') + [-40, -20, 0, 20, 40].map(v => R(v - 6, 22, 12, 14, 2, W)).join('')], ['Disk', Q.disk, .84, AM, () => [26, 0, -26].map(y => D(`M-44 ${y - 12}V${y + 8}A44 15 0 0 0 44 ${y + 8}V${y - 12}Z`, W, `stroke="${N2}" stroke-width="5"`) + `<ellipse cy="${y - 12}" rx="44" ry="15" fill="${W}" stroke="${N2}" stroke-width="5"/>`).join('')]].forEach(([n, q, v, c, ic], i) => {
    const x = 210 + i * 330, f = out(P(t, q - .02, .7)) * v, e = back(P(t, Q.nampak + .1 + i * .1, .4)), h = Math.sin(Math.PI * P(t, q - .05, .4)), on = P(t, q - .05, .15);
    s += g(at(x, 1335, e * (1 + h * .14)), C(0, 0, 146, N2) + C(0, 0, 118, 'none', 'stroke="#28478c" stroke-width="28"') + (f > 0 ? `<circle r="118" fill="none" stroke="${c}" stroke-width="28" stroke-linecap="round" pathLength="1" stroke-dasharray="${f.toFixed(3)} 2" transform="rotate(-90)"/>` : '') + g('scale(1.08)', ic().replaceAll(B, N2), .45 + .55 * on)) + up(t, q - .05, T(n, x, 1575, 84, 900, W), 30); });
  return s + chip(t, S.d + .35, 'Server', W, B, 310) + lines(t, 430, 116, W, [['Kesihatan server', Q.kesihatan - .1, Q.nampak - .15], ['Nampak jelas', Q.nampak - .02, 99]]);
}
// ---- E: SSL dan domain hampir tamat, peringatan awal ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, '#f3f8ff'); const r = P(t, Q.tamat - .1, .25), dr = 1 - .82 * io(P(t, Q.hampir - .3, .7)), c = r > 0 ? RED : B, sh = Math.sin(t * 45) * 7 * r * (1 - P(t, Q.tamat, .7));
  [['SSL', Q.ssl, 285, lock], ['Domain', Q.domain, 795, null]].forEach(([n, q, x, ic]) => { const k = back(P(t, q - .15, .42), 1.2);
    s += g(at(x + sh, 800, k), R(-225, -258, 450, 540, 48, '#0b63f61f') + R(-225, -270, 450, 540, 48, W) + C(0, -62, 142, 'none', `stroke="${GL}" stroke-width="26"`) + `<circle cy="-62" r="142" fill="none" stroke="${c}" stroke-width="26" stroke-linecap="round" pathLength="1" stroke-dasharray="${dr.toFixed(3)} 2" transform="rotate(-90 0 -62)"/>` + g(at(0, -64, 1.35), ic ? ic(K) : globe(K, 9)) + T(n, 0, 206, 96, 900, K)); });
  // kalendar: hari peringatan datang sebelum hari tamat
  const e = back(P(t, S.e + .55, .5), 1.1), bl = P(t, Q.ingat - .1, .35);
  s += g(at(540, 1380 + (1 - e) * 500), R(-450, -228, 900, 470, 44, '#0b63f61f') + R(-450, -240, 900, 470, 44, W) + D('M-450 -150V-196A44 44 0 0 1 -406 -240H406A44 44 0 0 1 450 -196V-150Z', K) + [-300, 300].map(x => R(x - 10, -272, 20, 66, 10, B)).join('') + Array.from({ length: 21 }, (_, i) => { const x = -372 + (i % 7) * 124, y = -84 + (i / 7 | 0) * 118, ex = i == 19, rm = i == 8; return R(x - 50, y - 46, 100, 92, 20, ex ? RED : rm && bl > 0 ? B : GL) + (ex ? g(at(x, y), cross(17, 11)) : ''); }).join(''), cl(e * 3));
  if (bl > 0) { const x = 540 - 372 + 124, y = 1380 - 84 + 118; const u = io(P(t, Q.awal - .1, .5)); s += L(`M${x + 62} ${y + 6}C${x + 260} ${y + 6} ${x + 330} ${y + 118} ${x + 420} ${y + 118}`, B, 12, u) + g(at(x, y - 6, back(bl) * 1.9, Math.sin(t * 24) * 15 * (1 - P(t, Q.ingat + .3, 1.2))), C(0, 0, 64, B, 'stroke="#fff" stroke-width="7"') + g('scale(.78)', bellI(W))); }
  return s + chip(t, S.e + .35, 'SSL &amp; Domain', B, W, 500) + lines(t, 430, 120, K, [['Hampir tamat?', Q.hampir - .1, Q.ingat - .2], ['Diingatkan awal', Q.ingat - .05, 99]]) + (t < Q.hampir ? lines(t, 430, 120, K, [['Masih sah?', S.e + .4, Q.hampir - .25]]) : '');
}
// ---- F: amaran terus sampai ke telefon ----
const mail = c => R(-46, -32, 92, 64, 10, W) + L('M-40 -24L0 8L40 -24', c, 8), bub = (c, tail) => D(tail ? 'M-46 -30A14 14 0 0 1 -32 -44H32A14 14 0 0 1 46 -30V14A14 14 0 0 1 32 28H-6L-32 50V28A14 14 0 0 1 -46 14Z' : 'M0 -46A46 42 0 1 1 -18 34L-46 46L-38 18A46 42 0 0 1 0 -46Z', W) + [-20, 0, 20].map(x => C(x, -8, 7, c)).join('');
function F(t) {
  const bz = [Q.tele, Q.wa, Q.email].reduce((a, q) => a + (t > q - .1 && t < q + .3 ? Math.sin(t * 90) * 7 : 0), 0), en = out(P(t, S.f + .35, .5)), rd = P(t, Q.masalah, .2);
  let s = R(0, 0, 1080, 1920, 0, N) + stars(t, .7); for (let i = 0; i < 6; i++) { const u = P(t, Q.amaran + i * .6, 1.3); if (u > 0 && u < 1) s += C(540, 1080, 330 + u * 420, 'none', `stroke="${CY}" stroke-width="${16 * (1 - u)}" opacity="${(1 - u) * .8}"`); }
  let ph = R(-315, -570, 630, 1140, 84, '#0d0f16', 'stroke="#5d74a8" stroke-width="7"') + `<clipPath id="fp"><rect x="-288" y="-543" width="576" height="1086" rx="62"/></clipPath><g clip-path="url(#fp)">` + R(-288, -543, 576, 1086, 0, B) + C(180, -420, 330, '#1b7bff') + C(-220, 420, 380, '#0950cf') + '</g>' + R(-70, -520, 140, 30, 15, '#0d0f16') + T('3:00', 0, -330, 176, 800, W);
  // website mati di skrin, kemudian ditutup oleh notifikasi
  ph += g(at(0, 0, back(P(t, Q.masalah - .1, .4)) * .6 * (1 - io(P(t, Q.tele - .35, .3)))), site(rd, t) + C(0, 10, 120, RED) + g(at(0, 10), cross(46, 26)));
  s += g(at(540 + bz, 1080 + (1 - en) * 1300), ph);
  [['Telegram', Q.tele, '#2a9fe0', () => bub('#2a9fe0', 0)], ['WhatsApp', Q.wa, '#17a34a', () => bub('#17a34a', 1)], ['Email', Q.email, B, () => mail(B)]].forEach(([n, q, c, ic], i) => { const k = back(P(t, q - .12, .4), 1.3); if (k > 0) s += g(at(540, 975 + i * 222 - (1 - k) * 180, .6 + .4 * k), R(-440, -90, 880, 190, 50, '#00000055') + R(-440, -98, 880, 190, 50, W) + C(-342, -3, 66, c) + g(at(-342, -3, .85), ic()) + TL(n, -246, -2, 84, 900, K) + TL('Website anda down', -246, 60, 50, 600, G) + C(388, -50, 17, RED), P(t, q - .12, .1)); });
  return s + chip(t, S.f + .35, 'Amaran', RED, W, 350) + lines(t, 430, 124, W, [['Ada masalah?', Q.masalah - .35, Q.amaran - .15], ['Terus sampai', Q.amaran + .1, 99]]);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.g + .3, u = 'pulseops.asia', d = 1.15, n = Math.round(u.length * P(t, Q.url, d));
  s += C(540, 480, 330, '#f1f7ff') + ecg(t, 1650, 62, 420, '#8fd9ff', 9);
  s += g(at(540, 480, .54), logo(t, { pulse: a, p: a + .1, arc: a + .15, ring: a + .1, n1: a + .3, n2: a + .5, tag: a + .6 }));
  s += up(t, Q.mula - .05, T('Mula percuma', 540, 945, 138, 900, K));
  for (let i = 0; i < 5; i++) s += pop(t, Q.lima - .3 + i * .1, 540 + (i - 2) * 178, 1085, R(-78, -78, 156, 156, 34, i % 2 ? CY : B) + g('scale(.98)', scr(W, i % 2 ? '#0090d0' : B)));
  s += up(t, Q.lima - .05, T('dengan 5 monitor', 540, 1262, 84, 800, G), 30);
  const hit = P(t, Q.asia + .35, .45), sc = 1 + .05 * Math.sin(Math.PI * hit);
  s += pop(t, Q.layari - .1, 540, 1435, g(`scale(${sc})`, R(-460, -92, 920, 184, 92, B) + g(at(-362, 0, .8), globe(W, 9)) + `<text x="-290" y="38" font-size="110" font-weight="900" fill="#fff" letter-spacing="-1">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`));
  if (hit > 0 && hit < 1) s += R(80 - hit * 50, 1343 - hit * 50, 920 + hit * 100, 184 + hit * 100, 92 + hit * 50, 'none', `stroke="${CY}" stroke-width="${12 * (1 - hit)}" opacity="${1 - hit}"`);
  return s;
}
function frame(t) {
  mid = 0; const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F], ['g', H]]; let f = A, pv = null, k = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  if (!pv || k >= .62) return f(t);
  // peralihan: garis nadi melintas, kemudian skrin terbelah mengikut garis itu
  const a = io(P(k, 0, .24)), o = P(k, .2, .42) ** 2 * 1180, pts = []; for (let x = -10; x <= 1090; x += 10) pts.push([x, 960 + beat((x - 270) / 540) * 260]);
  const ln = y => 'M' + pts.map(([x, v]) => `${x} ${(v + y).toFixed(1)}`).join('L');
  if (o <= 0) return pv(t) + L(ln(0), CY, 46, a) + L(ln(0), W, 16, a);
  const poly = pts.map(([x, v]) => `${x},${(v - o).toFixed(1)}`).concat([...pts].reverse().map(([x, v]) => `${x},${(v + o).toFixed(1)}`)).join(' ');
  return pv(t) + `<clipPath id="tr"><polygon points="${poly}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>` + L(ln(-o), CY, 40) + L(ln(o), CY, 40);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = document.fonts.load('800 40px Fig').then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
