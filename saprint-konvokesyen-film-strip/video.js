// SA Print video 4: Empat tahun belajar dalam satu film strip (konvokesyen). Motion 9:16, SVG sahaja. Setiap frame dilukis daripada masa t (saat)
const DUR = 34.5;
const S = { p1: 3.95, p2: 7.75, p3: 12.45, p4: 15.85, d: 19.7, e: 23.8, f: 29 };          // pergerakan kamera dan mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { tahun: .48, belajar: .8, muat: 2.32, empat: 2.88, hari: 4.44, pertama: 4.69, beg: 5.57, besar: 6.25, badan: 7.01, malam: 8.2, assign: 9.75, kopi: 10.5, kawan: 11.3,
  kk: 12.9, macam: 14.7, keluarga: 14.98, akhir: 16.54, topi: 17.5, lambung: 17.98, susun: 20.25, semua: 20.7, film: 21.5, strip: 21.8, sa: 22.65,
  u1: 24.45, anda: 24.9, u2: 25.75, ibu: 26.4, u3: 27.55, sahabat: 28.25, tahniah: 29.45, graduan: 30.1, cipta: 31.0, sap: 31.6, my: 32.35 };
const tajuk = (t, a, b) => lines(t, 200, 84, W, a, SR) + lines(t, 352, 140, GO, b);
const konfeti = (t, a, n, x, y, r) => { let s = ''; for (let i = 0; i < n; i++) { const u = P(t, a + rnd(i) * .15, 1.7); if (u > 0 && u < 1) { const q = rnd(i + 5) * 6.28, d = out(u) * (r * .5 + rnd(i + 11) * r); s += g(at(x + Math.cos(q) * d, y + Math.sin(q) * d * .8 + u * u * 300, 1, t * 200 + i * 40), R(-14, -8, 28, 16, 4, ['#e8bb42', W, '#ff7d9c', '#8fb0ff'][i % 4]), 1 - u); } } return s; };
// ---- Kamera menyusur gulungan filem: jauh, petak 1-4, jauh semula ----
const JAUH = [1530, .252, 960, -7], PETAK = i => [i * 1020, 1, 1060, 0];
function kamera(t) { const K1 = [[S.p1, PETAK(0)], [S.p2, PETAK(1)], [S.p3, PETAK(2)], [S.p4, PETAK(3)], [S.d, [1530, .252, 760, 0]]]; let a = JAUH, k = 0, b = JAUH; for (const [q, v] of K1) if (t >= q) { a = b; b = v; k = io(P(t, q, .7)); } const m = a.map((v, i) => mix(v, b[i], k)); if (Math.abs(a[1] - b[1]) < .01 && k > 0 && k < 1) { m[1] = 1 - .1 * Math.sin(Math.PI * k); m[3] = 2.2 * Math.sin(Math.PI * k); } return m; }
const aksi = [t => io(P(t, Q.besar - .1, .5)), t => P(t, Q.kopi - .05, .9), t => P(t, Q.keluarga - .1, .45), t => t > S.d ? 1 : P(t, Q.lambung - .05, .8)];
function gulung(t, op = 1) {
  const [cx, s, y, r] = kamera(t); let c = R(-2600, -660, 8300, 1320, 0, '#15131a');
  const x0 = Math.max(-2600, cx - 720 / s), x1 = Math.min(5700, cx + 720 / s), st = Math.floor(x0 / 78) * 78; c += lubang(st, x1, -634) + lubang(st, x1, 576);
  for (let i = 0; i < 4; i++) { const x = i * 1020; if (Math.abs(x - cx) * s > 540 + 520 * s) continue; const jauh = s < .6, f = jauh && t < S.p1 + .7 ? 0 : aksi[i](t);
    c += petak(i, x - 480, -550, 960, 1100, t, f) + R(x - 480, -550, 960, 1100, 0, 'none', 'stroke="#fbe08e" stroke-width="6"');
    if (t < S.p1 + .35) c += R(x - 480, -550, 960, 1100, 0, '#15131a', `opacity="${(.5 * (1 - P(t, Q.empat - .35 + i * .16, .25))).toFixed(2)}"`);
    c += g(at(x + 300, 470, 1, 0), R(-160, -50, 320, 100, 50, GO) + T('TAHUN ' + (i + 1), 0, 21, 58, 900, M2)); }
  return g(at(540, y, s, r) + ` translate(${(-cx).toFixed(2)} 0)`, c, op);
}
function A(t) { // hingga petak 4 dan zum keluar
  let s = web(t, 'wA'); const o = 1 - P(t, S.p1, .35), z = io(P(t, S.p1, .6));
  if (o > 0) s += C(540, 1300, 640, 'url(#gg)', `opacity="${(.5 * o).toFixed(2)}"`);
  if (o > 0) s += g(at(540, 1500 + z * 700 + Math.sin(t * 2.4) * 8, 1.35, Math.sin(t * 1.8) * 2), siswa(t, { ...GENG[0], jb: 1, tp: 1, m: t > Q.muat && t < S.p1 ? 'kagum' : 'gembira' }));
  s += gulung(t);
  if (o > 0) s += g(`translate(0 ${(z * 700).toFixed(1)})`, lengan(330, 1800, 250, 1190, '#1d2c5e', .95, -60) + tangan(252, 1120, 40) + lengan(750, 1800, 830, 1160, '#1d2c5e', .95, 60) + tangan(828, 1050, 40));
  s += lines(t, 235, 92, W, [['Boleh muat…', -1, Q.muat - .15], ['dalam', Q.muat + .1, S.p1 + .05]], SR) + lines(t, 425, 168, GO, [['4 TAHUN', -1, Q.empat - .35], ['4 GAMBAR?', Q.empat - .1, S.p1 + .05]]);
  s += tajuk(t, [['Hari pertama…', Q.hari - .05, S.p2], ['Malam siapkan', Q.malam, Q.kopi - .15], ['Dan kopi jadi', Q.kopi, S.p3], ['Kawan-kawan', Q.kk - .05, S.p4], ['Dan akhirnya…', Q.akhir - .25, S.d]], [['BEG BESAR!', Q.beg - .05, S.p2], ['ASSIGNMENT', Q.assign - .1, Q.kopi - .15], ['KAWAN BAIK', Q.kawan - .08, S.p3], ['MACAM KELUARGA', Q.macam - .1, S.p4], ['TOPI DILAMBUNG!', Q.topi - .05, S.d]]);
  for (const q of [S.p2, S.p3, S.p4]) s += flash(t, q, .55); return s + flash(t, Q.lambung + .25, .5);
}
// ---- D: susun jadi film strip ----
function DD(t) {
  const k = P(t, Q.film - .2, .5), dr = back(k, 1.1); let s = web(t, 'wA') + gulung(t, 1 - P(t, Q.film - .15, .35));
  if (k <= 0) s += [0, 1, 2, 3].map(i => pop(t, Q.semua - .1 + i * .14, 540 + (i - 1.5) * 257, 985, check(40, OK, P(t, Q.semua + i * .14, .2)))).join('');
  if (k > 0) s += C(540, 1060, 680, 'url(#gg)', `opacity="${(.7 * k).toFixed(2)}"`) + burst(t, Q.strip, 540, 1050, 520, 22) + g(at(540 + 250 * io(P(t, Q.sa - .5, .5)), 1060 - (1 - dr) * 1300, 1.12, 9 * io(P(t, Q.sa - .5, .5))), filem(t)) + g(at(540 - 210 * io(P(t, Q.sa - .5, .5)), 1050 - (1 - dr) * 1300, 1.2, -5 * dr + Math.sin(t * 2)), filem(t));
  return s + logo(t, Q.sa - .08, 540, 1530, 300) + konfeti(t, Q.strip, 30, 540, 1000, 620) + tajuk(t, [['Susun semuanya jadi', Q.susun - .05, 99]], [['FILM STRIP', Q.film - .08, 99]]) + flash(t, Q.film + .1, .4);
}
// ---- E: satu untuk setiap orang ----
function E(t) {
  let s = web(t, 'wE') + R(0, 1560, 1080, 360, 0, '#00000026');
  const L3 = [[190, Q.anda, 'ANDA', g(at(0, 0, .86), siswa(t, { ...GENG[0], jb: 1, tp: 1, m: t > Q.anda ? 'gembira' : 'senyum' }))], [540, Q.ibu, 'IBU AYAH', g(at(62, -30, .72, 4), ayah(t, { m: t > Q.ibu ? 'haru' : 'senyum', w: P(t, Q.ibu, .5) * .7 })) + g(at(-56, 20, .76, -4), ibu(t, { m: t > Q.ibu ? 'haru' : 'senyum', w: P(t, Q.ibu, .5) }))], [890, Q.sahabat, 'SAHABAT', g(at(56, -26, .72, 4), siswa(t, { ...GENG[2], jb: 1, tp: 1, m: t > Q.sahabat ? 'gembira' : 'senyum' })) + g(at(-54, 26, .76, -4), siswa(t, { ...GENG[1], jb: 1, tp: 1, m: t > Q.sahabat ? 'gembira' : 'senyum' }))]];
  L3.forEach(([x, q, l, el], i) => { const k = back(P(t, S.e + .3 + i * .1, .45), 1.1), d = back(P(t, q - .4, .5), 1.1), on = P(t, q - .05, .25);
    s += `<clipPath id="kc${i}"><rect x="${x - 163}" y="1100" width="326" height="500" rx="40"/></clipPath>` + g(`translate(0 ${((1 - k) * 900).toFixed(1)})`, R(x - 163, 1100, 326, 500, 40, on > 0 ? '#fbe3c6' : '#ffffff26') + `<g clip-path="url(#kc${i})">${g(at(x, 1370), el)}</g>` + R(x - 163, 1100, 326, 500, 40, 'none', `stroke="${on > 0 ? '#e8bb42' : '#ffffff60'}" stroke-width="7"`));
    if (d > 0) s += g(at(x, 780 + (1 - d) * 260 + Math.sin(t * 2.4 + i) * 6, .66 * d, Math.sin(t * 1.9 + i * 2) * 2.5), filem(t)) + (on > 0 ? pop(t, q - .05, x, 1635, (w => R(-w / 2 - 26, -44, w + 52, 88, 44, GO) + T(l, 0, 18, 50, 900, M2))(wid(l, 50))) : '');
    s += hatiNaik(t, q, 6, x - 140, x + 140, 1200, 560); });
  return s + tajuk(t, [['Satu untuk', S.e + .35, 99]], [['ANDA', Q.anda - .06, Q.u2 - .05], ['IBU AYAH', Q.ibu - .06, Q.u3 - .05], ['SAHABAT', Q.sahabat - .06, 99]]);
}
const hatiNaik = (t, a, n, x0, x1, y0, h = 700) => Array.from({ length: n }, (_, i) => { const u = P(t, a + i * .13, 1.5); return u > 0 && u < 1 ? g(at(mix(x0, x1, rnd(i)) + Math.sin(u * 6 + i) * 20, y0 - u * h, .5 + rnd(i + 3) * .7), hati(1, ['#ff6f8f', '#fbe08e', '#ffb3c4'][i % 3]), Math.sin(u * Math.PI)) : ''; }).join('');
// ---- F: seruan tindakan ----
function F(t) {
  let s = web(t, 'wF') + C(540, 1560, 640, 'url(#gg)', 'opacity=".5"');
  const w = (a, x, y, z, el) => { const k = back(P(t, S.f + a, .5), 1.1); return g(at(x, y + (1 - k) * 700 + Math.sin(t * 2.4 + x) * 6, z, Math.sin(t * 1.8 + x) * 1.6), el); };
  s += w(.4, 185, 1510, .98, ibu(t, { m: 'gembira' })) + w(.5, 900, 1480, .98, ayah(t, { m: 'gembira' })) + w(.2, 540, 1470, 1.12, siswa(t, { ...GENG[0], jb: 1, tp: 1 }));
  s += w(.6, 540, 1790, 1, lengan(-250, 110, -90, 20, '#1d2c5e', .8, -10) + lengan(250, 110, 90, 20, '#1d2c5e', .8, 10) + D('M-90 -10L0 170L90 -10Z', '#fff6e2') + [[-60, -40, '#ff9ab0'], [0, -66, '#e2466b'], [60, -40, '#ffcf4a'], [-28, -8, '#fff'], [32, -8, '#ff9ab0']].map(([x, y, c]) => C(x, y, 40, c) + C(x, y, 17, '#ffffff', 'opacity=".55"')).join('') + tangan(-62, 40, 32) + tangan(62, 40, 32));
  s += logo(t, S.f + .15, 540, 370, 440 * (1 + .012 * Math.sin(t * 3))) + lines(t, 690, 92, W, [['Tahniah,', Q.tahniah - .05, 99]], SR) + lines(t, 835, 146, GO, [['GRADUAN!', Q.graduan - .08, 99]]);
  const h = P(t, Q.my + .25, .35), b = 1 - .07 * Math.sin(Math.PI * h) + (t > Q.my + .8 ? .018 * Math.sin((t - Q.my) * 6) : 0);
  s += pop(t, Q.cipta - .1, 540, 1000, g(`scale(${b.toFixed(3)})`, R(-420, -90, 840, 206, 103, '#1c0008', 'opacity=".4"') + R(-420, -103, 840, 206, 103, GO) + R(-406, -89, 812, 178, 89, 'none', 'stroke="#fff6d0" stroke-width="5" opacity=".8"') + `<g transform="skewX(-8)">${T('saprint.my', 0, 42, 126, 900, M2)}</g>`));
  if (h > 0 && h < 1) s += R(120 - h * 60, 897 - h * 60, 840 + h * 120, 206 + h * 120, 103 + h * 60, 'none', `stroke="#fbe08e" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  const c = io(P(t, Q.sap + .05, .6)); s += g(at(mix(1180, 860, c), mix(1500, 1045, c), 1.45 * (1 - .16 * Math.sin(Math.PI * h))), cursor, P(t, Q.sap + .05, .1) * (1 - P(t, Q.my + .75, .3)));
  return s + konfeti(t, Q.graduan, 30, 540, 700, 620);
}
function frame(t) {
  if (t < S.d) return A(t); if (t < S.e) return DD(t);
  const [q, f, pv] = t < S.f ? [S.e, E, DD] : [S.f, F, E], k = t - q; return k < .65 ? sapu(k, 'tr', pv(t), f(t)) : f(t);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['900 40px Mont', '800 40px Mont', '600 40px Lora', 'italic 600 40px Lora', '40px Yell'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
