// SA Print video 5: Photobooth dalam telefon. Motion 9:16, SVG sahaja. Setiap frame dilukis daripada masa t (saat)
const DUR = 30;
const S = { b: 3.7, c: 7.0, d: 13.12, e: 17.05, f: 20.6, g: 24.95 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { photo: .16, dalam: 1.28, telefon: 1.68, boleh: 2.56, tak1: 4.12, beratur: 4.53, tak2: 5.41, daftar: 5.93, pilih: 7.4, templ: 7.72, buka: 8.52, kam: 8.84, n3: 10.36, n2: 11.24, n1: 12.04, senyum: 13.05,
  empat: 14.7, gambar: 15.3, gaya: 16.14, terus: 17.57, nampak: 17.89, hasil: 18.45, percuma: 19.38, suka: 21.06, daftar2: 21.86, simpan: 23.22, kenang: 23.7, cuba: 25.39, skrg: 25.64, sap: 26.5, my: 27.32 };
const KLIK = [13.12, 14.1, 14.95, 15.95];                              // empat tangkapan
const tajuk = (t, a, b, z = 146) => lines(t, 200, 84, W, a, SR) + lines(t, 362, z, GO, b);
const nota = (s, y, o = 1) => o > 0 ? g('', R(540 - wid(s, 40, 700) / 2 - 34, y - 48, wid(s, 40, 700) + 68, 72, 36, '#1c0008', 'opacity=".55"') + T(s, 540, y + 1, 40, 700, W), o) : '';
const konfeti = (t, a, n, x, y, r) => Array.from({ length: n }, (_, i) => { const u = P(t, a + rnd(i) * .15, 1.7); if (u <= 0 || u >= 1) return ''; const q = rnd(i + 5) * 6.28, d = out(u) * (r * .5 + rnd(i + 11) * r); return g(at(x + Math.cos(q) * d, y + Math.sin(q) * d * .8 + u * u * 300, 1, t * 200 + i * 40), R(-14, -8, 28, 16, 4, ['#e8bb42', W, '#ff7d9c', '#8fb0ff'][i % 4]), 1 - u); }).join('');
const hatiNaik = (t, a, n, x0, x1, y0, h = 700) => Array.from({ length: n }, (_, i) => { const u = P(t, a + i * .13, 1.5); return u > 0 && u < 1 ? g(at(mix(x0, x1, rnd(i)) + Math.sin(u * 6 + i) * 20, y0 - u * h, .6 + rnd(i + 3) * .8), hati(1, ['#ff6f8f', '#fbe08e', '#ffb3c4'][i % 3]), Math.sin(u * Math.PI)) : ''; }).join('');
// ---- A: hook. Kabin photobooth masuk ke dalam telefon ----
function A(t) {
  let s = web(t, 'wA') + C(540, 1110, 660, 'url(#gg)', 'opacity=".5"'); const k = io(P(t, Q.dalam - .1, .75)), b = back(P(t, Q.boleh - .05, .4), 2);
  s += R(0, 1690, 1080, 230, 0, '#00000030');
  const sc = mix(1.22, .66, k), y = mix(1080, 1140, k), kb = g(at(0, 0, sc), kabin(t, .75 + .25 * Math.sin(t * 2.2)));
  if (k < 1) s += `<clipPath id="ph0"><rect x="${mix(-300, 268, k).toFixed(1)}" y="${mix(-300, 580, k).toFixed(1)}" width="${mix(1680, 544, k).toFixed(1)}" height="${mix(2600, 1080, k).toFixed(1)}" rx="${(60 * k).toFixed(0)}"/></clipPath>`;
  if (k > 0) s += g(at(540, 1120 + (1 - k) * 1300, 1.12 * (1 + .05 * Math.sin(Math.PI * P(t, Q.boleh, .4))), Math.sin(t * 2.2) * 1.5 * k), phone('hA', k >= 1 ? R(-246, -486, 492, 972, 0, '#ffd9c2') + R(-246, 300, 492, 200, 0, '#e8b08c') + g(at(0, 18, .6), kabin(t, .75 + .25 * Math.sin(t * 2.2))) : '', '#ffd9c2'));
  if (k < 1) s += `<g clip-path="url(#ph0)">${g(at(540, y), kb)}</g>`;
  if (b > 0) s += burst(t, Q.boleh, 540, 1120, 560, 22) + konfeti(t, Q.boleh, 36, 540, 1000, 640) + g(at(850, 1610, b), C(0, 0, 118, W) + check(104, OK, P(t, Q.boleh + .1, .25)));
  return s + lines(t, 210, 84, W, [['Tahu tak?', -1, Q.dalam - .1], ['Photobooth', Q.dalam, Q.boleh - .12], ['Dalam telefon?', Q.boleh, 99]], SR) + lines(t, 375, 160, GO, [['PHOTOBOOTH', -1, Q.dalam - .1], ['DALAM TELEFON?', Q.dalam + .1, Q.boleh - .12], ['BOLEH!', Q.boleh - .04, 99]]);
}
// ---- B: tak perlu beratur, tak perlu daftar ----
function BB(t) {
  let s = web(t, 'wB') + R(0, 1500, 1080, 420, 0, '#00000030'); const go = io(P(t, Q.beratur + .5, .5)), f = back(P(t, Q.tak2 + .05, .45), 1.2), buang = P(t, Q.daftar + .2, .6);
  if (go < 1) { const dn = [[siswa, GENG[2], 'ngantuk'], [ibu, {}, 'tenang'], [siswa, GENG[3], 'ngantuk'], [ayah, {}, 'tenang'], [siswa, GENG[1], 'ngantuk']];
    dn.forEach(([w, o, m], i) => { const x = 60 + i * 235, k = out(P(t, S.b + .2 + i * .06, .4)), u = io(cl(go * 1.5 - i * .1)); s += g(at(x + (1 - k) * 900 - u * 1500, 1080 + (i % 2) * 46 + Math.sin(t * 2 + i) * 6 - Math.abs(Math.sin(u * 12)) * 60, .98, -u * 14), w(t, { ...o, m })); });
    s += g(`translate(${(go * 1200).toFixed(1)} 0)`, [90, 540, 990].map(x => R(x - 14, 1330, 28, 330, 10, GO) + C(x, 1320, 30, GO) + R(x - 70, 1650, 140, 30, 15, GO)).join('') + L('M90 1380Q315 1500 540 1380Q765 1500 990 1380', '#e2466b', 26)); }
  if (f > 0) { const x = 540 + buang * 900, y = 1050 - Math.sin(buang * Math.PI) * 500 + buang * 700;
    s += g(at(x, y, f * (1 - buang * .55), -4 + buang * 520), sh(660, 860, 20, .1) + R(-330, -430, 660, 860, 24, '#fffdf6') + R(-330, -430, 660, 130, 24, '#a01540') + T('BORANG', 0, -340, 76, 900, W) + ['Nama', 'Emel', 'No. telefon', 'Kata laluan', 'Alamat'].map((l, i) => TL(l, -280, -232 + i * 128, 36, 700, '#8a6a70') + R(-280, -212 + i * 128, 560, 64, 14, '#f3e6e0')).join(''));
    if (buang > .25) s += g(at(540, 1080, back(P(t, Q.daftar + .4, .4), 1.6)), C(0, 0, 230, W) + check(204, OK, P(t, Q.daftar + .55, .3))) + burst(t, Q.daftar + .45, 540, 1080, 270, 18); }
  return s + tajuk(t, [['Tak perlu', Q.tak1 - .1, 99]], [['BERATUR', Q.beratur - .08, Q.tak2 + .02], ['DAFTAR', Q.daftar - .08, 99]], 152) + nota('untuk cuba dan lihat hasil', 1600, P(t, Q.daftar + .5, .3));
}
// ---- C dan D: skrin photobooth ----
const FM = [['4R', 124, 180], ['Mini Strip', 74, 190], ['Polaroid', 120, 184], ['Film Strip', 72, 200]];
const fmt = (i, w, h) => i == 3 ? R(-w / 2, -h / 2, w, h, 5, '#15131a') + [0, 1, 2, 3].map(j => R(-w / 2 + 14, -h / 2 + 8 + j * 48, w - 28, 42, 2, ['#ff8fa5', '#8fd0c0', '#ffcf4a', '#a99bf0'][j]) + [-w / 2 + 3, w / 2 - 10].map(x => R(x, -h / 2 + 12 + j * 48, 7, 10, 2, W) + R(x, -h / 2 + 34 + j * 48, 7, 10, 2, W)).join('')).join('') : R(-w / 2, -h / 2, w, h, 5, i == 1 ? '#a01540' : '#fff', 'stroke="#e6d2c4" stroke-width="3"') + (i == 1 ? [0, 1, 2, 3].map(j => R(-w / 2 + 8, -h / 2 + 8 + j * 41, w - 16, 36, 2, ['#ff8fa5', '#8fd0c0', '#ffcf4a', '#a99bf0'][j])).join('') : R(-w / 2 + 9, -h / 2 + 9, w - 18, h - (i == 2 ? 52 : 18), 2, ['#8fd0c0', '', '#ffcf4a'][i]) + C(0, -8, 20, KL));
function skrinPilih(t) { const sel = P(t, Q.templ + .15, .3); let s = R(-246, -486, 492, 972, 0, '#fff9ee') + R(-246, -486, 492, 136, 0, M1) + T('Photobooth', 0, -382, 50, 800, W) + T('1. Pilih template', 0, -282, 42, 800, M2);
  FM.forEach(([l, w, h], i) => { const x = -116 + (i % 2) * 232, y = -120 + (i / 2 | 0) * 288, on = i == 1 ? sel : 0, k = back(P(t, S.c + .3 + i * .07, .4), 1.3); s += g(at(x, y, k * (1 + .06 * on)), R(-106, -132, 212, 268, 24, on > 0 ? '#ffe9b8' : W, `stroke="${on > 0 ? '#e8bb42' : '#eadccf'}" stroke-width="${on > 0 ? 9 : 4}"`) + g('translate(0 -26)', fmt(i, w, h)) + T(l, 0, 118, 34, 800, M2) + (on > 0 ? g(at(88, -112, back(sel, 2)), check(28, OK, P(t, Q.templ + .3, .2))) : '')); });
  return s + g(at(0, 412, 1 - .08 * Math.sin(Math.PI * P(t, Q.kam, .3))), R(-206, -50, 412, 100, 50, t > Q.kam ? '#a01540' : M1) + T('Buka kamera', 0, 16, 50, 800, W)); }
const LENS = [80, 470, 920, 1054];      // kotak kamera pada skrin penuh
function kamera(t) { // fasa kamera, dari buka hingga tangkapan keempat
  const n = KLIK.reduce((a, q, i) => t >= q + .22 ? Math.min(3, i + 1) : a, 0), [x, y, w, h] = LENS; let s = web(t, 'wK');
  s += R(x - 26, y - 26, w + 52, h + 52, 70, '#0b0b16', 'stroke="#d9a441" stroke-width="7"') + `<clipPath id="ln"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="48"/></clipPath><g clip-path="url(#ln)">${gaya(n, x, y, w, h, t)}</g>`;
  const c = (a, b, p, q) => L(`M${a + p * 80} ${b}H${a}V${b + q * 80}`, W, 9); s += c(x + 44, y + 44, 1, 1) + c(x + w - 44, y + 44, -1, 1) + c(x + 44, y + h - 44, 1, -1) + c(x + w - 44, y + h - 44, -1, -1);
  // kiraan 3, 2, 1
  [[3, Q.n3, Q.n2], [2, Q.n2, Q.n1], [1, Q.n1, Q.senyum - .12]].forEach(([d, a, b]) => { if (t >= a - .05 && t < b - .05) { const u = P(t, a - .05, b - a), k = back(P(t, a - .05, .3), 2); s += g(at(540, 650, k * .74), C(0, 0, 200, '#1c0008', 'opacity=".62"') + C(0, 0, 200, 'none', 'stroke="#ffffff55" stroke-width="20"') + `<g transform="rotate(-90)">${L('M200 0A200 200 0 1 1 -200 0A200 200 0 1 1 200 0', '#e8bb42', 20, 1 - u)}</g>` + T(d, 0, 104, 300, 900, W)); } });
  // empat petak kecil di bawah
  for (let i = 0; i < 4; i++) { const q = KLIK[i], k = io(P(t, q + .04, .4)), tx = 195 + i * 230, ty = 1668; s += R(tx - 100, ty - 74, 200, 148, 18, '#ffffff1e', 'stroke="#ffffff70" stroke-width="4" stroke-dasharray="14 10"') + T(i + 1, tx, ty + 22, 60, 900, '#ffffff90');
    if (k > 0) { const ww = mix(w, 200, k), hh = mix(h, 148, k), b = 12 * (k < 1 ? 1 : .6); s += g(at(mix(540, tx, k), mix(y + h / 2, ty, k), 1, (1 - k) * 0 + Math.sin(k * Math.PI) * 8), R(-ww / 2 - b, -hh / 2 - b, ww + 2 * b, hh + 2 * b, 10, W) + gaya(i, -ww / 2, -hh / 2, ww, hh, q, mix(.5, .4, k))); } }
  return s;
}
function CC(t) {
  const z = io(P(t, Q.kam + .15, .6)); let s = '';
  if (z < 1) { s = web(t, 'wC') + C(540, 1100, 640, 'url(#gg)', 'opacity=".5"') + g(at(540, mix(1090, 960, z), 1.14 * back(P(t, S.c + .2, .5), 1) * (1 + z * .3), Math.sin(t * 1.8) * 1.2 * (1 - z)), phone('hC', skrinPilih(t), '#fff9ee')) + (t > Q.templ - .1 ? g(at(mix(900, 560, io(P(t, Q.templ - .1, .35))) , mix(1600, 1010, io(P(t, Q.templ - .1, .35))) + io(P(t, Q.buka, .35)) * 560, 1.4), cursor, 1 - P(z, 0, .3)) : ''); }
  if (z > 0) s += g(at(540, 960, mix(.6, 1, z)) + ' translate(-540 -960)', kamera(t), P(z, .25, .6));
  return s + tajuk(t, [['Mula-mula,', S.c + .3, Q.buka - .12], ['Lepas tu,', Q.buka - .02, Q.n3 - .25], ['Sedia…', Q.n3 - .1, Q.senyum - .15], ['Satu, dua…', 98, 99]], [['PILIH TEMPLATE', Q.pilih - .05, Q.buka - .12], ['BUKA KAMERA', Q.buka, Q.n3 - .25], ['SENYUM!', Q.senyum - .12, 99]]);
}
function DD(t) { let s = kamera(t); for (const q of KLIK) s += flash(t, q, .95); return s + tajuk(t, [['Senyum!', S.d, Q.empat - .15], ['Empat gambar,', Q.empat - .05, 99]], [['4 GAMBAR', Q.empat - .02, Q.gaya - .3], ['4 GAYA!', Q.gaya - .2, 99]], 152); }
// ---- E: terus nampak hasilnya ----
const TP = [[[M1, GO], 'Best Friends'], [['#14356b', '#e8bb42'], 'Good Vibes'], [['#fffaf0', '#e8bb42'], 'Kita Berdua']];
function E(t) {
  let s = web(t, 'wE') + C(540, 1060, 700, 'url(#gg)', 'opacity=".6"'); const k = i => P(t, S.e + .45 + i * .16, .3), n = t < Q.hasil ? 0 : Math.min(2, 1 + Math.floor((t - Q.hasil) / .42)), sw = n ? P(t, Q.hasil + (n - 1) * .42, .22) : 1, pc = back(P(t, Q.percuma - .08, .4), 2.2);
  s += g(at(540, 1080 + Math.sin(t * 2) * 8, 1.3 * back(P(t, S.e + .25, .5), 1.1) * (1 + .07 * Math.sin(Math.PI * cl(sw))), Math.sin(t * 1.4) * 2 - 2), jalur(t, TP[n][0], TP[n][1], k, 1)) + (n && sw < 1 ? burst(t, Q.hasil + (n - 1) * .42, 540, 1080, 480, 16) : '');
  if (pc > 0) s += g(at(835, 640, pc, 12 + Math.sin(t * 5) * 3), D('M' + Array.from({ length: 32 }, (_, i) => { const q = i / 32 * 6.283, r = i % 2 ? 158 : 188; return `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('L') + 'Z', GO) + C(0, 0, 140, 'none', `stroke="${M1}" stroke-width="6" stroke-dasharray="16 10"`) + T('CUBA', 0, -30, 58, 900, M2) + T('PERCUMA', 0, 34, 46, 900, '#a01540')) + konfeti(t, Q.percuma, 26, 835, 640, 460);
  return s + tajuk(t, [['Terus nampak', Q.terus - .05, 99]], [['HASILNYA', Q.hasil - .35, 99]], 152) + nota('Pratonton ada tera air SA PRINT', 462, P(t, Q.percuma + .1, .3));
}
// ---- F: suka? daftar percuma dan simpan ----
function F(t) {
  let s = web(t, 'wF') + C(540, 980, 660, 'url(#gg)', 'opacity=".5"'); const like = P(t, Q.suka - .02, .4), pr2 = P(t, Q.daftar2 + .45, .35), fly = io(P(t, Q.simpan - .15, .65)), al = back(P(t, Q.daftar2 + .75, .5), 1.2);
  if (al > 0) { // album kenangan
    s += g(at(540, 1370, al), sh(760, 520, 34, .12) + R(-380, -260, 760, 520, 36, '#a01540') + R(-356, -236, 712, 472, 24, '#fff6e2') + L('M0 -236V236', '#e0c9a6', 8) + D('M-356 -236H-300V236H-356Z', '#e8bb42', 'opacity=".5"') + `<text x="184" y="20" font-family="Yell" font-size="76" fill="#a01540" text-anchor="middle">Kenangan</text>` + g(at(184, 104, 1), hati(1, '#e2466b'))); }
  const x = mix(540, 370, fly), y = mix(960, 1370, fly) - Math.sin(fly * Math.PI) * 160, sc = mix(1.08, .5, fly) * back(P(t, S.f + .2, .5), 1);
  if (al <= 0 || fly > 0 || true) s += g(at(al > 0 ? mix(540, 370, fly) : 540, al > 0 ? mix(820, 1370, fly) - Math.sin(fly * Math.PI) * 160 : y, al > 0 ? mix(.86, .5, fly) : sc, mix(-3, -6, fly) + Math.sin(t * 2)), jalur(t, TP[0][0], TP[0][1]));
  if (t < Q.daftar2 + .8) { s += g(at(790, 1330, back(like, 2) * (1 + .1 * Math.sin(Math.PI * P(t, Q.suka + .3, .3)))), C(0, 0, 112, W) + g('translate(0 4)', hati(1.75, '#e2466b')), 1 - P(t, Q.daftar2 + .55, .2));
    s += pop(t, Q.daftar2 - .25, 540, 1590, g(`scale(${(1 - .08 * Math.sin(Math.PI * pr2)).toFixed(3)})`, R(-430, -80, 860, 184, 92, '#1c0008', 'opacity=".35"') + R(-430, -92, 860, 184, 92, GO) + T('Daftar Percuma', 0, 28, 88, 900, M2)));
    const c = io(P(t, Q.daftar2, .4)); if (c > 0) s += g(at(mix(1100, 850, c), mix(1850, 1630, c), 1.4 * (1 - .16 * Math.sin(Math.PI * pr2))), cursor); }
  s += hatiNaik(t, Q.suka, 9, 90, 300, 1300, 700) + hatiNaik(t, Q.kenang, 12, 120, 960, 1250, 640) + (fly >= 1 ? burst(t, Q.simpan + .5, 370, 1370, 260, 14) : '');
  return s + tajuk(t, [['Suka?', Q.suka - .05, 99]], [['DAFTAR PERCUMA', Q.daftar2 - .05, Q.simpan - .1], ['SIMPAN KENANGAN', Q.simpan, 99]]) + nota('HD tanpa tera air dikenakan caj', 470, P(t, Q.simpan + .1, .3));
}
// ---- G: seruan tindakan ----
function G2(t) {
  let s = web(t, 'wG') + C(540, 1560, 640, 'url(#gg)', 'opacity=".5"'); const w = (a, x, y, z, r, el) => { const k = back(P(t, S.g + a, .5), 1.1); return g(at(x, y + (1 - k) * 900 + Math.sin(t * 2.4 + x) * 6, z, r + Math.sin(t * 1.8 + x) * 1.6), el); };
  s += w(.45, 175, 1500, 1.04, -5, siswa(t, { ...LIN, m: 'gembira' })) + w(.55, 905, 1470, 1.04, 5, siswa(t, { ...DAN, m: 'gembira' }));
  s += w(.3, 540, 1640, .78, 0, phone('hG', gaya(Math.floor((t - S.g) / .8) % 4, -246, -486, 492, 972, t, .4) + R(-246, 330, 492, 160, 0, '#1c0008', 'opacity=".55"') + C(0, 402, 46, W) + C(0, 402, 56, 'none', 'stroke="#fff" stroke-width="7"'), '#c23a62')) + w(.6, 540, 1640, 1, 0, tangan(-222, 40, 34) + tangan(222, 40, 34));
  for (let i = 0; i < 4; i++) s += flash(t, S.g + .8 * (i + 1), .12);
  s += logo(t, S.g + .15, 540, 380, 450 * (1 + .012 * Math.sin(t * 3))) + lines(t, 755, 124, GO, [['CUBA SEKARANG', Q.cuba - .06, 99]]);
  const h = P(t, Q.my + .25, .35), b = 1 - .07 * Math.sin(Math.PI * h) + (t > Q.my + .8 ? .018 * Math.sin((t - Q.my) * 6) : 0);
  s += pop(t, Q.sap - .3, 540, 910, g(`scale(${b.toFixed(3)})`, R(-420, -90, 840, 206, 103, '#1c0008', 'opacity=".4"') + R(-420, -103, 840, 206, 103, GO) + R(-406, -89, 812, 178, 89, 'none', 'stroke="#fff6d0" stroke-width="5" opacity=".8"') + `<g transform="skewX(-8)">${T('saprint.my', 0, 42, 126, 900, M2)}</g>`));
  if (h > 0 && h < 1) s += R(120 - h * 60, 807 - h * 60, 840 + h * 120, 206 + h * 120, 103 + h * 60, 'none', `stroke="#fbe08e" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  const c = io(P(t, Q.sap + .05, .6)); s += g(at(mix(1180, 860, c), mix(1500, 955, c), 1.45 * (1 - .16 * Math.sin(Math.PI * h))), cursor, P(t, Q.sap + .05, .1) * (1 - P(t, Q.my + .75, .3)));
  return s + up(t, Q.my + .4, T('Cuba percuma, tanpa daftar', 540, 1095, 50, 800, W), 40) + konfeti(t, Q.my + .3, 28, 540, 910, 620);
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F], ['g', G2]]; let f = A, pv = null, k = 0, n = '';
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; }
  if (!pv || n == 'd' || k >= .65) return f(t);
  if (n == 'e') return k < .2 ? pv(t) + bilah(mix(1300, 0, io(k / .2))) : f(t) + bilah(mix(0, 1300, io(P(k, .2, .4))));   // pengatup
  return sapu(k, 'tr', pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['900 40px Mont', '800 40px Mont', '700 40px Mont', '600 40px Lora', 'italic 600 40px Lora', '40px Yell'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
