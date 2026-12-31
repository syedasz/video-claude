// SA Print: Cetak Gambar & Photo Strip Online. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 33.5;
const S = { b: 4.35, c: 10.4, d: 17.75, e: 23.85, f: 28.5 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { banyak: .5, kenang: .9, hanya: 2.1, simpan: 2.74, telefon: 3.62,
  jom: 4.8, cetak: 5.12, sa: 6.0, print: 6.6, gambar: 7.17, photo: 8.12, strip: 8.48, semua: 8.95, online: 9.68,
  satu: 10.87, muat: 11.69, gambar2: 12.4, dua: 12.96, pilih: 13.74, templ: 14.2, tiga: 14.91, cetak2: 15.6, turun: 16.5, hd: 17.12,
  konvo: 18.5, majlis: 19.6, hadiah: 20.35, raya: 21.6, keluarga: 22.4,
  sebab: 24.5, kenang2: 24.95, lebih: 25.82, makna: 26.2, bila: 27.18, pegang: 27.7, cuba: 29.05, skrg: 29.35, sap: 30.2, my: 30.85 };
// ---- A: hook. Gambar tersimpan dalam telefon ----
function A(t) {
  let s = IM('pantai-b', 0, 0, 1080, 1920, 1.1 + t * .02) + R(0, 0, 1080, 1920, 0, M2, 'opacity=".72"') + spark(t);
  const dim = P(t, Q.simpan, .8), names = ['konvo', 'raya', 'pantai', 'majlis', 'keluarga', 'hadiah', 'senja', 'budak2', 'budak3'];
  let gal = R(-246, -486, 492, 972, 0, '#fff');
  for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) { const y = -390 + r * 166 - t * 95; if (y < 500 && y > -640) gal += IM(names[(r * 3 + c * 2 + (r >> 1)) % 9], -240 + c * 162, y, 156, 160, 1, .5, .25); }
  gal += R(-246, -486, 492, 120, 0, '#fff') + T('Galeri', 0, -388, 44, 800, K) + R(-246, -486, 492, 972, 0, '#12000a', `opacity="${(dim * .82).toFixed(2)}"`);
  const lk = back(P(t, Q.telefon - .1, .45)); if (lk > 0) gal += g(at(0, -20, lk * 1.25), L('M-46 -20V-62A46 46 0 0 1 46 -62V-20', CR, 20) + R(-78, -24, 156, 124, 26, GO) + C(0, 26, 15, M2) + R(-7, 28, 14, 38, 7, M2));
  s += g(at(540, 1110, 1.12, Math.sin(t * 1.6) * 1.6), phone('hA', gal, '#fff'));
  // cetakan di sekeliling telefon, disedut masuk
  [['konvo', 170, 820, -11], ['raya', 915, 900, 10], ['keluarga', 165, 1410, 8], ['majlis', 915, 1470, -9]].forEach(([n, x, y, r], i) => { const k = io(P(t, Q.hanya - .1 + i * .13, .6)); if (k < 1) s += g(at(mix(x, 540, k), mix(y + Math.sin(t * 2 + i) * 12, 1080, k), 1 - k * .85, r + k * 60), pr(n, 290, 340, 15, 1, .3), 1 - P(k, .8, .2)); });
  return s + lines(t, 300, 100, W, [['Berapa banyak', -1, Q.hanya - .12], ['yang hanya tersimpan', Q.hanya, 99]], SR) + lines(t, 450, 172, GO, [['KENANGAN…', -1, Q.hanya - .12], ['DALAM TELEFON?', Q.simpan + .45, 99]]);
}
// ---- B: jenama. Poster dibina semula ikut sebutan ----
function BB(t) {
  const m = io(P(t, Q.gambar - .4, .55)); let s = marun(t, 'mB');
  const tb = out(P(t, Q.gambar - .2, .5)); s += g(`translate(0 ${((1 - tb) * 700).toFixed(1)})`, R(0, 1500, 1080, 420, 0, 'url(#bw)') + R(0, 1500, 1080, 10, 0, '#f0bd84') + [1580, 1670, 1780].map((y, i) => L(`M0 ${y}Q400 ${y + 16} 1080 ${y - 8 + i * 8}`, '#8f5524', 4)).join(''));
  const fall = (a, x, y, r, c, sc = 1) => { const k = P(t, a, .45); return g(at(x, y - (1 - out(k)) * 700, sc * (1 + (1 - k) * .3), r + (1 - out(k)) * 30), c, cl(k * 4)); };
  s += fall(Q.gambar + .22, 870, 1370, 8, pr('senja', 350, 416, 17)) + fall(Q.gambar - .05, 655, 1400, -5, pr('keluarga', 460, 450, 19));
  const st = (a, x, r) => { const k = back(P(t, a, .5), 1.2); return k > 0 ? g(at(x, 1410 + (1 - k) * 900, .62, r), strip()) : ''; };
  s += st(Q.photo + .12, 350, 3) + st(Q.photo - .08, 150, -4);
  s += burst(t, Q.sa + .1, 540, 960, 420, 20) + logo(t, Q.jom + .5, 540, mix(980, 300, m), mix(800, 430, m) * (1 + .012 * Math.sin(t * 3)));
  s += lines(t, 420, 190, W, [['JOM CETAK!', Q.jom - .08, Q.gambar - .4]]);
  s += lines(t, 660, 136, W, [['Cetak Gambar', Q.gambar - .05, 99]]) + lines(t, 795, 136, W, [['& Photo Strip', Q.photo - .1, 99]]);
  const o = P(t, Q.online - .2, .35); if (o > 0) s += g(at(540, 925, 1, -3), `<clipPath id="br"><rect x="-400" y="-110" width="${800 * out(o)}" height="220"/></clipPath><g clip-path="url(#br)">${brush}${`<g transform="skewX(-8)">${T('Online', -20, 46, 138, 900, M2)}</g>`}</g>`);
  if (o > 0) { const c = io(P(t, Q.online - .1, .4)), h = P(t, Q.online + .3, .3); s += g(at(mix(1150, 868, c), mix(1200, 935, c), 1.25 * (1 - .18 * Math.sin(Math.PI * h))), cursor); }
  return s + flash(t, Q.gambar + .1, .45) + flash(t, Q.photo + .1, .45);
}
// ---- C: tiga langkah ----
function CC(t) {
  const st = t < Q.dua - .12 ? 0 : t < Q.tiga - .12 ? 1 : 2, m = io(P(t, Q.tiga - .1, .5)); let s = marun(t, 'mC');
  const bar = R(-246, -486, 492, 150, 0, M1) + R(-190, -424, 380, 62, 31, '#ffffff26') + T('saprint.my', 0, -379, 44, 800, W);
  // skrin 1: empat gambar masuk ke dalam kotak
  const box = i => [-112 + (i % 2) * 224, -140 + (i / 2 | 0) * 232], at1 = i => Q.muat - .15 + i * .22, up1 = P(t, Q.muat, 1.15);
  let s1 = T('Muat naik gambar', 0, -276, 40, 800, M2) + [0, 1, 2, 3].map(i => { const [x, y] = box(i), k = P(t, at1(i) + .34, .12); return R(x - 102, y - 102, 204, 204, 20, '#fbeee6', `stroke="${M1}" stroke-width="5" stroke-dasharray="16 12"`) + R(x - 26, y - 5, 52, 10, 5, M1) + R(x - 5, y - 26, 10, 52, 5, M1) + (k > 0 ? IM('budak' + (i + 1), x - 102, y - 102, 204, 204) : ''); }).join('')
    + R(-200, 268, 400, 30, 15, '#f0dcd2') + R(-200, 268, 400 * up1, 30, 15, GO) + (up1 >= 1 ? pop(t, Q.muat + 1.15, 0, 376, check(50, OK, P(t, Q.muat + 1.2, .2))) : T(Math.round(up1 * 100) + '%', 0, 384, 62, 900, M1));
  // skrin 2: pilih template
  const sl = io(P(t, Q.pilih - .3, .4)) - io(P(t, Q.templ - .25, .3)) * 0, sel = P(t, Q.templ - .05, .3), cols = [['#1f3b63', '#e9c46a'], [M1, GO], ['#1d5a4a', '#e9c46a']];
  const s2 = T('Pilih template', 0, -276, 40, 800, M2) + [0, 2, 1].map(i => { const k = back(P(t, Q.dua - .02 + i * .09, .45), 1.2), z = i == 1 ? 1 + .14 * back(sel, 1.5) : 1 - .1 * out(sel); return g(at((i - 1) * mix(158, 164, sl), 60, .46 * z * k), (i == 1 && sel > 0 ? R(-166, -446, 332, 892, 16, 'none', `stroke="${OK}" stroke-width="${16 * sel}"`) : '') + strip(() => 1, cols[i], ['Family', 'Our Day', 'Memories'][i]), i == 1 ? 1 : 1 - .55 * sel); }).join('') + (sel > 0 ? pop(t, Q.templ + .02, 92, -170, check(46, OK, P(t, Q.templ + .1, .2))) : '');
  // skrin 3: siap, cetak atau muat turun
  const hd = P(t, Q.turun - .05, .35), s3 = g(at(0, -30, .66), strip()) + g(at(0, 366, 1 + .1 * Math.sin(Math.PI * hd)), R(-216, -58, 432, 116, 58, hd > 0 ? GO : '#ead9cf') + T('Muat Turun', 0, 17, 56, 900, hd > 0 ? M2 : '#b59a90'));
  const sx = io(P(t, Q.dua - .15, .4)), sy = io(P(t, Q.tiga - .15, .4));
  const px = mix(540, 262, m), py = mix(1000, 1010, m), ps = mix(1, .84, m) * back(P(t, S.c + .3, .5), 1);
  s += g(at(px, py + Math.sin(t * 2) * 6, ps, mix(Math.sin(t * 1.7) * 1.2, -4, m)), phone('hC', `<g transform="translate(${((-sx - sy) * 492).toFixed(1)} 0)">${s1}<g transform="translate(492 0)">${s2}</g><g transform="translate(984 0)">${s3}</g></g>` + bar, '#fffaf5'));
  // gambar terbang masuk (langkah 1)
  if (st == 0) [[90, 620, -20], [1000, 640, 18], [80, 1380, 16], [1010, 1360, -16]].forEach(([x, y, r], i) => { const a = P(t, S.c + .35 + i * .07, .35), k = io(P(t, at1(i), .42)), [bx, by] = box(i); if (k < 1) s += g(at(mix(x, 540 + bx, k), mix(y + Math.sin(t * 3 + i) * 10, 1000 + by, k), mix(1, .75, k) * back(a), r * (1 - k)), pr('budak' + (i + 1), 300, 210, 12)); });
  if (m > 0) { s += g(at(775 + (1 - m) * 600, 850, .92), printer(t, out(P(t, Q.cetak2 - .1, .8)))); }
  if (hd > 0) s += pop(t, Q.hd - .12, 478, 1120, C(0, 0, 92, GO) + C(0, 0, 78, 'none', `stroke="${M2}" stroke-width="5"`) + T('HD', 0, 27, 78, 900, M2), 8);
  // baris ikon poster
  s += [icUp, icTp, icPr].map((ic, i) => (i ? L(`M${270 * i + 90 + 0} 1625H${270 * i + 180}`, i <= st ? '#f5b51e' : '#8d4a5e', 8) : '') + pop(t, S.c + .4 + i * .08, 270 + i * 270, 1625, icon(ic, i <= st), 0, i == st ? 1.12 : .95)).join('');
  const num = (n, a, b) => t > a - .1 && t < b ? pop(t, a - .1, 540, 210, C(0, 0, 66, GO) + T(n, 0, 32, 92, 900, M2)) : '';
  s += num('1', Q.satu, Q.dua - .12) + num('2', Q.dua, Q.tiga - .12) + num('3', Q.tiga, 99);
  return s + lines(t, 400, 118, W, [['Muat Naik Gambar', Q.muat - .3, Q.dua - .2], ['Pilih Template', Q.pilih - .1, Q.tiga - .2], ['Cetak', Q.cetak2 - .08, Q.turun - .15], ['Muat Turun HD', Q.turun - .05, 99]]);
}
// ---- D: untuk setiap majlis ----
const MJ = [['konvo', Q.konvo, 'Konvokesyen', -4], ['majlis', Q.majlis, 'Majlis & Acara', 4], ['hadiah', Q.hadiah, 'Hadiah Istimewa', -3], ['raya', Q.raya, 'Hari Raya', 5], ['keluarga', Q.keluarga, 'Kenangan Keluarga', -2]];
function DD(t) {
  let s = '', lb = ''; const n = MJ.reduce((a, [, q], i) => t >= q - .2 ? i : a, 0);
  MJ.forEach(([k, q], i) => { const o = i ? P(t, q - .2, .35) : 1; if (o > 0 && i >= n - 1) s += g('', IM(k + '-b', 0, 0, 1080, 1920, 1.15), o); });
  s += R(0, 0, 1080, 1920, 0, M3, 'opacity=".5"') + spark(t, GD, .7);
  MJ.forEach(([k, q, l, r], i) => { const a = i ? q - .22 : S.d + .3, u = P(t, a, .42); if (u <= 0 || i < n - 3) return; const age = Math.max(0, t - q), top = i == n;
    s += g(at(540 + (1 - out(u)) * (i % 2 ? 900 : -900), 945 - (1 - out(u)) * 160, 1 + (1 - u) * .15, r + (1 - out(u)) * (i % 2 ? 26 : -26)), pr(k, 800, k == 'keluarga' ? 830 : 940, 26, 1.04 + cl(age, 0, 2) * .05, .35)); 
    if (top) lb = pop(t, i ? q - .06 : q - .15, 540, 1500, g('', (w => R(-w / 2 - 60, -76, w + 120, 152, 76, '#1c0008', 'opacity=".35" transform="translate(0 12)"') + R(-w / 2 - 60, -76, w + 120, 152, 76, GO) + R(-w / 2 - 50, -66, w + 100, 132, 66, 'none', `stroke="${M1}" stroke-width="4"`) + T(l, 0, 28, 80, 900, M2))(wid(l, 80) * .985)), -2); });
  return s + lines(t, 270, 100, W, [['Abadikan setiap', S.d + .3, 99]], SR) + lines(t, 400, 140, GO, [['DETIK ISTIMEWA', S.d + .45, 99]]) + lb + MJ.map(([, q], i) => i ? flash(t, q - .02, .5) : flash(t, q, .4)).join('');
}
// ---- E: sinematik ----
function E(t) {
  const x = io(P(t, Q.bila - .35, .6)), u = t - S.e; let s = IM('pantai', 0, 0, 1080, 1920, 1.02 + u * .028, .5, .5);
  if (x > 0) s += g('', IM('tangan', 0, 0, 1080, 1920, 1.12 - (t - Q.bila) * .025, .5, .55), x);
  s += R(0, 0, 1080, 1920, 0, 'url(#dk)') + spark(t, '#ffe9b0', .6);
  return s + lines(t, 1450, 92, W, [['Kenangan…', Q.kenang2 - .1, Q.bila - .3], ['bila boleh', Q.bila - .02, 99]], SR) + lines(t, 1590, 134, '#ffd968', [['lebih bermakna', Q.lebih - .05, Q.bila - .3], ['dipegang.', Q.pegang - .08, 99]], SR);
}
// ---- F: seruan tindakan ----
function F(t) {
  let s = marun(t, 'mF');
  [['majlis', 130, 1480, -14, .34], ['raya', 955, 1490, 13, .26], ['konvo', 320, 1530, -6, .18], ['keluarga', 770, 1540, 6, .1]].forEach(([n, x, y, r, a]) => { const k = back(P(t, S.f + .3 + a, .6), 1.1); s += g(at(x, y + (1 - k) * 800 + Math.sin(t * 1.8 + x) * 7, 1, r), pr(n, 350, 410, 17, 1, .3)); });
  { const k = back(P(t, S.f + .8, .6), 1.1); s += g(at(545, 1555 + (1 - k) * 900 + Math.sin(t * 2) * 6, .66, 2), strip()); }
  s += burst(t, S.f + .6, 540, 400, 290, 18) + logo(t, S.f + .25, 540, 400, 560 * (1 + .012 * Math.sin(t * 3)));
  s += lines(t, 800, 100, W, [['Cuba Sekarang di', Q.cuba - .05, 99]]);
  const h = P(t, Q.my + .25, .35), b = 1 - .07 * Math.sin(Math.PI * h) + (t > Q.my + .8 ? .018 * Math.sin((t - Q.my) * 6) : 0);
  s += pop(t, Q.sap - .3, 540, 955, g(`scale(${b.toFixed(3)})`, R(-420, -96, 840, 216, 108, '#1c0008', 'opacity=".4"') + R(-420, -108, 840, 216, 108, GO) + R(-406, -94, 812, 188, 94, 'none', 'stroke="#fff6d0" stroke-width="5" opacity=".8"') + `<g transform="skewX(-8)">${T('saprint.my', 0, 42, 126, 900, M2)}</g>`));
  if (h > 0 && h < 1) s += R(120 - h * 60, 847 - h * 60, 840 + h * 120, 216 + h * 120, 108 + h * 60, 'none', `stroke="${GD}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += up(t, Q.my + .5, T('Mudah  •  Pantas  •  Berkualiti', 540, 1165, 52, 800, W), 40);
  const c = io(P(t, Q.sap + .1, .6)); s += g(at(mix(1180, 860, c), mix(1500, 1000, c), 1.45 * (1 - .16 * Math.sin(Math.PI * h))), cursor, P(t, Q.sap + .1, .1) * (1 - P(t, Q.my + .75, .3)));
  for (let i = 0; i < 34; i++) { const u = P(t, Q.my + .3 + rnd(i) * .15, 1.7); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (280 + rnd(i + 11) * 420); s += g(at(540 + Math.cos(a) * d, 955 + Math.sin(a) * d * .8 + u * u * 300, 1, t * 200 + i * 40), R(-14, -8, 28, 16, 4, [GD, W, '#ff7d9c', '#ffe9b0'][i % 4]), 1 - u); } }
  return s;
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F]]; let f = A, pv = null, k = 0, n = '';
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; }
  if (!pv || k >= .65) return f(t);
  if (n == 'e') return pv(t) + g('', f(t), io(P(k, 0, .6)));        // babak sinematik: larut perlahan
  return sapu(k, 'tr', pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['900 40px Mont', '800 40px Mont', '600 40px Lora', 'italic 600 40px Lora', '40px Yell'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
