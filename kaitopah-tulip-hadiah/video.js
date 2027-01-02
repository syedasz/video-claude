// KaitOpah video 8: Tulip yang Tak Akan Layu. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 34.9;
const S = { b: 4.75, c: 8.1, d: 12.5, e: 15.9, f: 20.25, g: 24.15, h: 30.0 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { bunga: .26, cantik: .82, tapi: 2.26, esok: 2.58, lusa: 2.86, layu: 3.86, kalau: 5.05, yang: 5.35, ini: 6.25, bunga2: 6.57, kaitO: 6.81, opah: 7.05, kelopak: 8.41, dikait: 8.8, satu: 9.24, satu2: 10.08, kem: 10.84, cantum: 11.44,
  tambah: 12.75, batang: 13.07, hijau: 13.39, dua: 14.43, helai: 14.67, daun: 14.99, satu3: 16.21, tiga: 17.41, eh: 18.45, jadi: 18.85, jambak: 19.17, bungkus: 20.57, ikat: 21.53, reben: 21.85, siap: 22.65, hadiah: 23.25,
  tak: 24.47, air: 25.04, tak2: 25.81, matahari: 26.32, kasih: 27.36, sayang: 27.68, tetap: 28.77, mekar: 29.04, anda: 30.35, tulip: 30.73, warna: 31.05, apa: 31.6, komen: 31.89, follow: 33.17, ko: 33.49 };
const KRM = '#fff0d8', TER = '#d98258';
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
const pil = (s, x, y, z, c, k = 1, r = 0) => { const w = wid(s, z, 'Fredoka') + z * 1.1; return g(at(x, y, k, r), R(-w / 2, -z * .78 + 8, w, z * 1.56, z * .78, '#5a2210', 'opacity=".25"') + R(-w / 2, -z * .78, w, z * 1.56, z * .78, c, `stroke="${PTH}" stroke-width="7"`) + `<text y="${z * .35}" font-family="Fredoka" font-weight="600" font-size="${z}" fill="#fff" text-anchor="middle">${s}</text>`); };
const meja = y => R(-20, y, 1120, 1940 - y, 0, 'url(#ky)') + R(-20, y, 1120, 22, 0, '#eebd86') + L(`M0 ${y + 114}H1080M0 ${y + 224}H1080`, '#8d5a2c', 4).replace('/>', ' opacity=".35"/>');
const tikar = (c, y = 1600) => `<ellipse cx="540" cy="${y + 14}" rx="480" ry="120" fill="#4a1a10" opacity=".2"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="${c}"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="url(#kk)" opacity=".8"/>` + rantai(`M70 ${y}A470 112 0 1 1 70 ${y + .1}Z`, cerah(c, .35), 42);
const sinar = (t, c, y = 1060, o = .5) => `<g opacity="${o}" transform="translate(540 ${y}) rotate(${(t * 9).toFixed(1)})">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-150 -1500H150Z" fill="${c}" transform="rotate(${i * 30})"/>`).join('')}</g>`;
// ---- A: bunga segar, kemudian layu ----
function A(t) {
  const k = io(P(t, Q.tapi, 2.0)), h = P(t, Q.tapi - .1, 2.0) * 2, f = h % 1, mlm = h > 0 && h < 2 ? Math.sin(f * Math.PI) ** 2 : 0;
  let s = kb(mixc('#bfe3f2', '#d9cdb8', k), t) + C(540, 980, 560, KRM) + C(540, 980, 560, 'url(#cw)') + g(at(540, 980), rantai(bul(560), PINK, 46));
  // matahari dan bulan berpusing: hari berlalu
  const a = h * 360; s += `<clipPath id="ta"><circle cx="540" cy="980" r="532"/></clipPath><g clip-path="url(#ta)">${R(0, 400, 1080, 1160, 0, mixc('#cdeefb', '#39427e', mlm))}<g transform="translate(540 1480) rotate(${a.toFixed(1)})">${g(at(320, -690), C(0, 0, 116, '#fff3c0', 'opacity=".45"') + C(0, 0, 76, '#ffd75e'))}${g(at(-320, 690, 1, -a), C(0, 0, 66, '#fdf6d8'))}</g>${D('M0 1400Q260 1250 560 1380T1080 1330V1560H0Z', mixc('#8cc98a', '#3c5a60', mlm))}</g>`;
  s += meja(1560);
  s += g(at(540, 1610), bayang(190)) + g(at(540, 1490), asli(k, t)) + jatuh(t, Q.layu - .7, 700, 1150, 1600, 0) + jatuh(t, Q.layu - .2, 760, 1180, 1630, 2) + jatuh(t, Q.layu + .1, 690, 1200, 1640, 4);
  // balang kaca
  s += D('M430 1250H650L636 1330Q700 1400 690 1520Q684 1600 620 1606H460Q396 1600 390 1520Q380 1400 444 1330Z', '#dff6ff', 'opacity=".42"') + D('M402 1440Q540 1420 678 1440Q700 1596 620 1602H460Q384 1596 402 1440Z', mixc('#8fd3ee', '#b7a77c', k), 'opacity=".5"') + D('M430 1250H650L636 1330Q700 1400 690 1520Q684 1600 620 1606H460Q396 1600 390 1520Q380 1400 444 1330Z', 'none', 'stroke="#fff" stroke-width="10" stroke-linejoin="round"') + L('M424 1420Q410 1480 426 1550', '#fff', 14).replace('/>', ' opacity=".8"/>');
  s += pil('esok', 210, 1420, 70, '#4a86c5', back(P(t, Q.esok - .05, .35), 2), -5) + pil('lusa', 870, 1420, 70, '#7a47a8', back(P(t, Q.lusa - .05, .35), 2), 5);
  return s + baris(t, 270, 180, BR, [['Bunga yang', -1, Q.tapi - .1], ['Esok lusa…', Q.tapi - .05, 99]]) + baris(t, 460, 180, MAG, [['tak akan layu?', -1, Q.tapi - .1], ['layu!', Q.layu - .1, 99]]);
}
// ---- B: ini bunga KaitOpah ----
function B8(t) {
  const k = back(P(t, Q.yang - .05, .6), 1.5), sq = 1 + .05 * Math.sin(P(t, Q.ini, .5) * 6.28);
  let s = kb(PINK, t) + sinar(t, '#ffe3e8') + C(540, 1050, 680, 'url(#cw)', 'opacity=".8"') + naik(t, Q.ini, 14, 40, 1040, 1600, 1000, i => i % 2 ? hati(1.1, MAG) : bunga(44)) + meja(1560);
  s += `<clipPath id="pb"><rect x="0" y="0" width="1080" height="1362"/></clipPath>` + letus(t, Q.yang + .2, 540, 900, 560, 16, i => i % 2 ? bunga(48) : hati(1.1, MAG)) + `<g clip-path="url(#pb)"><g transform="translate(540 ${(1480 + (1 - k) * 940).toFixed(1)}) rotate(${goyang(t, 2.4, 3).toFixed(2)}) scale(1 ${sq.toFixed(3)})">${tulip(0, 0, 0, 1)}</g></g>`;
  s += g(at(540, 1606), bayang(190)) + g(at(540, 1600, 1.06 * back(P(t, S.b + .1, .45), 1.4)), pasu(TER));
  const a = back(P(t, Q.ini + .1, .5), 1.6); s += g(at(165, 1650 + (1 - a) * 500, 1, goyang(t, 3, 5)), spr('kucing', 330)) + g(at(915, 1650 + (1 - a) * 500 - Math.abs(goyang(t, 18, 5)), 1, goyang(t, 2, 5)), spr('arnab', 360));
  return s + g(at(540, 465, back(P(t, Q.kaitO - .15, .4), 1.5), goyang(t, .8)), jenama(t, Q.kaitO - .15, 860, .035)) + baris(t, 270, 180, BR, [['Kalau', Q.kalau - .1, Q.ini - .12], ['Ini bunga', Q.ini - .08, 99]]) + baris(t, 460, 180, MAG, [['yang ini?', Q.yang - .1, Q.ini - .12]]);
}
// ---- C: kelopak dikait, dicantum ----
function C8(t) {
  const k = io(P(t, Q.kelopak + .05, 1.45)), m = io(P(t, Q.kem + .1, .62)), n = Math.min(JK.length - 1, Math.max(0, Math.ceil(JK.length * k) - 1)), [jx, jy, jr] = JK[n], Z = 2.9, bx = 540, by = 1480;
  const dt = back(P(t, Q.cantum, .5), 2.4), pls = 1 + .07 * Math.sin(P(t, Q.cantum + .08, .5) * Math.PI);
  let s = kb(MINT, t) + C(540, 1120, 720, 'url(#cw)', 'opacity=".75"') + letus(t, Q.cantum + .1, 540, 1150, 640, 18, i => i % 2 ? hati(1.2, MAG) : bunga(48)) + g(at(540, 1600), bayang(300));
  const sp = [[540, 1110, 0], [185, 1240, -12], [895, 1240, 12]], F = 2.55 * pls, R8 = (j, a, b, r, z) => { const [x, y, q, w] = SUS[j]; return at(mix(a, bx + x * F, m), mix(b, by + y * F, m), mix(z, w * F, m), mix(r, q, m)); };
  const z1 = mix(Z, 1.55, io(P(t, Q.satu2 - .25, .4)));
  for (const j of [0, 1, 2]) { const p = back(P(t, Q.satu2 - .05 + j * .2, .4), 1.8); if (p > 0) s += `<g transform="${R8(j, sp[j][0], sp[j][1] + (j ? 0 : -40), sp[j][2] + goyang(t, 4 * (1 - m), 4, j), 1.35 * Math.max(.001, p))}"><use href="#kp-0"/>${D(KLP, '#5a0a24', `opacity="${[.26, .1, .1][j] * m}"`)}</g>`; }
  s += `<g transform="${R8(3, 540, mix(1540, 1570, P(t, Q.satu2 - .25, .4)), 0, z1)}">${kelopak(0, k)}</g>`;
  if (dt > 0) s += g(at(bx, by, F * dt), kait2('M-46 -6Q-30 26 0 30Q30 26 46 -6Q22 -22 0 -8Q-22 -22 -46 -6Z', DN, 6));
  const af = 1 - P(t, Q.kelopak + 1.5, .2); if (af > 0 && k > 0) { const X = 540 + jx * Z, Y = 1540 + jy * Z; s += g(at(0, 0), tali(`M905 1640C${970 + goyang(t, 20, 8)} 1480 ${(X + 210).toFixed(0)} ${(Y + 170).toFixed(0)} ${X.toFixed(0)} ${Y.toFixed(0)}`, WT[0], 20), af) + g(at(X + 10, Y - 14, .95, -34 + Math.sin(t * 24) * 8), jarum(), af); }
  s += g(at(930, 1690), bayang(110) + g(at(0, -60), bola(104, WT[0], t * 160, 'bC')), 1 - P(t, Q.satu2, .3));
  const nk = t < Q.satu2 - .05 ? 1 : Math.min(4, 2 + Math.floor((t - Q.satu2 + .05) / .2)); s += pil(nk < 2 ? 'kelopak ke-1' : `${nk} kelopak`, 540, 612, 62, MAG, back(P(t, Q.kelopak + .1, .35), 2) * (1 - P(t, Q.kem, .2)), goyang(t, 2, 3));
  return s + baris(t, 270, 180, BR, [['Kelopak dikait', Q.kelopak - .1, Q.kem - .12], ['Kemudian', Q.kem - .08, 99]]) + baris(t, 460, 170, MAG, [['satu demi satu', Q.satu - .1, Q.kem - .12], ['dicantum', Q.cantum - .1, 99]]);
}
// ---- D: batang hijau dan dua helai daun ----
function D8(t) {
  const Z = 1.24, k = io(P(t, Q.batang - .15, 1.1)), hy = 1650 - 620 * Z, d1 = back(P(t, Q.helai - .05, .5), 1.8), d2 = back(P(t, Q.daun + .05, .5), 1.8), kg = goyang(t, 1.6, 2.6);
  let s = kb('#fbdf9a', t) + C(540, 1100, 740, 'url(#cw)', 'opacity=".8"') + tikar('#a9d8b8', 1660) + letus(t, Q.daun + .15, 540, 1250, 560, 14, i => i % 2 ? hati(1, MAG) : bunga(44));
  const turun = 'M0 -620C-16 -420 16 -200 0 0', e = hujung(turun, 36, k);
  s += `<g transform="translate(540 1650) rotate(${kg.toFixed(2)}) scale(${Z})">${rantai(turun, DN, 36, k)}${d1 > 0 ? `<g transform="translate(4 -120) rotate(${(-4 + (1 - d1) * 40).toFixed(1)}) scale(${(.95 * d1).toFixed(3)})"><use href="#dn"/></g>` : ''}${d2 > 0 ? `<g transform="translate(-2 -90) rotate(${(6 - (1 - d2) * 40).toFixed(1)}) scale(${(-.88 * d2).toFixed(3)} ${(.88 * d2).toFixed(3)})"><use href="#dn"/></g>` : ''}<g transform="translate(0 -622) scale(${back(P(t, S.d + .1, .45), 1.5).toFixed(3)})"><use href="#kl-0"/></g></g>`;
  if (k > 0 && k < 1) s += g(at(540 + e[0] * Z + 8, 1650 + e[1] * Z, .9, -36 + Math.sin(t * 24) * 8), jarum('#f0a9b8'));
  s += pil('batang', 830, 1210, 66, '#3f8a4a', back(P(t, Q.batang, .4), 2) * (1 - P(t, Q.dua - .15, .2)), 4) + L('M700 1210H590', '#3f8a4a', 12, P(t, Q.batang + .15, .3) * (1 - P(t, Q.dua - .15, .1))) + pil('daun', 185, 1560, 66, '#3f8a4a', back(P(t, Q.helai, .4), 2), -5) + pil('daun', 905, 1560, 66, '#3f8a4a', back(P(t, Q.daun, .4), 2), 5);
  return s + baris(t, 270, 180, BR, [['Batang hijau', Q.tambah - .1, Q.dua - .15], ['Dua helai', Q.dua - .1, 99]]) + baris(t, 460, 190, MAG, [['daun', Q.daun - .12, 99]]);
}
// ---- E: satu, tiga, sejambak ----
const PV = [540, 1440];
function E8(t) {
  const kn = j => { const u = UR.indexOf(j); return out(u == 0 ? P(t, Q.satu3 - .1, .45) : u < 3 ? P(t, Q.tiga - .1 + u * .1, .45) : P(t, Q.jadi - .15 + u * .06, .45)); };
  const hp = t > Q.jambak ? Math.sin(P(t, Q.jambak + .25, .5) * Math.PI) * 40 : 0;
  let s = kb('#d9c3ee', t) + sinar(t, '#efe2fb', 1000) + C(540, 950, 700, 'url(#cw)', 'opacity=".75"') + letus(t, Q.jambak, 540, 940, 640, 20, i => i % 2 ? hati(1.2, MAG) : bunga(50)) + meja(1590);
  s += g(at(540, 1630), bayang(270)) + `<clipPath id="pe"><rect x="-540" y="-1500" width="1080" height="1470"/></clipPath><g transform="translate(${PV[0]} ${(PV[1] - hp).toFixed(1)})"><g clip-path="url(#pe)">${KPS.map(([a, z, c], j) => { const k = kn(j); return k > 0 ? `<g transform="rotate(${(a + Math.sin(t * 2.2 + j) * 1.8).toFixed(2)}) translate(0 ${(190 + (1 - k) * 800).toFixed(1)}) scale(${z})"><use href="#tu-${c}"/></g>` : ''; }).join('')}</g>${g(at(0, 192), pasu('#8fb7e0', 1.06))}</g>`;
  const n = t < Q.tiga - .05 ? '1' : t < Q.jadi ? '3' : '💐', q = t < Q.tiga - .05 ? Q.satu3 : t < Q.jadi ? Q.tiga : Q.jambak; if (n != '💐') s += g(at(900, 760, back(P(t, q - .05, .35), 2.2), goyang(t, 5, 4)), C(0, 8, 104, '#5a2210', 'opacity=".25"') + C(0, 0, 100, MAG, `stroke="${PTH}" stroke-width="10"`) + `<text y="52" font-family="Capra" font-size="150" fill="#fff" text-anchor="middle">${n}</text>`);
  return s + baris(t, 270, 170, BR, [['Satu tangkai…', Q.satu3 - .1, Q.eh - .12], ['Eh, jadi', Q.eh - .08, 99]]) + baris(t, 460, 170, MAG, [['tiga tangkai…', Q.tiga - .1, Q.eh - .12], ['sejambak!', Q.jambak - .12, 99]]);
}
// ---- F: bungkus, ikat reben ----
const tag = (k, r) => `<g transform="scale(${Math.max(.001, k).toFixed(3)}) rotate(${r.toFixed(2)})">${L('M0 0Q50 30 84 76', '#c98f55', 7)}<g transform="translate(150 120) rotate(14)">${R(-104, -62, 208, 124, 22, PTH, `stroke="${ROS}" stroke-width="8"`)}<text y="-4" font-family="Paci" font-size="46" fill="${MAG}" text-anchor="middle">untuk</text><text y="44" font-family="Paci" font-size="46" fill="${MAG}" text-anchor="middle">awak</text></g></g>`;
function F8(t) {
  const kb_ = back(P(t, S.f + .15, .5), 1.3), kl = io(P(t, Q.bungkus - .05, .5)), kr = io(P(t, Q.bungkus + .3, .5)), rb = P(t, Q.ikat - .1, .45), bo = back(P(t, Q.reben - .05, .5), 2), h = P(t, Q.siap, .6), hp = Math.sin(h * Math.PI) * 60;
  let s = kb('#bfe0c4', t) + C(540, 1050, 760, 'url(#cw)', 'opacity=".8"') + naik(t, Q.siap, 16, 40, 1040, 1600, 1100, i => hati(1.2, [MAG, '#e5607c', '#fff0f2'][i % 3])) + letus(t, Q.reben + .1, 540, 1400, 480, 14, i => hati(1, i % 2 ? MAG : '#fff0f2'));
  s += g(at(540, 1690), bayang(260 - hp)) + g(at(PV[0], PV[1] - hp, 1.02, goyang(t, 1.2, 2.4)), jambak(t, { kb_, kl, kr, rb, bo }) + g(at(20, 60), tag(back(P(t, Q.hadiah - .25, .45), 2), goyang(t, 5, 3))));
  return s + baris(t, 270, 190, BR, [['Bungkus,', Q.bungkus - .1, Q.siap - .12], ['Siap untuk', Q.siap - .08, 99]]) + baris(t, 460, 190, MAG, [['ikat reben', Q.ikat - .1, Q.siap - .12], ['hadiah', Q.hadiah - .1, 99]]);
}
// ---- G: tak perlu air, tak perlu matahari ----
const pangkah = k => L('M-120 -120L120 120', PTH, 52, cl(k * 2)) + L('M120 -120L-120 120', PTH, 52, cl(k * 2 - 1)) + L('M-120 -120L120 120', '#d8324a', 32, cl(k * 2)) + L('M120 -120L-120 120', '#d8324a', 32, cl(k * 2 - 1));
function G8(t) {
  const u = io(P(t, Q.kasih - .35, .45)), a = back(P(t, Q.air - .45, .5), 1.4) * (1 - u), m = back(P(t, Q.matahari - .4, .5), 1.4) * (1 - u), k = io(P(t, Q.kasih - .2, .8)), mk = Math.sin(P(t, Q.mekar - .05, .7) * Math.PI);
  let s = kb(mixc('#cfe6ee', '#f6b9c3', k), t) + (k > 0 ? g('', sinar(t, '#ffe3e8', 1000, .6), k) : '') + C(540, 1020, 740, 'url(#cw)', 'opacity=".8"') + (k > 0 ? naik(t, Q.kasih - .1, 22, 20, 1060, 1650, 1250, i => hati(1.3, [MAG, '#e5607c', '#fff0f2'][i % 3])) : '') + letus(t, Q.mekar, 540, 900, 660, 20, i => i % 2 ? hati(1.2, MAG) : bunga(50)) + meja(1640);
  s += g(at(540, 1690), bayang(260)) + g(at(540, 1452, .98 * (1 + .09 * mk), goyang(t, 1.2, 2.2)), jambak(t, { sw: 1.6 + mk * 3 }) + g(at(20, 60), tag(1, goyang(t, 5, 3))));
  // penyiram dan matahari
  if (a > .01) { const ti = -24 * io(P(t, Q.air - .1, .3)); s += g(at(215, 700, a), `<g transform="rotate(${(-ti).toFixed(1)})">${L('M-92 -50C-190 -60 -190 90 -84 70', gelap('#6fb3dd', .4), 30)}${L('M-92 -50C-190 -60 -190 90 -84 70', '#6fb3dd', 18)}${kait2('M70 40L168 -66L196 -44L92 90Z', '#6fb3dd', 7)}${kait2('M150 -92L214 -38L196 -18L132 -72Z', cerah('#6fb3dd', .25), 7)}${kait2('M-100 -84H92L104 100H-112Z', '#6fb3dd', 8)}${rantai('M-104 -84H100', cerah('#6fb3dd', .35), 34)}</g>` + g(at(0, 0, .95), pangkah(P(t, Q.air + .1, .35)))); }
  if (m > .01) s += g(at(868, 700, m), `<g transform="rotate(${(t * 40).toFixed(1)})">${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30}) translate(0 -150)">${kait2('M-20 26L0 -34L20 26Z', '#f5a93c', 6)}</g>`).join('')}</g>` + C(0, 0, 108, '#ffd257', `stroke="${gelap('#ffd257', .4)}" stroke-width="7"`) + C(0, 0, 108, 'url(#kk)', 'opacity=".8"') + C(-36, -12, 11, BR) + C(36, -12, 11, BR) + L('M-30 26Q0 54 30 26', BR, 9) + g(at(0, 0, .95), pangkah(P(t, Q.matahari + .25, .35))));
  const w = back(P(t, Q.sayang - .1, .55), 1.5); if (w > 0) s += g(at(135, 1740 + (1 - w) * 500, 1, goyang(t, 3, 4)), spr('kucing', 300)) + g(at(955, 1740 + (1 - w) * 500 - Math.abs(goyang(t, 16, 4)), 1, goyang(t, 2, 4)), spr('arnab', 310));
  return s + baris(t, 270, 190, BR, [['Tak perlu', Q.tak - .1, Q.kasih - .15], ['Kasih sayangnya', Q.kasih - .1, 99]]) + baris(t, 460, 190, MAG, [['air', Q.air - .1, Q.tak2 - .05], ['matahari', Q.matahari - .1, Q.kasih - .15], ['tetap mekar', Q.tetap - .1, 99]]);
}
// ---- H: suka warna apa? ----
function H8(t) {
  let s = kb('#f8dcc0', t) + C(540, 950, 760, 'url(#cw)', 'opacity=".75"') + naik(t, Q.warna, 16, 40, 1040, 1400, 900, i => i % 2 ? hati(1.1, MAG) : bunga(44)) + R(20, 1386, 1040, 44, 18, 'url(#ky)') + R(20, 1386, 1040, 13, 7, '#eebd86') + R(50, 1430, 980, 24, 0, '#5a2210', 'opacity=".2"');
  [1, 0, 2, 3, 4].forEach((c, i) => { const x = 124 + i * 208, k = back(P(t, S.h + .15 + i * .08, .5), 1.5), w = Math.max(0, Math.sin((t - Q.warna) * 6 - i * 1.1)) * (t > Q.warna ? 26 : 0); if (k <= 0) return;
    s += g(at(x, 1390), bayang(90)) + `<clipPath id="ph${i}"><rect x="-200" y="-900" width="400" height="${900 - 118}"/></clipPath>` + g(at(x, 1386 - w, k), `<g clip-path="url(#ph${i})">${tulip(c, 0, -20, .72, goyang(t, 3, 2.6, i))}</g>${pasu(['#8fb7e0', TER, '#8fcfae', '#c39be0', '#e58d9c'][i], .54)}`);
    s += pil(NW[c], x, 1386 - 740 - (i % 2 ? 46 : 0) + goyang(t, 6, 2.5, i), 46, ['#c98a12', MAG, '#7a47a8', '#9a7a5c', '#d9652f'][i], back(P(t, Q.warna - .05 + i * .1, .4), 2), [-5, 4, -3, 4, 5][i]); });
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.komen - .12, 540, 1590, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T(t < Q.follow - .15 ? 'Komen warna anda!' : 'Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1500 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += g(at(540, 1785, back(P(t, Q.ko - .1, .45), 1.4), goyang(t, .8)), jenama(t, Q.ko - .1, 440, .03));
  return s + baris(t, 270, 170, BR, [['Anda suka tulip', Q.anda - .1, 99]]) + baris(t, 455, 180, MAG, [['warna apa?', Q.warna - .1, 99]]);
}
function frame(t) {
  const Z = [['b', B8, [MAG, PTH, '#8fcfae']], ['c', C8, [ROS, PTH, '#f3c12c']], ['d', D8, ['#7dbb74', PTH, '#f3c12c']], ['e', E8, [MAG, PTH, UNG]], ['f', F8, [UNG, PTH, ROS]], ['g', G8, []], ['h', H8, [MAG, PTH, '#8ccfb0']]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'g') { const r = io(P(k, 0, .65)); return pv(t) + g(at(540, 980, r * 34), D(HD, MAG)) + `<clipPath id="tr"><path transform="translate(540 980) scale(${(r * 32).toFixed(3)})" d="${HD}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
