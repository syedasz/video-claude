// KaitOpah video 2: Dari Benang Jadi Beruang. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 36.5;
const S = { b: 2.9, c: 6.3, f: 25.45, g: 30.45 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { beruang: .4, asal: 1.7, apa: 2.36, cuma: 3.24, segulung: 3.62, benang: 4.1, tangan: 5.06, kait: 5.34, opah: 5.54,
  mula: 6.75, bulatan: 8.1, kecil: 8.58, lagi: 9.55, lagi2: 10.85, sampai: 11.7, kepala: 12.66, badan: 13.85, tangan2: 14.54, kaki: 15.34, telinga: 16.1, semua: 17.0, satu: 18.1,
  isi: 19.8, kapas: 20.05, gebu: 21.06, cantum: 21.8, pasang: 23.06, mata: 23.4, dia: 24.35, senyum: 24.6,
  satu2: 26.0, beruang2: 26.4, banyak: 27.4, kaitan: 27.95, penuh: 29.0, kasih: 29.5, sayang: 29.8, kalau: 31.0, nak: 32.37, nama: 32.8, apa2: 33.1, komen: 33.7, follow: 34.6, ko: 34.95 };
const CO = '#c98f4e', COL = '#8a5526';
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
const masuk = (t, a, x, y, el, r = 0, d = .6) => { const k = P(t, a, d); if (k <= 0) return ''; const b = back(k, 1.6), q = k < 1 ? Math.sin(k * Math.PI) * .08 : 0; return `<g transform="translate(${x} ${(y + (1 - b) * 900).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${(1 - q).toFixed(3)} ${(1 + q).toFixed(3)})">${el}</g>`; };
const tikar = (c, y = 1600) => `<ellipse cx="540" cy="${y + 14}" rx="480" ry="120" fill="#4a1a10" opacity=".2"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="${c}"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="url(#kk)" opacity=".8"/>` + rantai(`M70 ${y}A470 112 0 1 1 70 ${y + .1}Z`, cerah(c, .35), 42);
const WN = ['#f0879a', '#fff0f2', CO];
// ---- A: beruang terurai jadi benang ----
function A(t) {
  const u = (q => q < .5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2)(P(t, 1.3, 1.5)), w = 900, h = w * 1047 / 996, top = 1610 - h, y = mix(top - 20, 1665, u), x = 540 + Math.sin(t * 26) * 330 * Math.min(1, u * 4) * (u < 1 ? 1 : 0), R0 = mix(0, 215, Math.sqrt(u));
  let s = kb('#f8dcc0', t) + C(540, 1100, 660, 'url(#cw)', 'opacity=".7"') + tikar('#e58d9c');
  const tepi = `M0 ${y.toFixed(1)}` + Array.from({ length: 18 }, (_, i) => `q30 ${i % 2 ? 26 : -26} 60 0`).join('') + 'V1700H0Z';
  const b = g(at(540, 1606, 1 + .012 * Math.sin(t * 5), goyang(t, 2, 4) * (1 - u)), spr('beruang', w));
  s += u > 0 ? (u < 1 ? `<clipPath id="ur"><path d="${tepi}"/></clipPath><g clip-path="url(#ur)">${b}</g>` : '') : b;
  if (u > 0) {
    const bx = mix(900, 560, io(P(t, 2.35, .5))), by = mix(1480, 1420, u);
    if (u < 1) s += tali(`M${x.toFixed(0)} ${y.toFixed(0)}C${(x + 120).toFixed(0)} ${(y - 130).toFixed(0)} ${bx + 60} ${(y - 60).toFixed(0)} ${bx} ${(by - R0).toFixed(0)}`, CO, 24);
    s += g(at(bx, by + R0), bayang(R0 * .95)) + g(at(bx, by), bola(R0, CO, t * 260, 'bA'));
  }
  return s + baris(t, 300, 170, BR, [['Beruang ini', -1, 99]]) + baris(t, 480, 150, MAG, [['asalnya apa?', -1, 99]]);
}
// ---- B: segulung benang di tangan KaitOpah ----
const opahL = (t, r, a, k = 1, id) => lencana(r, '#fae6c8', g(at(0, r * .46 + (1 - back(P(t, a, .6), 1.5)) * r * 1.6, 1, goyang(t, 1.3)), spr('opah', r * 1.56)), k, id);
function BB(t) {
  const n = P(t, Q.tangan - .25, .5), j = Math.abs(Math.sin((t - S.b) * 5)) * 46 * (1 - n);
  let s = kb('#e9a0ab', t) + C(540, 1000, 760, 'url(#cw)', 'opacity=".5"');
  for (let i = 0; i < 10; i++) { const q = i / 10 * 6.283 + t * .2; s += g(at(540 + Math.cos(q) * 600, 1000 + Math.sin(q) * 820, .9, t * 30), i % 2 ? bunga(58) : hati(1, MAG)); }
  const k = io(n), bx = mix(540, 850, k), by = mix(1130, 1500, k) - j, r = mix(330, 170, k);
  s += g(at(540, 1000, back(P(t, Q.tangan - .2, .55), 1.3)), opahL(t, 420, Q.tangan - .1, io(P(t, Q.tangan - .1, .8)), 'lB'));
  s += tali(`M-60 1640C160 1740 ${bx - 220} 1700 ${bx} ${by + r - 14}`, CO, 28) + g(at(bx, mix(1470, 1672, k)), bayang(r)) + g(at(bx, by), bola(r, CO, t * 60, 'bB'));
  s += g(at(540, 1262, 1, goyang(t, .8)), jenama(t, Q.kait - .08, 820, .05)) + letus(t, Q.opah + .1, 540, 1250, 620, 14, i => i % 2 ? bunga(50) : hati(1, '#fff0f2'));
  return s + baris(t, 300, 150, BR, [['Cuma segulung', Q.cuma - .1, Q.tangan - .15], ['di tangan', Q.tangan - .05, 99]]) + baris(t, 500, 180, COL, [['benang', Q.benang - .1, Q.tangan - .15]]);
}
// ---- C: bulatan kait, D: bahagian demi bahagian, E: isi, cantum, mata, senyum ----
const LGK = (() => { let d = '', n = 7, w = 47; for (let a = 0; a <= n * 360; a += 12) { const r = 10 + a / 360 * w, q = a * Math.PI / 180; d += (d ? 'L' : 'M') + (Math.cos(q) * r).toFixed(1) + ' ' + (Math.sin(q) * r).toFixed(1); } return d; })();
const PJ = BHG.kepala, KX = 540, KS = .86, KY = 1640;
const tmp = (n, s = KS) => { const [x, y, w, h] = BHG[n]; return [KX + (x + w / 2 - 498) * s, KY + (y + h / 2 - 1047) * s]; };
// kedudukan berpisah dan masa muncul
const PS = { telingaL: [215, 640, Q.telinga], telingaR: [865, 640, Q.telinga + .12], badan: [540, 1215, Q.badan], kepala: [540, 800, -1], kakiL: [235, 1530, Q.kaki], kakiR: [845, 1530, Q.kaki + .12], tanganL: [175, 1130, Q.tangan2], tanganR: [905, 1130, Q.tangan2 + .12] };
const bhg = (n, x, y, s, r = 0, sy = 1) => `<use href="#b-${n}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)} ${(s * sy).toFixed(4)})"/>`;
const kapas = s => `<g transform="scale(${s})"><circle r="44" fill="#fff"/><circle cx="-40" cy="14" r="32" fill="#fff"/><circle cx="40" cy="12" r="34" fill="#fff"/><circle cx="-16" cy="-30" r="30" fill="#fff"/><circle cx="24" cy="-28" r="28" fill="#fff"/><path d="M-50 24Q-20 50 10 34M14 -6Q34 -22 46 2M-34 -10Q-22 -30 -4 -18" fill="none" stroke="#d9dfe8" stroke-width="6" stroke-linecap="round"/></g>`;
function CDE(t) {
  let s = kb(MINT, t) + C(540, 1050, 760, 'url(#cw)', 'opacity=".7"'); const kp = back(P(t, Q.kepala - .12, .45), 1.6);
  // C
  if (kp < 1 && t < Q.kepala + .3) {
    const k = mix(0, .16, P(t, Q.mula, 1.9)) + .34 * io(P(t, Q.lagi - .35, 1.1)) + .5 * io(P(t, Q.lagi2 - .3, 1.5)), z = mix(2.3, 1, io(P(t, Q.lagi - .4, 2.2))), [hx, hy] = hujung(LGK, 56, k), o = 1 - P(t, Q.kepala - .05, .2), cy = 1080, tx = 540 + hx * z, ty = cy + hy * z;
    s += g('', g(at(0, 0), tali(`M980 1650C1000 1400 ${(tx + 260).toFixed(0)} ${(ty + 160).toFixed(0)} ${tx.toFixed(0)} ${ty.toFixed(0)}`, CO, 24)) + g(at(940, 1700), bayang(150)) + g(at(940, 1560), bola(150, CO, -t * 90, 'bC')) + g(at(540, cy, z), C(0, 18, 20 + 330 * Math.sqrt(k), '#3a1a10', 'opacity=".18"') + C(0, 0, 336 * Math.sqrt(k), gelap(CO, .3)) + rantai(LGK, CO, 56, k)) + g(at(tx, ty, .95, -32 + Math.sin(t * 20) * 7), jarum()), o);
  }
  // D dan E
  const cb = io(P(t, Q.cantum - .1, 1.0)), pf = P(t, Q.kapas, 1.25), sS = mix(.76, KS, cb), lompat = t > Q.senyum ? Math.abs(Math.sin((t - Q.senyum) * 9)) * 46 * (1 - P(t, Q.senyum, .9)) : 0, gg_ = cb >= 1 ? goyang(t, 1.4, 4) : 0;
  let b = '';
  for (const n of Object.keys(PS)) {
    const [px, py, a] = PS[n], k = n == 'kepala' ? kp : back(P(t, a - .12, .42), 2); if (k <= 0) continue;
    const [fx, fy] = tmp(n), m = Math.sin(pf * Math.PI * 5) * .07 * (1 - pf) * (pf > 0 ? 1 : 0), kempis = mix(.86, 1, io(pf)), x0 = n == 'kepala' ? mix(540, px, io(P(t, Q.badan - .5, .5))) : px, y0 = n == 'kepala' ? mix(1080, py, io(P(t, Q.badan - .5, .5))) : py, hz = n == 'kepala' ? mix(1.06, sS, io(P(t, Q.badan - .5, .5))) : sS, f = (1 - cb), i = Object.keys(PS).indexOf(n);
    const x = mix(x0 + goyang(t, 5, 2, i), fx, cb), y = mix(y0 + goyang(t, 6, 2.4, i * 1.3), fy, cb) - Math.sin(cb * Math.PI) * 40, r = goyang(t, 2.4, 2.2, i) * f + (1 - cl(k)) * -40;
    if (cb < 1) b += `<ellipse cx="${x.toFixed(1)}" cy="${(y + BHG[n][3] * hz * .52).toFixed(1)}" rx="${(BHG[n][2] * hz * .42 * cl(k)).toFixed(1)}" ry="16" fill="#3a1a10" opacity="${(.2 * f).toFixed(2)}"/>`;
    b += bhg(n, x, y, hz * k * (kempis + m), r, 1 - m * 1.4);
  }
  if (t > Q.pasang - .2) for (const [n, a] of [['mataL', Q.mata - .1], ['mataR', Q.mata + .1]]) { const k = P(t, a - .25, .3), [x, y] = tmp(n); if (k > 0) b += g('', bhg(n, x, y - (1 - io(k)) * 420, KS * (1 + .9 * (1 - io(k)) + .25 * Math.sin(Math.PI * P(t, a + .05, .25)))), Math.min(1, k * 3)); }
  if (t > Q.senyum - .15) { const k = io(P(t, Q.senyum - .12, .35)), [x, y] = tmp('mulut'), w = BHG.mulut[2] * KS, h = BHG.mulut[3] * KS; b += `<clipPath id="ml"><rect x="${x - w / 2 * k}" y="${y - h}" width="${w * k}" height="${h * 2}"/></clipPath><g clip-path="url(#ml)">${bhg('mulut', x, y, KS)}</g>`; }
  if (cb > 0) s += g('', tikar('#f3cf7a', 1620), cb);
  if (cb >= 1) s += naik(t, Q.senyum, 14, 60, 1020, 1350, 800, i => i % 2 ? hati(1.2, [MAG, '#f0879a'][i % 4 > 1 ? 1 : 0]) : bunga(50));
  s += `<g transform="rotate(${gg_.toFixed(2)} 540 1640) translate(0 ${(-lompat).toFixed(1)})">${b}</g>`;
  // kapas masuk ke setiap bahagian
  if (t > Q.isi - .2 && t < Q.cantum + .1) Object.keys(PS).forEach((n, i) => { for (let j = 0; j < 3; j++) { const k = P(t, Q.isi - .15 + i * .06 + j * .32, .6); if (k > 0 && k < 1) { const e = io(k), [x, y] = PS[n], sx = i % 2 ? 1160 : -80; s += g(at(mix(sx, x, e), mix(y - 260 + j * 90, y, e) - Math.sin(k * Math.PI) * 130, 1 - .75 * P(k, .7, .3), k * 200), kapas(.95), 1 - P(k, .88, .12)); } } });
  // jahitan mencantum
  if (cb > .75 && t < Q.pasang + .5) { const k = io(P(t, Q.cantum + .7, .7)), d = 'M262 1190C400 1262 690 1262 800 1180', p = titik(d, 8), e = p[Math.floor((p.length - 1) * k)], o = 1 - P(t, Q.pasang + .1, .3); s += g('', `<path d="${d}" fill="none" stroke="${MAG}" stroke-width="11" stroke-linecap="round" stroke-dasharray="30 22" clip-path="url(#jh)"/><clipPath id="jh"><rect x="0" y="1000" width="${e[0]}" height="400"/></clipPath>` + g(at(e[0], e[1] + Math.sin(t * 30) * 16, 1, 70), D('M0 0L-9 -60L-7 -190Q0 -206 7 -190L9 -60Z', '#e6e9ee', 'stroke="#7f8896" stroke-width="4"') + `<ellipse cy="-178" rx="2.6" ry="11" fill="#7f8896"/>`, k < 1 ? 1 : 0), o); }
  const T1 = [['Mula dengan', Q.mula - .1, Q.lagi - .2], ['Kait lagi', Q.lagi - .15, Q.sampai - .15], ['sampai jadi', Q.sampai - .08, Q.badan - .25], ['Badan', Q.badan - .1, Q.tangan2 - .12], ['Tangan', Q.tangan2 - .1, Q.kaki - .12], ['Kaki', Q.kaki - .1, Q.telinga - .12], ['Telinga', Q.telinga - .1, Q.semua - .12], ['Semua dikait', Q.semua - .1, Q.isi - .25], ['Isi kapas', Q.isi - .1, Q.cantum - .15], ['Cantumkan', Q.cantum - .1, Q.pasang - .1], ['Pasang mata', Q.pasang - .05, Q.dia - .1], ['Eh, dia', Q.dia - .05, 99]];
  const T2 = [['satu bulatan', Q.bulatan - .35, Q.lagi - .2], ['dan lagi', Q.lagi2 - .2, Q.sampai - .15], ['kepala', Q.kepala - .1, Q.badan - .25], ['satu demi satu', Q.satu - .1, Q.isi - .25], ['bagi gebu', Q.gebu - .3, Q.cantum - .15], ['semua', Q.cantum + .55, Q.pasang - .1], ['senyum!', Q.senyum - .1, 99]];
  const besar = T1.slice(3, 7);
  return s + baris(t, 280, 150, BR, T1.filter(x => !besar.includes(x))) + baris(t, 360, 220, COL, besar) + baris(t, 448, 140, MAG, T2);
}
// ---- F: satu beruang, banyak kaitan, penuh kasih sayang ----
const beruangKosong = (t, s, x0, y0) => ['telingaL', 'telingaR', 'badan', 'kepala', 'mataL', 'mataR', 'mulut', 'kakiL', 'kakiR'].map(n => { const [x, y, w, h] = BHG[n]; return bhg(n, x0 + (x + w / 2 - 498) * s, y0 + (y + h / 2 - 1047) * s, s); }).join('');
const HT = 'M540 1700C-60 1300 -10 640 300 640C440 640 540 760 540 830C540 760 640 640 780 640C1090 640 1140 1300 540 1700Z';
function F(t) {
  const sx = .74, by = 1530, k = io(P(t, Q.banyak - .25, 1.75)), h = P(t, Q.penuh - .1, .62), nd = t > Q.kasih ? Math.max(0, Math.sin((t - Q.kasih) * 8)) * .05 : 0;
  let s = kb(PINK, t) + C(540, 1120, 760, 'url(#cw)', 'opacity=".75"');
  for (let i = 0; i < 9; i++) s += g(at(rnd(i + 11) * 1080, ((rnd(i + 30) * 1900 - t * 40) % 1900 + 1900) % 1900, 1 + rnd(i) * .6, goyang(t, 14, 1.5, i)), hati(1, '#fbdadd'), .9);
  s += naik(t, Q.sayang - .1, 16, 30, 1050, 1500, 900, i => hati(1.2, [MAG, '#e5607c', '#fff0f2'][i % 3]));
  s += D(HT, '#fff3f0', `opacity="${(.55 * k).toFixed(2)}"`) + rantai(HT, MAG, 60, k) + g(at(540, by + 4), bayang(330));
  const p = n => { const [x, y, w, hh] = BHG[n]; return [540 + (x + w / 2 - 498) * sx, by + (y + hh / 2 - 1047) * sx]; }, [ax, ay] = p('hati');
  let b = beruangKosong(t, sx, 540, by); if (h > 0) { const e = io(h); b += bhg('hati', ax, mix(-300, ay, e), sx * (mix(1.9, 1, e) + nd), (1 - e) * -50); }
  const pl = back(P(t, Q.penuh + .35, .35), 2), [lx, ly] = p('tanganL'), [rx, ry] = p('tanganR'); b += bhg('tanganL', lx - (1 - pl) * 46, ly - (1 - pl) * 20, sx, (1 - pl) * 25) + bhg('tanganR', rx + (1 - pl) * 46, ry - (1 - pl) * 20, sx, (1 - pl) * -25);
  s += `<g transform="rotate(${goyang(t, 1.6, 2).toFixed(2)} 540 ${by})">${b}</g>`;
  if (k > 0 && k < 1) { const [x, y, r] = hujung(HT, 60, k); s += g(at(x, y, .75, 150 + Math.sin(t * 22) * 9), jarum()); }
  return s + baris(t, 280, 160, BR, [['Satu beruang', Q.satu2 - .1, Q.banyak - .15], ['Banyak kaitan', Q.banyak - .1, Q.penuh - .15], ['Penuh', Q.penuh - .1, 99]]) + baris(t, 455, 165, MAG, [['kasih sayang', Q.kasih - .1, 99]]);
}
// ---- G: nak bagi nama apa? ----
function G_(t) {
  let s = kb('#f8dcc0', t) + C(540, 1050, 760, 'url(#cw)', 'opacity=".7"') + naik(t, Q.ko, 14, 40, 1040, 1650, 1000, i => i % 2 ? hati(1.1, MAG) : bunga(44));
  s += g(at(540, 250, back(P(t, S.g + .2, .5), 1.3), goyang(t, .8)), jenama(t, S.g + .2, 560, .04));
  s += g(at(540, 1262), bayang(300)) + masuk(t, S.g + .25, 540, 1265 - (t > Q.apa2 ? Math.abs(Math.sin((t - Q.apa2) * 6)) * 24 * (1 - P(t, Q.apa2, 1.6)) : 0), spr('beruang', 540), goyang(t, 2.6, 3));
  const kd = back(P(t, Q.nak - .15, .5), 1.5), nm = ['B', 'u', 'b', 'u', '?'], n = Math.floor(P(t, Q.apa2 + .15, .6) * 5.01), tx = nm.slice(0, n).join('');
  s += g(at(540, 1372, kd, -2 + goyang(t, 1, 2)), R(-345, -78, 690, 190, 34, '#5a2210', 'opacity=".25"') + R(-345, -95, 690, 190, 34, PTH) + R(-327, -77, 654, 154, 24, 'none', `stroke="${MAG}" stroke-width="6" stroke-dasharray="24 16" stroke-linecap="round"`) + `<text x="-285" y="26" font-family="Fredoka" font-weight="600" font-size="74" fill="${BR}">Nama:</text><text x="-50" y="28" font-family="Paci" font-size="84" fill="${MAG}">${tx}</text>` + (Math.sin(t * 10) > -.2 && n < 5 ? R(-46 + wid(tx || ' ', 84, 'Paci') * (n ? 1 : 0), -44, 8, 84, 4, BR) : '') + L('M-50 54H290', '#d9b9a0', 6));
  const h = P(t, Q.follow + .2, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.komen - .1, 540, 1590, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T(t < Q.follow - .15 ? 'Komen nama dia!' : 'Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1500 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  return s + baris(t, 480, 130, BR, [['Kalau dia milik anda', Q.kalau - .1, Q.nak - .15], ['Nak bagi nama', Q.nak - .1, 99]]) + baris(t, 635, 160, MAG, [['apa?', Q.apa2 - .1, 99]]);
}
function frame(t) {
  const Z = [['b', BB, [ROS, PTH, '#e9a0ab']], ['c', CDE, [COL, PTH, '#7fc096']], ['f', F, []], ['g', G_, [MAG, PTH, UNG]]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'f') { const r = io(P(k, 0, .65)); return pv(t) + g(at(540, 980, r * 34), D(HD, MAG)) + `<clipPath id="tr"><path transform="translate(540 980) scale(${(r * 32).toFixed(3)})" d="${HD}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
