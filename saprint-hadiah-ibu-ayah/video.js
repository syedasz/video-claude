// SA Print video 3: Hadiah Gambar untuk Ibu Ayah. Motion 9:16, SVG sahaja (tiada imej dijana). Setiap frame dilukis daripada masa t (saat)
const DUR = 31;
const S = { b: 3.75, c: 7.6, d: 11.45, e: 16.65, g: 19.85, f: 25 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { hadiah: .15, apa: .6, buat: 1.95, ibu: 2.15, nangis: 2.37, gembira: 2.85, beg: 4.6, mahal: 4.95, tel: 6.42, baru: 6.86,
  tapi: 8.2, gambar: 8.6, lama: 8.95, rindu: 10.4, pilih: 11.95, gambar2: 12.2, tel2: 12.76, muat: 13.48, cetak: 14.52, sa: 15.55,
  masuk: 17.1, kotak: 17.75, tulis: 18.54, ayat: 19.2, tk1: 21.0, ibu2: 21.7, tk2: 22.55, ayah: 23.28, siapa: 25.45, hadiah2: 26.44, cipta: 27.32, sap: 28.05, my: 28.85 };
const lora = (s, x, y, z, f) => T(s, x, y, fit(s, z, 940, 600, 'Lora'), 600, f, 'font-family="Lora" font-style="italic"');
const tajuk = (t, a, b) => lines(t, 205, 88, W, a, SR) + lines(t, 370, 160, GO, b);
const hatiNaik = (t, a, n, x0, x1, y0, h = 700) => Array.from({ length: n }, (_, i) => { const u = P(t, a + i * .13, 1.5); return u > 0 && u < 1 ? g(at(mix(x0, x1, rnd(i)) + Math.sin(u * 6 + i) * 26, y0 - u * h, .6 + rnd(i + 3) * .9), hati(1, ['#ff6f8f', '#fbe08e', '#ffb3c4'][i % 3]), Math.sin(u * Math.PI)) : ''; }).join('');
// ---- A: hook. Hadiah apa yang buat ibu menangis gembira? ----
function A(t) {
  let s = web(t, 'wA') + C(540, 1150, 640, 'url(#gg)', 'opacity=".45"'); const k = back(P(t, Q.buat - .1, .5), 1.2), w = P(t, Q.nangis, .5);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + t * .25; s += D(`M540 1150L${(540 + Math.cos(a) * 1300).toFixed(0)} ${(1150 + Math.sin(a) * 1300).toFixed(0)}L${(540 + Math.cos(a + .2) * 1300).toFixed(0)} ${(1150 + Math.sin(a + .2) * 1300).toFixed(0)}Z`, '#fbe08e', 'opacity=".06"'); }
  if (k > 0) s += g(at(540, mix(1500, 850, k) + Math.sin(t * 3) * 6, 1.75, Math.sin(t * 2.6) * 2), ibu(t, { m: t > Q.nangis ? 'haru' : 'kagum', w }));
  const b = Math.abs(Math.sin(t * 5.2)) * 22 * (1 - cl(k)), y = mix(1180, 1400, cl(k)) - b;
  s += g(at(540, y, mix(1.32, 1.12, cl(k)), Math.sin(t * 5.2) * 1.6 * (1 - cl(k))), kotakD + g(at(0, -150, 1, Math.sin(t * 10.4) * 2.4 * (1 - cl(k))), tutup) + g(at(-170, 70, 1 + .06 * Math.sin(t * 6)), T('?', 0, 60, 190, 900, '#a01540')) + g(at(170, 70, 1 + .06 * Math.cos(t * 6)), T('?', 0, 60, 190, 900, '#a01540')));
  return s + hatiNaik(t, Q.gembira, 8, 120, 960, 1300) + lines(t, 205, 88, W, [['Hadiah apa…', -1, Q.buat - .1], ['yang buat ibu', Q.buat - .02, 99]], SR) + lines(t, 370, 160, GO, [['BOLEH TEKA?', -1, Q.buat - .1], ['MENANGIS?', Q.nangis - .06, Q.gembira - .04], ['GEMBIRA?', Q.gembira, 99]]);
}
// ---- B: bukan beg, bukan telefon ----
const begI = L('M-120 -130C-120 -330 120 -330 120 -130', '#8a5a2a', 26) + D('M-250 -140H250L290 200Q290 240 250 240H-250Q-290 240 -290 200Z', '#c98a4a') + D('M-250 -140H250L262 -30Q0 70 -262 -30Z', '#a86a30') + R(-44, -26, 88, 72, 14, GO) + C(0, 12, 12, '#8a5a2a') + L('M-262 206H262', '#e2b078', 6);
const telI = R(-160, -290, 320, 580, 54, '#1c1c28', 'stroke="#c9ced8" stroke-width="10"') + R(-138, -268, 276, 536, 38, '#5b6fe0') + C(-40, -60, 150, '#8f7bf0', 'opacity=".8"') + C(70, 120, 120, '#ff8fb0', 'opacity=".75"') + R(-138, -268, 276, 536, 38, 'none', 'stroke="#1c1c28" stroke-width="8"') + R(-44, -250, 88, 24, 12, '#0b0b14') + T('BARU', 0, 20, 74, 900, W);
const pangkah = (t, a) => { const k = P(t, a, .16), j = P(t, a + .16, .16), z = 1 + .5 * (1 - out(P(t, a, .25))); return k > 0 ? g(at(0, 0, z, -6), L('M-230 -230L230 230', W, 84, k) + L('M230 -230L-230 230', W, 84, j) + L('M-230 -230L230 230', '#e5263f', 56, k) + L('M230 -230L-230 230', '#e5263f', 56, j)) : ''; };
function BB(t) {
  let s = web(t, 'wB'); const n = io(P(t, Q.tel - .4, .4)), a = back(P(t, S.b + .3, .5), 1.3), gx = Math.max(0, 1 - Math.abs(t - Q.mahal - .35) / .45) + Math.max(0, 1 - Math.abs(t - Q.baru - .35) / .45);
  s += C(540, 900, 430, '#ffffff16') + C(540, 900, 350, '#ffffff16');
  if (n < 1) s += g(at(540 - n * 1000, 900 + Math.sin(t * 3) * 8, 1.12 * a, Math.sin(t * 2) * 3 - n * 20), begI + g(at(250, -190, 1, 10 + Math.sin(t * 5) * 6), D('M-90 -56H70L110 0L70 56H-90Z', '#fff8ee') + C(74, 0, 11, '#a01540') + T('RM$$', -16, 22, 56, 900, '#a01540')) + pangkah(t, Q.mahal - .05));
  if (n > 0) s += g(at(540 + (1 - n) * 1000, 900 + Math.sin(t * 3) * 8, 1.05, Math.sin(t * 2) * 3 + (1 - n) * 20), telI + pangkah(t, Q.baru - .05));
  s += g(at(540, 1510 + (1 - cl(a)) * 500, 1.18, Math.sin(t * 17) * 5 * cl(gx)), ibu(t, { m: gx > 0 ? 'tenang' : 'senyum' }));
  return s + tajuk(t, [['Bukan', S.b + .3, 99]], [['BEG MAHAL', Q.beg - .06, Q.tel - .35], ['TELEFON BARU', Q.tel - .06, 99]]);
}
// ---- C: gambar lama yang ibu rindu ----
function CC(t) {
  const u = t - S.c, dev = P(t, Q.gambar - .1, 1.1), r = P(t, Q.rindu - .15, .5);
  let s = bg('gC', '#f8e6c4', '#d9a566') + C(860, 200, 620, '#fff6dc', 'opacity=".55"') + D('M1080 0L300 1920H760L1080 900Z', '#fff6dc', 'opacity=".28"') + D('M700 0L-100 1920H120L860 0Z', '#fff6dc', 'opacity=".2"');
  for (let i = 0; i < 26; i++) s += C(rnd(i) * 1080 + Math.sin(t * .7 + i) * 30, ((rnd(i + 7) * 1920 - t * 26) % 1920 + 1920) % 1920, 3 + rnd(i + 4) * 5, W, `opacity="${(.35 + .4 * Math.sin(t * 1.5 + i)).toFixed(2)}"`);
  const jt = (a, x, y, rr, n, w, h) => { const k = P(t, a, .5); return k > 0 ? g(at(x, y - (1 - out(k)) * 500, 1 + .25 * (1 - k), rr + (1 - out(k)) * 20), pf(n, w, h, 18, .55), cl(k * 3)) : ''; };
  s += jt(S.c + .15, 235, 1440, -14, 2, 400, 480) + jt(S.c + .3, 860, 1470, 12, 3, 400, 480) + jt(S.c + .45, 850, 640, 9, 4, 360, 430);
  s += g(at(540, 1010, (1 + u * .025) * back(P(t, S.c + .35, .5), 1.1), -3 + Math.sin(t) * .6), sh(720, 880, 6, .12) + R(-360, -440, 720, 880, 6, '#fffaf0') + foto(1, -322, -402, 644, 690, .5) + R(-322, -402, 644, 690, 0, '#efe4d2', `opacity="${(1 - out(dev)).toFixed(3)}"`) + `<text y="386" font-family="Yell" font-size="86" fill="#7a1230" text-anchor="middle" opacity="${P(t, Q.lama - .1, .4).toFixed(2)}">Ibu &amp; adik, 1998</text>`);
  s += R(0, 0, 1080, 470, 0, 'url(#ct)') + hatiNaik(t, Q.rindu - .1, 9, 160, 920, 1500, 800);
  const l = (tx, a, y, z, f) => { const k = P(t, a, .4); return g(`translate(0 ${((1 - out(k)) * 40).toFixed(1)})`, lora(tx, 540, y, z, f), k); };
  return `<linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#f8e6c4"/><stop offset="1" stop-color="#f8e6c4" stop-opacity="0"/></linearGradient>` + s + l('Tapi gambar lama…', Q.tapi - .05, 235, 104, '#5a0a22') + l('yang ibu rindu', Q.rindu - .55, 385, 134, '#a01540');
}
// ---- D: pilih, muat naik, cetak ----
function DD(t) {
  let s = web(t, 'wD'); const sel = P(t, Q.gambar2, .25), fl = io(P(t, Q.muat - .05, .75)), pr1 = out(P(t, Q.cetak - .05, 1.0)), dn = io(P(t, Q.cetak - .1, .5));
  const xy = i => [-116 + (i % 2) * 232, -190 + (i / 2 | 0) * 270];
  let scr = R(-246, -486, 492, 972, 0, '#fffaf5') + R(-246, -486, 492, 130, 0, M1) + T('Galeri', 0, -388, 48, 800, W) + [0, 1, 2, 3].map(i => { const [x, y] = xy(i), on = i == 0 ? sel : 0; return foto(i + 1, x - 106 + on * 6, y - 122 + on * 6, 212 - on * 12, 244 - on * 12, .35) + (on > 0 ? R(x - 106, y - 122, 212, 244, 8, 'none', `stroke="${OK}" stroke-width="${10 * on}"`) + g(at(x + 78, y - 94, back(sel)), check(32, OK, P(t, Q.gambar2 + .1, .2))) : i ? R(x - 106, y - 122, 212, 244, 0, '#fffaf5', `opacity="${(.5 * sel).toFixed(2)}"`) : ''); }).join('');
  scr += pop(t, Q.muat - .35, 0, 330, R(-196, -52, 392, 104, 52, GO) + T('Muat Naik', 0, 17, 54, 900, M2));
  s += g(at(540, 1420 + dn * 420, 1.02 * back(P(t, S.d + .25, .5), 1), Math.sin(t * 1.8) * 1.2), phone('hD', scr, '#fffaf5'));
  s += g(at(540, 830 + (1 - out(P(t, S.d + .3, .5))) * -900, 1.02), printer(t, pr1, g('', pf(1, 520, 640, 22, .12)), 700));
  if (fl > 0 && fl < 1) { const [x, y] = xy(0); s += g(at(mix(540 + x * 1.02, 540, fl), mix(1420 + y * 1.02, 560, fl), mix(1, .72, fl), mix(0, 4, fl)), pf(1, 330, 390, 14, .3), 1 - P(fl, .85, .15)); }
  s += logo(t, Q.sa - .08, 860, 1480, 320) + burst(t, Q.sa + .05, 860, 1480, 170, 12);
  return s + tajuk(t, [['Pilih gambar di telefon', Q.pilih - .1, Q.muat - .2], ['Terus dari telefon', Q.muat - .05, Q.cetak - .15], ['dengan SA PRINT', Q.cetak - .02, 99]], [['PILIH', Q.gambar2 - .1, Q.muat - .2], ['MUAT NAIK', Q.muat - .02, Q.cetak - .15], ['CETAK', Q.cetak - .02, 99]]);
}
// ---- E: masuk kotak, tulis kad ----
function E(t) {
  let s = web(t, 'wE') + C(540, 1250, 600, 'url(#gg)', 'opacity=".5"');
  const m = P(t, Q.masuk - .1, .55), m2 = P(t, Q.masuk + .25, .55), c = io(P(t, Q.tulis - .3, .5)), y = 1330 + c * 260;
  const jatuh = (k, x, r, el, d) => g(at(x, mix(-500, d, back(k, .8)), 1, r + (1 - k) * 25), el, k > 0 ? 1 : 0);
  s += g(at(540, y, 1.25 * back(P(t, S.e + .25, .45), 1)), kotakB + D('M-280 -170L-200 -240L-120 -176L-30 -250L60 -176L150 -246L280 -170V-100H-280Z', '#ffd9e0') + jatuh(m, -110, -9, pf(1, 330, 400, 14, .12), -230) + jatuh(m2, 120, 8, g('scale(.52)', strip()), -210) + kotakD);
  if (c > 0) { // kad dengan tulisan tangan
    const w1 = P(t, Q.tulis, .55), w2 = P(t, Q.ayat - .15, .5), pen = w2 > 0 ? [mix(-230, 250, w2), 90] : [mix(-290, 290, w1), -30];
    s += g(at(540, 860 + (1 - c) * 900, 1, -3), sh(820, 520, 16, .12) + R(-410, -260, 820, 520, 16, '#fffdf6') + R(-384, -234, 768, 468, 10, 'none', 'stroke="#e8bb42" stroke-width="5"') + `<clipPath id="k1"><rect x="-400" y="-200" width="${(800 * w1).toFixed(1)}" height="220"/></clipPath><clipPath id="k2"><rect x="-400" y="20" width="${(800 * w2).toFixed(1)}" height="190"/></clipPath>` +
      `<g clip-path="url(#k1)"><text y="-20" font-family="Yell" font-size="136" fill="#a01540" text-anchor="middle">Terima kasih</text></g><g clip-path="url(#k2)"><text y="140" font-family="Yell" font-size="124" fill="#a01540" text-anchor="middle">Ibu &amp; Ayah</text></g>` + g(at(330, 180, .8), hati(1, '#e2466b'), P(t, Q.ayat + .3, .2)) +
      g(at(pen[0], pen[1] + Math.sin(t * 40) * 10, 1), `<g transform="rotate(35)">${D('M0 0L-16 -44H16Z', '#f3d2a6') + D('M0 0L-6 -16H6Z', '#3a1a14') + R(-16, -270, 32, 226, 4, GO) + R(-16, -290, 32, 26, 8, '#e2466b')}</g>`, w1 > 0 && w2 < 1 ? 1 : 0));
  }
  return s + tajuk(t, [['Masukkan dalam', Q.masuk - .15, Q.tulis - .25], ['Tulis', Q.tulis - .1, 99]], [['KOTAK', Q.kotak - .1, Q.tulis - .25], ['SATU AYAT', Q.ayat - .4, 99]]);
}
// ---- G: ibu ayah buka hadiah ----
function GG(t) {
  let s = bg('gG', '#fbe3c6', '#e9b58c') + R(0, 1440, 1080, 480, 0, '#b8794c') + R(0, 1440, 1080, 12, 0, '#9a6038');
  s += R(110, 560, 300, 400, 16, '#fff6e2') + R(130, 580, 260, 360, 6, '#ffcf8a') + C(260, 800, 62, '#fff0c0') + L('M260 580V940M130 760H390', '#fff6e2', 14) + D('M90 540Q150 760 96 1000H70V540ZM430 540Q370 760 424 1000H450V540Z', '#c9657f');
  s += g(at(800, 690, 1), R(-150, -110, 300, 220, 10, '#8a4c2a') + foto(3, -134, -94, 268, 188, .1)) + R(60, 1130, 960, 420, 90, '#8f2f48') + R(20, 1230, 130, 330, 60, '#7a2239') + R(930, 1230, 130, 330, 60, '#7a2239');
  const op = back(P(t, S.g + .45, .6), 1.1), ha = P(t, S.g + .95, .5), hr = io(P(t, S.g + 1.15, .5)), a = io(P(t, Q.tk2 + .1, .6)), lean = 5 * a;
  const mi = t < S.g + .55 ? 'senyum' : t < S.g + 1.35 ? 'kagum' : 'haru', ma = t > Q.ayah - .1 ? 'haru' : t > S.g + .8 ? 'gembira' : 'senyum';
  const b = y => Math.sin(t * 2.4 + y) * 5;
  if (a > 0) s += g(at(mix(1500, 905, a), 1010 + b(4), 1.02, -7 * a), anak(t, { m: 'gembira' }));
  s += g(at(690 - a * 40, 1000 + b(1), 1.12, -3 - lean * .5), ayah(t, { m: ma, w: P(t, Q.ayah, .5) * .8 })) + g(at(375, 1040 + b(0), 1.18, 3 + lean * .4), ibu(t, { m: mi, w: P(t, S.g + 1.5, .6) }));
  // kotak dan cahaya
  s += C(520, 1420, 420 * ha, 'url(#gg)', `opacity="${(ha * .9).toFixed(2)}"`) + g(at(520, 1600, .92), kotakB + D('M-280 -170L-200 -230L-120 -176L-30 -240L60 -176L150 -236L280 -170V-100H-280Z', '#ffd9e0') + kotakD) + g(at(520 + op * 420, 1462 - Math.sin(Math.PI * cl(op)) * 260 + op * 190, .92, op * 38), tutup);
  // cetakan dipegang ibu
  if (hr > 0) { const y = mix(1560, 1330, hr); s += g(at(470, y, .98, -5 + Math.sin(t * 2) * 1.2), pf(1, 330, 390, 15, .12)) + lengan(210, 1390, 318, y + 60, '#f3e0cf', .92, -40) + tangan(322, y + 40, 36) + lengan(800, 1420, 634, y + 70, '#2f6f73', .92, 30) + tangan(628, y + 46, 36, KG) + g(at(520, 1600, .92), kotakD); }
  s += hatiNaik(t, S.g + 1.5, 9, 40, 170, 1350, 760) + hatiNaik(t, S.g + 1.6, 9, 940, 1040, 1350, 760);
  s += R(0, 0, 1080, 420, 0, M1) + R(0, 420, 1080, 12, 0, GO);
  return s + tajuk(t, [['Terima kasih,', Q.tk1 - .08, 99]], [['IBU', Q.ibu2 - .06, Q.tk2 - .05], ['AYAH', Q.ayah - .06, 99]]);
}
// ---- F: seruan tindakan ----
function F(t) {
  let s = web(t, 'wF'); s += C(540, 1560, 640, 'url(#gg)', 'opacity=".5"');
  const w = (a, x, y, z, el) => { const k = back(P(t, S.f + a, .5), 1.1); return g(at(x, y + (1 - k) * 700 + Math.sin(t * 2.4 + x) * 6, z, Math.sin(t * 1.8 + x) * 1.6), el); };
  s += w(.35, 175, 1500, .98, ayah(t, { m: 'gembira' })) + w(.5, 905, 1510, .98, anak(t, { m: 'gembira' })) + w(.2, 540, 1470, 1.12, ibu(t, { m: 'gembira' }));
  s += w(.6, 540, 1770, 1, pf(1, 360, 300, 16, .12) + tangan(-184, 20, 32) + tangan(184, 20, 32));
  s += logo(t, S.f + .2, 540, 385, 470 * (1 + .012 * Math.sin(t * 3))) + lines(t, 725, 92, W, [['Siapa yang anda nak', Q.siapa - .05, 99]], SR) + lines(t, 850, 124, GO, [['HADIAHKAN?', Q.hadiah2 - .08, 99]]);
  const h = P(t, Q.my + .25, .35), b = 1 - .07 * Math.sin(Math.PI * h) + (t > Q.my + .8 ? .018 * Math.sin((t - Q.my) * 6) : 0);
  s += pop(t, Q.cipta - .1, 540, 1010, g(`scale(${b.toFixed(3)})`, R(-420, -90, 840, 206, 103, '#1c0008', 'opacity=".4"') + R(-420, -103, 840, 206, 103, GO) + R(-406, -89, 812, 178, 89, 'none', 'stroke="#fff6d0" stroke-width="5" opacity=".8"') + `<g transform="skewX(-8)">${T('saprint.my', 0, 42, 126, 900, M2)}</g>`));
  if (h > 0 && h < 1) s += R(120 - h * 60, 907 - h * 60, 840 + h * 120, 206 + h * 120, 103 + h * 60, 'none', `stroke="#fbe08e" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  const c = io(P(t, Q.sap + .05, .6)); s += g(at(mix(1180, 860, c), mix(1500, 1055, c), 1.45 * (1 - .16 * Math.sin(Math.PI * h))), cursor, P(t, Q.sap + .05, .1) * (1 - P(t, Q.my + .75, .3)));
  return s + hatiNaik(t, Q.my + .3, 6, 40, 120, 1500, 520) + hatiNaik(t, Q.my + .35, 6, 960, 1040, 1500, 520);
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['g', GG], ['f', F]]; let f = A, pv = null, k = 0, n = '';
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; }
  if (!pv || k >= .65) return f(t);
  if (n == 'c') return pv(t) + g('', f(t), io(P(k, 0, .6)));            // kenangan: larut perlahan
  if (n == 'g') { const r = io(P(k, 0, .6)), z = 1 + r * 26;                // hati membesar membuka babak hadiah
    return pv(t) + g(at(540, 1000, r * 30), hati(1, GO)) + `<clipPath id="tr"><path transform="translate(540 1000) scale(${(r * 28).toFixed(3)})" d="M0 38C-62 -4 -46 -48 -20 -46C-6 -45 0 -32 0 -28C0 -32 6 -45 20 -46C46 -48 62 -4 0 38Z"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['900 40px Mont', '800 40px Mont', '600 40px Lora', 'italic 600 40px Lora', '40px Yell'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
