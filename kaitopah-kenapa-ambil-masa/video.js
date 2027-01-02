// KaitOpah video 5: Kenapa Kait Tangan Ambil Masa. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 34.6;
const S = { b: 2.45, c: 4.85, e: 12.7, f: 18.6, g: 22.2, h: 29.15 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { kenapa: .18, kait: .74, masa: 1.62, cerita: 3.32, kaitO: 3.76, opah: 4.04, ia: 5.25, satu: 5.8, kaitan: 6.08, pada: 7.04, satu2: 7.32, masa2: 7.6, silap: 8.65, alamak: 9.86, buka: 11.06, kait2: 11.78, semula: 12.02,
  pagi: 13.15, petang: 14.03, petang2: 14.99, malam: 15.79, opah2: 16.75, masih: 17.39, mengait: 17.95, sebab: 19.06, tiada: 19.94, dua: 20.42, betul: 20.98, sama: 21.46,
  yang: 22.67, pegang: 23.15, bukan: 24.0, benang: 24.83, tapi: 25.71, masa3: 26.03, sabar: 26.99, kasih: 28.15, sayang: 28.43, siapa: 29.6, nak: 30.4, hadiah: 30.56, tag: 31.52, dia: 31.76, follow: 32.48, ko: 32.88 };
const KRM = '#fff0d8', PKL = '#f2a3b3', HJU = '#8fc49a';
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
const masuk = (t, a, x, y, el, r = 0, d = .6) => { const k = P(t, a, d); if (k <= 0) return ''; const b = back(k, 1.6), q = k < 1 ? Math.sin(k * Math.PI) * .08 : 0; return `<g transform="translate(${x} ${(y + (1 - b) * 900).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${(1 - q).toFixed(3)} ${(1 + q).toFixed(3)})">${el}</g>`; };
document.getElementById('d').innerHTML += `<radialGradient id="lm"><stop offset="0" stop-color="#ffe29a" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><linearGradient id="ky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79a5e"/><stop offset="1" stop-color="#a86d38"/></linearGradient>`;
const pil = (s, x, y, z, c, k = 1, r = 0) => { const w = wid(s, z, 'Fredoka') + z * 1.1; return g(at(x, y, k, r), R(-w / 2, -z * .78 + 8, w, z * 1.56, z * .78, '#5a2210', 'opacity=".25"') + R(-w / 2, -z * .78, w, z * 1.56, z * .78, c, `stroke="${PTH}" stroke-width="7"`) + `<text y="${z * .35}" font-family="Fredoka" font-weight="600" font-size="${z}" fill="#fff" text-anchor="middle">${s}</text>`); };
// ---- jam kait: jarum kait jadi jarum jam ----
const jam = (r, j, m, c = PKL) => { let s = C(0, r * .05, r * 1.14, '#5a2210', 'opacity=".22"') + C(0, 0, r, KRM) + C(0, 0, r, 'url(#kt)', 'opacity=".5"') + C(0, 0, r * .94, 'url(#cw)', 'opacity=".5"') + rantai(bul(r), c, r * .17);
  for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6, x = Math.sin(q) * r * .76, y = -Math.cos(q) * r * .76; s += i % 3 ? C(x, y, r * .035, BR) : g(at(x, y, r / 420), i % 6 ? hati(1, MAG) : bunga(52)); }
  const J = (a, l, w, cc) => `<g transform="rotate(${a.toFixed(2)})"><path d="M0 ${r * .12}V${-l}" stroke="${gelap(cc, .45)}" stroke-width="${w * 1.45}" stroke-linecap="round"/><path d="M0 ${r * .12}V${-l}" stroke="${cc}" stroke-width="${w}" stroke-linecap="round"/><path d="M0 ${-l}C${-w * .2} ${-l - w * 1.5} ${w * 1.7} ${-l - w * 1.7} ${w * 1.5} ${-l - w * .1}" fill="none" stroke="#e8ab2c" stroke-width="${w * .8}" stroke-linecap="round"/><path d="M0 ${-l * .5}V${-l}" stroke="#e8ab2c" stroke-width="${w * .8}" stroke-linecap="round"/></g>`;
  return s + J(j, r * .4, r * .085, UNG) + J(m, r * .6, r * .065, MAG) + C(0, 0, r * .075, BR) + C(-r * .02, -r * .02, r * .025, '#fff', 'opacity=".6"'); };
// ---- A: kenapa ambil masa? ----
function A(t) {
  const m = t * 300, j = 300 + t * 62, bt = 1 + .018 * Math.sin(t * 9);
  let s = kb(KUN, t) + C(540, 1080, 700, 'url(#cw)', 'opacity=".8"');
  s += tali('M-60 1560C120 1640 180 1330 130 1180C90 1040 200 900 330 850', ROS, 26) + tali('M1140 1480C960 1600 900 1380 950 1180C980 1060 900 900 760 850', UNG, 26);
  s += g(at(540, 1030, bt, goyang(t, 1.6, 9)), jam(400, j, m));
  s += g(at(170, 1712), bayang(150)) + g(at(170, 1710, 1, goyang(t, 2.5, 4)), spr('kucing', 350)) + g(at(900, 1712), bayang(150)) + g(at(900, 1710 - Math.abs(Math.sin(t * 5)) * 24), spr('arnab', 400));
  s += pop(t, Q.masa - .05, 540, 1600, pil('tik… tok…', 0, 0, 74, MAG, 1, goyang(t, 3, 9)));
  return s + baris(t, 270, 160, BR, [['Kenapa kait tangan', -1, 99]]) + baris(t, 455, 176, MAG, [['ambil masa?', -1, 99]]);
}
// ---- bilik Opah: f 0 pagi, 1 petang, 2 malam; n lajur selendang ----
const SKY = [['#a9ddf5', '#fdf1cf'], ['#f79a6b', '#ffd58a'], ['#1c2456', '#4a4a8c']];
const WS = [MAG, KRM, PKL, UNG, KRM, '#7cc0a0', KUN];
const bilik = (t, f, n, putar) => {
  const i = Math.min(1, Math.floor(f)), k = f - i, c1 = mixc(SKY[i][0], SKY[i + 1][0], k), c2 = mixc(SKY[i][1], SKY[i + 1][1], k), ml = cl(f - 1), wl = mixc('#a9d8b8', '#7f9fb0', ml);
  let s = kb(wl, 0), a = mix(-62, 62, cl(f / 1.45)) * Math.PI / 180, q = mix(-70, 8, cl((f - 1.15) / .85)) * Math.PI / 180;
  // tingkap
  s += `<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><clipPath id="tk"><rect x="70" y="590" width="430" height="500" rx="24"/></clipPath>` + R(44, 564, 482, 566, 36, '#5a2210', 'opacity=".22"') + `<g clip-path="url(#tk)">${R(70, 590, 430, 500, 0, 'url(#lg)')}`;
  for (let j = 0; j < 14; j++) s += C(90 + rnd(j) * 390, 610 + rnd(j + 9) * 260, 3 + rnd(j + 4) * 4, '#fff', `opacity="${(ml * (.4 + .6 * Math.abs(Math.sin(t * 3 + j)))).toFixed(2)}"`);
  s += g(at(285 + Math.sin(a) * 190, 1010 - Math.cos(a) * 330), C(0, 0, 110, '#fff3c0', 'opacity=".4"') + C(0, 0, 62, mixc('#ffe27a', '#ff8a4a', cl(f))), 1 - cl(ml * 2)) + g(at(285 + Math.sin(q) * 250, 1010 - Math.cos(q) * 310), C(0, 0, 52, '#fdf6d8') + C(20, -12, 44, c1), ml);
  for (const [x, y, z] of [[150, 690, 1], [380, 760, .8]]) s += g(at(70 + ((x + t * 26) % 540) - 50, y, z), '<g fill="#fff"><circle r="34"/><circle cx="36" cy="8" r="26"/><circle cx="-36" cy="10" r="24"/></g>', .8 * (1 - ml * .8));
  s += D('M70 1090V1010Q180 930 290 1000T500 970V1090Z', mixc('#7dbb74', '#2f4a5c', ml)) + '</g>' + R(70, 590, 430, 500, 24, 'none', 'stroke="#fff6e6" stroke-width="22"') + L('M285 600V1080M80 830H490', '#fff6e6', 14) + R(40, 1086, 490, 34, 14, '#fff6e6', 'stroke="#d8b98c" stroke-width="4"');
  for (const m of [1, -1]) s += `<g transform="translate(285 0) scale(${m} 1)">${D(`M-262 548H-96Q-110 760 -232 ${900 + goyang(t, 8, 1.6)}Q-214 1000 -250 1108H-276Z`, PKL, `stroke="${gelap(PKL, .3)}" stroke-width="5"`)}${D(`M-262 548H-96Q-110 760 -232 ${900 + goyang(t, 8, 1.6)}Q-214 1000 -250 1108H-276Z`, 'url(#kk)')}${R(-268, 884, 52, 26, 13, MAG)}</g>`;
  s += R(4, 530, 562, 26, 13, 'url(#ky)') + g(at(830, 740), jam(135, putar / 12, putar));
  // lampu
  s += R(948, 960, 18, 640, 6, '#8b5a33') + D('M880 980L914 850H1002L1036 980Z', mixc('#f6d9a8', '#ffe9a8', ml), 'stroke="#b98348" stroke-width="5"') + D('M880 980L914 850H1002L1036 980Z', 'url(#kk)', 'opacity=".7"');
  // Opah dan kerusi
  s += R(150, 1010, 780, 640, 190, '#b65a76') + R(150, 1010, 780, 640, 190, 'url(#kt)', 'opacity=".6"') + g(at(540, 1606, 1, goyang(t, 1.3, 2.2)), spr('opah', 800));
  // meja dan selendang yang makin panjang
  s += R(-20, 1586, 1120, 360, 0, 'url(#ky)') + R(-20, 1586, 1120, 22, 0, '#eebd86') + L('M0 1700H1080M0 1810H1080', '#8d5a2c', 4).replace('/>', ' opacity=".35"/>');
  const wv = (x, y) => y + Math.sin(x / 90 + t * 1.5) * 7; const m = Math.floor(n);
  for (let j = 0; j <= m && j < 34; j++) { const x = 800 - (n - j) * 32, z = j == m ? cl((n - m) * 1.2) : 1; if (x > 822 || x < -40) continue; s += rantai(`M${x.toFixed(1)} ${(wv(x, 1652)).toFixed(1)}V${(wv(x, 1652) + 210).toFixed(1)}`, WS[Math.floor(j / 3) % 7], 42, z); }
  s += `<g transform="translate(818 ${(1650 + (n - m) * 200).toFixed(1)}) rotate(${(-62 + Math.sin(t * 16) * 6).toFixed(1)}) scale(.62)">${jarum()}</g>`;
  if (ml > 0) s += R(0, 0, 1080, 1920, 0, '#141a44', `opacity="${(.36 * ml).toFixed(2)}"`) + C(958, 960, 620, 'url(#lm)', `opacity="${(.5 * ml).toFixed(2)}"`);
  return s; };
// ---- B: cerita KaitOpah ----
function BB(t) {
  return bilik(t, 0, 4 + (t - S.b) * 1.6, 300 + t * 20) + g(at(540, 420, 1, goyang(t, .8)), jenama(t, Q.kaitO - .12, 860, .05)) + letus(t, Q.opah, 540, 420, 560, 14, i => i % 2 ? bunga(46) : hati(1, MAG)) + baris(t, 250, 130, BR, [['Ini cerita', Q.cerita - .35, 99]]);
}
// ---- C, D: satu kaitan pada satu masa, tersilap, buka balik ----
const NC = 11, NB = 13, CW = 84, CH = 74, GX = 540 - (NC - 1) * CW / 2, GY = 1540;
const HTM = ['...........', '...........', '.....M.....', '....MMM....', '...MMMMM...', '..MMMMMMM..', '.MMMMMMMMM.', '.MMMMMMMMM.', '.MMMM.MMMM.', '..MM...MM..', '...........', '...........', '...........'];
const SL = 7 * NC + 3, PNH = NC * 9 + 4;            // jahitan silap dan jahitan terakhir sebelum sedar
const pos = i => { const r = Math.floor(i / NC), c = i % NC; return [GX + (r % 2 ? NC - 1 - c : c) * CW, GY - r * CH, r, r % 2 ? NC - 1 - c : c]; };
const jht = c => { const dk = gelap(c, .42), e = m => `<ellipse cx="${m * 19}" rx="17" ry="42" transform="rotate(${m * 27})" fill="${m > 0 ? cerah(c, .1) : c}" stroke="${dk}" stroke-width="5"/><path d="M${m * 14} -22L${m * 26} 12" stroke="${cerah(c, .5)}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`; return e(-1) + e(1); };
document.getElementById('d').innerHTML += Object.entries({ k: KRM, m: MAG, x: '#4fae7a' }).map(([n, c]) => `<g id="j-${n}">${jht(c)}</g>`).join('');
function CD(t) {
  const u0 = P(t, Q.satu - .1, .5), lj = P(t, Q.pada - .1, 1.75), bk = io(P(t, Q.buka - .05, .72)), sm = io(P(t, Q.kait2 + .02, .82)), tot = NC * NB;
  const n = sm > 0 ? mix(SL, tot, sm) : bk > 0 ? mix(PNH, SL, bk) : lj > 0 ? 1 + 2 * Math.min(1, lj * 3.2) + (PNH - 3) * io(cl((lj - .3) / .7)) : back(u0, 1.6), Z = mix(4.4, 1, io(P(t, Q.pada - .05, 1.6))), bl = sm > 0;
  const fx = mix(GX + 6, 540, io(P(t, Q.pada - .05, 1.6))), fy = mix(GY, 1096, io(P(t, Q.pada - .05, 1.6))), gg_ = t > Q.alamak && t < Q.alamak + .6 ? Math.sin(t * 70) * 9 * (1 - P(t, Q.alamak, .6)) : 0;
  let s = kb('#f6c9cf', t) + C(540, 1080, 720, 'url(#cw)', 'opacity=".6"'), b = R(GX - 74, GY - NB * CH + 6, NC * CW + 64, NB * CH + 74, 46, '#5a2210', `opacity="${(.16 * P(t, 7.6, .6)).toFixed(2)}"`);
  for (let i = 0; i < Math.min(tot, Math.ceil(n)); i++) { const [x, y, r, c] = pos(i), q = cl(n - i), sl = i == SL && !bl, kd = HTM[NB - 1 - r] && HTM[r][c] == 'M' ? 'm' : 'k'; b += `<use href="#j-${sl ? 'x' : kd}" transform="translate(${x} ${y}) scale(${(i == 0 && lj <= 0 ? n : q).toFixed(3)})"/>`; }
  const ci = Math.max(0, Math.min(tot - 1, Math.ceil(n) - 1)), [cx, cy] = pos(ci), sx = 540 + (cx - fx) * Z + gg_, sy = 1096 + (cy - fy) * Z;
  s += g(at(880, 1720), bayang(140)) + tali(`M880 1610C${980 + (bk > 0 && bk < 1 ? goyang(t, 60, 20) : 0)} 1450 ${(sx + 200).toFixed(0)} ${(sy + 150).toFixed(0)} ${sx.toFixed(0)} ${(sy + 20 * Z).toFixed(0)}`, KRM, 22);
  s += `<g transform="translate(${(540 + gg_).toFixed(1)} 1096) scale(${Z.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})">${b}</g>` + g(at(890, 1620), bola(128, KRM, bk > 0 && bk < 1 ? -t * 500 : t * 120, 'bC'));
  if (n > .2 && sm < 1) s += g(at(sx + 14, sy - 20, 1, -32 + Math.sin(t * 22) * 7), jarum(), t > Q.silap - .25 && t < Q.buka ? Math.max(1 - P(t, Q.silap - .25, .2), P(t, Q.buka - .2, .2)) : 1);
  // tanda silap
  if (t > Q.silap - .1 && bk < .9) { const [x, y] = pos(SL), k = back(P(t, Q.silap - .1, .4), 2), X = x + gg_; s += g(at(X, y, k * (1 + .07 * Math.sin(t * 12))), `<circle r="78" fill="none" stroke="#e0253f" stroke-width="15" stroke-dasharray="58 22" transform="rotate(${(t * 70).toFixed(1)})"/>` + g(at(66, -92, 1, 12), C(0, 0, 44, '#e0253f', 'stroke="#fff" stroke-width="7"') + `<text y="22" font-family="Fredoka" font-weight="600" font-size="66" fill="#fff" text-anchor="middle">!</text>`), 1 - P(bk, .6, .3)); }
  // Opah mengintai
  const op = P(t, Q.alamak - .2, .5), oq = io(P(t, 12.3, .4)); if (op > 0) s += g(at(290 + gg_, 1940 + (1 - back(op, 1.4)) * 560 + oq * 560, 1, goyang(t, 3, 5)), spr('opah', 560));
  // pembilang
  const ct = t < Q.pada - .1 ? [1, Q.satu - .05] : [Math.max(1, Math.round(n)), 0]; if (t > ct[1] && t < Q.silap - .3) s += pil(`kaitan ke-${ct[0]}`, 540, 660 - 40, 72, MAG, back(P(t, Q.satu - .05, .35), 2), goyang(t, 1.5, 3));
  if (sm >= 1) s += letus(t, Q.kait2 + .8, 540, 1050, 560, 14, i => i % 2 ? hati(1.1, MAG) : bunga(44));
  return s + baris(t, 270, 160, BR, [['Satu kaitan', Q.satu - .12, Q.silap - .15], ['Tersilap satu?', Q.silap - .1, Q.alamak - .12], ['Alamak!', Q.alamak - .08, Q.buka - .12], ['Buka balik', Q.buka - .08, 99]]) + baris(t, 450, 140, MAG, [['pada satu masa', Q.pada - .1, Q.silap - .15], ['kait semula', Q.kait2 - .08, 99]]);
}
// ---- E: pagi, petang, malam ----
function E(t) {
  const f = io(P(t, Q.petang - .5, 1.0)) + io(P(t, Q.malam - .7, 1.2));
  let s = bilik(t, f, 7 + 21 * P(t, S.e + .2, 5.6), 300 + (t - S.e) * 420);
  s += g(at(150, 1592, 1, goyang(t, 1, 1.5)), spr('kucing', 250)); const z = P(t, Q.malam, .4); if (z > 0) for (let i = 0; i < 3; i++) { const u = ((t - Q.malam) * .55 + i / 3) % 1; s += g(at(230 + u * 90 + goyang(t, 12, 3, i), 1380 - u * 190, .5 + u * .8, -12), `<text font-family="Capra" font-size="90" fill="#fff" stroke="${BR}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">z</text>`, z * Math.sin(u * Math.PI)); }
  return s + baris(t, 270, 190, BR, [['Pagi', Q.pagi - .1, Q.petang2 - .15], ['Petang', Q.petang2 - .1, Q.opah2 - .2], ['Opah masih', Q.opah2 - .1, 99]]) + baris(t, 460, 160, MAG, [['jadi petang', Q.petang - .4, Q.petang2 - .15], ['jadi malam', Q.malam - .4, Q.opah2 - .2], ['mengait', Q.mengait - .1, 99]]);
}
// ---- F: tiada dua yang sama ----
function F(t) {
  let s = kb('#d9c3ee', t) + C(540, 1100, 720, 'url(#cw)', 'opacity=".65"') + R(40, 1374, 1000, 46, 18, 'url(#ky)') + R(40, 1374, 1000, 14, 7, '#eebd86') + R(70, 1420, 940, 26, 0, '#5a2210', 'opacity=".2"');
  s += letus(t, Q.sama + .1, 540, 1000, 620, 16, i => i % 2 ? hati(1.1, MAG) : bunga(46)) + tali('M-40 590Q540 800 1120 590', '#c98f55', 18);
  for (let i = 0; i < 7; i++) { const u = (i + .5) / 7, x = -40 + 1160 * u, y = 590 + 210 * 2 * u * (1 - u), c = [MAG, KUN, PKL, UNG, '#7cc0a0', KRM, ROS][i]; s += g(at(x, y + 6, back(P(t, S.f + .15 + i * .07, .4), 2), goyang(t, 8, 2.6, i)), L('M0 0V46', '#c98f55', 7) + g(at(0, 100, [1.1, .9, 1.3, 1, 1.2, .95, 1.1][i], [0, 8, -6, 0, 10, -9, 4][i]), i % 3 == 0 ? hati(1.15, c) : i % 3 == 1 ? bunga(64, c == KUN ? '#fffaf0' : c) : bola(50, c, i * 40, 'bn' + i))); }
  const M = [[205, .9, 1.13, 'agak tinggi', MAG, 0], [540, 1, 1, 'ada bunga', '#4d8f5c', .22], [875, 1.12, .93, 'agak bulat', '#7a47a8', .44]], sc = P(t, Q.dua - .1, 1.3), lx = mix(120, 875, io(sc));
  M.forEach(([x, a, b, n, c, d], i) => { const k = P(t, S.f + .2 + d, .5); if (k <= 0) return; const fk = sc > 0 && Math.abs(lx - x) < 120 ? 1.06 : 1, j = Math.abs(Math.sin(t * 4 + i)) * 10;
    s += g(at(x, 1378), bayang(130)) + masuk(t, S.f + .2 + d, x, 1378 - j, `<g transform="scale(${(a * fk).toFixed(3)} ${(b * fk).toFixed(3)})">${spr('beruang', 345)}${i == 1 ? g(at(92, -315, 1, 14), bunga(44)) : i == 0 ? g(at(-4, -366, .8), D('M0 0C-34 -46 -84 -40 -80 0C-84 42 -34 38 0 0C34 -46 84 -40 80 0C84 42 34 38 0 0Z', MAG, `stroke="${gelap(MAG, .4)}" stroke-width="6"`) + C(0, 0, 17, cerah(MAG, .2))) : ''}</g>`, goyang(t, 2, 3, i));
    s += pil(n, x, 1512, 52, c, back(P(t, Q.dua + .1 + i * .42, .35), 2), [-3, 0, 3][i]); });
  if (sc > 0) s += g(at(lx, 1140 + Math.sin(sc * 9) * 40, 1, goyang(t, 4, 3)), L('M96 96L190 200', '#8b5a33', 40) + L('M96 96L190 200', '#c98f55', 26) + C(0, 0, 138, '#dff3ff', 'opacity=".22"') + `<circle r="138" fill="none" stroke="${BR}" stroke-width="30"/><circle r="138" fill="none" stroke="#e8ab2c" stroke-width="18"/><path d="M-88 -56Q-60 -98 -14 -104" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".85"/>`, 1 - P(t, Q.sama + .2, .25));
  return s + baris(t, 270, 160, BR, [['Sebab itu', Q.sebab - .1, Q.tiada - .12], ['Tiada dua yang', Q.tiada - .08, 99]]) + baris(t, 455, 150, MAG, [['betul-betul sama', Q.betul - .1, 99]]);
}
// ---- G: bukan sekadar benang ----
function G_(t) {
  const h = P(t, Q.tapi - .1, .55), hb = back(h, 2), nd = 1 + .035 * Math.max(0, Math.sin((t - Q.tapi) * 6)) * (t > Q.tapi ? 1 : 0), ks = t > Q.kasih - .1;
  let s = kb(PINK, t) + C(540, 1130, 760, 'url(#cw)', 'opacity=".75"') + (ks ? naik(t, Q.kasih - .1, 18, 30, 1050, 1650, 1150, i => hati(1.2, [MAG, '#e5607c', '#fff0f2'][i % 3])) : '');
  s += letus(t, Q.sayang, 540, 1150, 600, 16, i => hati(1.2, i % 2 ? MAG : '#fff0f2')) + g(at(540, 1480), bayang(280));
  if (h < 1) s += tali('M540 1380C760 1560 920 1420 1140 1520', MAG, 30) + g(at(540, 1190 - Math.abs(Math.sin((t - S.g) * 4)) * 26, (1 - io(h)) * back(P(t, S.g + .2, .5), 1.4)), bola(290, MAG, t * 40, 'bG'));
  if (h > 0) s += g(at(540, 1480, hb * nd, goyang(t, 2, 2)), spr('hati', 680));
  const ik = [[215, 800, Q.masa3, 'masa', '#4a86c5', jam(112, 300 + t * 20, t * 240)], [865, 800, Q.sabar, 'sabar', '#4d8f5c', C(0, 0, 118, KRM, `stroke="${HJU}" stroke-width="16"`) + C(0, 0, 118, 'url(#kk)', 'opacity=".6"') + g(at(-8, -64, .3, -24 + goyang(t, 6, 5)), jarum()) + rantai('M-84 50H86', MAG, 38, .2 + .8 * P(t, Q.sabar, 1.2))]];
  for (const [x, y, a, n, c, e] of ik) { const k = back(P(t, a - .12, .45), 1.9); if (k > 0) s += g(at(x, y + goyang(t, 10, 2, x), k, goyang(t, 4, 2.3, x)), e) + pil(n, x, y + 190, 70, c, k); }
  s += pil('kasih sayang', 540, 1610, 84, MAG, back(P(t, Q.kasih - .1, .45), 1.9), goyang(t, 1.5, 2));
  return s + baris(t, 270, 160, BR, [['Yang anda pegang', Q.yang - .1, Q.bukan - .12], ['Bukan sekadar', Q.bukan - .08, Q.tapi - .12], ['Tapi', Q.tapi - .08, 99]]) + baris(t, 455, 176, MAG, [['benang', Q.benang - .1, Q.tapi - .12], ['masa', Q.masa3 - .08, Q.sabar - .12], ['sabar', Q.sabar - .08, Q.kasih - .12], ['kasih sayang', Q.kasih - .08, 99]]);
}
// ---- H: nak hadiahkan siapa? ----
function H_(t) {
  const bu = back(P(t, Q.hadiah - .1, .55), 1.6), kt = back(P(t, S.h + .2, .5), 1.4), gg_ = t < Q.hadiah ? Math.sin(t * 34) * 2.2 * P(t, Q.siapa, .4) : 0, W0 = 250;
  let s = kb('#f8dcc0', t) + C(540, 1000, 760, 'url(#cw)', 'opacity=".75"') + naik(t, Q.hadiah, 16, 40, 1040, 1500, 1000, i => i % 2 ? hati(1.1, MAG) : bunga(44));
  const kotak = g(at(540, 1340, kt, gg_), (bu > 0 ? `<g transform="translate(0 ${(40 - 190 * bu).toFixed(1)}) rotate(${goyang(t, 3, 3).toFixed(2)})">${spr('beruang', 430)}</g>` : '') + R(-W0, -190, W0 * 2, 260, 26, '#8ccfb0', `stroke="${gelap('#8ccfb0', .35)}" stroke-width="6"`) + R(-W0, -190, W0 * 2, 260, 26, 'url(#kk)') + R(-34, -190, 68, 260, 0, MAG) + R(-34, -190, 68, 260, 0, 'url(#kk)', 'opacity=".7"') + `<g transform="translate(${(310 * bu).toFixed(1)} ${(-190 - 60 * Math.sin(cl(bu) * Math.PI) + 150 * cl(bu)).toFixed(1)}) rotate(${(52 * bu).toFixed(1)})">${R(-W0 - 24, -70, W0 * 2 + 48, 84, 22, '#a7dec4', `stroke="${gelap('#8ccfb0', .35)}" stroke-width="6"`)}${R(-W0 - 24, -70, W0 * 2 + 48, 84, 22, 'url(#kk)')}${R(-34, -70, 68, 84, 0, MAG)}${g(at(0, -76), D('M0 0C-50 -76 -140 -66 -130 -10C-136 46 -50 40 0 0C50 -76 140 -66 130 -10C136 46 50 40 0 0Z', MAG, `stroke="${gelap(MAG, .4)}" stroke-width="7"`) + C(0, -4, 26, cerah(MAG, .2), `stroke="${gelap(MAG, .4)}" stroke-width="6"`))}</g>`);
  s += g(at(540, 1416), bayang(300)) + kotak + letus(t, Q.hadiah + .05, 540, 1050, 560, 16, i => i % 2 ? bunga(46) : hati(1.1, MAG));
  [['Mak', 165, 760, MAG], ['Ayah', 915, 760, '#4a86c5'], ['Anak', 150, 960, '#7a47a8'], ['Kawan', 915, 960, '#4d8f5c']].forEach(([n, x, y, c], i) => { s += pil(n, x + goyang(t, 6, 2, i), y + goyang(t, 8, 2.4, i), 66, c, back(P(t, Q.hadiah + .25 + i * .15, .4), 2), [-6, 6, 5, -5][i]); });
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.tag - .12, 540, 1570, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T(t < Q.follow - .15 ? 'Tag dia di komen!' : 'Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1480 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += g(at(540, 1775, back(P(t, Q.ko - .1, .45), 1.4), goyang(t, .8)), jenama(t, Q.ko - .1, 440, .03));
  return s + baris(t, 290, 150, BR, [['Siapa yang anda', Q.siapa - .1, 99]]) + baris(t, 475, 160, MAG, [['nak hadiahkan?', Q.nak - .1, 99]]);
}
function frame(t) {
  const Z = [['b', BB, [MAG, PTH, '#8fcfae']], ['c', CD, [ROS, PTH, '#f3c12c']], ['e', E, [UNG, PTH, '#8fcfae']], ['f', F, [MAG, PTH, UNG]], ['g', G_, []], ['h', H_, [MAG, PTH, '#8ccfb0']]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'g') { const r = io(P(k, 0, .65)); return pv(t) + g(at(540, 980, r * 34), D(HD, MAG)) + `<clipPath id="tr"><path transform="translate(540 980) scale(${(r * 32).toFixed(3)})" d="${HD}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
