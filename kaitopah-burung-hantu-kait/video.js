// KaitOpah video 6: Burung Hantu di Celah Benang. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 34.8;
const S = { b: 5.3, c: 7.75, d: 11.2, e: 15.3, f: 20.2, g: 22.95, h: 29.4 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { cuba: .2, ada: 1.22, celah: 2.1, benang: 2.34, hah: 3.45, burung: 4.07, hantu: 4.39, jom: 5.4, kait: 5.91, kaitO: 6.87, opah: 7.15, mula: 8.1, badan: 8.8, bulat: 9.62, telur: 10.48,
  kem: 11.5, dua: 12.4, mata: 12.81, besar: 13.17, paruh: 13.89, kecil: 14.17, tengah: 14.73, sayap: 15.65, kiri: 16.09, sayap2: 16.85, kanan: 17.33, telinga: 18.41, runcing: 18.77, atas: 19.37,
  eh: 20.5, dia: 21.33, kelip: 21.54, mata2: 21.86, malam: 23.3, dia2: 24.4, jaga: 24.64, rak: 25.04, setiap: 26.42, kaitan: 26.92, penuh: 27.81, kasih: 28.32, sayang: 28.64, nak: 29.8, nama: 30.28, apa: 30.56, komen: 31.08, follow: 32.36, ko: 32.84 };
const KRM = '#fff0d8', HJU = '#8fc49a';
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
document.getElementById('d').innerHTML += `<radialGradient id="lm"><stop offset="0" stop-color="#ffe29a" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><linearGradient id="ky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79a5e"/><stop offset="1" stop-color="#a86d38"/></linearGradient>`;
const pil = (s, x, y, z, c, k = 1, r = 0) => { const w = wid(s, z, 'Fredoka') + z * 1.1; return g(at(x, y, k, r), R(-w / 2, -z * .78 + 8, w, z * 1.56, z * .78, '#5a2210', 'opacity=".25"') + R(-w / 2, -z * .78, w, z * 1.56, z * .78, c, `stroke="${PTH}" stroke-width="7"`) + `<text y="${z * .35}" font-family="Fredoka" font-weight="600" font-size="${z}" fill="#fff" text-anchor="middle">${s}</text>`); };
const tikar = (c, y = 1600) => `<ellipse cx="540" cy="${y + 14}" rx="480" ry="120" fill="#4a1a10" opacity=".2"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="${c}"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="url(#kk)" opacity=".8"/>` + rantai(`M70 ${y}A470 112 0 1 1 70 ${y + .1}Z`, cerah(c, .35), 42);
// papan tajuk kait
const PPD = 'M110 176H970A50 50 0 0 1 1020 226V484A50 50 0 0 1 970 534H110A50 50 0 0 1 60 484V226A50 50 0 0 1 110 176Z';
const PAPAN = D(PPD, '#5a2210', 'opacity=".4" transform="translate(0 16)"') + D(PPD, KRM) + D(PPD, 'url(#kt)', 'opacity=".4"') + rantai(PPD, PINK, 38);
// dinding gulung benang: baris berselang, warna ikut baris
const DW = (() => { const q = [[0, 1, 2, 3, 0, 1], [1, 2, 3, 8, 9, 2], [8, 5, 6, 7, 9, 5], [14, 10, 13, 12, 11, 14], [11, 10, 12, 13, 10, 12], [17, 15, 16, 18, 15, 17], [16, 19, 15, 17, 16, 18]], o = []; q.forEach((r, j) => r.forEach((c, i) => o.push([i * 216 - (j % 2 ? 108 : 0), 60 + j * 300, c]))); return o; })();
const LB6 = [540, 1120];
// ---- A: cari di celah benang ----
function A(t) {
  const k = back(P(t, Q.hah, .55), 1.5), gg_ = t > 2.95 && t < Q.hah ? Math.sin(t * 62) * 7 * P(t, 2.95, .3) : 0;
  let s = R(0, 0, 1080, 1920, 0, '#2a1218');
  const isi = o => DW.filter(([x, y]) => (Math.hypot(x - LB6[0], (y - LB6[1]) * .8) < 330) == o).map(([x, y, c]) => { const a = Math.atan2(y - LB6[1], x - LB6[0]), d = o ? k * 210 : k * 46; return gul(c, x + Math.cos(a) * d + gg_ * (o ? 1 : .3), y + Math.sin(a) * d, 1.08, goyang(t, 1, 1.6, x) + (o ? k * Math.cos(a) * 16 : 0)); }).join('');
  s += isi(false) + isi(true) + R(0, 0, 1080, 1920, 0, 'url(#vg)');
  // mata mengintai, berpindah celah
  const ng = [[540, 1110, -1, .78, [0, .1]], [222, 1420, .98, 1.72, [.9, -.3]], [862, 1420, 1.82, 2.42, [-.9, -.3]], [540, 1110, 2.5, Q.hah + .05, [0, 0]]];
  for (const [x, y, a, b, lk] of ng) { const e = Math.min(out(P(t, a, .16)), 1 - P(t, b - .1, .12)); if (e <= 0) continue; const pt = [lk[0] || Math.sin(t * 5) * .9, lk[1]]; s += g(at(x + gg_, y), `<ellipse rx="250" ry="150" fill="url(#lg2)"/>` + g(at(-62, 0, .56), mata(1, 1, 1 - e, pt)) + g(at(62, 0, .56), mata(1, 1, 1 - e, pt)), cl(e * 3)); }
  if (k > 0) { const h = Math.abs(Math.sin((t - Q.hah) * 6)) * 34 * (1 - P(t, Q.hah + .5, 1)); s += C(540, 1130, 620 * cl(k), 'url(#cw)', 'opacity=".55"') + letus(t, Q.hah, 540, 1100, 620, 18, i => i % 3 ? bunga(48, i % 2 ? '#fffaf0' : '#f7c3cf') : hati(1.2, MAG)) + g(at(540, 1560 - h, 1.32 * k, goyang(t, 3, 6)), hantu({ fl: .5 + .5 * Math.sin(t * 17) * (1 - P(t, Q.hantu + .3, .5)) - .5 * P(t, Q.hantu + .3, .5), b: kelip(t, 4.75) })); }
  return s + PAPAN + g(at(65, 42, .88), baris(t, 328, 160, BR, [['Ada apa di', -1, Q.hah - .1], ['Burung', Q.burung - .12, 99]]) + baris(t, 488, 160, MAG, [['celah benang?', -1, Q.hah - .1], ['hantu!', Q.hantu - .1, 99]]) + baris(t, 412, 210, MAG, [['Hah!', Q.hah - .02, Q.burung - .15]]));
}
// ---- B: jom kait satu, KaitOpah ----
function B6(t) {
  let s = kb(PINK, t) + C(540, 1050, 720, 'url(#cw)', 'opacity=".75"') + naik(t, S.b + .3, 12, 40, 1040, 1500, 900, i => i % 2 ? hati(1.1, MAG) : bunga(46));
  s += letus(t, Q.opah, 540, 1180, 640, 16, i => i % 2 ? bunga(44) : hati(1, MAG));
  s += g(at(540, 1640 + (1 - back(P(t, S.b + .12, .55), 1.3)) * 700, 1, goyang(t, 1.6, 3)), spr('opah', 860));
  s += R(-20, 1590, 1120, 360, 0, 'url(#ky)') + R(-20, 1590, 1120, 22, 0, '#eebd86') + L('M0 1704H1080M0 1814H1080', '#8d5a2c', 4).replace('/>', ' opacity=".35"/>');
  s += pop(t, S.b + .45, 165, 1478, g(at(0, 0, 1, goyang(t, 5, 3)), bola(130, BD, t * 50, 'bB'))) + g(at(915, 1606 - Math.abs(goyang(t, 24, 5)), .5 * back(P(t, S.b + .35, .5), 1.8), goyang(t, 4, 5)), hantu({ fl: Math.max(0, goyang(t, .5, 12)), b: kelip(t, 6.5), lk: [-.8, -.2] }));
  s += g(at(150, 900, .62 * back(P(t, Q.kait - .1, .45), 1.8), -28 + goyang(t, 8, 7)), jarum());
  s += g(at(540, 1660, back(P(t, Q.kaitO - .15, .45), 1.4), goyang(t, .8)), jenama(t, Q.kaitO - .15, 900, .04));
  return s + baris(t, 280, 190, BR, [['Jom,', Q.jom - .1, 99]]) + baris(t, 475, 180, MAG, [['kait satu!', Q.kait - .1, 99]]);
}
// ---- C: badan macam telur ----
function C6(t) {
  const k = io(P(t, Q.mula, 2.3)), n = Math.min(JH.length - 1, Math.max(0, Math.ceil(JH.length * k) - 1)), [jx, jy] = JH[n], Z = 1.4, w = t > Q.telur ? goyang(t - Q.telur, 7 * (1 - P(t, Q.telur, .9)), 16) : 0;
  let s = kb(MINT, t) + C(540, 1150, 700, 'url(#cw)', 'opacity=".7"') + tikar('#e58d9c', 1560);
  s += g(at(540, 1580), bayang(330)) + g(at(540, 1570, Z, w), hantu({ bd: k, m1: 0, m2: 0, p: 0, pr: 0, sl: 0, sr: 0, tl: 0, kk: 0 }));
  const X = 540 + jx * Z, Y = 1570 + jy * Z, af = 1 - P(t, Q.mula + 2.3, .25); s += g(at(0, 0), tali(`M905 1640C${980 + goyang(t, 20, 8)} 1480 ${(X + 210).toFixed(0)} ${(Y + 170).toFixed(0)} ${X.toFixed(0)} ${Y.toFixed(0)}`, BD, 20), af) + g(at(915, 1660), bayang(130) + g(at(0, -60), bola(118, BD, t * 160, 'bC')));
  s += g(at(X + 10, Y - 14, .95, -34 + Math.sin(t * 24) * 8), jarum(), af * P(t, S.c + .15, .2));
  // telur pembanding
  const e = back(P(t, Q.telur - .12, .42), 2); s += g(at(880, 800, e, goyang(t, 4, 3)), C(0, 0, 148, PTH, `stroke="${ROS}" stroke-width="12"`) + C(-104, 132, 24, PTH, `stroke="${ROS}" stroke-width="10"`) + C(-146, 184, 13, PTH, `stroke="${ROS}" stroke-width="8"`) + g(at(0, 98, .32), D(TELUR, '#f6d9b4', 'stroke="#b98348" stroke-width="18"') + `<ellipse cx="-80" cy="-420" rx="40" ry="74" fill="#fff" opacity=".7" transform="rotate(18 -80 -420)"/>`));
  const br = JH[n][4] + 1; if (t > Q.mula && k < 1) s += pil(`baris ke-${br}`, 215, 690, 58, MAG, back(P(t, Q.mula, .35), 2), -5);
  return s + baris(t, 270, 160, BR, [['Mula dengan', Q.mula - .1, Q.bulat - .12], ['Bulat macam', Q.bulat - .08, 99]]) + baris(t, 460, 180, MAG, [['badan', Q.badan - .1, Q.bulat - .12], ['telur', Q.telur - .1, 99]]);
}
// ---- D: dua mata, paruh ----
function D6(t) {
  const Z = 2.15, a = P(t, Q.dua - .35, .75), b = P(t, Q.mata - .2, .8), p = back(P(t, Q.besar + .22, .4), 2.4), pr = back(P(t, Q.paruh - .05, .45), 2.6), lk = t < Q.paruh - .1 ? [Math.sin(t * 7) * .7, 0] : [0, mix(0, 1, io(P(t, Q.paruh, .3))) * (1 - P(t, Q.tengah + .2, .3))];
  const sq = 1 + .03 * Math.sin(P(t, Q.paruh, .5) * 6.28);
  let s = kb('#d9c3ee', t) + C(540, 1100, 760, 'url(#cw)', 'opacity=".7"');
  s += `<g transform="translate(540 1970) rotate(${goyang(t, 1.2, 2).toFixed(2)}) scale(${(Z * (2 - sq)).toFixed(3)} ${(Z * sq).toFixed(3)})">${hantu({ m1: a, m2: b, p, pr, sl: 0, sr: 0, tl: 0, kk: 0, lk, b: kelip(t, 14.9) })}</g>`;
  s += letus(t, Q.besar + .25, 540, 1090, 640, 16, i => i % 2 ? hati(1.1, MAG) : bunga(44));
  for (const [q, x, k] of [[a, 316, 1], [b, 764, -1]]) if (q > 0 && q < 1) { const e = titik(q < .75 ? LIN : bul(100), 6), u = e[Math.floor((e.length - 1) * (q < .75 ? q / .75 : (q - .75) / .25))]; s += g(at(x + u[0] * Z, 1093 + u[1] * Z, 1, k * -24 + Math.sin(t * 24) * 6), jarum()); }
  if (pr > 0) s += pil('paruh', 830, 1560, 70, '#d97a1c', back(P(t, Q.paruh + .05, .4), 2), 4) + L('M735 1530C680 1500 640 1450 606 1390', '#d97a1c', 12, P(t, Q.paruh + .15, .3));
  return s + baris(t, 270, 180, BR, [['Dua mata', Q.dua - .1, Q.paruh - .12], ['Paruh kecil', Q.paruh - .08, 99]]) + baris(t, 465, 190, MAG, [['besar', Q.besar - .1, Q.paruh - .12], ['di tengah', Q.tengah - .25, 99]]);
}
// ---- E: sayap dan telinga ----
function E6(t) {
  const sl = io(P(t, Q.kiri - .35, .6)), sr = io(P(t, Q.kanan - .4, .6)), tl = back(P(t, Q.telinga - .05, .5), 2.8), up_ = P(t, Q.atas, .9), hp = Math.abs(Math.sin(up_ * Math.PI * 2)) * 46, tg = Math.sin(P(t, Q.kiri + .2, .5) * 9) * (1 - P(t, Q.kiri + .2, .5)) * 5 - Math.sin(P(t, Q.kanan + .15, .5) * 9) * (1 - P(t, Q.kanan + .15, .5)) * 5;
  let s = kb('#bfe0c4', t) + C(540, 1100, 740, 'url(#cw)', 'opacity=".75"') + tikar('#f3cf7a', 1580) + letus(t, Q.kiri + .2, 260, 1180, 330, 9, i => hati(.9, MAG)) + letus(t, Q.kanan + .15, 820, 1180, 330, 9, i => hati(.9, MAG)) + letus(t, Q.runcing, 540, 760, 520, 16, i => i % 2 ? bunga(46) : hati(1, MAG));
  s += g(at(540, 1600), bayang(330 - hp)) + g(at(540, 1590 - hp, 1.42, goyang(t, 1, 2.4) + tg), hantu({ sl, sr, tl, kk: back(P(t, S.e + .2, .4), 2), lk: t < Q.sayap2 - .1 ? [-.9, .5] : t < Q.telinga ? [.9, .5] : t < Q.atas ? [0, -1] : [0, 0], fl: up_ > 0 && up_ < 1 ? Math.abs(Math.sin(up_ * 15)) * .8 : 0, b: kelip(t, 17.95, 19.55) }));
  s += pil('kiri', 170, 1420, 66, '#4a86c5', back(P(t, Q.kiri, .4), 2) * (1 - P(t, Q.telinga - .2, .2)), -5) + pil('kanan', 905, 1420, 66, '#4d8f5c', back(P(t, Q.kanan, .4), 2) * (1 - P(t, Q.telinga - .2, .2)), 5);
  return s + baris(t, 270, 170, BR, [['Sayap kiri', Q.sayap - .1, Q.telinga - .15], ['Telinga', Q.telinga - .1, 99]]) + baris(t, 455, 170, MAG, [['sayap kanan', Q.sayap2 - .1, Q.telinga - .15], ['runcing', Q.runcing - .1, 99]]);
}
// ---- F: eh, dia kelip mata! ----
function F6(t) {
  const z = mix(1.5, 2.1, io(P(t, S.f + .2, 1.2))), h = P(t, Q.mata2 + .3, .7), hp = Math.sin(h * Math.PI) * 60, b = kelip(t, Q.kelip - .06, Q.kelip + .42);
  let s = kb('#fbd98a', t) + `<g opacity=".5" transform="translate(540 1060) rotate(${(t * 9).toFixed(1)})">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-150 -1500H150Z" fill="#fff1c4" transform="rotate(${i * 30})"/>`).join('')}</g>` + C(540, 1100, 720, 'url(#cw)', 'opacity=".7"');
  s += naik(t, Q.mata2, 14, 40, 1040, 1700, 1100, i => hati(1.2, [MAG, '#e5607c'][i % 2])) + g(at(540, 1075 + 400 * z + 20 - hp, z, goyang(t, 1.4, 2)), hantu({ b, lk: [t < Q.dia ? Math.sin(t * 3) * .25 : 0, 0], fl: h > 0 ? Math.abs(Math.sin(h * 12)) * .7 * (1 - h) : 0 }));
  return s + baris(t, 270, 200, BR, [['Eh…', Q.eh - .1, Q.dia - .12], ['Dia kelip', Q.dia - .06, 99]]) + baris(t, 465, 200, MAG, [['mata!', Q.mata2 - .1, 99]]);
}
// ---- G: jaga rak benang pada waktu malam ----
function G6(t) {
  const z = mix(1, 1.13, io(P(t, S.g, 6.3))), ks = P(t, Q.setiap - .1, .6);
  let s = R(0, 0, 1080, 1920, 0, '#7a4a34') + R(0, 0, 1080, 1920, 0, 'url(#kt)', 'opacity=".25"');
  const bar = [[690, [0, 1, 2, 3, 14]], [1060, [5, 6, 7, 9, 8]], [1490, [10, 11, -1, 13, 12]], [1860, [15, 16, 17, 18, 19]]];
  for (const [y, w] of bar) { s += R(-60, y - 320, 1200, 320, 0, '#4a2618', 'opacity=".55"'); w.forEach((c, i) => { if (c >= 0) s += gul(c, 108 + i * 216 + (y == 1490 ? (i < 2 ? -22 : 22) : 0), y - 156, 1.02, (rnd(i + y) - .5) * 5); }); s += R(-60, y, 1200, 40, 6, 'url(#ky)') + R(-60, y, 1200, 10, 4, '#eebd86') + R(-60, y + 40, 1200, 22, 0, '#1c0a10', 'opacity=".35"'); }
  s += R(0, 0, 1080, 1920, 0, '#141a44', 'opacity=".5"') + g(at(540, 1210), C(0, 0, 620, 'url(#lm)', `opacity="${(.62 + .05 * Math.sin(t * 3)).toFixed(2)}"`));
  s += g(at(540, 1496), bayang(150)) + g(at(540, 1486, .68, goyang(t, 1, 1.8)), hantu({ lk: ks > .5 ? [0, 0] : [Math.sin((t - 24) * 2.6) * 1, 0], b: Math.max(kelip(t, 24.1, 25.9), kelip(t, 29)), fl: ks > 0 ? .12 + .1 * Math.sin(t * 4) : 0 }));
  s += g(at(845, 1868, 1, goyang(t, 1, 1.5)), spr('kucing', 300));
  for (let i = 0; i < 3; i++) { const u = ((t - S.g) * .5 + i / 3) % 1; s += g(at(890 + u * 60 + goyang(t, 10, 3, i), 1590 - u * 190, .5 + u * .8, -12), `<text font-family="Capra" font-size="86" fill="#fff" stroke="${BR}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">z</text>`, Math.sin(u * Math.PI)); }
  s = `<g transform="translate(540 1250) scale(${z.toFixed(4)}) translate(-540 -1250)">${s}</g>`;
  // langit malam di atas
  s += `<linearGradient id="mlm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131a46"/><stop offset=".8" stop-color="#1f2760"/><stop offset="1" stop-color="#1f2760" stop-opacity="0"/></linearGradient>` + R(0, 0, 1080, 720, 0, 'url(#mlm)') + g(at(880, 150, .72, goyang(t, 3, 1.4)), C(0, 0, 130, '#ffe9a8', 'opacity=".16"') + D('M26 -84A86 86 0 1 0 70 52A70 70 0 1 1 26 -84Z', '#ffe9a8'));
  for (let i = 0; i < 16; i++) s += C(40 + rnd(i) * 1000, 60 + rnd(i + 9) * 440, 3 + rnd(i + 4) * 4, '#fff', `opacity="${(.35 + .6 * Math.abs(Math.sin(t * 2.4 + i))).toFixed(2)}"`);
  s += ks > 0 ? [[60, 290], [790, 1020]].map(([a, b], j) => naik(t, Q.setiap + j * .06, 11, a, b, 1700, 1000, i => hati(1.2, [MAG, '#f0879a', '#ffd9de'][(i + j) % 3]))).join('') : '';
  return s + baris(t, 370, 160, BR, [['Malam ini, dia', Q.malam - .1, Q.setiap - .12], ['Setiap kaitan', Q.setiap - .08, 99]]) + baris(t, 540, 150, MAG, [['jaga rak benang', Q.jaga - .1, Q.setiap - .12], ['penuh kasih sayang', Q.penuh - .1, 99]]);
}
// ---- H: nak bagi nama apa? ----
function H6(t) {
  const k = back(P(t, S.h + .2, .5), 1.5), tg = back(P(t, Q.nama - .1, .45), 1.9);
  let s = kb('#f8dcc0', t) + C(540, 1000, 760, 'url(#cw)', 'opacity=".75"') + naik(t, Q.apa, 16, 40, 1040, 1500, 1000, i => i % 2 ? hati(1.1, MAG) : bunga(44)) + tikar('#a9d8b8', 1390);
  s += g(at(540, 1410), bayang(260)) + g(at(540, 1400 - Math.abs(goyang(t, 14, 4.4)), 1.05 * k, goyang(t, 2.4, 2.2)), hantu({ lk: [Math.sin(t * 2.2) * .6, t < Q.komen ? 0 : .6], b: kelip(t, 30.9, 32.7), fl: t > Q.follow ? Math.abs(Math.sin(t * 9)) * .6 : 0 }) + (tg > 0 ? g(at(0, -232, tg * .92, goyang(t, 3, 3.4)), L('M-120 -14Q0 -60 120 -14', ROS, 9) + R(-158, -14, 316, 148, 30, PTH, `stroke="${ROS}" stroke-width="9"`) + `<text y="36" font-family="Fredoka" font-weight="600" font-size="42" fill="${ROS}" text-anchor="middle">nama saya</text><text y="110" font-family="Capra" font-size="${(86 * (1 + .1 * Math.sin(t * 9))).toFixed(1)}" fill="${BR}" text-anchor="middle">?</text>`) : ''));
  [['Mocha?', 178, 620, '#7a47a8'], ['Bulan?', 912, 620, '#4a86c5'], ['Comel?', 930, 830, '#4d8f5c']].forEach(([n, x, y, c], i) => { s += pil(n, x + goyang(t, 6, 2, i), y + goyang(t, 8, 2.4, i), 62, c, back(P(t, Q.apa + .15 + i * .22, .4), 2), [-7, 6, -4][i]); });
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.komen - .12, 540, 1590, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T(t < Q.follow - .15 ? 'Komen nama dia!' : 'Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1500 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += g(at(540, 1785, back(P(t, Q.ko - .1, .45), 1.4), goyang(t, .8)), jenama(t, Q.ko - .1, 440, .03));
  return s + baris(t, 280, 170, BR, [['Nak bagi', Q.nak - .1, 99]]) + baris(t, 470, 180, MAG, [['nama apa?', Q.nama - .1, 99]]);
}
function frame(t) {
  const Z = [['b', B6, [MAG, PTH, '#f5a94e']], ['c', C6, [ROS, PTH, '#8fcfae']], ['d', D6, [UNG, PTH, '#f3c12c']], ['e', E6, [MAG, PTH, '#8fcfae']], ['f', F6, [OR, PTH, ROS]], ['g', G6, []], ['h', H6, [MAG, PTH, UNG]]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'g') { const r = io(P(k, 0, .6)), e = 1240 * (1 - r); return `${pv(t)}<clipPath id="tr"><path d="M0 0H1080V${(960 - e * .78).toFixed(1)}Q540 ${(1160 - e).toFixed(1)} 0 ${(960 - e * .78).toFixed(1)}ZM0 1920H1080V${(958 + e * .78).toFixed(1)}Q540 ${(1158 + e).toFixed(1)} 0 ${(958 + e * .78).toFixed(1)}Z"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
