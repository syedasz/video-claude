// @syedashadi Episod 2: Baru simpan emas, dah turun? Motion komik 9:16. Semua babak dilukis semula daripada masa t (saat). Watak dan emas: assets/syed.js
const DUR = 44.5;
const S = { b: 5.45, c: 15.15, d: 21.25, e: 28.95, f: 36.45 };
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { simpan: 1.4, ratus: 2.2, eh: 3.28, kenapa: 3.86, turun: 4.74,
  rupa: 5.9, sebab: 7.1, satu: 8.15, spread: 8.85, beza: 9.7, beli: 10.25, jual: 11.3, dua: 12.3, pasar: 13.1, gerak: 14.1,
  tahun: 15.6, cecah: 17.1, tujuh: 17.9, jatuh: 19.2,
  jadi: 21.7, panik: 22.3, tanya: 22.9, q1: 24.2, q2: 25.78, q3: 27.6,
  kalau: 29.4, ratus2: 30.1, bila: 31.3, turun2: 31.8, gram: 32.55, tapi: 33.45, jamin: 35.15,
  simpan2: 37.0, faham: 37.65, bukan: 38.2, follow: 39.75, syed: 40.0, tunggu: 40.8 };
const ttl = s => s.replaceAll('<text', `<text stroke="${O}" stroke-width="18" stroke-linejoin="round" paint-order="stroke"`);
const wall = (a, b, c) => { let s = bg('w' + a.slice(1), a, b); for (let j = 0; j < 14; j++) { s += R(0, j * 140, 1080, 5, 0, c); for (let i = 0; i < 5; i++) s += R(i * 260 + (j % 2) * 130, j * 140, 5, 140, 0, c); } return s; };
const pill = (w, s, f, c = K, z = 56) => R(-w / 2, -50, w, 100, 50, f, ol(8)) + T(s, 0, z * .35, z, 900, c);
// ---- 1: hook. Buka aplikasi, nilai emas dah turun ----
function A(t) {
  const hit = P(t, Q.eh, .3), sh = t > Q.eh && t < Q.eh + .55 ? Math.sin(t * 62) * 14 : 0, red = t > Q.eh;
  let s = red ? burst(t, '#d9304a', '#e8485f', 540, 1050) + tone('#8e1430', 1330, .5) : burst(t, '#39b7a6', '#52c9b8', 540, 1050) + tone('#17786b', 1330, .45);
  const v = Math.round(mix(100, 94, out(P(t, Q.eh, 1.4)))), dr = out(P(t, Q.eh - .05, .7));
  const X = i => -190 + i * 54, ys = [40, 20, 34, 10, -6], ln = 'M' + ys.map((y, i) => `${X(i)} ${y}`).join('L');
  const scr = R(-246, -486, 492, 972, 0, W) + R(-246, -486, 492, 130, 0, SH) + T('Akaun Emas', 0, -382, 52, 800, W) + T('Nilai emas saya', 0, -278, 54, 700, G) + T('RM' + v, 0, -150, 140, 900, red ? RED : OK) +
    R(-216, -96, 432, 250, 24, '#eef3f9') + L(ln, OK, 13, P(t, 0, 1.2)) + (dr > 0 ? L(`M${X(4)} -6L${X(5)} 60L${X(6)} 44L${X(7)} 118`, RED, 15, dr) : '') + (red ? g(at(0, 256, back(hit)), R(-176, -56, 352, 112, 56, RED) + T('Turun RM6', 0, 21, 60, 900, W)) : R(-176, 200, 352, 112, 56, OK) + T('Simpanan', 0, 277, 58, 900, W)) + T('Contoh sahaja', 0, 400, 46, 700, G);
  s += g(at(776 + sh, 1090 + Math.sin(t * 2) * 7, 1, 4), phone('eA', scr, W));
  if (red) for (let i = 0; i < 3; i++) { const u = P(t, Q.eh + i * .12, .8); if (u < 1) s += C(768, 960, 300 + u * 380, 'none', `stroke="#fff" stroke-width="${22 * (1 - u)}" opacity="${1 - u}"`); }
  const h = red && t < Q.eh + .5 ? Math.sin((t - Q.eh) / .5 * Math.PI) * 90 : 0;
  s += syed(t, 288, 1080, .98, { md: red ? 'wow' : 'happy', talk: mu(t), look: .9, dy: red ? -.1 : 0, tilt: red ? -5 : 3, hop: h, al: red ? [[-330, 440], [-226, 130, 'open', -16]] : undefined, ar: red ? [[320, 460], [206, 236, 'open', 14]] : [[320, 600], [172, 500, 'phone', 8]] });
  if (red) s += pop(t, Q.eh + .02, 230, 700, g(`rotate(${(-8 + Math.sin(t * 20) * 2 * (1 - P(t, Q.eh, 1))).toFixed(1)})`, bubble(330, 170, ['Eh?!'], [30, 130, 20], 110)));
  return s + g(at(540, 205), pill(330, 'EPISOD 2', GD)) + ttl(IT('BARU SIMPAN EMAS…', 540, 365, 140, W)) + ttl(lines(t, 505, 150, GD, [['DAH TURUN?!', Q.kenapa - .08, 99]]));
}
// ---- 2: dua sebab. Spread, dan harga pasaran bergerak ----
function BB(t) {
  let s = wall('#2f7fd6', '#154a94', '#ffffff14') + tone('#0c3672', 1360, .5);
  const box = (q, y, h, n, a, c, col) => { const k = back(P(t, q - .12, .45), 1.1); return g(at(540, y + (1 - k) * 900, 1), R(-450, -h / 2 + 10, 900, h, 40, '#0a2247', 'opacity=".5"') + R(-460, -h / 2, 920, h, 40, W, ol(10)) + g(at(-385, -h / 2 + 8), C(0, 0, 54, col, ol(8)) + T(n, -1, 26, 74, 900, W)) + T(a, 10, -h / 2 + 88, 68, 900, '#164a9c') + c, cl(k * 4)); };
  // sebab 1: harga beli lawan harga jual balik
  const tag = (q, x, a, b, c) => pop(t, q, x, 26, R(-165, -88, 330, 176, 28, c, ol(8)) + T(a, 0, -20, 50, 800, W) + T(b, 0, 58, 82, 900, W));
  const gap = P(t, Q.jual + .35, .5);
  s += box(Q.satu, 690, 450, '1', 'SPREAD', g(at(0, 30 + Math.sin(t * 3) * 5, .95), ingot()) + tag(Q.beli - .1, -265, 'Harga beli', 'RM100', OK) + tag(Q.jual - .1, 265, 'Jual balik', 'RM94', '#ff7a1a') + (gap > 0 ? g(at(0, 190, back(gap)), T('Beza RM6 (contoh)', 0, 0, 54, 900, RED)) : ''), '#164a9c');
  // sebab 2: carta harian, syiling melantun ikut garis
  const d = [20, -18, 26, -34, 6, -26, 34], dx = i => -330 + i * 110, pr = P(t, Q.pasar - .1, 1.9) * 6, n = Math.min(5, pr | 0), fr = pr - n;
  const line = 'M' + d.map((v, i) => `${dx(i)} ${v * 1.7 + 24}`).join('L'), cx = mix(dx(n), dx(n + 1), fr), cy = mix(d[n], d[n + 1], fr) * 1.7 + 24 - 46 - Math.abs(Math.sin(fr * Math.PI)) * 34;
  s += box(Q.dua, 1140, 400, '2', 'HARGA BERGERAK', d.map((v, i) => T(['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'][i], dx(i), 166, 44, 700, G)).join('') + R(-400, 112, 800, 5, 2, GR) + d.slice(1).map((v, i) => L(`M${dx(i)} ${d[i] * 1.7 + 24}L${dx(i + 1)} ${v * 1.7 + 24}`, v < d[i] ? OK : RED, 15, cl(pr - i))).join('') + (t > Q.pasar - .1 ? g(at(cx, cy, 1, pr * 60), coinF(38)) : ''), '#ff7a1a');
  const two = t > Q.dua, h = [Q.satu, Q.dua].reduce((a, q) => a + (t > q && t < q + .35 ? Math.sin((t - q) / .35 * Math.PI) * 26 : 0), 0);
  s += syed(t, 250, 1560, .72, { md: t < Q.satu ? 'think' : 'happy', talk: mu(t), look: .4, dy: -.9, tilt: 3, hop: h, ar: t < Q.satu ? [[330, 560], [74, 286, 'chin', -30]] : [[330, 440], [300, 110 - h, 'point', 10]] });
  if (t > Q.sebab - .1 && t < Q.satu + .1) s += pop(t, Q.sebab - .1, 540, 900, T('2', 0, 150, 460, 900, GD, `stroke="${O}" stroke-width="26" paint-order="stroke"`));
  s += pop(t, Q.gerak - .1, 745, 1500, bubble(520, 210, ['Memang', 'macam tu!'], [-190, 146, -60], 72));
  return s + ribbon(t, S.b + .25, coinF(74), 'ADA 2 SEBAB', GD);
}
// ---- 3: roller coaster harga emas 2026 (harga sebenar segram) ----
const PX = [[8, 583], [28, 692], [235, 603], [314, 522], [323, 468], [342, 512], [363, 472]]; // hari dalam 2026, RM
function CC(t) {
  let s = bg('c1', '#8fd6ff', '#e9f7ff');
  for (let i = 0; i < 5; i++) { const x = ((rnd(i) * 1500 - t * (24 + i * 9)) % 1500 + 1500) % 1500 - 200, y = 480 + rnd(i + 4) * 330; s += `<g opacity=".9">${R(x, y, 210, 56, 28, W)}${C(x + 72, y + 6, 46, W)}${C(x + 132, y + 10, 36, W)}</g>`; }
  s += D('M0 1500Q270 1400 540 1490T1080 1450V1920H0Z', '#5cc46a') + D('M0 1600Q300 1520 640 1600T1080 1560V1920H0Z', '#3fa552');
  // jarak titik dilaraskan supaya bahagian hujung tahun boleh dibaca
  const xs = [110, 290, 500, 620, 715, 805, 915], Y = v => 1390 - (v - 430) / 280 * 620, p = PX.map(([, v], i) => [xs[i], Y(v)]);
  const at2 = u => { const n = Math.min(p.length - 2, u | 0), f = u - n, e = (1 - Math.cos(f * Math.PI)) / 2; return [mix(p[n][0], p[n + 1][0], f), mix(p[n][1], p[n + 1][1], e)]; };
  let d = '', sup = ''; for (let i = 0; i <= 120; i++) { const [x, y] = at2(i / 120 * 6); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; if (i % 8 == 0) sup += L(`M${x} ${y}V1560`, '#c8553d', 10) + (i ? L(`M${x} ${y + 70}L${at2((i - 8) / 120 * 6)[0]} 1540`, '#c8553d99', 6) : ''); }
  s += sup + L(d, O, 40) + L(d, '#ff7a4d', 24) + L(d, '#ffd0b8', 6);
  const u = t < Q.tujuh + .35 ? io(P(t, Q.tahun - .1, Q.tujuh + .45 - Q.tahun)) * 1 : 1 + io(P(t, Q.jatuh - .25, 1.75)) * 5, c = at2(u), a = at2(Math.max(0, u - .06)), b = at2(Math.min(5.999, u + .06)), ang = Math.max(-42, Math.min(42, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3)), fall = t > Q.jatuh - .1;
  s += g(at(c[0], c[1] - 22, .92, ang), `<clipPath id="ct"><rect x="-240" y="-420" width="480" height="372"/></clipPath><g clip-path="url(#ct)">${syed(t, 0, -205, .5, { md: fall ? 'wow' : 'happy', talk: mu(t), look: .7, dy: fall ? .7 : -.6, tilt: fall ? -6 : 4, al: [[-330, 260], [-220, -70 + Math.sin(t * 12) * 10, 'open', -12]], ar: [[330, 260], [220, -70 - Math.sin(t * 12) * 10, 'open', 12]] })}</g>` + D('M-140 -66H140L112 26H-112Z', GD, ol(9)) + D('M-120 -66H140L128 -28H-128Z', GD3) + T('EMAS', 0, 12, 46, 900, '#8a5600') + [-70, 70].map(x => C(x, 34, 24, '#4a5468', ol(8)) + C(x, 34, 8, W)).join(''));
  const lab = (q, x, y, m, v, col) => pop(t, q, x, y, R(-150, -80, 300, 160, 26, col, ol(9)) + T(m, 0, -16, 50, 800, W) + T(v, 0, 54, 76, 900, W));
  s += (t > Q.jatuh + .3 ? L('M318 800L430 730', O, 9, P(t, Q.jatuh + .3, .25)) : '') + lab(Q.tujuh + .3, 570, 670, '29 Jan', 'RM692', OK) + lab(Q.jatuh + 1.3, 895, 855, '30 Dis', 'RM472', RED);
  s += T('Harga emas segram, 2026', 540, 1660, 58, 800, W) + T('Sumber: MeltValue, FXStreet, eCentral', 540, 1726, 44, 600, W);
  return s + ribbon(t, S.c + .25, coinF(74), 'TAHUN 2026 SAHAJA', '#ff7a4d', W);
}
// ---- 4: tiga soalan sebelum panik ----
function DD(t) {
  let s = bg('d1', '#2fae7a', '#0c5a46') + tone('#063c2e', 1360, .5);
  const sign = (q, y, col, ic, a, b, i) => { const k = P(t, q - .12, .5), sw = Math.sin((t - q) * 5) * 7 * Math.exp(-Math.max(0, t - q) * 1.6), on = t > q - .1; return k <= 0 ? '' : g(`translate(540 ${(y - 1300 * (1 - back(k, 1.1))).toFixed(1)}) rotate(${sw.toFixed(2)} 0 -260)`, (i ? '' : L('M-330 -110V-420M330 -110V-420', '#7a5130', 14)) + (i ? L('M-330 -112V-160M330 -112V-160', '#7a5130', 14) : '') + R(-450, -112, 900, 224, 34, '#f7e3bd', ol(10)) + R(-430, -92, 860, 184, 22, 'none', 'stroke="#d9b375" stroke-width="6"') + g(at(-335, 0), C(0, 0, 78, col, ol(8)) + ic) + `<text x="-230" y="-8" font-size="70" font-weight="900" fill="${K}">${a}</text><text x="-230" y="64" font-size="54" font-weight="700" fill="#5b4326">${b}</text>`); };
  const cal = R(-44, -38, 88, 82, 12, W, ol(6)) + R(-44, -38, 88, 26, 8, RED, ol(6)) + [0, 1, 2, 3, 4, 5].map(i => R(-30 + (i % 3) * 24, 2 + (i / 3 | 0) * 20, 13, 12, 3, i == 4 ? RED : GR)).join('');
  const jar = D('M-34 -30H34Q44 -10 44 10V36Q44 48 30 48H-30Q-44 48 -44 36V10Q-44 -10 -34 -30Z', '#d8f0ff', ol(6)) + R(-36, -46, 72, 18, 8, '#8fa0bd', ol(6)) + g(at(0, 26, .34), stack(1 + P(t, Q.q2, 1) * 3, 170, 34));
  const rk = L('M0 -40V30M-44 -28L44 -28', O, 8) + g(`rotate(${(Math.sin(t * 5) * 14).toFixed(1)} 0 -28)`, L('M-44 -28L44 -28', O, 9) + D('M-66 6H-22Q-26 28 -44 28Q-62 28 -66 6Z', GD, ol(5)) + D('M22 6H66Q62 28 44 28Q26 28 22 6Z', W, ol(5)) + L('M-44 -28L-60 4M-44 -28L-28 4M44 -28L28 4M44 -28L60 4', O, 4)) + R(-26, 30, 52, 14, 6, O);
  s += sign(Q.q1, 600, '#4f97ee', cal, 'Nak pakai bila?', 'Esok, atau 5 tahun lagi?', 0) + sign(Q.q2, 872, '#f0a92a', jar, 'Dana kecemasan?', 'Dah ada simpanan tunai?', 1) + sign(Q.q3, 1144, '#ff6b6b', rk, 'Faham risikonya?', 'Harga boleh naik & turun', 2);
  const n = t > Q.q3 ? 3 : t > Q.q2 ? 2 : t > Q.q1 ? 1 : 0, big = 1 - io(P(t, Q.q1 - .5, .45)), br = Math.sin(P(t, Q.jadi, 1.2) * Math.PI) * 10;
  s += syed(t, mix(262, 540, big), mix(1530, 1010, big) - br, mix(.76, 1.12, big), { md: n || t > Q.tanya ? 'happy' : 'think', talk: mu(t), look: n ? .4 : 0, dy: n ? -.9 : 0, tilt: 2, ar: n ? [[330, 440], [300, 110, 'point', 8]] : [[340, 470], [262, 200, 'open', 8]], al: n ? undefined : [[-340, 470], [-262, 200, 'open', -8]] });
  if (n) s += pop(t, Q.q1 + .1, 770, 1480, bubble(500, 210, ['Tenang dulu,', 'fikir dulu'], [-190, 146, -60], 68));
  return s + ribbon(t, S.d + .25, coinF(74), t < Q.tanya - .1 ? 'JANGAN PANIK DULU' : 'TANYA 3 SOALAN', '#ffe27a');
}
// ---- 5: RM100 yang sama dapat gram lebih, tetapi tiada jaminan ----
function E(t) {
  const m = io(P(t, Q.tapi - .15, .5));
  let s = wall('#f7b733', '#e07b1f', '#ffffff22') + tone('#a34c08', 1360, .4);
  if (m < 1) {
    const col = (x, q, a, gr, n, c, id) => { const f = P(t, q + .25, .6), k = back(P(t, q - .1, .45), 1.1); return g(at(x, 0, 1), g(at(0, 560 + (1 - k) * -500), R(-215, -78, 430, 156, 30, W, ol(9)) + T('Harga segram', 0, -14, 50, 700, G) + T(a, 0, 54, 74, 900, c), cl(k * 3)) + g(at(0, mix(730, 860, f), .82, Math.sin(t * 4) * 3), note(300, 160), cl(k * 3) * (1 - P(t, q + .75, .15))) + R(-200, 1236, 400, 26, 13, O) + (t > q + .7 ? g('translate(0 1202)', stack(n * P(t, q + .7, .5), 220, 34)) : '') + pop(t, q + 1.05, 0, 1330, R(-190, -56, 380, 112, 30, c, ol(8)) + T(gr, 0, 24, 72, 900, W))); };
    s += g(`translate(${-m * 1100} 0)`, col(285, Q.ratus2, 'RM600', '0.17 g', 5, '#c8553d', 1) + col(795, Q.turun2 - .1, 'RM500', '0.20 g', 6, OK, 2) + pop(t, Q.gram, 540, 905, D('M-70 0H40M0 -46L46 0L0 46', 'none', `stroke="${O}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"`) + D('M-70 0H40M0 -46L46 0L0 46', 'none', 'stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"')) + pop(t, Q.gram + .3, 750, 1460, R(-280, -46, 560, 92, 26, O) + T('Contoh, belum tolak spread', 0, 15, 42, 700, W)));
  }
  if (m > 0) { // masa depan bercabang
    const k1 = P(t, Q.tapi + .3, .6), k2 = P(t, Q.jamin - .3, .8), wob = Math.sin(t * 6) * 8;
    s += g(`translate(${(1 - m) * 1100} 0)`, R(60, 460, 960, 830, 44, W, ol(11)) + [0, 1, 2, 3].map(i => R(100, 600 + i * 180, 880, 4, 2, GL)).join('') + L('M110 960L220 900L320 990L430 870L520 900', '#1f5cab', 22, k1) + (k1 >= 1 ? C(520, 900, 22, GD, ol(7)) + `<g stroke-dasharray="4 40" stroke-linecap="round" fill="none" stroke-width="20" stroke-dashoffset="${(-t * 60).toFixed(1)}">` + `<path d="M560 870Q700 800 850 ${640 + wob}" stroke="${OK}" opacity="${k2}"/><path d="M560 930Q700 1000 850 ${1150 - wob}" stroke="${RED}" opacity="${k2}"/></g>` : '') +
      pop(t, Q.tapi + .75, 720, 900, C(0, 0, 100, GD, ol(10)) + T('?', 0, 58, 170, 900, K), Math.sin(t * 4) * 10) + pop(t, Q.jamin, 870, 585, g(at(0, 0, .9), T('Naik?', 0, 0, 74, 900, OK))) + pop(t, Q.jamin + .15, 870, 1232, T('Turun?', 0, 0, 70, 900, RED)) + T('Sekarang', 470, 1090, 52, 800, G));
  }
  s += syed(t, 246, 1580, .74, { md: m > .5 ? 'think' : 'happy', talk: mu(t), look: .5, dy: -.9, tilt: 3, ar: m > .5 ? [[340, 520], [290, 280, 'open', 14]] : [[330, 560], [262, 340, 'point', 8]] });
  s += pop(t, Q.jamin - .1, 745, 1500, bubble(550, 210, ['Tiada siapa', 'boleh jamin'], [-190, 146, -60], 76));
  return s + (m < .5 ? ribbon(t, S.e + .25, coinF(74), 'RM100 YANG SAMA', W) : ribbon(t, Q.tapi - .1, coinF(74), 'TAPI…', '#ff5a5a', W));
}
// ---- 6: penutup dan umpan episod 3 ----
function F(t) {
  let s = burst(t, '#1c2f6b', '#24397f', 780, 900) + tone('#0c1740', 1300, .5);
  for (let i = 0; i < 10; i++) s += spark(60 + rnd(i) * 960, 560 + rnd(i + 5) * 640, 22 + rnd(i + 2) * 24, GD, t, i);
  const dk = (1 - back(P(t, Q.follow - .35, .5), 1.1)) * 640, op = P(t, Q.tunggu, .5), bx = back(P(t, S.f + .45, .5), 1.2), jig = t > Q.follow && t < Q.tunggu ? Math.sin(t * 40) * 3 : 0;
  // kotak misteri episod 3
  s += g(at(790, 960, Math.max(.001, bx), jig), (op > 0 ? D(`M-120 -120L${-250 - 30 * Math.sin(t * 3)} -420H${250 + 30 * Math.sin(t * 3)}L120 -120Z`, GD3, `opacity="${(.55 * op).toFixed(2)}"`) + g(at(0, -90 - out(op) * 200, .5 + .5 * back(op)), T('EP 3', 0, 40, 150, 900, GD, `stroke="${O}" stroke-width="20" paint-order="stroke"`)) : '') + R(-160, -120, 320, 270, 26, '#8b4fe0', ol(10)) + R(-24, -120, 48, 270, 0, GD, ol(6)) + T('?', 0, 78, 190, 900, W, `stroke="${O}" stroke-width="16" paint-order="stroke"`) + g(`translate(${op * 520} ${-op * 60 - Math.sin(op * Math.PI) * 220}) rotate(${(op * 80).toFixed(1)} 0 -148)`, R(-184, -186, 368, 76, 20, '#a56bf2', ol(10)) + R(-26, -186, 52, 76, 0, GD, ol(6))));
  s += syed(t, 300, 900, .93, { md: t > Q.tunggu ? 'wow' : 'happy', talk: mu(t), look: t > Q.follow ? .8 : .2, dy: t > Q.syed && t < Q.tunggu ? .8 : 0, tilt: Math.sin(t * 3) * 2, al: t < Q.bukan ? undefined : [[-320, 460], [-236, 240, 'thumb', -6]], ar: t < Q.follow - .3 ? [[330, 470], [250, 190 + Math.sin(t * 6) * 6, 'point', 0]] : [[330, 430], [272, 270, 'point', 60]] });
  s += g(`translate(0 ${dk.toFixed(1)})`, D('M-20 1250Q540 1200 1100 1250V2100H-20Z', '#0c1230', ol(10)));
  s += pop(t, Q.syed - .15, 540, 1372, T('@syedashadi', 0, 30, 122, 900, W));
  const hit = P(t, Q.syed + .4, .35), on = hit > .3, pr = h => 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.follow - .1, 540, 1512, g(`scale(${pr(hit)})`, R(-290, -70, 580, 140, 70, on ? OK : '#ff3355', 'stroke="#fff" stroke-width="7"') + T(on ? 'Following' : 'Follow', on ? 46 : 0, 30, 86, 900, W) + (on ? L('M-216 2L-196 24L-158 -22', W, 15, P(t, Q.syed + .55, .25)) : '')));
  s += pop(t, Q.tunggu - .05, 540, 1660, R(-430, -58, 860, 116, 32, GD, ol(9)) + T('Tunggu sambungan cerita!', 0, 22, 64, 900, K));
  const c1 = io(P(t, Q.syed - .15, .5)), go = P(t, Q.syed + 1.1, .4);
  s += g(at(mix(1050, 780, c1) + go * 60, mix(1780, 1530, c1) + go * 120, 1.25 * (1 - .15 * Math.sin(Math.PI * hit))), cursor, P(t, Q.syed - .15, .1) * (1 - go));
  for (const [q, x, y] of [[Q.syed + .5, 540, 1512], [Q.tunggu + .15, 790, 780]]) for (let i = 0; i < 22; i++) { const u = P(t, q + rnd(i) * .15, 1.3); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (240 + rnd(i + 11) * 340); s += g(at(x + Math.cos(a) * d, y + Math.sin(a) * d * .8 + u * u * 240, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [GD, W, '#ff3355', '#5fe08d'][i % 4]), 1 - u); } }
  return s + ttl(lines(t, 330, 160, W, [['SIMPAN SEBAB FAHAM', Q.simpan2 - .15, 99]])) + ttl(lines(t, 470, 160, GD, [['BUKAN IKUT ORANG', Q.bukan - .1, 99]]));
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F]]; let f = A, pv = null, k = 0; _u = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  if (!pv || k >= .5) return f(t);
  // peralihan: panel komik condong menyapu dari kanan, dengan bingkai hitam putih
  const x = 1500 - io(P(k, 0, .5)) * 1950, e = d => `M${x + d + 260} -20L${x + d - 160} 1940H2600V-20Z`;
  return pv(t) + D(e(-46), O) + D(e(-30), W) + D(e(-8), O) + `<clipPath id="tr"><path d="${e(6)}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('900 40px Fig'), document.fonts.load('700 40px Fig')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
