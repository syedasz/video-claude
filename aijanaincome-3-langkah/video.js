// AI Jana Income: 3 Langkah. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo dan kepala robot: assets/logo.js
const DUR = 35;
// Mula peralihan anak panah
const S = { b: 4.4, c: 8.4, d: 13, e: 17.85, f: 23.7, g: 28.4 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { hari: .2, scroll: .86, telefon: 1.18, tapi: 2.42, sen: 2.86, masuk: 3.82,
  kenal: 4.95, ai: 5.8, jana: 6.38, income: 6.78,
  satu: 8.92, bAI: 9.65, buat: 10.75, skrip: 11.05, gambar: 11.52, video: 12.3,
  dua: 13.5, aff: 14.25, pilih: 15.08, produk: 15.5, bvid: 15.98, vid: 16.25, letak: 16.88, link: 17.2,
  tiga: 18.3, jinc: 18.9, orang: 20.4, beli: 20.66, link2: 21.3, anda: 22.15, komisen: 22.72,
  hasil: 24.18, segera: 25.1, kena: 25.95, konsisten: 26.18, terus: 27.38, belajar: 27.7,
  jom: 28.95, sama: 29.55, follow: 30.38, aij: 31 };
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
// ---- A: hook. Skrol tanpa henti, dompet kosong ----
function A(t) {
  const m = io(P(t, Q.tapi - .25, .5)), sc = t * 1.9, n = Math.floor(sc), y = (n + io(cl((sc - n) * 1.5))) * 760;
  let s = bg('gA', '#0a0a2e', N) + dots(t, CY, .3) + circ(t, -1, '#2a3b9c', .55);
  s += g(`translate(0 ${-m * 70})`, T('Hari-hari', 540, 310, 128, 900, W) + T('scroll telefon', 540, 440, 128, 900, CY), 1 - P(t, Q.tapi - .25, .2));
  if (m > 0) s += up(t, Q.tapi - .05, T('Satu sen pun', 540, 310, 128, 900, W)) + up(t, Q.sen + .35, T('tak masuk?', 540, 440, 128, 900, MG));
  let f = ''; const col = [['#2e6bff', '#14c0ff'], ['#d352ff', '#7a2bf5'], ['#ff8a3d', '#ff4f86'], ['#14b45c', '#0c7f86']];
  for (let i = n - 1; i < n + 3; i++) { const yy = i * 760 - y, k = ((i % 4) + 4) % 4, q = col[k]; f += R(-232, yy - 365, 464, 730, 34, q[0]) + C(82, yy - 200, 150, q[1], 'opacity=".55"') + g(at(0, yy - 30, 1.7), [av(5, 60, '#ffffff33'), bag, hp, bot][k]) + R(-200, yy + 230, 250, 24, 12, '#ffffffcc') + R(-200, yy + 274, 170, 20, 10, '#ffffff88') + g(at(180, yy + 110, .8), D('M0 34C-60 -6 -34 -46 0 -18C34 -46 60 -6 0 34Z', W)) + g(at(180, yy + 220, .8), C(0, 0, 32, W) + [-14, 0, 14].map(v => C(v, 0, 5, q[0])).join('')); }
  const sw = io(cl((sc - n) * 1.5)), px = mix(540, 285, m), py = mix(1130, 880, m), ps = mix(1.12, .6, m);
  s += g(at(px, py, ps, -8 * m), phone('hA', f));
  s += g(`translate(${m * 700} ${m * 200})`, g(at(840, 1480 - sw * 300 + (sw >= 1 ? 300 * io(cl(((sc - n) - .67) * 3)) : 0), 1.25, -24), R(-62, -60, 124, 640, 62, '#dca47a') + R(-40, -44, 80, 92, 38, '#f6d3b5')), 1 - m);
  if (m > 0) {
    s += pop(t, Q.tapi + .02, 790, 880, C(0, 0, 176, '#ffffff1f') + av(1, 160, '#cfd9ff', 3));
    const e = back(P(t, Q.tapi + .05, .5), 1.2), op = out(P(t, Q.sen - .05, .35)), sh = Math.sin(t * 40) * 9 * (1 - P(t, Q.sen + .3, .5)) * (t > Q.sen + .3), w = t - Q.sen - .1;
    s += g(at(540 + sh, 1390 + (1 - e) * 700, 1.12), D('M-300 -120H300V150A40 40 0 0 1 260 190H-260A40 40 0 0 1 -300 150Z', '#5a2a12') + D(`M-300 -118L-270 ${-118 - 150 * op}H270L300 -118Z`, '#8a4a22') + R(-250, -112, 500, 60, 10, '#2c1206') + (w > 0 ? g(at(-40 + Math.sin(w * 3) * 150, -90 - w * 170, 1), `<g transform="scale(${.35 + .65 * Math.abs(Math.sin(t * 22))} 1)">${D('M0 0C-60 -70 -90 -20 -62 14Q-30 34 0 10C30 34 62 14 62 14C90 -20 60 -70 0 0Z', '#d9d2f5')}</g>` + R(-6, -16, 12, 46, 6, '#8a82b8')) : '') + D('M-320 -60H320V150A50 50 0 0 1 270 200H-270A50 50 0 0 1 -320 150Z', '#a35a2a') + L('M-296 -34H296M-296 170H296', '#d99055', 6) + R(200, 20, 140, 90, 30, '#7c3f1a') + C(246, 65, 18, AM));
    s += pop(t, Q.sen + .3, 500, 1470, R(-190, -72, 380, 144, 34, W) + T('RM0.00', 0, 32, 92, 900, RED));
  }
  return s;
}
// ---- B: jenama. Logo dibina ikut sebutan ----
function BB(t) {
  const z = P(t, S.b, 4), end = P(t, Q.income + .75, .6);
  let s = bg('gB', '#15104a', N) + dots(t, MG, .3); for (let i = 0; i < 3; i++) { const u = P(t, Q.income + .5 + i * .22, 1.1); if (u > 0 && u < 1) s += C(540, 900, 510 + u * 480, 'none', `stroke="${[CY, PU, MG][i]}" stroke-width="${22 * (1 - u)}" opacity="${1 - u}"`); }
  s += up(t, Q.kenal - .05, T('Kenalkan', 540, 270, 120, 900, W));
  s += g(at(540, 900, .9 + .03 * z + .03 * Math.sin(Math.PI * end)), logo(t, { ring: S.b + .3, circ: Q.kenal + .1, a: Q.ai - .1, i: Q.ai + .08, bot: Q.ai + .25, bars: Q.jana - .05, arrow: Q.jana + .15, let: Q.jana, let2: Q.income - .02, tag: Q.income + .35, book: Q.income + .5, look: Math.sin(t * 2.4) * .8 }));
  [['1', 'Belajar AI', CY], ['2', 'Affiliate', PU], ['3', 'Jana income', MG]].forEach(([n, l, c], i) => { s += pop(t, Q.income + .7 + i * .13, 200 + i * 340, 1530, C(0, 0, 62, c) + T(n, 0, 28, 80, 900, W)) + up(t, Q.income + .75 + i * .13, T(l, 200 + i * 340, 1655, 56, 800, W), 24); });
  return s;
}
// ---- C: belajar AI. Skrip, gambar, video keluar dari laptop robot ----
function CC(t) {
  let s = bg('gC', '#1c86ff', '#2447e8') + dots(t, W, .22) + circ(t, S.c + .3, '#8fd6ff', .5);
  const c = [['Skrip', Q.skrip, 215, k => [0, 1, 2, 3, 4].map(i => R(-104, -128 + i * 46, [208, 170, 200, 140, 180][i] * cl(k * 5 - i), 22, 11, i ? GR : B)).join('')],
    ['Gambar', Q.gambar, 540, k => `<clipPath id="cg"><circle r="${k * 220}" cx="0" cy="-26"/></clipPath>` + R(-116, -146, 232, 240, 22, GL) + `<g clip-path="url(#cg)">${R(-116, -146, 232, 240, 22, '#8fdcff') + C(58, -86, 30, AM) + D('M-116 60L-40 -52L22 34L58 -10L116 60V72A22 22 0 0 1 94 94H-94A22 22 0 0 1 -116 72Z', '#14b45c') + D('M-40 -52L-62 -20L-40 -8L-18 -22Z', W)}</g>`],
    ['Video', Q.video, 865, k => R(-116, -146, 232, 240, 22, '#1a1440') + g(at(0, -46, 1 + .12 * Math.sin(k * 6)), play(54, MG, W)) + R(-92, 52, 184, 14, 7, '#ffffff44') + R(-92, 52, 184 * k, 14, 7, MG) + C(-92 + 184 * k, 59, 14, W)]];
  const lp = back(P(t, S.c + .45, .45), 1.2), last = t < Q.skrip ? 0 : t < Q.gambar ? -.9 : t < Q.video ? 0 : .9;
  s += mas(t, 540, 1190, 1.12, { look: last, dy: t > Q.buat ? -1 : .7, la: [-120, 300 - (t > Q.skrip ? 0 : 6 * Math.sin(t * 24))], ra: [120, 300 + 6 * Math.sin(t * 24)], legs: 0 });
  s += g(at(540, 1610 + (1 - lp) * 500), R(-300, -120, 600, 330, 30, '#0d0d2b') + R(-272, -94, 544, 278, 16, '#1b1650') + g(at(0, 45, .62), linearA(t)) + R(-390, 206, 780, 40, 20, '#c9c2ef'));
  c.forEach(([n, q, x, f], i) => { const k = P(t, q - .1, .42), e = out(k), b = back(k, 1.4); if (k <= 0) return; const cx = mix(540, x, e), cy = mix(1560, 760, e) - Math.sin(Math.PI * e) * 90, fl = Math.sin(t * 3 + i) * 8;
    s += g(at(cx, cy + fl, Math.max(.05, b), (1 - e) * (i - 1) * 40), R(-150, -180, 300, 390, 36, '#00000026', 'transform="translate(0 14)"') + R(-150, -180, 300, 390, 36, W) + f(io(P(t, q + .1, .75))) + T(n, 0, 172, 74, 900, K)); });
  return s + chip(t, Q.satu - .1, '1', 'Langkah', W, B, 400) + lines(t, 440, 122, W, [['Belajar AI', Q.bAI - .05, Q.buat - .15], ['Buat dengan AI', Q.buat - .02, 99]]);
}
const linearA = t => `<g transform="translate(0 40)">` + [0, 1, 2, 3, 4, 5, 6].map(i => { const h = 40 + 90 * Math.abs(Math.sin(t * 5 + i * .9)); return R(-200 + i * 60, -h / 2 - 40, 34, h, 17, i % 2 ? MG : CY); }).join('') + '</g>';
// ---- D: affiliate. Pilih produk, rakam, letak link ----
function DD(t) {
  let s = bg('gD', '#8a35ff', '#5415c9') + dots(t, W, .2) + circ(t, S.d + .3, '#d9a5ff', .5);
  const ch = io(P(t, Q.bvid - .15, .45)), pk = back(P(t, Q.produk - .1, .4)), en = i => back(P(t, S.d + .5 + i * .1, .45), 1.2), foc = P(t, Q.pilih, .25);
  // rak
  s += g(`translate(${-ch * 1100} 0)`, R(90, 1010, 900, 34, 17, '#2d0a7a') + [bot, bag, hp].map((p, i) => { const x = 230 + i * 310, k = en(i), sel = i == 1 ? pk : 0; return i == 1 && ch > 0 ? '' : g(at(x, 890 - sel * 60 - (1 - k) * 500, 1.25 + sel * .45, i == 1 ? Math.sin(t * 9) * 4 * sel : 0), p, (i == 1 ? 1 : 1 - .45 * foc) * cl(k * 3)); }).join('') + (pk > 0 && !ch ? g(at(690, 990, pk), check(50, OK, P(t, Q.produk + .05, .25))) : ''));
  s += g(`translate(${-ch * 1000} 0)`, mas(t, 540, 1290, 1.02, { look: 0, dy: -1, la: [-190, 90], ra: [190, 60 + 20 * Math.sin(t * 8)] }), cl((t - S.d) * 6));
  if (ch > 0) { // telefon merakam produk
    const rec = t > Q.vid - .1, tm = Math.floor((t - Q.vid) * 6), lk = back(P(t, Q.letak - .05, .4), 1.3), cu = io(P(t, Q.letak + .1, .35)), hit = P(t, Q.link + .08, .35);
    const sv = `<linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2b8"/><stop offset="1" stop-color="#ffb3d2"/></linearGradient>` + R(-246, -486, 492, 972, 0, 'url(#sv)') + `<ellipse cy="60" rx="180" ry="34" fill="#00000022"/>` + g(at(0, -110, 1.75 + .1 * Math.sin(t * 5), Math.sin(t * 4) * 7), bag) + R(-222, -420, 170, 60, 30, '#00000066') + C(-190, -390, 13, RED, `opacity="${Math.floor(t * 4) % 2 ? 1 : .35}"`) + TL('REC', -166, -376, 42, 800, W)
      + [[-190, -300, 1, 1], [190, -300, -1, 1], [-190, 130, 1, -1], [190, 130, -1, -1]].map(([x, y, a, b]) => L(`M${x} ${y + b * 60}V${y}H${x + a * 60}`, W, 9)).join('') + R(-200, 420, 400, 14, 7, '#ffffff77') + R(-200, 420, 400 * cl((t - Q.vid) / 1.6), 14, 7, PU);
    s += g(at(540, 1090 + (1 - ch) * 1200, 1.18), phone('hD', sv));
    if (rec) for (let i = 0; i < 3; i++) { const u = P(t, Q.vid + i * .22, .7); if (u > 0 && u < 1) s += C(540, 1090, 330 + u * 330, 'none', `stroke="#fff" stroke-width="${14 * (1 - u)}" opacity="${(1 - u) * .6}"`); }
    if (lk > 0) { const pr = 1 - .07 * Math.sin(Math.PI * hit); s += g(at(540, 1400, lk * pr), R(-400, -88, 800, 184, 92, '#00000033', 'transform="translate(0 12)"') + R(-400, -92, 800, 184, 92, hit > 0 ? OK : W) + C(-305, 0, 62, hit > 0 ? W : PU) + g(at(-305, 0, .85), linkI(hit > 0 ? OK : W)) + T('Link anda', 62, 34, 100, 900, hit > 0 ? W : K));
      if (hit > 0 && hit < 1) s += R(140 - hit * 60, 1308 - hit * 60, 800 + hit * 120, 184 + hit * 120, 92 + hit * 60, 'none', `stroke="#fff" stroke-width="${12 * (1 - hit)}" opacity="${1 - hit}"`);
      s += g(at(mix(1050, 800, cu), mix(1760, 1420, cu), 1.35 * (1 - .15 * Math.sin(Math.PI * hit))), cursor, P(t, Q.letak + .05, .1)); }
  }
  return s + chip(t, Q.dua - .1, '2', 'Langkah', W, PU, 400) + lines(t, 440, 126, W, [['Affiliate', Q.aff - .05, Q.pilih - .15], ['Pilih produk', Q.pilih - .03, Q.bvid - .13], ['Buat video', Q.bvid, Q.letak - .13], ['Letak link', Q.letak, 99]]);
}
// ---- E: jana income. Pembeli -> link -> komisen ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, LV) + C(540, 1050, 520, '#e4d9ff') + dots(t, PU, .16);
  const buy = P(t, Q.beli - .05, .3), lk = back(P(t, Q.link2 - .1, .4)), kom = t > Q.anda - .1, NX = [[210, 780], [540, 1010], [870, 1290]];
  s += L('M210 780C210 1010 380 1010 540 1010', PU, 16, io(P(t, Q.beli, .6))) + L('M540 1010C740 1010 870 1040 870 1240', MG, 16, io(P(t, Q.link2 + .25, .7)));
  // pembeli
  s += pop(t, Q.tiga + .1, 240, 780, C(0, 0, 160, '#00000014', 'transform="translate(0 10)"') + C(0, 0, 160, W) + av(4, 144, '#cfd9ff'));
  s += pop(t, Q.orang - .05, 240, 1000, R(-150, -46, 300, 92, 46, K) + T('Pembeli', 0, 22, 64, 800, W));
  // telefon kecil + troli
  s += pop(t, Q.beli - .1, 640, 740, R(-190, -110, 380, 220, 44, '#00000014', 'transform="translate(0 10)"') + R(-190, -110, 380, 220, 44, W) + g(at(-95, 8, .82), bag) + g(at(88, 0), R(-78, -44, 156, 88, 44, buy >= 1 ? OK : PU) + (buy >= 1 ? L('M-24 2L-7 19L26 -17', W, 13) : T('Beli', 0, 19, 56, 900, W))));
  // link anda
  s += g(at(540, 1010, lk), C(0, 0, 118, '#00000014', 'transform="translate(0 10)"') + C(0, 0, 118, PU) + g(at(0, 0, 1.4), linkI(W))) + pop(t, Q.link2 + .05, 330, 1180, R(-190, -48, 380, 96, 48, PU) + T('Link anda', 0, 23, 66, 800, W));
  // anda = robot dengan dompet
  s += g(at(0, (1 - out(P(t, Q.tiga, .5))) * 700), mas(t, 800, 1440, .92, { look: kom ? 0 : -1, dy: -.9, la: [-190, kom ? 40 + 14 * Math.sin(t * 14) : 230], ra: [175, kom ? 40 - 14 * Math.sin(t * 14) : 230], hop: kom ? Math.abs(Math.sin((t - Q.anda) * 6)) * 36 : 0 }));
  // tabung syiling di kiri bawah
  const lv = cl((t - Q.komisen) / .9); s += up(t, Q.tiga + .25, R(150, 1370, 330, 360, 60, '#ffffffcc', `stroke="${PU}" stroke-width="12"`) + R(180, 1336, 270, 44, 22, PU) + `<clipPath id="jr"><rect x="158" y="1378" width="314" height="344" rx="52"/></clipPath><g clip-path="url(#jr)">` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const u = P(t, Q.komisen - .1 + i * .11, .35); return u > 0 ? g(at(232 + (i % 3) * 82 + (i / 3 | 0) % 2 * 20, mix(1340, 1672 - (i / 3 | 0) * 84, u * u)), coin(46)) : ''; }).join('') + '</g>');
  for (let i = 0; i < 8; i++) { const u = P(t, Q.link2 + .5 + i * .14, .75); if (u > 0 && u < 1) { const e = io(u), x = mix(540, 315, e), y = mix(1010, 1340, e) - Math.sin(Math.PI * e) * 170; s += g(at(x, y, 1), coin(52, Math.cos(t * 12 + i))); } }
  s += chip(t, Q.tiga - .1, '3', 'Langkah', K, W, 400) + lines(t, 445, 122, K, [['Jana income', Q.jinc - .05, Q.orang - .4], ['Orang beli', Q.orang - .22, Q.link2 - .45], ['melalui link anda', Q.link2 - .3, Q.anda - .17], ['Dapat komisen', Q.anda, 99]]);
  return s;
}
// ---- F: jujur. Tangga bar logo, naik satu demi satu ----
function F(t) {
  let s = bg('gF', '#1a1466', '#07061f') + dots(t, CY, .3);
  const st = [0, 1, 2, 3].map(i => [80 + i * 235, 1500 - i * 165]), hp0 = Q.konsisten - .1, dt = .42, ix = cl((t - hp0) / dt, 0, 3), n = Math.floor(ix), k = ix - n, e = io(k);
  st.forEach(([x, y], i) => { const b = back(P(t, S.f + .3 + i * .1, .45), 1.1), on = ix >= i - .1 && t > hp0 - .3; s += g(`translate(0 1920) scale(1 ${Math.max(.001, b)}) translate(0 -1920)`, R(x, y, 205, 1960 - y, 22, `url(#b${Math.min(2, i)})`, `opacity="${on || i == 0 ? 1 : .5}"`)) + (on && i ? pop(t, hp0 + i * dt - .05, x + 102, y + 90, check(44, OK, P(t, hp0 + i * dt, .2))) : ''); });
  const x = mix(st[n][0], st[Math.min(3, n + 1)][0], e) + 102, y = mix(st[n][1], st[Math.min(3, n + 1)][1], e) - 252, slow = t < Q.kena;
  // jam perlahan: tak segera
  const cg = P(t, Q.kena - .1, .3); if (cg < 1) s += g(at(760, 830, back(P(t, Q.hasil - .05, .45)) * (1 - cg)), C(0, 0, 190, W) + C(0, 0, 190, 'none', `stroke="${MG}" stroke-width="22"`) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${R(-6, -158, 12, i % 3 ? 18 : 34, 6, i % 3 ? GR : K)}</g>`).join('') + `<g transform="rotate(${(t - S.f) * 20 - 60})">${R(-10, -92, 20, 104, 10, K)}</g><g transform="rotate(${(t - S.f) * 150})">${R(-7, -136, 14, 150, 7, PU)}</g>` + C(0, 0, 17, K));
  s += g(`translate(0 ${(1 - out(P(t, S.f + .25, .4))) * 900})`, mas(t, x, y, .66, { look: .9, dy: slow ? -1 : -.4, la: slow ? [-60, 200] : [-170, 90], ra: slow ? [60, 200] : [170, 60], hop: Math.sin(Math.PI * k) * 130 }));
  // buku belajar
  const bk = back(P(t, Q.terus - .1, .45), 1.3); if (bk > 0) { s += g(at(330, 790, bk), Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30 + t * 30})">${R(-5, -232, 10, 34, 5, i % 2 ? CY : MG)}</g>`).join('') + C(0, 0, 182, '#02020b') + C(0, 0, 182, 'none', 'stroke="url(#lgBg)" stroke-width="12"') + `<g transform="scale(1.6) translate(-1.5 -400)"><path d="${LG_.book}" fill="#fff" fill-rule="evenodd"/><path d="${LG_.dol}" fill="${MG}" fill-rule="evenodd"/><path d="${LG_.rays}" fill="${CY}" fill-rule="evenodd"/></g>`); }
  return s + lines(t, 320, 128, W, [['Hasilnya', S.f + .3, Q.kena - .13], ['Konsisten', Q.kena, 99]]) + lines(t, 455, 128, CY, [['tak segera', Q.hasil + .72, Q.kena - .13], ['terus belajar', Q.terus - .05, 99]]);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = bg('gG', '#1b1160', N) + dots(t, MG, .35) + circ(t, S.g + .3, '#4b3bd0', .7);
  s += up(t, Q.jom - .1, T('Jom belajar', 540, 290, 134, 900, W)) + up(t, Q.sama - .05, T('sama-sama', 540, 425, 134, 900, CY));
  s += g(at(540, 850, .64 + .012 * Math.sin(t * 3)), logo(t, { ...LG0(S.g + .3), look: Math.sin(t * 2) * .8 }));
  const hit = P(t, Q.follow + .3, .4), on = hit > .3, cu = io(P(t, Q.follow - .25, .5)), sc = 1 - .08 * Math.sin(Math.PI * hit);
  s += pop(t, Q.follow - .3, 540, 1360, g(`scale(${sc.toFixed(3)})`, R(-400, -98, 800, 196, 98, on ? OK : 'url(#lgBg)') + T(on ? 'Following' : 'Follow', on ? 62 : 0, 40, 116, 900, W) + (on ? L('M-312 2L-288 28L-242 -28', W, 18, P(t, Q.follow + .45, .25)) : '')));
  if (hit > 0 && hit < 1) s += R(140 - hit * 60, 1262 - hit * 60, 800 + hit * 120, 196 + hit * 120, 98 + hit * 60, 'none', `stroke="${CY}" stroke-width="${14 * (1 - hit)}" opacity="${1 - hit}"`);
  s += up(t, Q.aij - .1, T('@aijanaincome', 540, 1590, 112, 900, W), 40);
  const go = P(t, Q.follow + .9, .4); s += g(at(mix(1000, 790, cu) + go * 60, mix(1750, 1385, cu) + go * 90, 1.4 * (1 - .15 * Math.sin(Math.PI * hit))), cursor, P(t, Q.follow - .25, .1) * (1 - go));
  if (on) for (let i = 0; i < 26; i++) { const u = P(t, Q.follow + .4 + rnd(i) * .15, 1.5); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 420); s += g(at(540 + Math.cos(a) * d, 1360 + Math.sin(a) * d * .8 + u * u * 260, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [CY, MG, AM, W][i % 4]), 1 - u); } }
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
