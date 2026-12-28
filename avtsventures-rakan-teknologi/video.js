// AVTS Ventures: Rakan Teknologi. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo: assets/logo-paths.js (LG_)
const DUR = 39;
// Mula peralihan gelang (gelang logo membesar menutup skrin dalam 0.5s)
const S = { b: 4.25, c: 9.4, d: 15.6, e: 20.4, f: 25.6, g: 31.1 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { maju: .8, website: 2.0, sepuluh: 2.95, kenal: 4.8, A: 5.65, V: 5.82, T: 5.98, S: 6.2, ventures: 6.35, rakan: 7.2, bisnes: 8.5,
  web: 10.05, ecom: 10.85, cantik: 11.75, telefon: 12.2, seo: 13.0, checkout: 14.3, selamat: 15.0,
  mobile: 16.15, lms: 17.2, pelanggan: 18.25, pelajar: 18.95, pengajar: 19.7,
  cloud: 21.02, tambah: 21.8, migrasi: 23.2, simpan: 24.6, data: 25.1,
  idea: 26.55, design: 27.35, awan: 28.7, semua: 29.15, satu: 30.1, pasukan: 30.5,
  ada: 31.75, fikir: 32.5, layari: 33.25, url: 33.8, minta: 35.75, quot: 36.1 };
const K = '#262626', G = '#4d4d4d', W = '#fff', Y = '#ffc400', YD = '#e0a800', YL = '#fff1c2', BG = '#f4f1e8', GR = '#c9c6bd', GL = '#e7e4db', OK = '#1f9d55', RED = '#d3222a';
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
const PP = [['#e8b48c', '#2a1c16', 0, 'Aina'], ['#c98d63', '#17120f', 1, 'Farid'], ['#f3cba6', '#241a18', 2, 'Mei'], ['#9b6540', '#110d0b', 1, 'Kumar'], ['#dca47a', '#c98a00', 3, 'Siti'], ['#d99f74', '#1c1512', 1, 'Hakim']];
const av = (i, r, bg) => { const [sk, h, k] = PP[i % 6], id = `v${i % 6}${Math.round(r)}`; let c;
  if (k == 0) c = D('M-46 60V-10A46 48 0 0 1 46 -10V60Z', '#4d4d4d') + `<ellipse cy="-4" rx="29" ry="34" fill="${sk}"/>`;
  else if (k == 3) c = D('M-46 60V-10A46 48 0 0 1 46 -10V60Z', '#c98a00') + `<ellipse cy="-4" rx="29" ry="34" fill="${sk}"/>`;
  else c = (k == 2 ? D('M-42 44V-14A42 44 0 0 1 42 -14V44Z', h) : '') + R(-12, 20, 24, 30, 8, sk) + `<ellipse cy="-6" rx="31" ry="36" fill="${sk}"/>` + (k == 2 ? D('M-34 -8Q-30 -44 4 -42Q34 -40 34 -8Q14 -14 4 -30Q-8 -12 -34 -8Z', h) : D('M-35 -8Q-42 -54 2 -52Q44 -50 35 -8Q30 -26 18 -30Q-10 -24 -26 -30Q-33 -22 -35 -8Z', h));
  return `<g transform="scale(${r / 60})"><clipPath id="${id}"><circle r="60"/></clipPath><circle r="60" fill="${bg}"/><g clip-path="url(#${id})">${D('M-52 70Q-50 40 0 38Q50 40 52 70Z', k == 0 ? '#4d4d4d' : k == 3 ? '#c98a00' : ['', '#2b4a8f', '#c2385a', '#33333a', '', '#1d6b57'][i % 6])}${c}${C(-11, -4, 4, K)}${C(11, -4, 4, K)}${L('M-9 12Q0 20 9 12', K, 4)}</g></g>`; };
// ---- logo asal dalam vektor, pusat 0,0, jejari lebih kurang 614. o = masa mula setiap bahagian ----
const YP = d => `<path d="${d}" fill="${Y}" fill-rule="evenodd"/>`;
let mid = 0;
const logo = (t, o) => { const r = io(P(t, o.ring, .7)), a = io(P(t, o.arc, .55)), n = out(P(t, o.nama, .45)), m = ++mid; let s = '';
  if (r > 0) s += `<mask id="r${m}" maskUnits="userSpaceOnUse" x="-660" y="-660" width="1320" height="1320"><circle r="606" fill="none" stroke="#fff" stroke-width="60" pathLength="1" stroke-dasharray="${r >= 1 ? 'none' : r + ' 2'}" transform="rotate(-90)"/></mask><g mask="url(#r${m})">${YP(LG_.RING)}</g>`;
  if (a > 0) s += `<clipPath id="a${m}"><rect x="-560" y="${-66 - 470 * a}" width="620" height="${470 * a + 4}"/></clipPath><clipPath id="b${m}"><rect x="0" y="138" width="560" height="${430 * a + 4}"/></clipPath><g clip-path="url(#a${m})">${YP(LG_.ARC1)}</g><g clip-path="url(#b${m})">${YP(LG_.ARC2)}</g>`;
  ['A', 'V', 'T', 'S'].forEach((c, i) => { const k = back(P(t, o[c], .38), 1.4), cx = [-369, -105, 156, 391][i]; if (k > 0) s += `<g transform="translate(${cx} ${-34 + (1 - k) * 120}) scale(${Math.max(k, .001).toFixed(3)}) translate(${-cx} 34)">${YP(LG_[c])}</g>`; });
  if (n > 0) s += `<clipPath id="n${m}"><rect x="-500" y="110" width="${1000 * n}" height="100"/></clipPath><g clip-path="url(#n${m})"><path d="${LG_.NAMA}" fill="${G}" fill-rule="evenodd"/></g>`;
  return s; };
const FULL = { ring: -9, arc: -9, A: -9, V: -9, T: -9, S: -9, nama: -9 };
const chip = (t, a, s, bg, f, w) => pop(t, a, 540, 245, R(-w / 2, -56, w, 112, 56, bg) + T(s, 0, 22, 62, 800, f));
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .18); return i > 0 && o < 1 ? g(`translate(0 ${((1 - out(i)) * 60 - out(o) * 50).toFixed(1)})`, T(s, 540, y, z, 900, f), i * (1 - o)) : ''; }).join('');
// ---- ikon ----
const cloudP = 'M-250 130A120 120 0 0 1 -262 -108A185 185 0 0 1 82 -176A150 150 0 0 1 262 -92A112 112 0 0 1 250 130Z';
const bulb = f => D('M0 -92A70 70 0 0 1 42 34Q32 46 30 62H-30Q-32 46 -42 34A70 70 0 0 1 0 -92Z', f) + R(-28, 70, 56, 13, 6, G) + R(-20, 89, 40, 13, 6, G);
const lock = (k, f) => L(`M-26 -8V-34A26 26 0 0 1 26 -34V${k > .5 ? -8 : -26}`, f, 13) + R(-44, -8, 88, 70, 14, f) + C(0, 22, 9, W) + R(-4, 22, 8, 22, 4, W);
const cap = () => D('M0 -70L190 0L0 70L-190 0Z', K, `stroke="${Y}" stroke-width="8" stroke-linejoin="round"`) + D('M-104 42V100Q0 156 104 100V42L0 82Z', K, `stroke="${Y}" stroke-width="8" stroke-linejoin="round"`) + L('M0 0L140 34V120', Y, 9) + C(140, 130, 16, Y);
const goods = [c => D('M-46 -20H46L38 58H-38Z', c) + L('M-22 -20V-34A22 22 0 0 1 22 -34V-20', c, 9), c => R(-44, -34, 70, 88, 16, c) + L('M26 -12H40A16 16 0 0 1 40 28H26', c, 10), c => D('M-60 40V-26L-34 -34Q-14 2 24 8Q58 14 60 40Z', c) + R(-62, 42, 124, 14, 7, G)];
// ---- A: hook. Kedai membesar, tetapi laman web lama jatuh di hadapannya ----
const shop = t => { const f1 = back(P(t, .25, .4), 1.2), f2 = back(P(t, .6, .4), 1.2); let s = R(-420, 330, 840, 14, 7, GR);
  const win = y => [-200, 0, 200].map(x => R(x - 58, y, 116, 100, 10, '#ffe9a6') + R(x - 3, y, 6, 100, 0, G)).join('');
  if (f2 > 0) s += `<g transform="translate(0 ${-370 - (1 - f2) * 300})">` + R(-310, 0, 620, 190, 10, W) + R(-330, -26, 660, 34, 8, G) + win(45) + '</g>';
  if (f1 > 0) s += `<g transform="translate(0 ${-185 - (1 - f1) * 300})">` + R(-310, 0, 620, 190, 0, '#fbf8ef') + win(45) + '</g>';
  s += R(-310, 0, 620, 330, 0, W) + R(-310, 0, 620, 84, 0, K) + T('BISNES ANDA', 0, 60, 58, 900, Y) + R(-270, 180, 250, 150, 8, '#ffe9a6') + '<g transform="translate(-190 262)">' + goods[0](YD) + '</g>' + '<g transform="translate(-90 268)">' + goods[1](G) + '</g>' + R(60, 170, 190, 160, 8, G) + C(222, 256, 8, Y);
  for (let i = 0; i < 8; i++) s += D(`M${-340 + i * 85} 84H${-255 + i * 85}V138A42.5 42.5 0 0 1 ${-340 + i * 85} 138Z`, i % 2 ? W : Y);
  return s; };
const oldSite = t => { const F = 'font-family="Times New Roman, Liberation Serif, serif"', X = (s, x, y, z, f, e = '') => `<text x="${x}" y="${y}" font-size="${z}" ${F} fill="${f}" ${e}>${s}</text>`, bl = Math.floor(t * 3) % 2;
  let s = R(-430, -350, 860, 720, 0, '#8a8a8a', 'transform="translate(12 14)" opacity=".5"') + R(-430, -350, 860, 720, 0, '#c6c6c6', 'stroke="#f4f4f4" stroke-width="6"') + R(-418, -338, 836, 62, 0, '#0a246a') + X('Laman Web Kami', -400, -293, 42, W, 'font-weight="700"') + [0, 1, 2].map(i => R(250 + i * 56, -330, 46, 46, 0, '#c6c6c6', 'stroke="#6b6b6b" stroke-width="3"') + X(['_', '□', 'x'][i], 262 + i * 56, -294, 36, '#111', 'font-weight="700"')).join('') + R(-418, -264, 836, 622, 0, '#ffffcc');
  s += X('Selamat Datang!!!', 0, -180, 78, bl ? '#c00000' : '#0000c0', 'text-anchor="middle" font-weight="700"');
  for (let i = 0; i < 13; i++) s += D(`M${-388 + i * 60} -140H${-358 + i * 60}L${-382 + i * 60} -96H${-412 + i * 60}Z`, '#111');
  s += R(-390, -70, 340, 240, 0, W, 'stroke="#8a8a8a" stroke-width="4"') + D('M-370 -50H-310V-6H-370Z', '#dfe6f2', 'stroke="#8a8a8a" stroke-width="3"') + L('M-360 -40L-320 -16M-320 -40L-360 -16', RED, 7) + X('gambar.jpg', -300, -14, 40, '#111');
  ['Klik sini', 'Hubungi kami', 'Buku pelawat'].forEach((n, i) => { s += X(n, 0, -24 + i * 76, 54, '#0000ee', 'text-decoration="underline"'); });
  return s + R(-160, 214, 320, 84, 0, '#111') + X('000123', 0, 278, 72, '#39ff14', 'text-anchor="middle" letter-spacing="8"') + X('Jumlah pelawat', 0, 340, 40, '#111', 'text-anchor="middle"'); };
const TV = 960;
function A(t) {
  const d = P(t, Q.website - .1, .5), y = mix(-900, 1130, d < .7 ? (d / .7) ** 2 : 1 - .06 * Math.sin(Math.PI * (d - .7) / .3)), sh = Math.sin(t * 60) * 10 * (1 - P(t, Q.website + .25, .35)) * (d >= .7 ? 1 : 0), u = io(P(t, S.b, .6));
  let s = R(0, 0, 1080, 1920, 0, BG) + C(900, 620, 150, YL);
  const all = g(at(540, 1260, 1.12), shop(t)) + (d > 0 ? g(at(540 + sh, y, 1.06, -3 + Math.sin(t * 2) * .6), oldSite(t)) : '');
  s += g(`translate(540 ${mix(1130, TV - 130, u)}) rotate(${u * 200}) scale(${1 - u}) translate(-540 -1130)`, all);
  const on = P(t, Q.sepuluh - .05, .12);
  s += g(`translate(0 ${-io(P(t, S.b, .45)) * 620})`, T('Website masih macam', 540, 300, 92, 900, K) + g(at(540, 425, 1 + .12 * Math.sin(Math.PI * P(t, Q.sepuluh - .05, .4))), R(-385, -82, 770, 150, 24, on ? RED : K) + T('10 tahun lepas?', 0, 33, 106, 900, on ? W : Y)));
  if (u > 0) s += R(0, 0, 1080, 1920, 0, W, `opacity="${P(t, S.b + .35, .3)}"`);
  return s;
}
// ---- B: jenama ----
const mini = [() => R(-52, -40, 104, 80, 12, K) + R(-42, -18, 84, 48, 5, Y) + C(-38, -29, 5, Y) + C(-22, -29, 5, Y), () => R(-32, -54, 64, 108, 14, K) + R(-24, -40, 48, 74, 5, Y), () => g('scale(.3)', cap()), () => g('scale(.2)', D(cloudP, K))];
function B(t) {
  const m = io(P(t, Q.rakan - .3, .5)); let s = R(0, 0, 1080, 1920, 0, W);
  s += g(at(540, mix(TV - 130, 690, m), mix(.74, .62, m)), logo(t, { ring: S.b + .4, arc: S.b + .85, A: Q.A - .05, V: Q.V - .05, T: Q.T - .05, S: Q.S - .05, nama: Q.ventures }));
  s += up(t, Q.rakan - .05, T('Rakan teknologi', 540, 1250, 126, 900)) + g(at(540, 1390, back(P(t, Q.bisnes - .55, .4))), R(-420, -78, 840, 156, 78, Y) + T('untuk bisnes anda', 0, 30, 92, 900, K), P(t, Q.bisnes - .55, .08));
  mini.forEach((f, i) => { s += pop(t, Q.bisnes - .1 + i * .09, 540 + (i - 1.5) * 200, 1590, C(0, 0, 80, YL) + f()); });
  return s;
}
// ---- C: website dan e-commerce. Pelayar bertukar menjadi telefon, kemudian carian, kemudian checkout ----
function CC(t) {
  const m = io(P(t, Q.telefon - .35, .6)), w = mix(920, 600, m), h = mix(760, 1120, m), y0 = mix(660, 520, m), z = mix(24, 64, m); let s = R(0, 0, 1080, 1920, 0, Y);
  const en = out(P(t, Q.web - .45, .5)), X = 540 - w / 2, dy = (1 - en) * 1300, p = i => back(P(t, Q.web - .05 + i * .09, .4), 1.2);
  const a2 = io(P(t, Q.seo - .15, .35)), a3 = io(P(t, Q.checkout - .25, .35)), IW = w - mix(0, 44, m), IX = 540 - IW / 2, IY = y0 + mix(64, 60, m), IH = h - mix(64, 82, m);
  let web = R(IX, IY, IW, IH, 0, W);
  web += g(at(IX + IW / 2, IY + 50, 1), R(-IW / 2 + 28, -20, 150, 40, 10, K) + (m < .5 ? [0, 1, 2].map(i => R(IW / 2 - 330 + i * 105, -11, 80, 22, 11, GR)).join('') : [0, 1, 2].map(i => R(IW / 2 - 84, -20 + i * 17, 54, 8, 4, K)).join('')), cl(p(0)));
  const hh = mix(270, 330, m); web += g(at(540, IY + 100 + hh / 2, p(1)), R(-IW / 2 + 24, -hh / 2, IW - 48, hh, 26, YL) + g(at(IW / 2 - mix(170, 130, m), mix(0, 60, m), mix(1.5, 1.4, m)), goods[0](YD)) + R(-IW / 2 + 60, mix(-70, -120, m), mix(400, 380, m), 40, 20, K) + R(-IW / 2 + 60, mix(-10, -58, m), mix(300, 260, m), 26, 13, GR) + R(-IW / 2 + 60, mix(42, 20, m), 190, 66, 33, Y));
  [0, 1, 2].forEach(i => { const cw = mix(270, IW - 48, m), ch = mix(290, 160, m), cx = mix(540 + (i - 1) * 294, 540, m), cy = mix(IY + 400 + 145, IY + 460 + 80 + i * 180, m), k = back(P(t, Q.ecom - .1 + i * .1, .4), 1.2); web += g(at(cx, cy, k), R(-cw / 2, -ch / 2, cw, ch, 24, '#f6f4ee') + g(at(mix(0, -cw / 2 + 90, m), mix(-45, -8, m), mix(1.15, .95, m)), goods[i](i == 1 ? K : YD)) + R(mix(-90, -80, m), mix(52, -44, m), mix(180, 210, m), 26, 13, K) + R(mix(-90, -80, m), mix(94, 6, m), mix(110, 140, m), 24, 12, GR) + C(mix(98, cw / 2 - 62, m), mix(104, 0, m), mix(24, 36, m), Y) + L(`M${mix(98, cw / 2 - 62, m) - 11} ${mix(104, 0, m)}h22m-11 -11v22`, K, 6)); });
  // hasil carian: perniagaan anda naik ke tempat pertama
  const ri = io(P(t, Q.seo + .3, .55)); let seo = R(IX, IY, IW, IH, 0, W) + R(IX + 28, IY + 50, IW - 56, 96, 48, W, `stroke="${GR}" stroke-width="6"`) + C(IX + 82, IY + 94, 17, 'none', `stroke="${K}" stroke-width="8"`) + L(`M${IX + 95} ${IY + 107}l15 15`, K, 8) + TL('kedai terdekat', IX + 130, IY + 115, 50, 700);
  [0, 1, 2, 3].forEach(i => { const me = i == 3, r = me ? 3 - 2 * ri : i == 0 ? 0 : i + ri, y = IY + 190 + r * 212; const c = R(-IW / 2 + 28, 0, IW - 56, 190, 26, me ? Y : '#f6f4ee', me ? `stroke="${K}" stroke-width="7"` : '') + (me ? TL('Bisnes anda', -IW / 2 + 66, 82, 66, 900) + R(-IW / 2 + 66, 116, 360, 24, 12, K) : R(-IW / 2 + 66, 44, 320 - i * 40, 32, 16, GR) + R(-IW / 2 + 66, 98, 400, 22, 11, GL) + R(-IW / 2 + 66, 134, 300, 22, 11, GL)); seo += me ? `<!--me-->` + g(at(540, y, 1 + .05 * Math.sin(Math.PI * ri)), c) : g(at(540, y), c); });
  // checkout
  const lk = P(t, Q.selamat - .05, .2), pay = R(IX, IY, IW, IH, 0, W) + T('Checkout', 540, IY + 110, 84, 900) + [0, 1].map(i => R(IX + 28, IY + 160 + i * 170, IW - 56, 150, 24, '#f6f4ee') + g(at(IX + 110, IY + 228 + i * 170, .95), goods[i](i ? K : YD)) + R(IX + 200, IY + 205 + i * 170, 220, 26, 13, K) + R(IX + 200, IY + 248 + i * 170, 140, 22, 11, GR)).join('') + g(at(540, IY + 625), C(0, 0, 112, lk > 0 ? '#dff3e6' : GL) + g(at(0, -8, 1.35 * (1 + .18 * Math.sin(Math.PI * P(t, Q.selamat - .05, .35)))), lock(lk, lk > 0 ? OK : G))) + g(at(540, IY + 855, 1 - .06 * Math.sin(Math.PI * P(t, Q.selamat - .25, .25))), R(-IW / 2 + 28, -68, IW - 56, 136, 68, lk > 0 ? OK : K) + T(lk > 0 ? 'Selamat' : 'Bayar', 0, 24, 70, 900, W));
  let scr = web; if (a2 > 0) scr += `<g transform="translate(${(1 - a2) * IW} 0)">${seo}</g>`; if (a3 > 0) scr += `<g transform="translate(${(1 - a3) * IW} 0)">${pay}</g>`;
  s += `<g transform="translate(0 ${dy.toFixed(1)})">` + R(X, y0 + 16, w, h, z, '#26262626') + R(X, y0, w, h, z, K) + `<clipPath id="sc"><rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" rx="${mix(10, 42, m)}"/></clipPath>` + (m < .6 ? [0, 1, 2].map(i => C(X + 40 + i * 36, y0 + 32, 11, i ? '#8a8a8a' : Y, `opacity="${1 - m}"`)).join('') : R(490, y0 + 22, 100, 18, 9, '#555')) + `<g clip-path="url(#sc)">${scr}</g></g>`;
  return s + chip(t, S.c + .35, 'Website &amp; E-commerce', K, W, 760) + lines(t, 430, 116, K, [['Laman moden', Q.web, Q.cantik - .1], ['Cantik di telefon', Q.cantik, Q.seo - .15], ['Mesra SEO', Q.seo - .05, Q.checkout - .2], ['Checkout selamat', Q.checkout - .1, 99]]);
}
// ---- D: mobile app dan LMS ----
const NAMA3 = [['Pelanggan', 'pelanggan', 1], ['Pelajar', 'pelajar', 0], ['Pengajar', 'pengajar', 4]];
function DD(t) {
  const en = out(P(t, Q.mobile - .4, .5)), X = 240, Y0 = 540, w = 600, h = 1100, ix = 262, iw = 556, iy = 562, ih = 1056; let s = R(0, 0, 1080, 1920, 0, K) + C(540, 1080, 520, '#303030') + C(540, 1080, 520, 'none', `stroke="${Y}" stroke-width="10" pathLength="1" stroke-dasharray="${io(P(t, Q.mobile, 1)).toFixed(3)} 2" transform="rotate(-90 540 1080)"`);
  let home = R(ix, iy, iw, ih, 0, YL); const ic = [i => goods[0](W), i => g('translate(0 -2) scale(.52)', bulb(W)), i => D('M-34 -46L46 0L-34 46Z', W), i => star(38, W), i => L('M-44 6L-12 38L46 -34', W, 15), i => L('M-46 40V0M0 40V-44M46 40V-20', W, 18), i => C(0, 0, 38, 'none', `stroke="${W}" stroke-width="13"`) + L('M0 -20V4L16 14', W, 10), i => R(-46, -32, 92, 64, 10, W) + L('M-42 -26L0 8L42 -26', K, 7), i => C(0, -18, 22, W) + D('M-42 44A42 40 0 0 1 42 44Z', W)];
  ic.forEach((f, i) => { home += g(at(ix + 104 + (i % 3) * 174, iy + 250 + (i / 3 | 0) * 210, back(P(t, Q.mobile + .1 + i * .06, .35))), R(-70, -70, 140, 140, 36, i % 2 ? K : YD) + f(i)); });
  const sc = [
    () => R(ix, iy, iw, ih, 0, W) + TL('Pesanan', ix + 40, iy + 150, 70, 900) + R(ix + 30, iy + 200, iw - 60, 380, 30, GL) + L(`M${ix + 80} ${iy + 520}V${iy + 400}H${ix + 280}V${iy + 270}H${ix + 460}`, W, 40) + L(`M${ix + 80} ${iy + 520}V${iy + 400}H${ix + 280}V${iy + 270}H${ix + 460}`, YD, 16, out(P(t, Q.pelanggan, .6))) + g(at(ix + 460, iy + 262, back(P(t, Q.pelanggan + .25, .3))), D('M0 0C-50 -56 -36 -104 0 -104S50 -56 0 0Z', RED) + C(0, -66, 15, W)) + [0, 1, 2].map(i => g(at(ix + 80, iy + 660 + i * 100), check(26, OK) + R(50, -14, 300 - i * 50, 28, 14, i ? GR : K))).join(''),
    () => R(ix, iy, iw, ih, 0, W) + TL('Pelajaran', ix + 40, iy + 150, 70, 900) + R(ix + 30, iy + 200, iw - 60, 330, 30, K) + C(540, iy + 350, 66, Y) + D(`M${520} ${iy + 316}L${576} ${iy + 350}L${520} ${iy + 384}Z`, K) + R(ix + 60, iy + 484, iw - 120, 16, 8, '#666') + R(ix + 60, iy + 484, (iw - 120) * out(P(t, Q.pelajar, .8)) * .8, 16, 8, Y) + [0, 1, 2].map(i => R(ix + 30, iy + 575 + i * 120, iw - 60, 100, 24, i ? '#f6f4ee' : YL) + g(at(ix + 88, iy + 625 + i * 120), C(0, 0, 28, i ? GR : OK) + (i ? D('M-8 -13L14 0L-8 13Z', W) : L('M-12 1L-3 10L13 -9', W, 7))) + R(ix + 140, iy + 611 + i * 120, 280 - i * 40, 28, 14, i ? GR : K)).join(''),
    () => R(ix, iy, iw, ih, 0, W) + TL('Kemajuan kelas', ix + 40, iy + 150, 62, 900) + [0, 1, 2, 3, 5].map((p, i) => { const k = out(P(t, Q.pengajar - .02 + i * .05, .4)); return R(ix + 30, iy + 200 + i * 142, iw - 60, 122, 24, '#f6f4ee') + g(at(ix + 100, iy + 261 + i * 142), av(p, 44, YL)) + R(ix + 172, iy + 246 + i * 142, 300, 30, 15, GL) + R(ix + 172, iy + 246 + i * 142, 300 * k * [.9, .65, .8, .5, .72][i], 30, 15, i == 0 ? OK : YD); }).join('')];
  let scr = home; NAMA3.forEach(([, q], i) => { const k = io(P(t, Q[q] - .15, .28)); if (k > 0) scr += `<g transform="translate(${(1 - k) * iw} 0)">${sc[i]()}</g>`; });
  s += g(at(540, 1080 + (1 - en) * 1300, 1, (1 - en) * -14), `<g transform="translate(-540 -1080)">${R(X, Y0, w, h, 70, '#0d0d0d', 'stroke="#5a5a5a" stroke-width="5"')}<clipPath id="ph"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="50"/></clipPath><g clip-path="url(#ph)">${scr}</g>${R(480, iy + 24, 120, 26, 13, '#0d0d0d')}</g>`);
  const c = P(t, Q.lms - .15, .32), cy = c < 1 ? mix(200, 550, c * c) : 550 - 18 * Math.sin(Math.PI * P(t, Q.lms + .17, .2)), gone = io(P(t, Q.pelanggan - .3, .3)); if (c > 0 && gone < 1) s += g(at(540, cy - gone * 300, 1.25, -7), cap(), cl(c * 5) * (1 - gone));
  NAMA3.forEach(([n, q, p], i) => { const k = back(P(t, Q[q] - .08, .35)), o = i < 2 ? P(t, Q[NAMA3[i + 1][1]] - .15, .15) : 0; if (k > 0 && o < 1) s += g(at(540, 1610, k), R(-300, -76, 640, 152, 76, Y, `stroke="${K}" stroke-width="12"`) + T(n, 78, 28, 82, 900, K) + g(at(-262, 0), av(p, 104, W) + C(0, 0, 106, 'none', `stroke="${K}" stroke-width="12"`)), 1 - o); });
  return s + chip(t, S.d + .35, 'Mobile App &amp; LMS', Y, K, 620) + lines(t, 430, 116, W, [['Dalam poket', Q.mobile + .1, Q.lms - .15], ['Belajar online', Q.lms - .02, Q.pelanggan - .25], ['Untuk semua', Q.pelanggan - .15, 99]]);
}
// ---- E: cloud ----
const unit = (i, hot, t) => R(-240, -48, 480, 96, 18, K) + [0, 1, 2, 3].map(j => R(-20 + j * 42, -20, 24, 40, 6, '#4a4a4a')).join('') + C(-196, 0, 13, hot ? RED : OK, `opacity="${.55 + .45 * Math.sin(t * 14 + i * 2)}"`) + R(-164, -10, 110, 20, 10, '#4a4a4a') + R(-164, -10, hot ? 106 : 46, 20, 10, hot ? RED : OK);
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, BG); const n = [0, 1, 2, 3, 4].map(i => i < 2 ? back(P(t, S.e + .55 + i * .1, .4), 1.1) : back(P(t, Q.tambah + .05 + (i - 2) * .2, .4), 1.1)), hot = t < Q.tambah + .5;
  const sh = hot && t > Q.cloud ? Math.sin(t * 50) * 4 : 0, by = 1590, cy = 798, ck = back(P(t, Q.cloud - .15, .5), 1.1), sf = io(P(t, Q.simpan - .2, .35));
  s += R(250, by + 56, 580, 20, 10, GR);
  // migrasi: kotak bergerak dari pelayan ke awan melalui laluan yang dilindungi
  const pk = out(P(t, Q.migrasi - .25, .45)); s += L(`M540 ${by - 480}V${cy + 110}`, YL, 210, pk) + L(`M540 ${by - 480}V${cy + 110}`, Y, 8, 0);
  n.forEach((k, i) => { if (k > 0) s += g(at(540 + sh, by - i * 108 - (1 - k) * 500), unit(i, hot, t), cl(k * 3)); });
  const pulse = i => { const u = P(t, Q.migrasi - .05 + i * .17, .55); return u; };
  let bx = ''; for (let i = 0; i < 7; i++) { const u = pulse(i); if (u > 0 && u < 1) bx += g(at(540 + (i % 2 ? 48 : -48), mix(by - 480, cy + 60, io(u)), 1 - .4 * P(u, .85, .15)), R(-38, -38, 76, 76, 14, YD) + R(-38, -9, 76, 18, 0, K) + R(-12, -38, 24, 28, 4, W)); }
  s += bx;
  s += g(at(540, cy + Math.sin(t * 1.6) * 8, ck * 1.18), D(cloudP, Y) + D(cloudP, 'none', `stroke="${K}" stroke-width="9"`));
  // simpanan data dalam awan
  if (sf > 0) [-150, 0, 150].forEach((x, i) => { const f = out(P(t, Q.simpan + .02 + i * .13, .5)), H0 = 150; s += g(at(540 + x * 1.25, cy + 25, back(P(t, Q.simpan - .15 + i * .08, .35))), D(`M-78 ${-H0 / 2}V${H0 / 2}A78 26 0 0 0 78 ${H0 / 2}V${-H0 / 2}Z`, W) + D(`M-78 ${H0 / 2 - H0 * f}V${H0 / 2}A78 26 0 0 0 78 ${H0 / 2}V${H0 / 2 - H0 * f}Z`, K) + `<ellipse cy="${H0 / 2 - H0 * f}" rx="78" ry="26" fill="${G}"/><ellipse cy="${-H0 / 2}" rx="78" ry="26" fill="${f > .97 ? G : W}" stroke="${K}" stroke-width="7"/>` + D(`M-78 ${-H0 / 2}V${H0 / 2}A78 26 0 0 0 78 ${H0 / 2}V${-H0 / 2}`, 'none', `stroke="${K}" stroke-width="7"`)); });
  const sd = back(P(t, Q.migrasi + .6, .4)); if (sd > 0 && sf < 1) s += g(at(540, cy + 5, sd * 1.25 * (1 - sf)), D('M0 -100L82 -68V0Q78 66 0 104Q-78 66 -82 0V-68Z', K) + L('M-36 0L-8 30L40 -32', Y, 18, P(t, Q.migrasi + .75, .25)));
  return s + chip(t, S.e + .35, 'Cloud', K, Y, 300) + lines(t, 430, 108, K, [['Server tak cukup?', Q.cloud + .1, Q.tambah - .15], ['Tambah kapasiti', Q.tambah - .02, Q.migrasi - .2], ['Migrasi selamat', Q.migrasi - .08, Q.simpan - .2], ['Simpanan data', Q.simpan - .08, 99]]);
}
// ---- F: idea, design, cloud, satu pasukan ----
function F(t) {
  let s = R(0, 0, 1080, 1920, 0, Y); const m = io(P(t, Q.semua, .6)), PT = [[270, 660], [800, 1010], [270, 1380]];
  const k1 = out(P(t, Q.idea + .25, .55)), k2 = out(P(t, Q.awan - .75, .6));
  s += g('', L('M270 660C570 660 500 1010 800 1010', K, 16, k1) + L('M800 1010C500 1010 570 1380 270 1380', K, 16, k2), 1 - m);
  const ic = [() => bulb(Y) + (t > Q.idea ? [0, 1, 2, 3, 4].map(i => { const a = -Math.PI + i * Math.PI / 4; return L(`M${Math.cos(a) * 96} ${-22 + Math.sin(a) * 96}L${Math.cos(a) * 122} ${-22 + Math.sin(a) * 122}`, Y, 9, P(t, Q.idea + .1, .2)); }).join('') : ''), () => R(-80, -62, 160, 124, 14, W) + R(-64, -44, 128, 34, 6, Y) + R(-64, 4, 58, 42, 6, GR) + R(6, 4, 58, 42, 6, GR) + g(at(62 + Math.sin(t * 9) * 10, 48, 1, 0), D('M0 0L14 -34L70 -90L92 -68L36 -12Z', Y, `stroke="${K}" stroke-width="6" stroke-linejoin="round"`)), () => g('scale(.42)', D(cloudP, Y)) + L('M0 44V-26M-26 0L0 -28L26 0', K, 14)];
  PT.forEach(([x, y], i) => { const a = Q[['idea', 'design', 'awan'][i]] - .08, k = back(P(t, a, .42)), an = -Math.PI / 2 + i * 2.094 + (t - Q.semua) * .5; if (k <= 0) return;
    s += g(at(mix(x, 540 + Math.cos(an) * 128, m), mix(y, 1000 + Math.sin(an) * 128, m), k * mix(1.05, .56, m)), C(0, 0, 168, K) + ic[i]()) + g(at(x + (i == 1 ? 0 : 340), y + 28, k), T(['Idea', 'Design', 'Cloud'][i], 0, i == 1 ? 240 : i ? 70 : -70, 104, 900, K), 1 - P(m, 0, .4)); });
  const r = io(P(t, Q.semua + .1, .7)); if (r > 0) s += `<circle cx="540" cy="1000" r="385" fill="none" stroke="${K}" stroke-width="16" pathLength="1" stroke-dasharray="${r >= 1 ? 'none' : r + ' 2'}" transform="rotate(-90 540 1000)"/>`;
  for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + i * Math.PI / 3 + (t - 30) * .12, k = back(P(t, Q.semua + .3 + i * .1, .38)); s += g(at(540 + Math.cos(an) * 385, 1000 + Math.sin(an) * 385, k), C(0, 0, 124, K) + av(i, 112, W)); }
  return s + lines(t, 330, 112, K, [['Dari idea ke cloud', S.f + .4, Q.semua - .05], ['Satu pasukan', Q.satu - .1, 99]]) + up(t, Q.semua + .3, T('Semuanya dengan', 540, 200, 78, 800, G), 30);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, W); const a = S.g + .3, u = 'avts.com.my', q = Q.url, d = 1.15, n = Math.round(u.length * P(t, q, d));
  s += C(-60, 1780, 420, 'none', `stroke="${YL}" stroke-width="60"`) + C(1130, 160, 330, 'none', `stroke="${YL}" stroke-width="60"`);
  s += g(at(540, 520, .5), logo(t, { ring: a, arc: a + .3, A: a + .3, V: a + .38, T: a + .46, S: a + .54, nama: a + .6 }));
  s += up(t, Q.ada - .05, T('Ada projek', 540, 990, 118, 900)) + up(t, Q.fikir - .3, T('dalam fikiran?', 540, 1110, 118, 900));
  s += pop(t, Q.layari - .05, 540, 1275, R(-450, -88, 900, 176, 88, K) + `<g fill="none" stroke="${Y}" stroke-width="8" transform="translate(-352 0)"><circle r="42"/><ellipse rx="17" ry="42"/><path d="M-42 0H42"/></g>` + `<text x="-276" y="38" font-size="110" font-weight="900" fill="#fff" letter-spacing="-1">${u.slice(0, n)}${n < u.length && Math.floor(t * 5) % 2 ? '|' : ''}</text>`);
  const hit = P(t, Q.quot + .45, .4), c = io(P(t, Q.quot - .2, .55));
  s += pop(t, Q.minta - .1, 540, 1500, g(`scale(${1 - .06 * Math.sin(Math.PI * hit)})`, R(-370, -80, 740, 160, 80, Y) + T('Minta quotation', 0, 30, 90, 900, K)));
  if (hit > 0 && hit < 1) s += C(800, 1530, 30 + hit * 130, 'none', `stroke="${YD}" stroke-width="12" opacity="${1 - hit}"`);
  if (c > 0) s += g(at(mix(1180, 800, c), mix(1900, 1530, c), 1.5 * (1 - .15 * Math.sin(Math.PI * hit))), D('M0 0L0 74L18 58L30 88L46 81L33 52L58 50Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"'));
  return s;
}
function frame(t) {
  mid = 0; const N = [['c', CC, Y], ['d', DD, K], ['e', E, BG], ['f', F, Y], ['g', H, W]]; let f = t < S.b + .65 ? A : B, pv = null, col = '', k = 0;
  for (const [q, h, c] of N) if (t >= S[q]) { pv = f; f = h; col = c; k = P(t, S[q], .5); }
  if (pv && k < 1) { const r = io(k) * 1330; return pv(t) + C(540, 960, r, col) + C(540, 960, r * .93, 'none', `stroke="${col == Y ? K : Y}" stroke-width="${r * .05}" opacity="${1 - P(k, .8, .2)}"`); }
  return f(t);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = document.fonts.load('800 40px Fig').then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
