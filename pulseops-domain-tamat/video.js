// PulseOps: Domain Tamat, Website Hilang. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 35.5;
// Mula peralihan nadi (garis nadi melintas, kemudian skrin terbelah)
const S = { b: 4.65, c: 11.45, d: 18.7, e: 24.5, f: 29.85 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { tamat: .58, web: 1.4, hilang: 2.02, email: 3.0, henti: 4.0,
  domain: 5.2, alamat: 6.06, bukan: 8.7, kena: 10.15, baharu: 10.45,
  terlepas: 12.2, biasa: 13.35, tempoh: 14.4, lepas: 15.94, balik: 17.0, bayar: 17.68,
  biar: 19.75, domain2: 20.7, lepaskan: 21.1, sesiapa: 22.38, daftar: 23.38,
  pulse: 25.08, ops: 25.4, ingat: 25.72, t30: 27.04, t14: 27.84, t7: 28.76,
  jaga: 30.4, nama2: 31.0, layari: 32.15, url: 32.65, asia: 33.5 };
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
// ---- kedai = website, papan nama = domain. o: papan 1/0, body 0..1 (1 pudar jadi garisan) ----
const papan = (s, f = B, c = W) => R(-320, -76, 640, 152, 26, f, `stroke="${c}" stroke-width="10"`) + T(s, 0, 30, 84, 900, c);
const kedai = gone => { const o = 1 - gone; let s = '';
  if (gone > 0) s += g('', R(-340, -430, 680, 430, 14, 'none', `stroke="#7f93b5" stroke-width="9" stroke-dasharray="30 22"`), gone);
  if (o <= 0) return s; let b = R(-340, -430, 680, 430, 14, W) + R(-300, -270, 330, 200, 14, '#d6ebff') + R(80, -290, 210, 290, 14, B) + C(256, -140, 11, W) + g(at(-215, -150, 1.05), goodsBag(CY)) + g(at(-60, -150, .95), goodsBag(B));
  for (let i = 0; i < 8; i++) b += D(`M${-376 + i * 94} -430H${-282 + i * 94}V-362A47 40 0 0 1 ${-376 + i * 94} -362Z`, i % 2 ? '#eaf3ff' : B);
  return s + g(at(0, 0, 1 - gone * .12), b, o); };
const goodsBag = c => D('M-56 -24H56L46 70H-46Z', c) + L('M-26 -24V-42A26 26 0 0 1 26 -42V-24', c, 11);
const sampul = (c = B) => R(-120, -80, 240, 160, 22, W, `stroke="${c}" stroke-width="10"`) + L('M-104 -60L0 24L104 -60', c, 11);
const awan = (x, y, s, f) => g(at(x, y, s), D('M-120 40A50 50 0 0 1 -110 -56A80 80 0 0 1 40 -80A62 62 0 0 1 116 -30A38 38 0 0 1 120 40Z', f));
const bandar = (c1, c2) => R(0, 1330, 1080, 600, 0, c2) + [[0, 180, 300], [150, 150, 420], [800, 150, 390], [920, 180, 270]].map(([x, w, h]) => R(x, 1330 - h, w, h, 8, c1)).join('');
// ---- A: hook. Papan nama jatuh, kedai hilang, email melantun ----
function A(t) {
  const f = P(t, Q.tamat, .75), go = io(P(t, Q.hilang - .1, .6)), q = P(t, Q.email - .15, .16), d = P(t, Q.hilang - .1, .5), sky = mixc('#cfe6ff', '#8497b5', d);
  let s = R(0, 0, 1080, 1920, 0, sky) + awan(200 + t * 12, 610, .8, mixc('#ffffff', '#a7b5cc', d)) + awan(900 - t * 9, 680, .62, mixc('#ffffff', '#a7b5cc', d)) + bandar(mixc('#a9cdf7', '#6d80a1', d), mixc('#7db4f5', '#566a8c', d));
  const x = t > Q.tamat ? 1 : 0, tc = d > .5 ? W : K;
  s += g(`translate(0 ${-out(q) * 60})`, T('Domain tamat', 540, 300, 134, 900, tc) + g(at(540, 430, 1 + .12 * Math.sin(Math.PI * P(t, Q.web, .4))), R(-390, -80, 780, 150, 28, RED) + T('Website hilang?', 0, 32, 102, 900, W)), 1 - q);
  if (q > 0) s += up(t, Q.email - .1, T('Email bisnes', 540, 300, 126, 900, W) + T('boleh berhenti', 540, 430, 126, 900, W));
  s += `<ellipse cx="540" cy="1430" rx="480" ry="34" fill="#00000026"/>` + g(at(540, 1430, 1.16), kedai(go));
  // papan nama: goyang, tercabut di kanan, kemudian jatuh
  const sw = Math.sin(Math.min(f * 1.6, 1) * Math.PI / 2) * 26 * x + (x && f < .6 ? Math.sin(t * 26) * 5 : 0), fall = P(t, Q.tamat + .45, .5) ** 2;
  if (fall < 1 || go < 1) s += g(at(540, 860 + fall * 545, 1.05, fall > 0 ? mix(sw, 8, fall) : sw), papan('BISNES ANDA', x ? '#6b7a95' : N), 1 - go);
  if (go > .6) s += pop(t, Q.hilang + .35, 390, 1190, T('?', 0, 90, 300, 900, W));
  // email datang, kemudian melantun balik
  const e = P(t, Q.email - .05, .75), b = P(t, Q.henti - .1, .5); if (e > 0) s += g(at(mix(1250, 730, out(e)) + out(b) * 120, mix(860, 1180, out(e)) - Math.sin(Math.PI * b) * 150 + b * 60, 1.25, -8 + b * 26), sampul(b > 0 ? RED : B) + (b > 0 ? g(at(104, -72, back(b)), C(0, 0, 50, RED, 'stroke="#fff" stroke-width="8"') + cross(18, 11)) : ''));
  return s;
}
// ---- B: domain ialah alamat, dengan tempoh yang perlu diperbaharui ----
function BB(t) {
  let s = R(0, 0, 1080, 1920, 0, '#e6f0fb'); const pan = (t - S.b) * 7;
  let m = ''; for (let i = -3; i < 7; i++) for (let j = -3; j < 9; j++) { const r = rnd(i * 13 + j * 7 + 50); m += R(i * 250 + 18, j * 230 + 18, 214, 194, 20, r < .18 ? '#c9ecd5' : r < .5 ? '#d4e3f6' : '#dce8f8'); }
  m += L('M-700 1330C-200 1130 300 1530 800 1290S1500 1330 1900 1130', '#a9d8ff', 96); s += g(`translate(${-pan} ${pan * .5}) rotate(-14 540 960)`, m);
  s += R(0, 0, 1080, 520, 0, '#e6f0fb') + `<linearGradient id="fd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e6f0fb"/><stop offset="1" stop-color="#e6f0fb" stop-opacity="0"/></linearGradient>` + R(0, 519, 1080, 130, 0, 'url(#fd)');
  const dr = P(t, Q.domain - .1, .4), y = mix(-300, 1300, dr ** 2), sq = 1 - .12 * Math.sin(Math.PI * P(t, Q.domain + .3, .25)), w = P(t, Q.domain + .3, .9);
  if (w > 0 && w < 1) s += `<ellipse cx="540" cy="1300" rx="${60 + w * 380}" ry="${20 + w * 130}" fill="none" stroke="${B}" stroke-width="${18 * (1 - w)}"/>`;
  s += `<ellipse cx="540" cy="1304" rx="${120 * dr}" ry="${26 * dr}" fill="#0a163333"/>`;
  const dn = io(P(t, Q.bukan - .1, 1.15)), re = io(P(t, Q.kena, .55)), k = re > 0 ? re : 1 - dn, bad = dn > .55 && re <= 0, c = re >= .98 ? OK : bad ? RED : B;
  const pin = D('M0 0C-60 -110 -232 -214 -232 -388A232 232 0 0 1 232 -388C232 -214 60 -110 0 0Z', c, `stroke="${W}" stroke-width="14"`) + C(0, -388, 172, W);
  s += `<g transform="translate(540 ${y}) scale(${(1.12 / sq).toFixed(3)} ${(1.12 * sq).toFixed(3)})">` + pin + (t > Q.bukan - .3 ? C(0, -388, 142, 'none', `stroke="${GL}" stroke-width="26"`) + (k > .01 ? `<circle cy="-388" r="142" fill="none" stroke="${c}" stroke-width="26" stroke-linecap="round" pathLength="1" stroke-dasharray="${k.toFixed(3)} 2" transform="rotate(-90 0 -388)"/>` : '') : '') + g(at(0, -388, t > Q.bukan - .3 ? 1.5 : 2), globe(K, 9)) + '</g>';
  s += pop(t, Q.alamat - .05, 540, 1455, R(-360, -74, 720, 148, 74, W, `stroke="${B}" stroke-width="8"`) + T('bisnesanda', 0, 28, 88, 900, B));
  if (re > .9) s += pop(t, Q.baharu + .15, 760, 700, C(0, 0, 92, W) + check(78, OK, P(t, Q.baharu + .25, .25)));
  return s + chip(t, S.b + .35, 'Domain', B, W, 340) + lines(t, 430, 120, K, [['Alamat bisnes', Q.alamat - .3, Q.bukan - .15], ['Ada tempohnya', Q.bukan - .02, Q.kena - .12], ['Kena perbaharui', Q.kena, 99]]);
}
// ---- C: lampu isyarat. Hijau masih boleh, kuning bayar lebih ----
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, N) + stars(t, .6); const en = out(P(t, S.c + .3, .5)), X = 250, Y = 1060, st = t < Q.biasa - .1 ? 0 : t < Q.lepas - .1 ? 1 : 2;
  s += g(at(X, Y + (1 - en) * 900), R(-24, 440, 48, 700, 0, '#24407c') + R(-160, -470, 320, 930, 70, '#0f2a63', 'stroke="#3158a8" stroke-width="10"') + [[-305, RED, 3], [-5, AM, 2], [295, '#2ee67f', 1]].map(([y, c, n]) => { const on = st == n; return (on ? C(0, y, 176 + Math.sin(t * 8) * 6, c, 'opacity=".22"') : '') + C(0, y, 122, on ? c : mixc(c, '#0f2a63', .78)) + (on ? C(-36, y - 40, 26, '#ffffff66') : ''); }).join(''));
  const card = (y, a, c, h, b, ic) => { const k = back(P(t, a, .42), 1.2); return k > 0 ? g(at(735 + (1 - k) * 260, y), D('M-318 0L-270 -34V34Z', W) + R(-280, -138, 580, 276, 40, W) + T(h, 10, -26, 70, 800, G) + T(b, 10, 68, 94, 900, c) + ic, cl(k * 2)) : ''; };
  s += card(Y + 295, Q.tempoh - .1, OK, 'Masih boleh', 'perbaharui', '') + card(Y - 5, Q.lepas, '#c97800', 'Nak dapat balik', 'bayar lebih', '');
  // tarikh tamat pada kalendar, sebelum kad pertama
  const kl = back(P(t, Q.terlepas - .1, .42), 1.2) * (1 - io(P(t, Q.lepas - .35, .3))); if (kl > .01) s += g(at(735, 960, kl * .92), R(-200, -190, 400, 390, 40, W) + D('M-200 -96V-150A40 40 0 0 1 -160 -190H160A40 40 0 0 1 200 -150V-96Z', B) + [-100, 100].map(x => R(x - 11, -222, 22, 66, 11, CY)).join('') + C(0, 50, 104, RED) + cross(40, 24).replace('<path', '<path transform="translate(0 50)"'));
  // syiling bertambah pada "bayar lebih"
  for (let i = 0; i < 5; i++) { const k = P(t, Q.bayar - .1 + i * .08, .35); if (k > 0) s += g(at(560 + i * 88, mix(560, 832, k * k) - (k >= 1 ? 0 : 0), 1), C(0, 0, 46, AM, 'stroke="#fff" stroke-width="7"') + T('RM', 0, 13, 36, 900, K)); }
  return s + chip(t, S.c + .35, 'Selepas tamat', W, N, 520) + lines(t, 430, 116, W, [['Terlepas tarikh?', Q.terlepas - .2, Q.biasa - .1], ['Masih ada masa', Q.biasa + .05, Q.lepas - .15], ['Kena bayar lebih', Q.lepas, 99]]);
}
// ---- D: domain dilepaskan, orang lain mendaftar nama itu ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, '#a3142a') + C(540, 900, 640, '#b81b33') + C(540, 900, 430, '#c9243d'); const lp = io(P(t, Q.lepaskan - .05, .8)), tk = io(P(t, Q.daftar - .15, .5)), sw = Math.sin(t * 2.4) * 4 * lp;
  // tali yang memegang papan nama putus
  const cut = P(t, Q.lepaskan - .05, .35), en = back(P(t, S.d + .35, .45), 1.1);
  if (cut < 1) s += g('', [330, 750].map(x => L(`M${x} 1060V1330`, W, 12)).join('') + R(290, 1320, 500, 26, 13, W), (1 - cut) * cl(en));
  const bx = mix(540, 540, tk), by = mix(mix(1000, 850, lp), 1010, tk);
  if (lp > 0) s += pop(t, Q.lepaskan + .1, 540, by - 218 + tk * 0, '', 0, 1) + g('', [[-150, CY], [0, W], [150, CY]].map(([x, c]) => L(`M${bx + x * .7} ${by - 70}L${bx + x} ${by - 200}`, W, 6) + `<ellipse cx="${bx + x}" cy="${by - 262}" rx="58" ry="70" fill="${c}"/>`).join(''), lp * (1 - tk));
  const own = P(t, Q.daftar + .2, .15);
  s += g(at(bx, by, en * (1.12 + .1 * Math.sin(Math.PI * P(t, Q.daftar + .15, .4))), sw * (1 - tk)), own < 1 ? papan('BISNES ANDA', N) : papan('SUDAH DIAMBIL', W, RED).replace('font-size="84"', 'font-size="76"'));
  [2, 5, 3].forEach((p, i) => { const e = back(P(t, Q.sesiapa - .1 + i * .13, .4)), win = i == 1, X = 220 + i * 320, jump = Math.abs(Math.sin(t * 7 + i)) * 24 * (tk < 1 ? 1 : win ? 1 : 0), Yy = 1450; if (e <= 0) return;
    const cx = win ? mix(X, 540, tk) : X, o = win ? 1 : 1 - .55 * tk, sc = win ? 1 + .3 * tk : 1 - .12 * tk, ox = win ? 0 : 0;
    s += g(at(cx + ox, Yy - jump + (1 - e) * 260, sc), C(0, 0, 134, W) + av(p, 122, BL, tk >= 1 && !win ? 3 : 0), o); });
  return s + chip(t, S.d + .35, 'Kalau dibiarkan', W, RED, 540) + lines(t, 430, 104, W, [['Masih dibiarkan?', Q.biar - .4, Q.domain2 - .1], ['Domain dilepaskan', Q.domain2 + .02, Q.sesiapa - .15], ['Sesiapa boleh ambil', Q.sesiapa, 99]]);
}
// ---- E: PulseOps. Kalendar diselak 30, 14, 7 ----
function E(t) {
  const a = S.e + .2; let s = R(0, 0, 1080, 1920, 0, '#eef5ff') + C(540, 440, 300, W);
  s += g(at(540, 440, .48), logo(t, { pulse: a, p: a + .06, arc: a + .12, ring: a + .1, n1: Q.pulse, n2: Q.ops, tag: Q.ingat })) + up(t, Q.ingat - .05, T('Ingatkan awal', 540, 880, 124, 900, K));
  const N3 = [['30', Q.t30], ['14', Q.t14], ['7', Q.t7]], en = back(P(t, S.e + .5, .5), 1.1); let cur = -1; N3.forEach(([, q], i) => { if (t >= q - .12) cur = i; });
  const page = (n, c) => R(-300, -170, 600, 420, 0, W) + (n ? T(n, 0, 130, 330, 900, c) + T('hari lagi', 0, 215, 72, 800, G) : g(at(0, 40, 1.7), globe(GR, 9)));
  let cal = R(-300, -232, 600, 500, 44, '#0b63f624') + `<clipPath id="cp"><rect x="-300" y="-250" width="600" height="500" rx="44"/></clipPath><g clip-path="url(#cp)">`; const col = i => i == 2 ? RED : i == 1 ? '#c97800' : B;
  if (cur < 0) cal += page(null); else { const k = P(t, N3[cur][1] - .12, .28); cal += page(N3[cur][0], col(cur)); if (k < 1) cal += `<g transform="translate(0 -170) scale(1 ${(1 - io(k)).toFixed(3)}) translate(0 170)">${cur ? page(N3[cur - 1][0], col(cur - 1)) : page(null)}${R(-300, -170, 600, 420, 0, '#0a1633', `opacity="${.25 * k}"`)}</g>`; }
  cal += R(-300, -250, 600, 92, 0, K) + '</g>' + [-180, 180].map(x => R(x - 13, -292, 26, 84, 13, B)).join('');
  s += g(at(540, 1235 + (1 - en) * 800), cal, cl(en * 3));
  if (cur >= 0) { const q = N3[cur][1], w = P(t, q, .7); if (w < 1) s += C(850, 1010, 84 + w * 90, 'none', `stroke="${CY}" stroke-width="${14 * (1 - w)}"`); s += g(at(850, 1010, back(P(t, Q.t30 - .1, .4)) * (1 + .16 * Math.sin(Math.PI * P(t, q - .05, .4))), Math.sin(t * 30) * 17 * (1 - P(t, q, .8))), C(0, 0, 88, B, 'stroke="#fff" stroke-width="10"') + g('scale(1.05)', bellI(W))); }
  N3.forEach(([n], i) => { const on = i <= cur; s += g(at(540 + (i - 1) * 170, 1580, en), R(-68, -44, 136, 88, 44, on ? col(i) : '#d3deee') + T(n, 0, 21, 60, 900, W)); });
  return s;
}
// ---- F: seruan tindakan. Kedai kembali dengan papan nama ----
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.f + .2, u = 'pulseops.asia', d = 1, n = Math.round(u.length * P(t, Q.url, d));
  s += C(540, 400, 280, '#f1f7ff') + g(at(540, 400, .45), logo(t, { pulse: a, p: a + .1, arc: a + .15, ring: a + .1, n1: a + .3, n2: a + .5, tag: a + .6 }));
  s += up(t, Q.jaga - .05, T('Jaga nama bisnes', 540, 800, 116, 900, K));
  s += up(t, Q.jaga - .1, R(90, 850, 900, 446, 48, '#d5e8ff')) + R(90, 1284, 900, 12, 6, '#9cc3f2') + g(at(540, 1290, back(P(t, Q.jaga + .1, .45)) * .72), kedai(0)); const k = P(t, Q.nama2 - .1, .4);
  if (k > 0) s += g(at(540, mix(700, 930, k * k), .74), papan('BISNES ANDA', N), cl(k * 4)) + pop(t, Q.nama2 + .35, 800, 900, check(50, OK, P(t, Q.nama2 + .45, .25)));
  const hit = P(t, Q.asia + .3, .45), sc = 1 + .05 * Math.sin(Math.PI * hit); s += ecg(t, 1660, 56, 420, '#8fd9ff', 9);
  s += pop(t, Q.layari - .1, 540, 1450, g(`scale(${sc})`, R(-460, -92, 920, 184, 92, B) + g(at(-362, 0, .8), globe(W, 9)) + `<text x="-290" y="38" font-size="110" font-weight="900" fill="#fff" letter-spacing="-1">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`));
  if (hit > 0 && hit < 1) s += R(80 - hit * 50, 1358 - hit * 50, 920 + hit * 100, 184 + hit * 100, 92 + hit * 50, 'none', `stroke="${CY}" stroke-width="${12 * (1 - hit)}" opacity="${1 - hit}"`);
  return s;
}
function frame(t) {
  mid = 0; const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F]]; let f = A, pv = null, k = 0;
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
