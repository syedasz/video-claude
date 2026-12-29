// PulseOps: Disk Server Penuh, Apa Jadi? Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 33.5;
// Mula peralihan nadi (garis nadi melintas, kemudian skrin terbelah)
const S = { b: 3.15, c: 8.15, d: 11.75, e: 16.8, f: 21.35, g: 27.5 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { penuh: .85, web: 1.62, down: 2.45,
  bila: 3.64, ruang: 4.3, db: 4.82, simpan: 5.77, pesan: 6.76, gagal1: 7.6,
  upload: 8.67, gagal2: 9.46, backup: 10.34, gagal3: 11.22,
  siapa: 12.22, makan: 12.7, selalu: 13.79, log: 14.4, lama: 15.4, cache: 16.0,
  masalah: 17.25, penuh2: 18.5, kita: 20.42, perasan: 20.8,
  pulse: 21.84, ops: 22.16, pantau: 22.44, disk: 22.85, cpu: 23.35, memori: 24.16, nampak: 25.38, sempat: 26.46, tindak: 26.88,
  bila2: 28.03, semak: 29.22, layari: 30.32, url: 30.82, asia: 31.62 };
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
// ---- fail = blok berwarna, disk = balang. Balang 600x720, dasar di y 0 ----
const docI = c => R(-26, -34, 52, 68, 8, W) + [-14, 0, 14].map((y, i) => R(-15, y - 3, i == 2 ? 18 : 30, 6, 3, c)).join('');
const boxI = c => D('M-34 -14L0 -30L34 -14V22L0 38L-34 22Z', W) + L('M-34 -14L0 2L34 -14M0 2V36', c, 6);
const boltI = c => D('M8 -38L-24 6H-3L-8 38L24 -8H3Z', W);
const imgI = c => R(-36, -28, 72, 56, 9, W) + C(-15, -9, 8, c) + D('M-28 20L-6 -4L8 10L16 2L29 20Z', c);
const IK = [docI, boxI, boltI, imgI], WN = [B, '#3a86ff', '#0a8fd0', N2];
const blok = (i, r = 0) => { const c = mixc(WN[i % 4], RED, r); return R(-52, -52, 104, 104, 20, c) + g('scale(.92)', IK[(i * 3 + (i / 5 | 0)) % 4](c)); };
// n = bilangan blok (30 = penuh), r = merah, t0 = masa mula blok terakhir jatuh
const balang = (n, r, tint = '#ffffffb0') => { let s = R(-300, -720, 600, 720, 56, tint); const k = Math.floor(n);
  for (let i = 0; i < Math.min(30, k + 1); i++) { const c = i % 5, w = i / 5 | 0, f = i < k ? 1 : n - k; if (f <= 0) continue; const y = -66 - w * 112; s += g(at((c - 2) * 112, mix(-900, y, f * f), 1), blok(i, r), Math.min(1, f * 4)); }
  return s + R(-300, -720, 600, 720, 56, 'none', `stroke="${mixc(K, RED, r)}" stroke-width="16"`) + R(-264, -640, 18, 380, 9, '#ffffff70'); };
const silang = r => C(0, 0, r, RED, `stroke="#fff" stroke-width="${r * .15}"`) + cross(r * .36, r * .22);
// ---- A: hook. Balang disk penuh melimpah, website mati ----
function A(t) {
  const n = mix(21, 30, P(t, 0, Q.penuh)), r = P(t, Q.penuh - .05, .2), q = P(t, Q.web - .15, .16), sh = Math.sin(t * 60) * 12 * (1 - P(t, Q.penuh, .5)) * (r > 0);
  let s = R(0, 0, 1080, 1920, 0, '#d9eaff') + C(540, 1100, out(P(t, Q.penuh - .05, .5)) * 1500, '#ffd9dd') + C(540, 1100, 520, r > .5 ? '#ffc2c8' : '#c4deff');
  s += g(`translate(0 ${-out(q) * 60})`, T('Disk server', 540, 300, 140, 900, K) + g(at(540, 438, 1 + .16 * Math.sin(Math.PI * P(t, Q.penuh - .1, .4))), R(-270, -84, 540, 158, 28, RED) + T('PENUH!', 0, 36, 122, 900, W)), 1 - q);
  if (q > 0) s += up(t, Q.web - .1, T('Website pun', 540, 300, 128, 900, K) + T('boleh down', 540, 432, 128, 900, RED));
  s += `<ellipse cx="540" cy="1512" rx="400" ry="30" fill="#0a163322"/>` + g(at(540 + sh, 1505, 1.08), balang(n, r * .85));
  // blok yang melimpah
  for (let i = 0; i < 12; i++) { const u = P(t, Q.penuh + (i % 4) * .07 + (i / 4 | 0) * .28, 1.25); if (u <= 0 || u >= 1) continue; const d = i % 2 ? 1 : -1, v = 300 + rnd(i) * 330; s += g(at(540 + d * u * v, 760 - 330 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (.55 + rnd(i + 5) * .5) + u * u * 1250, .92, d * u * 300), blok(i, .85)); }
  const e = back(P(t, Q.web - .05, .45), 1.1), d = P(t, Q.down - .05, .12), dz = Math.sin(t * 70) * 12 * (1 - P(t, Q.down, .4)) * d;
  if (e > 0) s += g(at(540 + dz, 1180 + (1 - e) * 900, 1.06, -3 * out(P(t, Q.down, .3))), site(d, t) + (d > 0 ? g(at(0, 0, back(P(t, Q.down - .03, .35))), silang(130)) : ''));
  return s;
}
// ---- B: database penuh, pesanan melantun keluar ----
function BB(t) {
  let s = R(0, 0, 1080, 1920, 0, N) + stars(t, .6) + C(540, 960, 470, N2); const en = back(P(t, S.b + .3, .5), 1.1), hits = [Q.db + .35, Q.simpan + .15, Q.pesan - .05];
  const hit = hits.reduce((a, q) => a + (t > q && t < q + .35 ? Math.sin((t - q) * 60) * 10 * (1 - (t - q) / .35) : 0), 0);
  // silinder database, tiga lapisan sudah penuh
  let db = ''; [230, 0, -230].forEach((y, i) => { const f = out(P(t, S.b + .5 + i * .16, .4)), c = mixc(B, RED, P(t, Q.ruang - .1, .3)); db += D(`M-270 ${y - 90}V${y + 90}A270 74 0 0 0 270 ${y + 90}V${y - 90}Z`, '#1c3a7d') + (f > 0 ? D(`M-270 ${y + 90 - 180 * f}V${y + 90}A270 74 0 0 0 270 ${y + 90}V${y + 90 - 180 * f}Z`, c) : '') + `<ellipse cy="${y - 90}" rx="270" ry="74" fill="${f > .9 ? mixc(c, '#ffffff', .22) : '#28509e'}" stroke="${N}" stroke-width="8"/>` + C(-196, y + 34, 15, f > .9 ? W : '#28509e') + C(-146, y + 48, 15, f > .9 ? '#ffffff80' : '#28509e'); });
  s += g(at(540 + hit, 960 + (1 - en) * 900, 1), db);
  if (t > Q.ruang - .1) s += g(at(540 + hit, 985, back(P(t, Q.ruang - .05, .4)), -6), R(-236, -80, 472, 160, 26, W, `stroke="${RED}" stroke-width="14"`) + T('PENUH', 0, 46, 132, 900, RED));
  const resit = bad => D('M-84 -112H84V104L56 84L28 104L0 84L-28 104L-56 84L-84 104Z', W) + g(at(0, -44, .82), goodsBag(bad ? RED : B)) + [22, 50].map((y, i) => R(-52, y, i ? 60 : 104, 13, 6, GR)).join('');
  hits.forEach((q, i) => { const a = P(t, q - .5, .5), b = P(t, q, .75), x0 = i % 2 ? 1250 : -170, xh = i % 2 ? 860 : 220, xf = 220 + [0, 2, 1][i] * 320; if (a <= 0) return;
    const x = b > 0 ? mix(xh, xf, out(b)) : mix(x0, xh, a * a), y = b > 0 ? mix(860, 1530, b * b) - Math.sin(Math.PI * b) * 160 : mix(640, 860, a);
    s += g(at(x, y, 1, (i % 2 ? -1 : 1) * (b > 0 ? 360 * out(b) + [-8, 7, -4][i] : -14)), resit(b > 0) + (b >= 1 ? g(at(74, -96, back(P(t, q + .75, .3))), silang(44)) : '')); });
  return s + chip(t, S.b + .3, 'Database', W, N, 390) + lines(t, 430, 114, W, [['Tak ada ruang', Q.bila - .05, Q.db - .15], ['Data tak disimpan', Q.db, Q.pesan - .15], ['Pesanan boleh gagal', Q.pesan, 99]]).replace(/font-size="114"([^>]*)>Pesanan/, 'font-size="100"$1>Pesanan');
}
const goodsBag = c => D('M-56 -24H56L46 70H-46Z', c) + L('M-26 -24V-42A26 26 0 0 1 26 -42V-24', c, 11);
// ---- C: upload dan backup tersekat ----
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, B) + C(120, 1650, 420, '#ffffff10') + C(980, 560, 360, '#ffffff10');
  const kad = (y, q0, q1, n, ic, ax, stop) => { const e = back(P(t, q0, .45), 1.1), x = P(t, q1, .12), p = x > 0 ? stop : stop * io(P(t, q0 + .15, q1 - q0 - .15)), sh = Math.sin(t * 65) * 13 * (1 - P(t, q1, .45)) * (x > 0); if (e <= 0) return '';
    return g(at(540 + sh + (1 - e) * ax, y), R(-450, -198, 900, 420, 48, '#03102e33') + R(-450, -210, 900, 420, 48, W) + R(-402, -160, 190, 190, 36, mixc(B, RED, x)) + g(at(-307, -65, 1.75), ic(mixc(B, RED, x))) + TL(n, -170, -84, 80, 900, K) + TL(x > 0 ? 'Gagal' : 'Memuat naik...', -170, 6, 62, 700, x > 0 ? RED : G).replace('Memuat naik...', n == 'Backup' ? 'Menyimpan...' : 'Memuat naik...') + R(-402, 88, 804, 58, 29, GL) + R(-402, 88, 804 * p, 58, 29, mixc(B, RED, x)) + (x > 0 ? g(at(424, -196, back(P(t, q1, .35))), silang(58)) : '')); };
  s += kad(800, S.c + .3, Q.gagal2 - .05, 'Upload gambar', imgI, -1100, .74) + kad(1290, S.c + 1.0, Q.gagal3 - .05, 'Backup', boxI, 1100, .52);
  return s + chip(t, S.c + .3, 'Kesannya', W, B, 400) + lines(t, 430, 118, W, [['Upload gagal', Q.upload - .05, Q.backup - .15], ['Backup pun sama', Q.backup, 99]]);
}
// ---- D: tiga raksasa yang memakan ruang disk ----
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, W) + C(540, 830, 330, '#eef5ff'); const M = [[Q.log, 'Fail log', docI, B], [Q.lama - .3, 'Backup lama', boxI, '#7a4dff'], [Q.cache, 'Cache', boltI, '#e08a00']], cx = 540, cy = 830, RR = 240, en = back(P(t, S.d + .3, .45), 1.1);
  const potong = (a0, a1, f) => { const p = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; return D(`M${p(a0, 78)}L${p(a0, RR)}A${RR} ${RR} 0 0 1 ${p(a1, RR)}L${p(a1, 78)}A78 78 0 0 0 ${p(a0, 78)}Z`, f, `stroke="#fff" stroke-width="12" stroke-linejoin="round"`); };
  const Hq = Math.PI / 2, ang = [[Hq, 2 * Hq], [3 * Hq, 4 * Hq], [0, Hq]], X = [205, 540, 875], my = 1330; let last = 0; M.forEach(([q]) => { last += P(t, q + .3, .2); });
  s += g(at(cx, cy, en), potong(2 * Hq, 3 * Hq, last > 2.5 ? RED : CY) + C(0, 0, 62, last > 2.5 ? RED : N) + C(0, 0, 20, W));
  M.forEach(([q, n, ic, c], i) => { const e = back(P(t, Q.makan - .2 + i * .12, .4)), fly = io(P(t, q - .15, .45)), eat = t > q + .2 && t < q + .95 ? Math.abs(Math.sin((t - q) * 17)) : 0, open = Math.max(eat, P(t, q - .3, .2) * (1 - P(t, q + .22, .1))), big = 1 + .16 * out(P(t, q + .3, .4)), jig = Math.sin(t * 6 + i * 2) * 8;
    if (e > 0) s += g(at(X[i], my + jig, e * big), [-62, 0, 62].map(x => R(x - 17, 70, 34, 46, 14, mixc(c, K, .25))).join('') + L(`M-50 -84Q-62 -118 -${84 + open * 10} -122M20 -90V-128`, mixc(c, K, .25), 12) + C(-84 - open * 10, -122, 13, c) + C(20, -132, 13, c) + R(-122, -92, 244, 184, 78, c) + R(-122, 30, 244, 62, 31, mixc(c, K, .12)) + C(0, -34, 45, W) + C((540 - X[i]) * .035, -46, 21, K) + C((540 - X[i]) * .035 + 7, -53, 7, W) + R(-52 - open * 8, 34 - open * 12, 104 + open * 16, 12 + open * 42, 6 + open * 20, K) + (open > .25 ? [-30, 0, 30].map(x => D(`M${x - 13} ${34 - open * 12}H${x + 13}L${x} ${34 - open * 12 + 18}Z`, W)).join('') : '') + g(at(104, -92, .74), C(0, 0, 58, K, 'stroke="#fff" stroke-width="8"') + ic(K)));
    s += up(t, q - .05, T(n, X[i], 1552, n.length > 9 ? 58 : 66, 900, c), 30);
    if (fly < 1) { const [a, b] = ang[i], mid2 = (a + b) / 2, ox = Math.cos(mid2) * 0; s += g(at(mix(cx, X[i] - Math.cos(mid2) * 60, fly) + ox, mix(cy, my - Math.sin(mid2) * 60, fly), en * mix(1, .38, fly), 0), potong(a, b, [B, '#3a86ff', '#5aa9ff'][i])); } });
  return s + chip(t, S.d + .3, 'Disk server', N, W, 440) + lines(t, 430, 100, K, [['Siapa makan ruang?', Q.siapa, Q.selalu - .1], ['Selalunya tiga ini', Q.selalu, 99]]);
}
// ---- E: disk penuh setitik demi setitik, pemilik tidur ----
function E(t) {
  const lv = mix(.3, .97, P(t, S.e + .4, S.f - S.e - .3)), c = lv < .62 ? mixc(B, '#ff9f0a', cl((lv - .6) / .02)) : mixc('#ff9f0a', RED, cl((lv - .8) / .08)); let s = R(0, 0, 1080, 1920, 0, '#e4f0ff') + C(370, 1130, 420, '#d3e6ff');
  const X = 360, top = 830, bot = 1500, en = back(P(t, S.e + .3, .45), 1.1); let k = '';
  const yl = bot - (bot - top) * lv; let wv = `M${-240} ${bot}V${yl}`; for (let x = -240; x <= 240; x += 12) wv += `L${x} ${(yl + Math.sin(x / 46 + t * 5) * 9).toFixed(1)}`; wv += `V${bot}Z`;
  k += `<clipPath id="tk"><rect x="-240" y="${top}" width="480" height="${bot - top}" rx="52"/></clipPath>` + R(-240, top, 480, bot - top, 52, W) + `<g clip-path="url(#tk)">${D(wv, c)}${[0, 1, 2, 3, 4].map(i => { const u = (t * .5 + i * .23) % 1; return C(-170 + i * 86, bot - u * (bot - yl), 9 + i % 3 * 4, '#ffffff50'); }).join('')}</g>` + R(-240, top, 480, bot - top, 52, 'none', `stroke="${K}" stroke-width="16"`) + T('DISK', 0, bot - 56, 104, 900, W);
  // paip dan titisan
  k += D('M-250 640H-10A70 70 0 0 1 60 710V738H-30V726A16 16 0 0 0 -46 710H-250Z', '#8fa3c4') + R(-150, 588, 90, 56, 14, B) + R(-190, 564, 170, 34, 17, B) + R(-42, 730, 114, 26, 10, '#6d83a8');
  for (let i = 0; i < 9; i++) { const u = P(t, S.e + .55 + i * .5, .34); if (u > 0 && u < 1) k += D('M0 -34C16 -8 22 2 22 14A22 22 0 0 1 -22 14C-22 2 -16 -8 0 -34Z', c, `transform="translate(15 ${mix(780, yl - 10, u * u)})"`); }
  s += g(`translate(${X} ${(1 - en) * 900})`, k);
  const tw = P(t, Q.kita - .1, .15), pk = back(P(t, S.e + .55, .45)); s += g(at(835, 1300, pk), C(0, 0, 168, W) + av(1, 154, '#cfe2ff', tw > .5 ? 1 : 0));
  if (tw > .5) s += [0, 1, 2].map(i => { const u = (t * .8 + i / 3) % 1; return g(at(910 + u * 70, 1130 - u * 130, .6 + u * .6), T('Z', 0, 0, 78, 900, B), Math.sin(Math.PI * u)); }).join('');
  // jam berpusing laju: masa berlalu
  s += g(at(835, 860, back(P(t, S.e + .45, .45))), C(0, 0, 128, W, `stroke="${K}" stroke-width="14"`) + [0, 1, 2, 3].map(i => `<g transform="rotate(${i * 90})">${R(-5, -106, 10, 24, 5, GR)}</g>`).join('') + `<g transform="rotate(${t * 70})">${R(-8, -64, 16, 72, 8, K)}</g><g transform="rotate(${t * 840})">${R(-5, -92, 10, 102, 5, B)}</g>` + C(0, 0, 13, K));
  return s + lines(t, 330, 126, K, [['Masalahnya...', S.e + .4, Q.penuh2 - .3], ['Sikit demi sikit', Q.penuh2 - .1, Q.kita - .12], ['Kita tak perasan', Q.kita, 99]]);
}
// ---- F: PulseOps pantau disk, CPU dan memori ----
function F(t) {
  const a = S.f + .2; let s = R(0, 0, 1080, 1920, 0, '#eef5ff') + C(540, 420, 292, W); s += g(at(540, 420, .47), logo(t, { pulse: a, p: a + .06, arc: a + .12, ring: a + .1, n1: Q.pulse, n2: Q.ops, tag: Q.pantau }));
  s += lines(t, 850, 106, K, [['Pantau server', Q.pantau - .05, Q.nampak - .15], ['Nampak lebih awal', Q.nampak, Q.sempat - .12], ['Sempat bertindak', Q.sempat, 99]]);
  const cl2 = io(P(t, Q.tindak - .1, .6)), nm = P(t, Q.nampak, .25);
  const cpuI = c => R(-34, -34, 68, 68, 10, W) + R(-17, -17, 34, 34, 5, c) + [-20, 0, 20].map(v => R(v - 4, -50, 8, 100, 3, W) + R(-50, v - 4, 100, 8, 3, W)).join(''), dskI = c => [26, 0, -26].map(y => D(`M-44 ${y - 12}V${y + 8}A44 15 0 0 0 44 ${y + 8}V${y - 12}Z`, W, `stroke="${c}" stroke-width="5"`) + `<ellipse cy="${y - 12}" rx="44" ry="15" fill="${W}" stroke="${c}" stroke-width="5"/>`).join(''), ramI = c => R(-56, -30, 112, 52, 8, W) + [-36, -12, 12, 36].map(v => R(v - 8, -18, 16, 26, 3, c)).join('') + [-40, -20, 0, 20, 40].map(v => R(v - 6, 22, 12, 14, 2, W)).join('');
  [['Disk', Q.disk, dskI, mix(.84, .38, cl2)], ['CPU', Q.cpu, cpuI, .42 + .08 * Math.sin(t * 4)], ['Memori', Q.memori, ramI, .56 + .04 * Math.sin(t * 2.6 + 1)]].forEach(([n, q, ic, v], i) => { const e = back(P(t, S.f + .45 + i * .1, .42), 1.1), on = P(t, q - .05, .15), y = 1020 + i * 205, f = out(P(t, q, .7)) * v, h = Math.sin(Math.PI * P(t, q - .05, .4)), dk = i == 0;
    const c = dk ? (cl2 > .6 ? OK : '#e88a00') : B, hi = dk ? nm : 0; if (e <= 0) return;
    s += g(at(540, y + (1 - e) * 700, 1 + h * .05 + hi * .03), R(-450, -82, 900, 180, 44, '#0b63f61c') + R(-450, -90, 900, 180, 44, W, hi > 0 ? `stroke="${c}" stroke-width="${10 * hi}"` : '') + C(-360, 0, 62, on > 0 ? c : '#cdd8ea') + g(at(-360, 0, .78), ic(on > 0 ? c : '#cdd8ea')) + TL(n, -268, -14, 72, 900, on > 0 ? K : '#9fb0ca') + R(-268, 20, 560, 38, 19, GL) + (f > 0 ? R(-268, 20, 560 * f, 38, 19, c) : ''));
    if (dk && nm > 0) s += g(at(908, y, back(P(t, Q.nampak + .05, .4)) * 1.03), cl2 < .6 ? C(0, 0, 62, '#fff1d6') + D('M-46 0Q0 -44 46 0Q0 44 -46 0Z', '#e88a00') + C(0, 0, 18, W) + C(0, 0, 9, K) : check(62, OK, P(t, Q.tindak + .3, .25))); });
  // penyapu membersihkan fail lama
  if (cl2 > 0) for (let i = 0; i < 6; i++) { const u = P(t, Q.tindak - .05 + i * .06, .65); if (u > 0 && u < 1) s += g(at(mix(700, 760 + i * 60, u), 1030 - Math.sin(Math.PI * u) * 200 + u * 120, .5 * (1 - u * .6), u * 260), blok(i, 0), 1 - u); }
  return s;
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.g + .2, u = 'pulseops.asia', d = 1, n = Math.round(u.length * P(t, Q.url, d));
  s += C(540, 390, 272, '#f1f7ff') + g(at(540, 390, .44), logo(t, { pulse: a, p: a + .1, arc: a + .15, ring: a + .1, n1: a + .3, n2: a + .5, tag: a + .6 }));
  s += up(t, Q.bila2 - .05, T('Bila kali terakhir', 540, 780, 108, 900, K)) + up(t, Q.semak - .1, T('semak disk server?', 540, 892, 104, 900, B));
  // balang sihat dengan kanta pembesar
  const e = back(P(t, Q.bila2 + .25, .45)); s += up(t, Q.bila2 + .1, R(90, 940, 900, 370, 48, '#e4f0ff')) + (e > 0 ? g(at(540, 1290, .45 * e), balang(12, 0)) : '');
  const kx = 540 + Math.cos(t * 2.2) * 96, ky = 1170 + Math.sin(t * 2.2) * 56, ke = back(P(t, Q.semak, .4)); s += g(at(kx, ky, ke), L('M52 52L118 118', K, 26) + C(0, 0, 70, '#ffffff66', `stroke="${K}" stroke-width="18"`)) + pop(t, Q.semak + .8, 860, 1010, check(54, OK, P(t, Q.semak + .95, .25)));
  const hit = P(t, Q.asia + .3, .45), sc = 1 + .05 * Math.sin(Math.PI * hit); s += ecg(t, 1660, 56, 420, '#8fd9ff', 9);
  s += pop(t, Q.layari - .1, 540, 1450, g(`scale(${sc})`, R(-460, -92, 920, 184, 92, B) + g(at(-362, 0, .8), globe(W, 9)) + `<text x="-290" y="38" font-size="110" font-weight="900" fill="#fff" letter-spacing="-1">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`));
  if (hit > 0 && hit < 1) s += R(80 - hit * 50, 1358 - hit * 50, 920 + hit * 100, 184 + hit * 100, 92 + hit * 50, 'none', `stroke="${CY}" stroke-width="${12 * (1 - hit)}" opacity="${1 - hit}"`);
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
