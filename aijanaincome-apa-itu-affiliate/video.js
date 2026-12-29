// AI Jana Income: Apa Itu Affiliate. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo dan kepala robot: assets/logo.js
const DUR = 33.5;
// Mula peralihan anak panah
const S = { b: 3.75, c: 7.85, d: 13, e: 18.35, f: 21.7, g: 27.75 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { takada: .15, sendiri: .77, apa: 1.9, cuba: 2.73, aff: 3.05,
  apaitu: 4.28, aff2: 4.7, ini: 5.65, ai: 6.2, jana: 6.6, income: 6.85,
  syor: 8.65, kedai: 9.05, kawan: 9.85, beza: 10.55, anda: 11.42, kom: 12.17,
  penjual: 13.5, produk: 14.3, andaK: 14.9, link: 15.65, pembeli: 16.27, beli: 16.93, melalui: 17.25,
  tak1: 18.85, simpan: 19.3, stok: 19.62, tak2: 20.25, bungkus: 20.74, barang: 21.2,
  ingat: 22.4, jualan: 23.4, takk: 24, kom2: 24.3, jadi: 25.1, syor2: 25.77, yang: 26.55, percaya: 27.14,
  nak: 28.3, lagi: 28.8, follow: 29.42, aij: 29.97 };
const K = '#0d0d2b', W = '#fff', N = '#03030f', B = '#2e6bff', CY = '#14c0ff', PU = '#7a2bf5', MG = '#d352ff', LV = '#f1ecff', G = '#5d5a85', GR = '#cfcbe6', GL = '#e9e6f7', AM = '#ffb21a', OK = '#14b45c', RED = '#ff3b5c';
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
  return `<g transform="scale(${r / 60})"><clipPath id="${id}"><circle r="60"/></clipPath><circle r="60" fill="${bg}"/><g clip-path="url(#${id})">${D('M-52 70Q-50 40 0 38Q50 40 52 70Z', k == 0 ? '#4d4d4d' : k == 3 ? '#0b63f6' : ['', '#2b4a8f', '#c2385a', '#33333a', '', '#1d6b57'][i % 6])}${c}${md == 1 ? L('M-17 -5Q-11 1 -5 -5M5 -5Q11 1 17 -5', K, 3.5) + `<ellipse cy="14" rx="5" ry="6" fill="${K}"/>` : C(-11, -4, 4, K) + C(11, -4, 4, K) + (md == 2 ? L('M-18 -16L-6 -12M18 -16L6 -12', K, 3.5) + L('M-9 18Q0 9 9 18', K, 4) : (md == 3 ? L('M-8 19Q0 11 8 19', K, 4) : L('M-9 12Q0 20 9 12', K, 4)))}</g></g>`; };
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .18); return i > 0 && o < 1 ? g(`translate(0 ${((1 - out(i)) * 60 - out(o) * 18).toFixed(1)})`, T(s, 540, y, z, 900, f), i * (1 - o)) : ''; }).join('');
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(mix(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16).padStart(2, '0')).join('');const LG0 = a => ({ ring: a, circ: a + .1, a, i: a + .08, bot: a + .15, bars: a + .2, arrow: a + .3, let: a + .2, tag: a + .4, book: a + .45 });
const bg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>` + R(0, 0, 1080, 1920, 0, `url(#${id})`);
const dots = (t, c, o = .25) => { let s = ''; for (let i = 0; i < 26; i++) { const y = (rnd(i + 40) * 1920 - t * (20 + rnd(i) * 40) + 3840) % 1920; s += C(rnd(i) * 1080, y, 4 + rnd(i + 9) * 9, c, `opacity="${(o * (.4 + .6 * rnd(i + 3))).toFixed(2)}"`); } return s; };
// litar latar seperti dalam logo
const circ = (t, a, c, o = .5) => g('', [[-20, 620, 1], [-20, 1120, -1], [1100, 760, 1], [1100, 1330, -1]].map(([x, y, d], i) => { const q = x < 0 ? 1 : -1, k = io(P(t, a + i * .1, .7)); return L(`M${x} ${y}H${x + q * 70}L${x + q * 120} ${y + d * 50}H${x + q * 150}`, c, 10, k) + g(at(x + q * 166, y + d * 50, back(P(t, a + .5 + i * .1, .3))), C(0, 0, 14, 'none', `stroke="${c}" stroke-width="10"`)); }).join(''), o);
const chip = (t, a, n, s, bgc, f, w) => pop(t, a, 540, 245, R(-w / 2, -60, w, 120, 60, bgc) + T(s + ' ' + n, 0, 24, 68, 800, f));
// maskot: kepala robot logo dengan badan. la, ra = hujung tangan kiri dan kanan
const mas = (t, x, y, s, { look = 0, dy = 0, la = [-150, 250], ra = [150, 250], hop = 0, lid = 0, legs = 1 } = {}) => { const b = Math.sin(t * 5) * 5;
  const arm = (q, h) => L(`M${q * 78} 165Q${(q * 78 + h[0]) / 2 + q * 26} ${(165 + h[1]) / 2 + 26} ${h[0]} ${h[1] + b}`, '#b79cff', 30) + C(h[0], h[1] + b, 27, 'url(#lgB)');
  return g(at(x, y - hop, s), (legs ? R(-58, 300, 44, 70, 20, '#4a1ac8') + R(14, 300, 44, 70, 20, '#4a1ac8') + R(-74, 350, 66, 34, 17, '#2a0f86') + R(8, 350, 66, 34, 17, '#2a0f86') : '') + R(-22, 88, 44, 40, 8, '#6a32d8') + R(-92, 118, 184, 206, 58, 'url(#lgI)') + C(0, 215, 40, '#ffffff2b') + L('M-16 226L-4 208L6 218L20 198M20 198H6M20 198V212', W, 8) + arm(-1, la) + arm(1, ra) + g(`translate(0 ${b.toFixed(1)})`, head(t, look, lid, dy))); };
const coin = (r, s = 1) => `<g transform="scale(${Math.max(.05, Math.abs(s)).toFixed(3)} 1)">${C(0, 0, r, '#e08c00') + C(0, 0, r * .86, AM) + T('RM', 0, r * .27, r * .74, 900, '#8a4f00')}</g>`;
const cursor = L('', W, 1) + D('M0 0L0 82L22 62L38 98L56 90L40 56L70 54Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"');
const linkI = (c, w = 13) => `<g transform="rotate(-45)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M-8 -19H-34A19 19 0 0 0 -34 19H-8M8 -19H34A19 19 0 0 1 34 19H8M-18 0H18"/></g>`;
const play = (r, f, c) => C(0, 0, r, f) + D(`M${-r * .3} ${-r * .45}L${r * .5} 0L${-r * .3} ${r * .45}Z`, c, `stroke="${c}" stroke-width="${r * .12}" stroke-linejoin="round"`);
// telefon 520x1000 berpusat 0,0
const phone = (id, c, f = '#0a0a1c') => R(-270, -510, 540, 1020, 76, '#0b0b16', 'stroke="#8d84c9" stroke-width="7"') + `<clipPath id="${id}"><rect x="-246" y="-486" width="492" height="972" rx="56"/></clipPath><g clip-path="url(#${id})">${R(-246, -486, 492, 972, 0, f)}${c}</g>` + R(-60, -466, 120, 26, 13, '#0b0b16');
// produk contoh: beg, botol, fon kepala
const bag = L('M-38 -44V-66A38 38 0 0 1 38 -66V-44', '#ffd9a0', 13) + D('M-72 -48H72L86 82A14 14 0 0 1 72 96H-72A14 14 0 0 1 -86 82Z', '#ff8a3d') + R(-26, -14, 52, 34, 9, '#ffd9a0');
const bot = R(-24, -98, 48, 34, 9, '#0c7f86') + R(-46, -68, 92, 164, 30, '#19c2b8') + R(-46, -10, 92, 58, 0, W) + C(0, 19, 17, '#19c2b8');
const hp = L('M-68 26V-8A68 68 0 0 1 68 -8V26', '#ff4f86', 19) + R(-90, 6, 44, 84, 20, '#ff4f86') + R(46, 6, 44, 84, 20, '#ff4f86') + R(-52, 14, 14, 68, 7, '#ffc2d5') + R(38, 14, 14, 68, 7, '#ffc2d5');
// ---- ilustrasi video ini ----
const box = (s = 1, tape = 1) => `<g transform="scale(${s})">${R(-90, -76, 180, 152, 12, '#d99a5b') + D('M-90 -64A12 12 0 0 1 -78 -76H78A12 12 0 0 1 90 -64V-36H-90Z', '#c08044') + (tape ? R(-20, -76, 40, 152, 0, '#f3d3a4') : '') + R(34, 34, 38, 24, 4, '#8a5526')}</g>`;
const awn = (w, y, a, b) => { const n = 6, q = w / n; return Array.from({ length: n }, (_, i) => D(`M${-w / 2 + i * q} ${y}h${q}v90a${q / 2} ${q / 2} 0 0 1 ${-q} 0Z`, i % 2 ? b : a)).join(''); };
const bowl = D('M-92 0H92C88 62 48 88 0 88S-88 62 -92 0Z', '#ff4f6b') + `<ellipse rx="92" ry="24" fill="#ffd98a"/>` + L('M-60 -2Q-40 -14 -20 -2T20 -2T60 -2M-44 8Q-24 -4 -4 8T36 8', '#e8a21a', 7) + C(34, -8, 17, W) + C(34, -8, 8, AM) + L('M-20 -30L-74 -110M4 -30L-34 -116', '#8a4a22', 9);
const steam = (t, c) => [-34, 0, 34].map((x, i) => { const u = (t * .8 + i / 3) % 1; return g(`translate(${x} ${-30 - u * 70})`, L('M0 0Q-14 -16 0 -32T0 -64', c, 8), Math.sin(Math.PI * u) * .8); }).join('');
const heart = (r, f) => `<g transform="scale(${r / 50})">${D('M0 44C-78 -8 -44 -60 0 -24C44 -60 78 -8 0 44Z', f)}</g>`;
const cart = c => L('M-62 -44H-40L-18 28H42L60 -22H-32', c, 13) + C(-8, 54, 11, c) + C(34, 54, 11, c);
const strike = (k, w) => L(`M${-w} ${-w}L${w} ${w}`, RED, 30, cl(k * 2)) + L(`M${w} ${-w}L${-w} ${w}`, RED, 30, cl(k * 2 - 1));
const lab = (s, w, bgc, f = W, z = 62) => R(-w / 2, -48, w, 96, 48, bgc) + T(s, 0, z * .35, z, 800, f);
// ---- A: hook. Gerai kosong, kemudian robot muncul dengan link ----
function A(t) {
  const q = P(t, Q.apa - .1, .2), r = back(P(t, Q.cuba - .15, .5), 1.4), gl = P(t, Q.aff, .4);
  let s = bg('gA', '#141050', N) + dots(t, CY, .3) + circ(t, -1, '#2a3b9c', .55);
  s += g(`translate(0 ${-out(q) * 40})`, T('Tak ada', 540, 310, 132, 900, W) + T('produk sendiri?', 540, 445, 126, 900, CY), 1 - q);
  s += lines(t, 375, 160, W, [['Tak apa!', Q.apa - .05, Q.cuba - .15]]) + up(t, Q.cuba - .03, T('Cuba', 540, 310, 132, 900, W)) + up(t, Q.aff - .05, T('affiliate', 540, 445, 140, 900, MG));
  // gerai
  s += R(120, 760, 36, 860, 10, '#6a3a1c') + R(924, 760, 36, 860, 10, '#6a3a1c') + R(156, 800, 768, 560, 0, '#231a5e');
  [930, 1090].forEach((y, i) => { s += R(180, y, 720, 22, 6, '#4a3aa0') + Array.from({ length: 4 }, (_, k) => R(212 + k * 172, y - 96, 130, 92, 14, 'none', 'stroke="#5d4cc0" stroke-width="5" stroke-dasharray="14 12"')).join(''); });
  s += g(at(760, 1200), av(1, 128, '#3a2f8f', t > Q.apa ? 0 : 3));
  s += g(at(366, 1195 + (1 - r) * 560, .95), mas(t, 0, 0, 1, { look: .5, ra: [165, 60], la: [-130, 230], legs: 0 }), r > 0 ? 1 : 0);
  if (r > 0) s += pop(t, Q.aff - .05, 566, 1090, C(0, 0, 82 + 34 * Math.sin(Math.PI * gl), '#d352ff55') + C(0, 0, 80, MG) + linkI(W));
  s += R(80, 1360, 920, 300, 24, '#8a4a22') + R(60, 1330, 960, 62, 20, '#b56a35') + [0, 1, 2, 3].map(i => R(110 + i * 222, 1430, 194, 190, 14, '#7a3f1a')).join('');
  const sw = Math.sin(t * 5) * 5 * Math.max(.3, 1 - t / 3); s += g(at(540, 1410, 1, sw), L('M-120 0L0 -30L120 0', '#f3d3a4', 8) + R(-210, 0, 420, 130, 22, W) + (t < Q.apa ? T('KOSONG', 0, 90, 86, 900, RED) : T('JOM CUBA', 0, 88, 76, 900, PU)));
  s += `<g transform="translate(540 0)">${R(-470, 640, 940, 40, 16, '#b56a35') + awn(940, 670, '#ff4f86', W)}</g>`;
  return s;
}
// ---- B: soalan besar bertukar jadi logo ----
function BB(t) {
  const m = io(P(t, Q.ini - .3, .45)); let s = bg('gB', '#8a35ff', '#3a10a8') + dots(t, W, .22);
  for (let i = 0; i < 9; i++) { const x = 100 + rnd(i + 3) * 880, y = 560 + rnd(i + 21) * 1080; s += g(at(x, y + Math.sin(t * 2 + i) * 22, .5 + rnd(i) * .7, Math.sin(t * 1.4 + i) * 22), T('?', 0, 60, 190, 900, [CY, MG, W][i % 3]), .32 * P(t, S.b + .3, .3) * (1 - m)); }
  s += up(t, Q.apaitu - .1, T('Apa itu', 540, 290, 130, 900, W)) + up(t, Q.aff2 - .05, T('affiliate?', 540, 430, 140, 900, '#8fe6ff'));
  if (m < 1) s += g(at(540, 1080, back(P(t, S.b + .4, .45)) * (1 - m) * (1 + .05 * Math.sin(t * 6)), Math.sin(t * 3) * 7), C(0, 0, 330, '#ffffff1f') + T('?', 0, 215, 620, 900, W));
  if (m > 0) s += g(at(540, 1080, .86 * m + .015 * Math.sin(t * 3)), logo(t, { ring: Q.ini - .15, circ: Q.ini - .05, a: Q.ai - .25, i: Q.ai - .1, bot: Q.ai, bars: Q.jana - .1, arrow: Q.jana - .02, let: Q.jana - .05, let2: Q.income - .05, tag: Q.income + .25, book: Q.income + .35, look: Math.sin(t * 2.4) * .8 }));
  return s;
}
// ---- C: analogi. Syorkan kedai makan pada kawan ----
function CC(t) {
  const k2 = P(t, Q.beza - .1, .3); let s = bg('gC', '#1c86ff', '#2038d8') + dots(t, W, .2);
  // kedai makan
  const sh = back(P(t, S.c + .4, .5), 1.2), hit = Math.sin(Math.PI * P(t, Q.kedai - .05, .45));
  s += g(at(540, 1010, Math.max(.01, sh) * (1 + .06 * hit)), R(-250, -240, 500, 330, 16, '#fff3dc') + R(-215, -90, 190, 130, 14, '#8fd6ff') + g(at(-120, -30, .62), bowl) + R(40, -100, 150, 190, 12, '#8a4a22') + C(166, 0, 9, AM) + R(-290, -300, 580, 34, 12, '#8a4a22') + awn(580, -270, '#ff8a3d', W) + R(-200, -390, 400, 96, 24, K) + T('Kedai Makan', 0, -323, 62, 800, AM) + R(-290, 90, 580, 26, 10, '#1a2ca0'));
  // anda dan kawan
  s += pop(t, Q.syor - .2, 235, 1440, C(0, 0, 150, W) + av(1, 136, '#cfd9ff')) + pop(t, Q.syor - .05, 235, 1640, lab('Anda', 230, K));
  s += pop(t, Q.kawan - .35, 845, 1440, C(0, 0, 150, W) + av(2, 136, '#ffd9ec')) + pop(t, Q.kawan - .15, 845, 1640, lab('Kawan', 270, K));
  // buih cakap
  if (k2 < 1) s += g(at(540, 1390, back(P(t, Q.kedai - .1, .4)) * (1 - k2)), D('M-130 -100A44 44 0 0 1 -86 -144H86A44 44 0 0 1 130 -100V70A44 44 0 0 1 86 114H-60L-150 150L-118 90A44 44 0 0 1 -130 70Z', W) + g(at(0, -20, .92), steam(t, '#c9c4e6') + bowl));
  // bezanya: kawan ke kedai, komisen balik kepada anda
  if (k2 > 0) { s += L('M845 1270C845 1180 800 1130 700 1120', W, 14, io(P(t, Q.beza, .5))) + L('M380 1120C280 1130 235 1180 235 1270', AM, 14, io(P(t, Q.anda, .5)));
    for (let i = 0; i < 7; i++) { const u = P(t, Q.kom - .25 + i * .13, .6); if (u > 0 && u < 1) { const e = io(u); s += g(at(mix(480, 300, e), mix(1090, 1440, e) - Math.sin(Math.PI * e) * 120, 1), coin(50, Math.cos(t * 12 + i))); } }
    s += pop(t, Q.kom - .02, 540, 1440, `<g transform="rotate(${(t * 40).toFixed(1)})">${star(125, '#ffffff44')}</g>` + coin(104, 1)); }
  return s + lines(t, 300, 126, W, [['Syorkan', Q.syor - .12, Q.beza - .15], ['Bezanya', Q.beza - .03, Q.anda - .13], ['Boleh dapat', Q.anda, 99]]) + lines(t, 435, 126, '#a5ecff', [['kedai makan', Q.kedai - .08, Q.kawan - .15], ['pada kawan', Q.kawan - .05, Q.beza - .15]]) + lines(t, 440, 140, AM, [['komisen', Q.kom - .06, 99]]);
}
// ---- D: tiga pihak ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, LV) + dots(t, PU, .16); const Y = [680, 1050, 1420], qs = [Q.penjual, Q.andaK, Q.pembeli], col = ['#ff8a3d', PU, B], nm = ['Penjual', 'Anda', 'Pembeli'], act = t < Q.andaK - .1 ? 0 : t < Q.pembeli - .1 ? 1 : 2;
  s += [0, 1].map(i => { const k = P(t, qs[i + 1] - .3, .3); return L(`M250 ${Y[i] + 150}V${Y[i + 1] - 156}`, col[i + 1], 16, k); }).join('');
  Y.forEach((y, i) => { const k = back(P(t, qs[i] - .2, .45), 1.1), on = act == i || t > Q.melalui - .1; if (k <= 0) return; const dx = (1 - k) * (i % 2 ? -1100 : 1100);
    s += g(at(540 + dx, y, on ? 1.02 : .97), R(-460, -150, 920, 316, 54, '#0000001a') + R(-460, -158, 920, 316, 54, on ? col[i] : W) + C(-290, -26, 104, on ? '#ffffff33' : GL) + (i == 1 ? g(at(-290, -6, .5), head(t, .6)) : g(at(-290, -26), av(i ? 4 : 3, 96, i ? '#cfd9ff' : '#ffe2c4'))) + T(nm[i], -290, 134, 62, 900, on ? W : K)
      + (i == 0 ? pop(t, Q.produk - .25, 150, 0, R(-270, -112, 540, 224, 44, on ? W : GL)) + [0, 1, 2].map(j => pop(t, Q.produk - .15 + j * .09, -20 + j * 170, 6, g(at(0, 0, .85), [bot, bag, hp][j]))).join('') : i == 1 ? pop(t, Q.link - .1, 180, 0, R(-230, -76, 460, 152, 76, W) + C(-158, 0, 54, PU) + g(at(-158, 0, .72), linkI(W)) + T('Link anda', 66, 22, 62, 900, K)) : pop(t, Q.beli - .1, 180, 0, R(-190, -84, 380, 168, 84, t > Q.beli + .1 ? OK : W) + (t > Q.beli + .1 ? g(at(-85, -4, .82), cart(W)) + L('M20 2L58 40L124 -38', W, 20, P(t, Q.beli + .12, .25)) : T('Beli', 0, 32, 92, 900, B))))); });
  // pesanan lalu di atas link anda
  const m = P(t, Q.melalui - .05, .75); if (m > 0) { const e = io(m), x = 905 + Math.sin(Math.PI * e) * 40, y = mix(Y[2], Y[0], e); if (m < 1) s += g(at(x, y, 1), C(0, 0, 66, W, 'stroke="#14b45c" stroke-width="10"') + g(at(-2, 0, .62), cart(OK))); const p = P(t, Q.melalui + .25, .6); if (p > 0 && p < 1) s += R(80 - p * 30, 892 - p * 30, 920 + p * 60, 316 + p * 60, 54 + p * 30, 'none', `stroke="${MG}" stroke-width="${16 * (1 - p)}"`); }
  return s + lines(t, 290, 112, K, [['Penjual ada produk', Q.penjual - .12, Q.andaK - .15], ['Anda kongsi link', Q.andaK - .03, Q.pembeli - .15], ['Pembeli beli', Q.pembeli - .03, 99]]) + lines(t, 420, 112, PU, [['melalui link itu', Q.melalui - .06, 99]]);
}
// ---- E: tak perlu stok, tak perlu bungkus ----
function E(t) {
  let s = bg('gE', '#7a2bf5', '#3310a0') + dots(t, W, .2) + circ(t, S.e + .3, '#d9a5ff', .45);
  const c1 = P(t, Q.stok - .02, .3), c2 = P(t, Q.barang - .02, .3), pa = back(P(t, S.e + .4, .45), 1.1), pb = back(P(t, Q.tak2 - .15, .4), 1.1);
  s += g(at(540, 810 + (1 - pa) * 900), R(-450, -270, 900, 560, 56, W) + [[-250, 150], [-60, 150], [130, 150], [-155, -4], [35, -4], [-60, -158]].map(([x, y], i) => { const u = P(t, S.e + .55 + i * .07, .3), e = out(u); return g(at(x, y - (1 - e) * 90 + (c1 > 0 ? Math.sin(t * 50 + i) * 5 * (1 - c1) : 0)), box(.98), c1 > .5 ? .35 : cl(u * 5)); }).join('') + g(at(330, 60, .9), T('Stok', 0, 0, 96, 900, K)) + g(at(-60, 0), strike(c1, 190)));
  if (pb > 0) s += g(at(540, 1400 + (1 - pb) * 900), R(-450, -250, 900, 500, 56, W) + g(at(-110, 40), box(1.7, 0) + R(-34, -129, 68, 258 * P(t, Q.bungkus - .2, .4), 0, '#f3d3a4') + g(at(0, -129 + 258 * P(t, Q.bungkus - .2, .4)), C(0, 0, 58, B) + C(0, 0, 26, W), c2 > 0 ? 0 : 1), c2 > .5 ? .35 : 1) + T('Bungkus', 256, 56, 82, 900, K) + g(at(-110, 40), strike(c2, 170)));
  return s + T('Tak perlu', 540, 290, 134, 900, W, `opacity="${P(t, S.e + .3, .2)}"`) + lines(t, 430, 126, '#ffd36b', [['simpan stok', Q.simpan - .08, Q.tak2 - .1], ['bungkus barang', Q.bungkus - .12, 99]]);
}
// ---- F: jujur ----
function F(t) {
  let s = bg('gF', '#1a1466', '#07061f') + dots(t, CY, .3); const m = io(P(t, Q.jadi - .1, .45)), gr = P(t, Q.kom2 - .05, .3);
  if (m < 1) s += g(`translate(${-m * 1100} 0)`, 
    pop(t, Q.ingat - .3, 540, 760, D('M0 -120L130 100H-130Z', AM, `stroke="${AM}" stroke-width="44" stroke-linejoin="round"`) + R(-14, -56, 28, 92, 14, K) + C(0, 72, 18, K))
    + pop(t, Q.jualan - .35, 270, 1190, C(0, 0, 190, '#2b2486') + g(at(0, -20, 1.6), cart(W)) + pop(t, Q.jualan, 120, -130, C(0, 0, 62, RED) + T('0', 0, 32, 90, 900, W))) + pop(t, Q.jualan - .2, 270, 1450, lab('Jualan', 300, W, K, 72))
    + pop(t, Q.takk - .1, 540, 1190, R(-46, -34, 92, 20, 10, W) + R(-46, 14, 92, 20, 10, W))
    + pop(t, Q.takk, 810, 1190, C(0, 0, 190, '#2b2486') + g('', coin(110), 1 - gr) + g('', C(0, 0, 110, '#6f6b94') + C(0, 0, 95, '#8d89b0') + T('RM', 0, 30, 82, 900, '#5b577d'), gr) + pop(t, Q.kom2, 120, -130, C(0, 0, 62, RED) + T('0', 0, 32, 90, 900, W))) + pop(t, Q.takk + .1, 810, 1450, lab('Komisen', 340, W, K, 72)));
  if (m > 0) { const h = P(t, Q.percaya - .1, .4), pr = back(P(t, Q.syor2 - .1, .45), 1.4);
    s += g(`translate(${(1 - m) * 1100} 0)`, `<g transform="translate(690 1010) rotate(${(t * 18).toFixed(1)})">${Array.from({ length: 10 }, (_, i) => `<path d="M0 0L-60 -430H60Z" transform="rotate(${i * 36})" fill="#ffffff0d"/>`).join('')}</g>` + R(500, 1270, 380, 60, 20, MG) + R(530, 1330, 320, 330, 16, 'url(#b2)') + g(at(690, 1270 - 170 * pr, 1.75 * Math.max(.01, pr), Math.sin(t * 3) * 4), bag)
      + mas(t, 290, 1240, 1.12, { look: .9, dy: -.3, la: [-150, 230], ra: [170, 90 + 14 * Math.sin(t * 9)], hop: t > Q.percaya ? Math.abs(Math.sin((t - Q.percaya) * 6)) * 34 : 0 })
      + pop(t, Q.yang + .1, 880, 850, C(0, 0, 92, W) + g(at(0, 4, 1 + .18 * Math.sin(Math.PI * h)), heart(56, RED))) + [0, 1, 2, 3, 4].map(i => { const u = P(t, Q.percaya + i * .1, 1); return u > 0 && u < 1 ? g(at(690 + (i - 2) * 90, 900 - u * 260, .6 + rnd(i) * .5, (i - 2) * 9), heart(44, i % 2 ? MG : RED), 1 - u) : ''; }).join('')); }
  return s + lines(t, 370, 150, AM, [['Tapi ingat', Q.ingat - .3, Q.jualan - .4]]) + lines(t, 300, 118, W, [['Tak ada jualan', Q.jualan - .3, Q.jadi - .1], ['Syorkan barang', Q.syor2 - .1, 99]]) + lines(t, 430, 108, '#a5ecff', [['tak ada komisen', Q.takk - .05, Q.jadi - .1], ['yang anda percaya', Q.yang - .05, 99]]);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = bg('gG', '#5a1fd8', '#150a52') + dots(t, W, .22) + circ(t, S.g + .3, '#a77bff', .5);
  s += up(t, Q.nak - .1, T('Nak belajar', 540, 280, 132, 900, W)) + up(t, Q.lagi - .08, T('lagi?', 540, 415, 140, 900, '#8fe6ff'));
  s += g(at(540, 790, .56 + .01 * Math.sin(t * 3)), logo(t, { ...LG0(S.g + .3), look: Math.sin(t * 2) * .8 }));
  s += g(`translate(0 ${(1 - out(P(t, S.g + .4, .5))) * 600})`, mas(t, 540, 1660, .95, { dy: -1, la: [-200, 40 + 30 * Math.sin(t * 9)], ra: [200, 40 - 30 * Math.sin(t * 9)], legs: 0 }));
  const hit = P(t, Q.follow + .3, .4), on = hit > .3, cu = io(P(t, Q.follow - .25, .5)), sc = 1 - .08 * Math.sin(Math.PI * hit), Y = 1215;
  s += pop(t, Q.follow - .3, 540, Y, g(`scale(${sc.toFixed(3)})`, R(-400, -92, 800, 184, 92, on ? OK : W) + T(on ? 'Following' : 'Follow', on ? 62 : 0, 40, 112, 900, on ? W : PU) + (on ? L('M-312 2L-288 28L-242 -28', W, 18, P(t, Q.follow + .45, .25)) : '')));
  if (hit > 0 && hit < 1) s += R(140 - hit * 60, Y - 92 - hit * 60, 800 + hit * 120, 184 + hit * 120, 92 + hit * 60, 'none', `stroke="${CY}" stroke-width="${14 * (1 - hit)}" opacity="${1 - hit}"`);
  s += up(t, Q.aij - .1, T('@aijanaincome', 540, 1420, 108, 900, W), 40);
  const go = P(t, Q.follow + .9, .4); s += g(at(mix(1000, 790, cu) + go * 60, mix(1600, Y + 25, cu) + go * 90, 1.4 * (1 - .15 * Math.sin(Math.PI * hit))), cursor, P(t, Q.follow - .25, .1) * (1 - go));
  if (on) for (let i = 0; i < 26; i++) { const u = P(t, Q.follow + .4 + rnd(i) * .15, 1.5); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 420); s += g(at(540 + Math.cos(a) * d, Y + Math.sin(a) * d * .8 + u * u * 260, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [CY, MG, AM, W][i % 4]), 1 - u); } }
  return s;
}
function frame(t) {
  mid = 0; const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F], ['g', H]]; let f = A, pv = null, k = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  if (!pv || k >= .62) return f(t);
  // peralihan: anak panah logo menyapu dari kiri bawah ke kanan atas, babak baharu di dalamnya
  const ar = (o, q) => { const x = mix(-1500, 2300, io(P(k, o, .54))); return `<polygon transform="translate(540 960) rotate(-40)" points="-3600,-1700 ${x - 900},-1700 ${x},0 ${x - 900},1700 -3600,1700" ${q}/>`; };
  return pv(t) + ar(0, `fill="${CY}"`) + ar(.03, `fill="${PU}"`) + ar(.055, `fill="${MG}"`) + `<clipPath id="tr">${ar(.08, '')}</clipPath><g clip-path="url(#tr)">${f(t)}</g>`;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = LGRAD + frame(t); };
window.ready = document.fonts.load('800 40px Fig').then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
