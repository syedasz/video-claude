// GadgetOnTheGoMY video 2: Flymodem M86. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Foto produk: assets/m86.js
const DUR = 33.5;
// Mula peralihan gelang
const S = { b: 3.75, c: 8.3, d: 11.85, e: 16.45, f: 21.1, g: 27.15 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { asyik: .18, hot: .98, tel: 1.69, bat: 2.26, habis: 3.18,
  gotg: 4.21, jumpa: 5.42, fly: 6.58, m86: 7.26,
  kecil: 8.75, poket: 9.6, tak: 10.42, masuk: 10.92, sim: 11.5,
  boleh: 12.2, tukar: 12.48, telco: [13.45, 14.1, 15.0, 15.96],
  sambung: 16.87, puluh: 17.66, bat2: 18.88, hingga: 19.72, lapan: 20.25,
  ada: 21.57, percuma: 22.31, lepas: 23.1, pelan: 24.0, jadi: 25.11, semak: 25.75, harga: 26.07, liput: 26.47,
  minat: 27.62, tekan: 28.4, link: 28.75, follow: 29.62, gotg2: 30.22 };
const neon = (t, c1, c2) => [[-60, 700, 260, 1], [1140, 1180, 300, 2]].map(([x, y, r, i]) => C(x, y, r, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="16" opacity="${(.45 + .15 * Math.sin(t * 3 + i)).toFixed(2)}"`) + C(x, y, r + 60, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="5" opacity=".3"`)).join('');
const rays = (t, x, y, r, c, o) => g(at(x, y, 1, t * 14), Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 0L${-r * .13} ${-r}H${r * .13}Z" fill="${c}"/>`).join(''), o);
// ---- A: hook. Hotspot telefon menghabiskan bateri ----
function A(t) {
  const m = io(P(t, Q.bat - .15, .35)), lv = mix(.62, .04, io(P(t, .4, 2.8))), low = lv < .2, h = P(t, Q.bat, .8);
  let s = bg('gA', mixc('#3a1fa0', '#8c1230', m), mixc('#0a0f3a', '#26040f', m)) + dots(t, W, .22);
  for (let i = 0; i < 4; i++) { const u = (t * .8 + i / 4) % 1; s += C(385, 1090, 250 + u * 520, 'none', `stroke="${m > .5 ? RED : CY}" stroke-width="${20 * (1 - u)}" opacity="${((1 - u) * .6).toFixed(2)}"`); }
  s += g(`translate(${-m * 200} 0)`, IT('ASYIK GUNA', 540, 330, 150, W) + IT('HOTSPOT TELEFON', 540, 470, 150, Y), 1 - m) + lines(t, 330, 150, W, [['BATERI PUN', Q.bat - .06, 99]]) + lines(t, 470, 150, Y, [['CEPAT HABIS?', Q.bat + .5, 99]]);
  const sh = low ? Math.sin(t * 55) * 6 : 0;
  s += g(at(385 + sh, 1090, .94, -5 + Math.sin(t * 2)), phone('hA', g(at(0, -210, 1.45), wifi(m > .5 ? '#ff9aa5' : CY, 3 - (t * 3 | 0) % 2)) + T('Hotspot aktif', 0, -70, 62, 800, W) + R(-175, 40, 320, 170, 40, 'none', 'stroke="#fff" stroke-width="16"') + R(154, 92, 24, 66, 10, W) + R(-153, 62, 276 * lv, 126, 22, low ? RED : OK) + T(Math.round(lv * 100) + '%', -15, 158, 96, 900, W) + T(low ? 'Bateri lemah' : 'Bateri', -5, 310, 60, 800, low ? '#ffb3bd' : '#c9d4f5'), '#111a40'));
  for (let i = 0; i < 4; i++) { const u = (t * .8 + i * .25) % 1; s += g('', L(`M${270 + i * 80} ${602 - u * 24}q14 -14 0 -28q-14 -14 0 -28`, '#ff9aa5', 12), h * Math.sin(u * Math.PI) * .9); }
  [[ICO[1], 860, 740, .1], [ICO[2], 900, 940, .2]].forEach(([c, x, y], i) => { s += g(at(x, y + Math.sin(t * 3 + i) * 8, 1.15), C(0, 0, 72, W) + c); });
  return s + gogo(t, 825, 1360, .78, { sad: 1, look: -1, lvl: low ? 1 : 2, la: [-215, -30 + Math.sin(t * 16) * 26], ra: [170, 120] });
}
// ---- B: kotak mendarat, M86 keluar ----
function BB(t) {
  const k = P(t, Q.jumpa - .15, .5), o = back(P(t, Q.fly - .1, .55), 1.2), op = P(t, Q.fly - .15, .2);
  let s = bg('gB', '#ffd23d', '#ff9f0a') + rays(t, 540, 1080, 1300, '#ffffff', .2 * op) + dots(t, W, .35);
  const lg = 1 - io(P(t, Q.jumpa - .35, .35));
  s += g(at(540, mix(300, 860, lg), mix(.36, .95, lg)), logo(t, S.b + .25, S.b + .4, Q.gotg + .3, Q.gotg + .5));
  s += lines(t, 590, 150, K, [['JUMPA YANG INI', Q.jumpa, Q.fly - .14]]) + lines(t, 575, 150, '#0b4fae', [['FLYMODEM M86', Q.fly - .04, 99]]);
  const wob = t > Q.jumpa + .5 && t < Q.fly ? Math.sin(t * 42) * 3 * P(t, Q.jumpa + .5, .5) : 0, by = 1430 - (1 - (k < 1 ? k * k : 1)) * 1700, sq = 1 + .1 * Math.sin(Math.PI * P(t, Q.jumpa + .35, .25));
  const gx = io(P(t, Q.fly - .25, .35)); if (k > .7 && gx < 1) s += g(at(540, 1048 - gx * 900, .66 * back(P(t, Q.jumpa + .25, .35)) ), gogo(t, 0, 0, 1, { dy: 1, la: [-190, 170 + Math.sin(t * 14) * 14], ra: [190, 170 - Math.sin(t * 14) * 14], hop: Math.abs(Math.sin(t * 9)) * 22 }), 1 - gx);
  if (o > 0) s += g(at(540, mix(1400, 1000, o), .95 * Math.min(1, .5 + o * .5), mix(0, 9, o) + Math.sin(t * 2.4) * 2), dev(t, P(t, Q.m86, .3)));
  s += g(`translate(540 ${by.toFixed(1)}) scale(${(1.18 * sq).toFixed(3)} ${(1.18 / sq).toFixed(3)}) rotate(${wob.toFixed(2)})`, R(-340, 150, 680, 34, 17, '#00000022') + box, k > 0 ? 1 : 0);
  for (let i = 0; i < 18; i++) { const u = P(t, Q.m86 + rnd(i) * .12, .9), a = i / 18 * 6.28; if (u > 0 && u < 1) s += g(at(540 + Math.cos(a) * (230 + 330 * out(u)), 960 + Math.sin(a) * (280 + 330 * out(u)), 1 - u, t * 150), star(34, [B, W, PU][i % 3])); }
  return s;
}
// ---- C: muat dalam poket, tak perlu kad SIM ----
function CC(t) {
  const m = io(P(t, Q.tak - .15, .4)), dn = io(P(t, Q.poket - .1, .55));
  let s = bg('gC', '#e4f1ff', '#b9dbff') + dots(t, B, .18) + C(540, 1120, 470, '#ffffff88');
  const px = -m * 1150;
  if (m < 1) s += g(`translate(${px} 0)`, D('M0 1000H1080V1920H0Z', '#2f5fa8') + D('M170 1080H910V1500Q910 1590 830 1640L540 1790L250 1640Q170 1590 170 1500Z', '#1f4680'));
  const dx = mix(540, 330, m), dy = mix(mix(900, 1190, dn), 1110, m), ds = mix(1, 1.02, m) * back(P(t, S.c + .25, .5), 1.2);
  const d = g(at(dx, dy, ds, mix(Math.sin(t * 4) * 5 * (1 - dn), -7, m)), dev(t));
  s += m > .35 ? '' : d;
  if (m < 1) s += g(`translate(${px} 0)`, D('M170 1200Q540 1290 910 1200V1500Q910 1590 830 1640L540 1790L250 1640Q170 1590 170 1500Z', '#3b74c9') + `<path d="M200 1238Q540 1322 880 1238M200 1268Q540 1352 880 1268M200 1240V1496Q200 1574 268 1614L540 1756L812 1614Q880 1574 880 1496V1240" fill="none" stroke="${Y}" stroke-width="8" stroke-dasharray="26 14" stroke-linecap="round"/>` + C(196, 1222, 18, '#d99a00') + C(884, 1222, 18, '#d99a00'));
  s += m > .35 ? d : '';
  const sh = t > Q.sim && t < Q.sim + .4 ? Math.sin(t * 60) * 8 : 0;
  s += g(at(mix(1400, 780, back(P(t, Q.masuk - .3, .4), 1.1)) + sh, 1090, 1.1, 6), sim) + pop(t, Q.masuk + .1, 780 + sh, 1090, ban(218, P(t, Q.masuk + .2, .25)));
  return s + lines(t, 340, 165, K, [['KECIL', Q.kecil - .1, Q.tak - .12], ['TAK PERLU', Q.tak - .03, 99]]) + lines(t, 485, 140, B, [['MUAT DALAM POKET', Q.kecil + .55, Q.tak - .12], ['KAD SIM', Q.masuk, 99]]);
}
// ---- D: tukar rangkaian ----
function DD(t) {
  let s = bg('gD', '#5a2be0', '#120640') + dots(t, CY, .3) + neon(t, CY, Y);
  const nm = ['Maxis', 'CelcomDigi', 'U Mobile', 'Yes'], ps = [[235, 770], [845, 770], [215, 1190], [865, 1190]], n = Q.telco.filter(q => t > q - .08).length - 1, rx = 516, ry = 900;
  ps.forEach(([x, y], i) => { const a = n === i, k = P(t, Q.telco[i] - .08, .25); if (k > 0) s += `<path d="M${rx} ${ry}Q${(rx + x) / 2} ${Math.min(ry, y) - 120} ${x} ${y}" fill="none" stroke="${a ? Y : '#ffffff55'}" stroke-width="${a ? 16 : 8}" stroke-dasharray="${a ? '34 24' : '4 26'}" stroke-dashoffset="${(-t * 260).toFixed(1)}" stroke-linecap="round" opacity="${k}"/>`; });
  s += g(at(540, 1170 + Math.sin(t * 3) * 6, .96 * back(P(t, S.d + .25, .45), 1.1)), dev(t));
  ps.forEach(([x, y], i) => { const a = n === i, q = Q.telco[i], e = back(P(t, S.d + .3 + i * .07, .4), 1.2), b = Math.sin(Math.PI * P(t, q - .08, .35)) * .12;
    s += g(at(x, y, e * (1 + b)), R(-190, -118, 380, 236, 44, '#00000033', 'transform="translate(0 12)"') + R(-190, -118, 380, 236, 44, a ? Y : t > q ? W : '#7f5cf0') + [0, 1, 2, 3].map(j => R(-52 + j * 29, -28 - j * 16, 20, 18 + j * 16, 6, t > q - .08 ? (a ? K : B) : '#ffffff55')).join('') + T(nm[i], 0, 68, fit(nm[i], 78, 330), 900, t > q - .08 ? K : '#e6dcff')); });
  return s + lines(t, 330, 150, W, [['BOLEH TUKAR', Q.boleh - .05, 99]]) + lines(t, 470, 150, Y, [['RANGKAIAN', Q.tukar + .2, 99]]);
}
// ---- E: 10 peranti, sehingga 8 jam ----
function E(t) {
  const m = io(P(t, Q.bat2 - .15, .4)), cx = 540, cy = 1060;
  let s = bg('gE', mixc('#23b6ff', '#0f9a5a', m), mixc('#0b4fd0', '#04392a', m)) + dots(t, W, .28);
  if (m < 1) for (let i = 0; i < 10; i++) { const k = P(t, Q.sambung + .1 + i * .09, .35), a = i / 10 * 6.283 - 1.57 + t * .12, r = 395 * (1 - m); if (k > 0) { const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 1.08; s += g('', L(`M${cx - 20} ${cy - 60}L${x.toFixed(1)} ${y.toFixed(1)}`, '#ffffff88', 7, out(k)), 1 - m) + g(at(x, y, 1.12 * back(k) * (1 - m)), C(0, 0, 70, W) + ICO[i % 5]); } }
  if (m > 0) { const f = io(P(t, Q.hingga, .95)), r = 420, a = f * 6.282, e = [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
    s += g('', C(cx, cy, r, '#ffffff14') + C(cx, cy, r, 'none', 'stroke="#ffffff33" stroke-width="40"') + (f >= .999 ? C(cx, cy, r, 'none', `stroke="${Y}" stroke-width="40"`) : f > 0 ? `<path d="M${cx} ${cy - r}A${r} ${r} 0 ${f > .5 ? 1 : 0} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="${Y}" stroke-width="40" stroke-linecap="round"/>` : '') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => g(`translate(${cx} ${cy}) rotate(${i * 45})`, R(-5, -360, 10, 34, 5, W))).join(''), m) + g(at(e[0], e[1]), C(0, 0, 32, W), m); }
  s += g(at(cx, cy, mix(.72, .84, m) * back(P(t, S.e + .25, .45), 1.1), Math.sin(t * 2) * 2), dev(t));
  const c = Math.min(10, Math.floor((t - Q.sambung) / .085));
  if (m < .5 && c > 0) s += pop(t, Q.sambung, 540, 1620, R(-190, -62, 380, 124, 62, K) + T(c + ' / 10', 0, 28, 84, 900, Y));
  if (m > .5) s += pop(t, Q.lapan - .08, 540, 1530, R(-250, -92, 500, 184, 92, Y) + T('8 jam', 0, 42, 130, 900, K)) + up(t, Q.lapan + .1, T('ikut spesifikasi pengeluar', 540, 1684, 46, 700, W), 20);
  return s + lines(t, 320, 150, W, [['SAMPAI', Q.sambung, Q.bat2 - .12], ['BATERI', Q.bat2 - .02, 99]]) + lines(t, 460, 150, Y, [['10 PERANTI', Q.puluh - .06, Q.bat2 - .12], ['SEHINGGA 8 JAM', Q.hingga - .05, 99]]);
}
// ---- F: percubaan, pelan data, semak harga dan liputan ----
function F(t) {
  let s = bg('gF', '#0c3a8c', N) + dots(t, CY, .28) + neon(t, Y, CY);
  s += L('M190 740V1420', '#ffffff33', 14) + L('M190 740V1040', Y, 14, io(P(t, Q.lepas - .1, .6))) + L('M190 1040V1420', Y, 14, io(P(t, Q.jadi - .1, .5)));
  const card = (q, y, h, c, ic, a, b) => pop(t, q, 190, y, C(0, 0, 92, c) + ic) + up(t, q + .06, R(310, y - h / 2, 690, h, 44, W) + `<text x="360" y="${y - 6}" font-size="${fit(a, 78, 600)}" font-weight="900" fill="${K}">${a}</text><text x="360" y="${y + 62}" font-size="50" font-weight="700" fill="${G}">${b}</text>`, 60);
  s += card(Q.ada + .2, 740, 220, '#fff', g(at(0, 8, 1.05), gift), '3 hari percuma', 'ikut tawaran penjual');
  s += card(Q.pelan - .12, 1060, 220, PU, wifi(W, 3).replace(/^/, '<g transform="translate(0 38) scale(.62)">') + '</g>', 'Beli pelan data', 'selepas percubaan');
  s += pop(t, Q.semak - .1, 190, 1400, C(0, 0, 92, Y) + C(-8, -8, 36, 'none', `stroke="${K}" stroke-width="13"`) + L('M19 19L44 44', K, 15));
  [['Harga', Q.harga], ['Liputan', Q.liput]].forEach(([n, q], i) => { const x = 477 + i * 356, o = P(t, q + .02, .2); s += up(t, Q.semak + i * .06, R(x - 167, 1300, 334, 200, 44, mixc('#ffffff', '#d5f5e2', o)) + T(n, x, 1378, 74, 900, K) + C(x, 1442, 38, 'none', `stroke="${GR}" stroke-width="8"`), 60) + (o > 0 ? g(at(x, 1442, back(P(t, q, .35))), check(44, OK, P(t, q + .05, .25))) : ''); });
  return s + lines(t, 330, 150, W, [['ADA PERCUBAAN', Q.ada - .05, Q.jadi - .12], ['SEMAK DULU', Q.jadi, 99]]) + lines(t, 470, 150, Y, [['PERCUMA', Q.percuma - .08, Q.jadi - .12], ['SEBELUM BELI', Q.semak - .05, 99]]);
}
// ---- G: link bio dan follow ----
function H(t) {
  let s = bg('gG', '#1b3fae', N) + rays(t, 540, 780, 1100, CY, .09) + dots(t, CY, .35);
  s += lines(t, 310, 165, Y, [['BERMINAT?', Q.minat - .08, 99]]);
  s += g(at(400, 780, 1.02 * back(P(t, S.g + .3, .5), 1.2), -8 + Math.sin(t * 2) * 2), dev(t)) + pop(t, S.g + .55, 770, 700, logo(t, S.g + .5), 0, .42);
  s += pop(t, S.g + .8, 770, 950, R(-195, -54, 390, 108, 54, W) + T('Flymodem M86', 0, 17, 49, 900, K));
  const h1 = P(t, Q.link, .4), h2 = P(t, Q.gotg2 + .1, .4), on = h2 > .3, c1 = io(P(t, Q.tekan - .25, .5)), c2 = io(P(t, Q.follow - .1, .45)), pr = h => 1 - .08 * Math.sin(Math.PI * h);
  const ring = (h, x, y, w, hh, r, c) => h > 0 && h < 1 ? R(x - h * 40, y - h * 40, w + h * 80, hh + h * 80, r + h * 40, 'none', `stroke="${c}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`) : '';
  s += pop(t, Q.tekan - .2, 540, 1235, g(`scale(${pr(h1).toFixed(3)})`, R(-450, -88, 900, 176, 44, Y) + g(at(-350, 0, 1.05), linkI(K)) + IT('LINK DI BIO', 70, 36, 120, K, 640))) + ring(h1, 90, 1147, 900, 176, 44, Y);
  s += pop(t, Q.follow - .12, 540, 1430, g(`scale(${pr(h2).toFixed(3)})`, R(-340, -80, 680, 160, 80, on ? OK : RED) + T(on ? 'Following' : 'Follow', on ? 54 : 0, 35, 100, 900, W) + (on ? L('M-262 2L-240 26L-200 -24', W, 17, P(t, Q.gotg2 + .25, .25)) : ''))) + ring(h2, 200, 1350, 680, 160, 80, CY);
  s += up(t, Q.gotg2 - .1, T('@GadgetOnTheGoMY', 540, 1615, fit('@GadgetOnTheGoMY', 120), 900, W), 40);
  const go = P(t, Q.gotg2 + .9, .4);
  s += g(at(mix(mix(1020, 880, c1), 850, c2) + go * 90, mix(mix(1750, 1255, c1), 1440, c2) + go * 120, 1.35 * (1 - .15 * Math.sin(Math.PI * h1) - .15 * Math.sin(Math.PI * h2))), cursor, P(t, Q.tekan - .25, .1) * (1 - go));
  for (const [q, y] of [[Q.link + .1, 1235], [Q.gotg2 + .2, 1430]]) for (let i = 0; i < 24; i++) { const u = P(t, q + rnd(i) * .15, 1.4); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 400); s += g(at(540 + Math.cos(a) * d, y + Math.sin(a) * d * .8 + u * u * 240, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [CY, PU, Y, W][i % 4]), 1 - u); } }
  return s;
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F], ['g', H]]; let f = A, pv = null, k = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  if (!pv || k >= .6) return f(t);
  // peralihan: gelang logo membesar dari tengah, babak baharu di dalamnya
  const r = o => Math.max(0, io(P(k, o, .5)) * 1180);
  return pv(t) + C(540, 960, r(0), LB) + C(540, 960, r(.035), W) + C(540, 960, r(.06), Y) + `<clipPath id="tr">${C(540, 960, r(.09), W)}</clipPath><g clip-path="url(#tr)">${f(t)}</g>`;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('900 40px Fig'), document.fonts.load('700 40px Fig'), ...imgs]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
