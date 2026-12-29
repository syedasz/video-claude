// PulseOps: Kenapa Website Keluar Not Secure? Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 37.5;
// Mula peralihan nadi (garis nadi melintas, kemudian skrin terbelah)
const S = { b: 4.5, c: 8.6, d: 13.35, e: 22.65, f: 28.35, g: 31.65 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { not: 1.78, pel: 2.94, takut: 3.54,
  punca: 5.54, sijil: 6.51, ssl: 7.06, tamat: 7.78,
  sijil2: 9.16, lindung: 10.2, data: 10.8, pel2: 11.64, web: 12.64,
  masalah: 13.88, makin: 15.64, sekarang: 16.84, dua: 18.04, mulai: 19.24, ratus: 21.1,
  pulse: 23.18, ops: 23.5, ingat: 23.82, t30: 25.23, t14: 25.97, t7: 26.94, sebelum: 27.55, tamat2: 27.9,
  sempat: 29.14, baharu: 29.54, pel3: 30.38, yakin: 31.02,
  jangan: 32.2, beritahu: 33.42, layari: 34.2, url: 34.7, asia: 35.58 };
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
  return `<g transform="scale(${r / 60})"><clipPath id="${id}"><circle r="60"/></clipPath><circle r="60" fill="${bg}"/><g clip-path="url(#${id})">${D('M-52 70Q-50 40 0 38Q50 40 52 70Z', k == 0 ? '#4d4d4d' : k == 3 ? '#0b63f6' : ['', '#2b4a8f', '#c2385a', '#33333a', '', '#1d6b57'][i % 6])}${c}${md == 1 ? L('M-17 -5Q-11 1 -5 -5M5 -5Q11 1 17 -5', K, 3.5) + `<ellipse cy="14" rx="5" ry="6" fill="${K}"/>` : C(-11, -4, 4, K) + C(11, -4, 4, K) + (md == 3 ? L('M-19 -12L-7 -18M19 -12L7 -18', K, 3.5) + `<ellipse cy="15" rx="7" ry="8" fill="${K}"/>` : md == 2 ? L('M-18 -16L-6 -12M18 -16L6 -12', K, 3.5) + L('M-9 18Q0 9 9 18', K, 4) : L('M-9 12Q0 20 9 12', K, 4))}</g></g>`; };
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
// ---- sijil SSL. k = bahagian tempoh yang tinggal, x = 1 bila tamat ----
const tri = r => D(`M0 ${-r}L${r * 1.02} ${r * .78}H${-r * 1.02}Z`, RED, `stroke="${RED}" stroke-width="${r * .3}" stroke-linejoin="round"`) + R(-r * .1, -r * .46, r * .2, r * .68, r * .1, W) + C(0, r * .5, r * .13, W);
const cert = (k, x, ok = 0) => { const c = ok ? OK : mixc(B, '#8a94a8', x); let s = R(-320, -388, 640, 800, 40, '#00000040') + R(-320, -400, 640, 800, 40, W) + R(-290, -370, 580, 740, 26, 'none', `stroke="${mixc('#b9d6ff', '#cfd5df', x)}" stroke-width="8"`);
  s += T('SIJIL SSL', 0, -270, 88, 900, mixc(K, '#6b7488', x)) + R(-190, -226, 380, 22, 11, GL) + R(-140, -186, 280, 22, 11, GL);
  s += D('M-62 40L-92 176L-40 150L-8 196L4 70Z', c) + D('M62 40L92 176L40 150L8 196L-4 70Z', c) + star12(112, c) + C(0, -20, 82, W) + g(at(0, -28, 1.05), lock(c));
  return s + TL('Tempoh sah', -230, 268, 48, 700, G) + R(-230, 292, 460, 34, 17, GL) + (k > .01 ? R(-230, 292, 460 * k, 34, 17, ok ? OK : k < .3 ? RED : B) : ''); };
const star12 = (r, f) => D('M' + Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14, q = i % 2 ? r * .88 : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q - 20).toFixed(1)}`; }).join('L') + 'Z', f, `stroke="${f}" stroke-width="8" stroke-linejoin="round"`);
// pelayar dengan bar alamat besar. x = 1 bila "Not secure"
const bar = (x, t) => { const c = mixc('#dcebff', '#ffd9dd', x); let s = R(-450, -298, 900, 620, 44, '#00000030') + R(-450, -310, 900, 620, 44, W) + D('M-450 -120V-266A44 44 0 0 1 -406 -310H406A44 44 0 0 1 450 -266V-120Z', K);
  s += R(-410, -272, 820, 116, 58, W) + (x < .5 ? g(at(-346, -222, .62), lock(B)) + TL('websiteanda', -290, -193, 62, 700, K) : g(at(-342, -212, 1 + .25 * Math.sin(Math.PI * P(t, Q.not, .4))), tri(30)) + TL('Not secure', -286, -192, 66, 800, RED) + R(66, -248, 5, 68, 2, GR) + TL('websiteanda', 92, -194, 48, 600, G));
  s += R(-410, -84, 820, 210, 24, c) + R(-370, -44, 340, 38, 19, mixc(B, '#c98b92', x)) + R(-370, 14, 260, 26, 13, W) + R(-370, 58, 180, 44, 22, mixc(B, '#c98b92', x)) + g(at(250, 22, 1.2), goodsBag(mixc(CY, '#d9a3a9', x)));
  [0, 1, 2].forEach(i => { s += R(-410 + i * 280, 152, 260, 132, 22, c) + R(-384 + i * 280, 182, 150, 24, 12, W) + R(-384 + i * 280, 224, 100, 24, 12, W); }); return s; };
const goodsBag = c => D('M-56 -24H56L46 70H-46Z', c) + L('M-26 -24V-42A26 26 0 0 1 26 -42V-24', c, 11);
// ---- A: hook. Bar alamat bertukar "Not secure", pelanggan berpatah balik ----
function A(t) {
  const x = P(t, Q.not - .03, .1), r = out(P(t, Q.not - .03, .45)), q = P(t, Q.pel - .12, .16), sh = Math.sin(t * 65) * 12 * (1 - P(t, Q.not, .45)) * x;
  let s = R(0, 0, 1080, 1920, 0, '#cfe4ff') + C(540, 830, r * 1500, '#c81e30') + (r > 0 ? C(540, 830, r * 1500 * .8, '#b3172a', `opacity="${r}"`) : '');
  s += g(`translate(0 ${-out(q) * 60})`, T('Website tiba-tiba', 540, 300, 118, 900, x > .5 ? W : K) + g(at(540, 425, 1 + .14 * Math.sin(Math.PI * P(t, Q.not - .03, .4))), R(-350, -80, 700, 150, 28, x > .5 ? W : RED) + T('Not Secure?', 0, 33, 108, 900, x > .5 ? RED : W)), 1 - q);
  if (q > 0) s += up(t, Q.pel - .08, T('Pelanggan', 540, 300, 122, 900, W) + T('takut nak masuk', 540, 430, 122, 900, W));
  s += g(at(540 + sh, 850, 1 + .05 * Math.sin(Math.PI * P(t, Q.not, .3))), bar(x, t));
  // pelanggan menuju ke website, berhenti, kemudian lari
  [4, 1, 2].forEach((p, i) => { const go = out(P(t, .05 + i * .12, 1.2)), run = P(t, Q.takut - .1 + i * .07, .75) ** 1.6, X = 220 + i * 320, dir = [-1, .15, 1][i], bob = Math.abs(Math.sin(t * 9 + i)) * 14 * (go < 1 || run > 0 ? 1 : 0), hop = Math.sin(Math.PI * P(t, Q.not + .1 + i * .05, .3)) * 46;
    s += g(at(X + dir * run * 520, 1640 - go * 210 + run * (i == 1 ? 700 : 120) - bob - hop, 1, dir * run * 14), C(0, 0, 134, x > .5 ? W : B) + av(p, 122, BL, x > .5 ? 3 : 0) + (x > .5 && run < .5 ? g(at(92, -112, back(P(t, Q.not + .25 + i * .06, .3)) * (1 - run * 2)), C(0, 0, 42, W) + T('!', 0, 24, 70, 900, RED)) : '')); });
  return s;
}
// ---- B: punca. Tempoh sijil habis, dicop TAMAT ----
function BB(t) {
  const k = 1 - io(P(t, Q.punca, 2.05)), z = P(t, Q.tamat - .06, .16), x = P(t, Q.tamat, .2), en = back(P(t, S.b + .35, .5), 1.1), sh = z >= 1 ? Math.sin(t * 70) * 12 * (1 - P(t, Q.tamat + .1, .35)) : 0;
  let s = R(0, 0, 1080, 1920, 0, N) + stars(t, .6) + C(540, 1000, 520, N2) + g(at(540 + sh, 1010 + (1 - en) * 900, 1.22, Math.sin(t * 1.4) * 1.2 - x * 2), cert(k, x));
  if (z > 0) s += g(at(540 + sh, 1000, mix(3.2, 1, z ** 2), -14), R(-370, -118, 740, 236, 34, W, `stroke="${RED}" stroke-width="20"`) + T('TAMAT', 0, 66, 190, 900, RED), z);
  const b = P(t, Q.tamat + .1, .5); if (b > 0 && b < 1) s += R(540 - 370 - b * 90, 882 - b * 90, 740 + b * 180, 236 + b * 180, 60, 'none', `stroke="${RED}" stroke-width="${14 * (1 - b)}" transform="rotate(-14 540 1000)"`);
  return s + chip(t, S.b + .35, 'Salah satu punca', RED, W, 600) + lines(t, 430, 110, W, [['Sijil SSL', S.b + .4, Q.tamat - .12], ['dah tamat tempoh', Q.tamat - .02, 99]]);
}
// ---- C: sijil melindungi data antara pelanggan dan website ----
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, B) + C(540, 1030, 560, '#ffffff10'); const tu = io(P(t, Q.lindung - .15, .55)), lk = back(P(t, Q.lindung - .02, .4));
  const y1 = 690, y2 = 1430;
  s += L(`M540 ${y1 + 60}V${y2 - 160}`, '#ffffff40', 14);
  if (tu > 0) s += R(400, 800, 280, 480 * tu, 60, '#ffffff2b', `stroke="#9fd6ff" stroke-width="9"`);
  for (let i = 0; i < 9; i++) { const u = P(t, Q.sijil2 + .15 + i * .42, 1.25); if (u <= 0 || u >= 1) continue; const y = mix(y1 + 90, y2 - 170, u), X = 540 + (i % 2 ? 58 : -58);
    s += g(at(X, y, Math.min(1, u * 8, (1 - u) * 8)), R(-52, -34, 104, 68, 16, W) + [-26, 0, 26].map(v => C(v, 0, 9, P(t, Q.lindung, .2) >= 1 ? OK : B)).join('')); }
  s += g(at(540, 1040, lk * 1.5), D(shieldP, N, `stroke="${W}" stroke-width="8" stroke-linejoin="round"`) + g(at(0, -2, .62), lock(W, N)));
  const h1 = Math.sin(Math.PI * P(t, Q.pel2 - .05, .45)), h2 = Math.sin(Math.PI * P(t, Q.web - .05, .45));
  s += pop(t, S.c + .35, 540, y1, g(`scale(${1 + h1 * .14})`, C(0, 0, 134, W) + av(4, 122, BL, 0))) + up(t, Q.pel2 - .05, TL('Pelanggan', 700, y1 + 24, 68, 900, W), 20);
  s += g(at(540, y2 + 40, back(P(t, S.c + .5, .45)) * (.62 + h2 * .06)), site(0, t));
  return s + chip(t, S.c + .35, 'Fungsi sijil', W, B, 460) + lines(t, 430, 120, W, [['Kenapa penting?', Q.sijil2 - .1, Q.lindung - .12], ['Lindungi data', Q.lindung, 99]]);
}
// ---- D: tempoh maksimum sijil makin pendek ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const BY = 1500, H = d => d * 2.05;
  s += R(80, BY, 920, 12, 6, K);
  [[398, 'Dulu', Q.masalah + .1, GR, G, 1.1], [200, 'Sekarang', Q.dua - .2, B, B, .7], [100, 'Mac 2027', Q.ratus - .15, AM, '#c97800', .55]].forEach(([d, n, q, c, f, dur], i) => { const x = 225 + i * 315, k = out(P(t, q, dur)), h = H(d) * k, lb = i == 0 ? q : i == 1 ? Q.sekarang : Q.mulai;
    if (k > 0) s += D(`M${x - 118} ${BY}V${BY - h + 28}Q${x - 118} ${BY - h} ${x - 90} ${BY - h}H${x + 90}Q${x + 118} ${BY - h} ${x + 118} ${BY - h + 28}V${BY}Z`, c) + (h > 150 ? g(at(x, BY - h / 2 - 8, 1.1), lock(i ? W : '#8593ad', c)) : '') + g(at(x, BY - h - 86, cl(k * 3)), T(String(Math.round(d * k)), 0, 0, 138, 900, f) + T('hari', 0, 56, 54, 800, G));
    else if (t > lb) s += R(x - 118, BY - 70, 236, 70, 24, GL);
    s += up(t, lb, T(n, x, BY + 88, 60, 900, K), 30); });
  // anak panah menurun ikut sebutan "makin pendek"
  const ar = io(P(t, Q.makin - .1, .7)), ao = 1 - P(t, Q.dua - .45, .3); if (ar > 0 && ao > 0) s += g('', L('M400 780L620 1060L720 990L930 1290', RED, 26, ar) + (ar > .95 ? g(at(930, 1290, 1, 55), L('M-60 -52L0 0L-60 52', RED, 26)) : ''), ao);
  return s + chip(t, S.d + .35, 'Tempoh maksimum', N, W, 610) + lines(t, 430, 120, K, [['Tempoh sijil', Q.masalah + .1, Q.makin - .15], ['Makin pendek', Q.makin - .05, Q.sekarang - .12], ['Kini 200 hari', Q.sekarang, Q.mulai - .15], ['Mulai Mac 2027', Q.mulai, Q.ratus - .15], ['100 hari sahaja', Q.ratus, 99]]);
}
// ---- E: PulseOps ingatkan 30, 14 dan 7 hari sebelum tamat ----
function E(t) {
  const a = S.e + .25; let s = R(0, 0, 1080, 1920, 0, '#eef5ff') + C(540, 500, 350, W);
  s += g(at(540, 500, .56), logo(t, { pulse: a, p: a + .08, arc: a + .15, ring: a + .1, n1: Q.pulse, n2: Q.ops, tag: Q.ingat }));
  s += lines(t, 1010, 128, K, [['Ingatkan awal', Q.ingat - .05, 99]]);
  s += R(60, 1100, 960, 480, 48, '#0b63f61c') + R(60, 1088, 960, 480, 48, W);
  const YL = 1240, X = [190, 420, 650, 890], pr = P(t, Q.t30 - .3, Q.tamat2 - Q.t30 + .3);
  s += L(`M${X[0]} ${YL}H${X[3]}`, GL, 20) + L(`M${X[0]} ${YL}H${mix(X[0], X[3] - 90, pr)}`, B, 20, pr > 0 ? 1 : 0);
  [['30', Q.t30], ['14', Q.t14], ['7', Q.t7]].forEach(([n, q], i) => { const on = P(t, q - .05, .15), h = Math.sin(Math.PI * P(t, q - .05, .4)), w = P(t, q, .7);
    if (w > 0 && w < 1) s += C(X[i], YL, 88 + w * 70, 'none', `stroke="${CY}" stroke-width="${12 * (1 - w)}"`);
    s += g(at(X[i], YL, 1 + h * .2, Math.sin(t * 30) * 16 * (1 - P(t, q, .8)) * (on > 0)), C(0, 0, 86, on > 0 ? B : '#d3deee') + bellI(W)) + up(t, q - .06, T(n, X[i], 1450, 138, 900, K) + T('hari', X[i], 1515, 54, 800, G), 40); });
  const e = P(t, Q.sebelum, .15); s += g(at(X[3], YL, 1 + .15 * Math.sin(Math.PI * P(t, Q.tamat2 - .05, .4))), C(0, 0, 86, e > 0 ? RED : '#f3c9ce') + cross(32, 18)) + up(t, Q.sebelum, T('Tamat', X[3], 1432, 72, 900, RED), 30);
  return s;
}
// ---- F: sijil diperbaharui, pelanggan kembali ----
function F(t) {
  const f = P(t, Q.baharu - .15, .6), cx = Math.cos(Math.PI * io(f)), nw = f > .5, k = nw ? out(P(t, Q.baharu + .15, .6)) : .2, m = io(P(t, Q.pel3 - .35, .45));
  let s = R(0, 0, 1080, 1920, 0, B); for (let i = 0; i < 12; i++) s += `<path d="M540 900L${540 + Math.cos(i * Math.PI / 6 + t * .15) * 1500} ${900 + Math.sin(i * Math.PI / 6 + t * .15) * 1500}L${540 + Math.cos(i * Math.PI / 6 + .26 + t * .15) * 1500} ${900 + Math.sin(i * Math.PI / 6 + .26 + t * .15) * 1500}Z" fill="#ffffff0d"/>`;
  s += g(`translate(540 ${mix(1010, 890, m)}) scale(${(Math.max(.02, Math.abs(cx)) * mix(1.15, .92, m)).toFixed(3)} ${mix(1.15, .92, m)})`, cert(k, 0, nw));
  const ck = P(t, Q.baharu + .45, .25); s += pop(t, Q.baharu + .35, 540 + mix(378, 318, m), mix(600, 560, m), C(0, 0, 100, W) + check(84, OK, ck));
  [4, 1, 2].forEach((p, i) => { const e = back(P(t, Q.pel3 - .1 + i * .1, .4)), j = Math.abs(Math.sin((t - Q.yakin) * 8 + i)) * 26 * P(t, Q.yakin - .05, .15); if (e > 0) s += g(at(220 + i * 320, 1480 - j + (1 - e) * 300, 1), C(0, 0, 134, W) + av(p, 122, BL, 0)); });
  return s + chip(t, S.f + .3, 'Tepat masa', W, B, 450) + lines(t, 430, 106, W, [['Sempat perbaharui', Q.sempat - .15, Q.pel3 - .15], ['Pelanggan yakin', Q.pel3, 99]]);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.g + .25, u = 'pulseops.asia', d = 1.1, n = Math.round(u.length * P(t, Q.url, d));
  s += C(540, 440, 310, '#f1f7ff') + ecg(t, 1660, 56, 420, '#8fd9ff', 9) + g(at(540, 440, .5), logo(t, { pulse: a, p: a + .1, arc: a + .15, ring: a + .1, n1: a + .3, n2: a + .5, tag: a + .6 }));
  s += up(t, Q.jangan - .05, T('Jangan tunggu', 540, 880, 128, 900, K)) + up(t, Q.jangan + .45, T('pelanggan beritahu', 540, 1000, 108, 900, B));
  // pemilik menerima peringatan dahulu
  s += pop(t, Q.beritahu - .35, 330, 1170, C(0, 0, 112, B) + av(1, 102, BL, 0)) + pop(t, Q.beritahu - .05, 640, 1170, R(-180, -72, 420, 144, 40, BL) + D('M-170 -10L-214 22L-160 38Z', BL) + g(at(-108, 0, .9, Math.sin(t * 22) * 13 * (1 - P(t, Q.beritahu + .3, 1.4))), C(0, 0, 56, B) + g('scale(.68)', bellI(W))) + TL('Sijil hampir', -34, -8, 46, 800, K) + TL('tamat', -34, 44, 46, 800, K));
  const hit = P(t, Q.asia + .3, .45), sc = 1 + .05 * Math.sin(Math.PI * hit);
  s += pop(t, Q.layari - .1, 540, 1440, g(`scale(${sc})`, R(-460, -92, 920, 184, 92, B) + g(at(-362, 0, .8), globe(W, 9)) + `<text x="-290" y="38" font-size="110" font-weight="900" fill="#fff" letter-spacing="-1">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`));
  if (hit > 0 && hit < 1) s += R(80 - hit * 50, 1348 - hit * 50, 920 + hit * 100, 184 + hit * 100, 92 + hit * 50, 'none', `stroke="${CY}" stroke-width="${12 * (1 - hit)}" opacity="${1 - hit}"`);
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
