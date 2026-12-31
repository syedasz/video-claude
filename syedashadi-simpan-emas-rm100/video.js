// @syedashadi: Simpan Emas Serendah RM100. Motion komik 9:16. Semua babak dilukis semula daripada masa t (saat). Watak dan emas: assets/syed.js
const DUR = 42.5;
const S = { b: 5.65, c: 10.2, d: 17.25, e: 24.4, f: 34.85 };
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { aduh: .05, harga: .95, naik: 2.07, duit: 2.96, susut: 5.05,
  eh: 6.0, rupa: 6.55, simpan: 7.45, rendah: 8.36, ratus: 8.81, je: 9.6,
  kenapa: 10.6, satu: 11.69, pelb: 12.35, dua: 13.58, bantu: 14.1, tiga: 15.66, kecil: 16.25,
  macam: 17.66, daftar: 18.8, masuk: 19.82, rm: 20.34, beli: 21.26, lepas: 22.62, tambah: 23.33,
  seb: 24.8, lima: 26.32, enam: 27.19, sepuluh: 28.14, dbelas: 29.13, modal: 30.23, tapi: 31.18, ingat: 31.9, hemas: 32.07, pnaik: 32.91, turun: 33.66,
  jangan: 35.3, baru: 36.46, emas: 36.94, follow: 37.85, syed: 38.14, klik: 38.94, link: 39.3 };
// ---- 1: hook. Harga barang naik, duit susut ----
function A(t) {
  let s = bg('a1', '#3b4663', '#141a2b');
  // pejabat malam: tingkap, bangunan
  s += R(60, 560, 960, 640, 20, '#0f1626', ol(10)) + [0, 1, 2, 3, 4, 5, 6].map(i => { const h = 170 + rnd(i) * 260; return R(84 + i * 132, 1190 - h, 118, h, 4, '#232e4b') + [0, 1, 2, 3, 4, 5].map(j => rnd(i * 9 + j) > .45 ? R(100 + i * 132 + (j % 2) * 46, 1212 - h + (j / 2 | 0) * 54, 26, 30, 3, Math.sin(t * .8 + i * 3 + j) > -.7 ? '#e8b64f' : '#4a5474') : '').join(''); }).join('') + R(530, 560, 20, 640, 0, O);
  for (let i = 0; i < 26; i++) { const x = rnd(i) * 1000 + 40, y = 570 + ((rnd(i + 7) * 620 + t * 700) % 600); s += L(`M${x} ${y}l-8 34`, '#8fa6d866', 4); }
  s += tone('#0a0f1c', 1330, .5);
  // awan fikiran: tanda harga naik, wang susut
  const up1 = P(t, Q.harga, 1.6), dn = io(P(t, Q.duit, 2.5)), sh = t > Q.naik && t < Q.naik + .5 ? Math.sin(t * 60) * 7 : 0;
  s += pop(t, Q.harga - .15, 232 + sh, 800, cloud('#eef2fa') + g(at(0, -18), [0, 1, 2, 3].map(i => R(-108 + i * 56, 66 - (30 + i * 36) * out(cl(up1 * 4 - i)), 42, (30 + i * 36) * out(cl(up1 * 4 - i)), 6, '#ff4b4b', ol(5))).join('')) + L('M-104 -4L-30 -40L20 -54L104 -112', RED, 14, up1) + (up1 >= 1 ? D('M70 -122L122 -126L108 -76Z', RED) : '') + T('HARGA', 0, 108, 52, 900, K));
  s += pop(t, Q.duit - .15, 850, 800, cloud('#eef2fa') + g(at(0, -22, mix(1, .36, dn), Math.sin(t * 5) * 3), note(250, 136)) + (dn > .3 ? L('M96 -70V20M70 -4L96 26L122 -4', RED, 13, P(t, Q.duit + .8, .5)) : '') + T('DUIT', 0, 104, 56, 900, K));
  // serabut atas kepala
  for (const [x, y, k, c] of [[440, 660, 1, '#0a0f1c'], [648, 640, .8, '#0a0f1c']]) { let d = 'M'; for (let i = 0; i < 60; i++) { const a = i * .55, r = 44 - i * .4; d += `${i ? 'L' : ''}${(Math.cos(a + t * 3) * r).toFixed(1)} ${(i * 2.1 - 60 + Math.sin(a + t * 3) * r * .35).toFixed(1)}`; } s += g(at(x, y + Math.sin(t * 3 + x) * 8, k), L(d, '#f2f5fc', 7)); }
  s += syed(t, 540, 1010, 1.02, { md: 'sad', talk: mu(t), look: t > Q.duit ? .7 : t > Q.harga ? -.7 : 0, dy: t > Q.harga ? -.6 : .6, tilt: -5 + Math.sin(t * 1.6) * 2, al: [[-330, 330], [-112, -88, 'open', 38]] });
  // meja, laptop, cawan
  s += R(-20, 1590, 1120, 360, 0, '#5a3a22', ol(10)) + R(-20, 1590, 1120, 34, 0, '#7a5130') + D('M110 1590L150 1290Q154 1270 176 1270H604Q626 1270 630 1290L670 1590Z', '#5d6575', ol(10)) + D('M150 1560L184 1300H596L630 1560Z', '#6d7687') + C(390, 1432, 26, '#4c5463') + R(70, 1580, 640, 36, 16, '#3f4655', ol(8));
  s += L('M930 1452Q1010 1450 1000 1512Q990 1566 926 1560', O, 34) + L('M930 1452Q1010 1450 1000 1512Q990 1566 926 1560', '#33405f', 16) + R(740, 1410, 196, 196, 26, '#33405f', ol(9)) + T('USAHAWAN', 838, 1522, 34, 800, W);
  for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1; s += g(`translate(${800 + i * 40} ${1396 - u * 120})`, L(`M0 0q${14 * Math.sin(t * 3 + i)} -22 0 -44`, '#ffffff', 8), .4 * Math.sin(u * Math.PI)); }
  return s + (t < Q.duit ? IT('HARGA NAIK…', 540, 330, 160, W).replace('<text', `<text stroke="${O}" stroke-width="18" paint-order="stroke"`) : '') + ttl(lines(t, 330, 160, W, [['DUIT SIMPANAN', Q.duit - .08, 99]])) + ttl(lines(t, 490, 160, GD, [['MAKIN SUSUT?', t < 0 ? 0 : Q.duit + 1.5, 99]]));
}
const ttl = s => s.replaceAll('<text', `<text stroke="${O}" stroke-width="18" stroke-linejoin="round" paint-order="stroke"`);
// ---- 2: penyelesaian. Serendah RM100 ----
function BB(t) {
  let s = burst(t, '#ffcf3a', '#ffe07a', 540, 1050) + tone('#f29a00', 1360, .45);
  const k = back(P(t, Q.rupa - .1, .55), 1.1), hit = P(t, Q.ratus - .05, .35), pg = P(t, Q.simpan, .4);
  const row = (i, ic, a) => { const o = out(P(t, Q.je - .5 + i * .18, .35)); return g(`translate(${(1 - o) * 300} ${190 + i * 122})`, R(-212, -52, 424, 104, 24, W) + g(at(-156, 0, .62), ic) + `<text x="-104" y="18" font-size="50" font-weight="800" fill="${K}">${a}</text>`, o); };
  const scr = R(-246, -486, 492, 972, 0, '#143f85') + C(180, -380, 220, '#1d56ad') + C(-210, 420, 260, '#0f3270') + up(t, Q.simpan - .05, T('Simpan emas', 0, -340, 70, 800, W)) + up(t, Q.rendah - .05, T('serendah', 0, -262, 70, 800, W)) +
    g(at(0, -60, hit <= 0 ? .0001 : 1 + .7 * (1 - out(hit)), -4), T('RM100', 0, 40, 140, 900, GD, `stroke="${O}" stroke-width="16" paint-order="stroke"`), cl(hit * 4)) + row(0, check(60, OK), 'Dalam talian') + row(1, coinF(60, '+'), 'Tambah lagi');
  for (let i = 0; i < 7; i++) { const u = (t * .35 + rnd(i)) % 1; s += g(at(60 + rnd(i + 3) * 960, 1950 - u * 700, .8, Math.sin(t * 3 + i) * 20), coinF(52), Math.sin(u * Math.PI) * P(t, Q.ratus, .5)); }
  s += g(at(752, 1040 + (1 - k) * 1100 + Math.sin(t * 2) * 7, 1.02, 4), phone('pB', scr, '#143f85'));
  if (hit > 0 && hit < 1) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; s += L(`M${752 + Math.cos(a) * (300 + hit * 80)} ${980 + Math.sin(a) * (115 + hit * 20)}L${752 + Math.cos(a) * (370 + hit * 160)} ${980 + Math.sin(a) * (145 + hit * 35)}`, GD, 14); }
  const pt = t > Q.rupa, h = t > Q.eh && t < Q.eh + .5 ? Math.sin((t - Q.eh) / .5 * Math.PI) * 70 : 0;
  s += syed(t, 292, 1060, .98, { md: t < Q.rupa ? 'wow' : 'happy', talk: mu(t), look: pt ? .9 : 0, dy: pt ? -.2 : 0, tilt: pt ? 3 : -2, hop: h, ar: [[320, 600], pt ? [168, 520 + Math.sin(t * 6) * 8, 'point', 24] : [260, 160, 'open', 14]] });
  return s + ttl(lines(t, 330, 160, W, [['EH, RUPANYA…', Q.eh - .1, Q.simpan - .15], ['SIMPAN EMAS', Q.simpan - .05, 99]])) + ttl(lines(t, 485, 150, GD, [['SERENDAH RM100', Q.rendah - .05, 99]]));
}
// ---- 3: kenapa emas. Tiga kad ----
const wall = (a, b, c) => { let s = bg('w' + a.slice(1), a, b); for (let j = 0; j < 14; j++) { s += R(0, j * 140, 1080, 5, 0, c); for (let i = 0; i < 5; i++) s += R(i * 260 + (j % 2) * 130, j * 140, 5, 140, 0, c); } return s; };
function CC(t) {
  let s = wall('#2f7fd6', '#154a94', '#ffffff14') + tone('#0c3672', 1360, .5);
  const card = (q, y, col, ic, a, b, qn) => { const k = out(P(t, q - .12, .4)), on = t > q - .1 && t < qn; return g(at(540 + (1 - k) * 1000, y, on ? 1.03 : 1), R(-440, -112, 896, 240, 34, '#0a2247', 'opacity=".5"') + R(-450, -122, 900, 240, 34, on ? '#fffbe6' : W, `stroke="${on ? GD2 : O}" stroke-width="${on ? 14 : 9}"`) + R(-424, -96, 190, 188, 30, col, ol(7)) + g(at(-329, -2), ic) + `<text x="-204" y="-14" font-size="70" font-weight="900" fill="#164a9c">${a}</text><text x="-204" y="58" font-size="50" font-weight="700" fill="${K}">${b}</text>`, cl(k * 3)); };
  const sp = io(P(t, Q.pelb, .6)), eg = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="25" fill="${c}" ${ol(5)}/>`, bk = (x, w) => D(`M${x - w} 14H${x + w}L${x + w * .7} 58H${x - w * .7}Z`, '#b9742f', ol(6));
  const i1 = sp < .5 ? eg(-24, -4, W) + eg(0, -14, W) + eg(24, -4, W) + bk(0, 52 - sp * 30) : [-56, 0, 56].map((x, i) => g(at(x * (sp * 2 - 1), i == 1 ? -26 : 22, .78), eg(0, -2, [GD, W, '#bfe8c8'][i]) + bk(0, 34))).join('');
  const lv = P(t, Q.bantu, 1), i2 = D('M0 -76L66 -52V4Q60 56 0 80Q-60 56 -66 4V-52Z', '#fff', ol(8)) + g(at(0, 2, .5 + .5 * back(lv)), T('RM', 0, 20, 58, 900, '#1d6b33'));
  const n3 = 1 + P(t, Q.tiga + .3, 1.1) * 4, i3 = g(at(0, 54, .92), stack(n3, 130, 26));
  s += card(Q.satu, 590, '#4f97ee', i1, 'Pelbagaikan aset', 'Jangan satu bakul saja', Q.dua) + card(Q.dua, 860, '#f0a92a', i2, 'Bantu lindung nilai', 'Untuk jangka panjang', Q.tiga) + card(Q.tiga, 1130, '#43b36b', i3, 'Boleh mula kecil', 'Tambah ikut kemampuan', 99);
  const n = t > Q.tiga ? 3 : t > Q.dua ? 2 : t > Q.satu ? 1 : 0, q = [Q.kenapa, Q.satu, Q.dua, Q.tiga][n], h = t > q && t < q + .35 ? Math.sin((t - q) / .35 * Math.PI) * 24 : 0;
  s += syed(t, 262, 1500, .8, { md: 'happy', talk: mu(t), look: n ? .5 : 0, dy: n ? -.9 : 0, tilt: 2, hop: h, ar: [[330, 440], n == 3 ? [236, 300, 'thumb', 0] : n ? [310, 60 - h, 'point', 10] : [290, 170, 'open', 12]] });
  s += pop(t, Q.kecil - .1, 775, 1450, bubble(500, 220, ['Sikit-sikit,', 'jadi bukit!'], [-185, 142, -50], 68));
  return s + ribbon(t, S.c + .3, coinF(74), 'KENAPA EMAS?', GD);
}
// ---- 4: empat langkah dengan telefon ----
function DD(t) {
  let s = wall('#2aa39a', '#0d5a66', '#ffffff14') + tone('#083f48', 1360, .5);
  const st = [[Q.daftar, 'Daftar', 'akaun'], [Q.masuk, 'Masukkan', 'RM100'], [Q.beli, 'Beli emas', 'digital'], [Q.tambah - .5, 'Tambah', 'sikit-sikit']];
  let n = -1; st.forEach(([q], i) => { if (t > q - .12) n = i; });
  s += R(112, 600, 16, 760, 8, '#ffffff44') + R(112, 600, 16, 760 * cl((n + P(t, n < 0 ? 0 : st[n][0] - .12, .3) - 1) / 3), 8, GD);
  st.forEach(([q, a, b], i) => { const on = n >= i, k = P(t, q - .1, .4), y = 600 + i * 253; s += up(t, S.d + .4 + i * .08, g(at(120, y, 1 + .22 * Math.sin(Math.PI * k)), C(0, 0, 70, on ? GD : W, ol(9)) + (n > i ? L('M-28 2L-8 24L32 -22', K, 17) : T(i + 1, 0, 30, 86, 900, K))) + `<g opacity="${on ? 1 : .6}"><text x="208" y="${y - 6}" font-size="55" font-weight="900" fill="#fff">${a}</text><text x="208" y="${y + 52}" font-size="55" font-weight="900" fill="${on ? GD : W}">${b}</text></g>`); });
  const u = i => io(P(t, st[i][0] - .15, .35)), page = u(1) + u(2) + u(3), ty = P(t, Q.daftar, .8);
  const btn = (y, l, k = 0) => g(at(0, y, 1 - .08 * Math.sin(Math.PI * k)), R(-190, -56, 380, 112, 56, GD) + T(l, 0, 20, 58, 900, K));
  const p0 = C(0, -250, 84, '#dce9f7') + C(0, -276, 32, SH) + D('M-56 -194Q-50 -236 0 -236Q50 -236 56 -194Z', SH) + [0, 1].map(i => R(-200, -110 + i * 130, 400, 96, 22, '#eef3f9', `stroke="${GR}" stroke-width="5"`) + R(-172, -74 + i * 130, 300 * cl(ty * 2 - i), 26, 13, SH)).join('') + btn(230, 'Daftar', P(t, Q.daftar + .6, .3)) + (ty >= 1 ? g(at(66, -196, back(P(t, Q.daftar + .75, .3))), check(34, OK)) : '');
  const am = Math.round(100 * out(P(t, Q.rm - .1, .6))), p1 = T('Jumlah', 0, -270, 64, 700, G) + T('RM' + am, 0, -130, 132, 900, SH) + g(at(0, 40, .9), note(320, 170)) + btn(230, 'Masukkan', P(t, Q.rm + .55, .3));
  const fl = P(t, Q.beli + .1, .5), fx = Math.cos(fl * Math.PI), p2 = `<g transform="translate(0 -90) scale(${Math.max(.03, Math.abs(fx)).toFixed(3)} 1)">${fx > 0 ? note(340, 190) : g('scale(.72)', bar(t, 330, 480, 'EMAS', '999.9').replace('>EMAS<', '><'))}</g>` + (fl >= 1 ? [0, 1, 2, 3].map(i => spark([-170, 180, -150, 170][i], [-260, -220, 60, 40][i], 40, GD2, t, i)).join('') : '') + btn(230, 'Beli', P(t, Q.beli + .02, .3));
  const p3 = T('Simpanan', 0, -300, 66, 800, G) + g(at(0, 90, 1.5), stack(1 + P(t, Q.lepas + .2, 1.5) * 4, 170, 36)) + btn(260, '+ Tambah', P(t, Q.tambah, .3));
  const scr = R(-246, -486, 492, 972, 0, W) + R(-246, -486, 492, 130, 0, SH) + T('Akaun Emas', 0, -382, 52, 800, W) + [p0, p1, p2, p3].map((c, i) => Math.abs(i - page) < 1 ? `<g transform="translate(${((i - page) * 492).toFixed(1)} 40)">${c}</g>` : '').join('');
  const k = back(P(t, S.d + .3, .5), 1.1);
  s += g(at(790, 985 + (1 - k) * 1100, .98, 2 + Math.sin(t * 1.8)), phone('pD', scr, W));
  s += syed(t, 226, 1655, .56, { md: 'happy', talk: mu(t), look: .8, dy: -.6, tilt: 3, ar: [[320, 420], [280, 120 + Math.sin(t * 7) * 8, 'point', 24]] });
  s += pop(t, Q.lepas - .1, 730, 1625, R(-300, -72, 600, 144, 30, O, 'stroke="#fff" stroke-width="5"') + T('Semak yuran &amp; status', 0, -8, 50, 800, W) + T('patuh Syariah dulu', 0, 50, 50, 800, GD));
  return s + ribbon(t, S.d + .25, coinF(74), 'MACAM MANA NAK MULA?', '#5fe08d');
}
// ---- 5: RM100 sebulan, kemudian nota jujur harga naik turun ----
const PX = [[2006, 71], [2016, 166], [2021, 240], [2025, 472], [2026.08, 692], [2026.95, 500]];
function E(t) {
  const m = io(P(t, Q.tapi - .15, .5));
  let s = wall('#5fb8e6', '#1f6fae', '#ffffff1c') + tone('#15517f', 1360, .45);
  const lab = (x, y, a, b, q) => pop(t, q, x, y, R(-158, -84, 316, 168, 26, W, ol(9)) + T(a, 0, -14, 52, 800, G) + T(b, 0, 52, 62, 900, K));
  const base = 1240, st = (x, n, q, d) => g(`translate(${x} ${base - 34})`, stack(Math.max(.001, n * P(t, q, d)), 220, 34));
  if (m < 1) s += g(`translate(${-m * 1100} 0)`, R(50, base, 980, 24, 12, O) + st(200, 2, Q.seb + .5, .4) + st(540, 7, Q.lima, 1) + st(880, 14, Q.sepuluh, 1.2) + lab(212, 1035, '1 TAHUN', 'RM1,200', Q.seb + .75) + lab(540, 865, '5 TAHUN', 'RM6,000', Q.enam - .1) + lab(868, 625, '10 TAHUN', 'RM12,000', Q.dbelas - .1) +
    up(t, S.e + .5, R(60, 480, 500, 116, 28, W, ol(8)) + T('Contoh simpanan', 310, 556, 54, 900, K)) +
    pop(t, Q.modal - .1, 700, 1390, R(-330, -78, 660, 156, 34, O, 'stroke="#fff" stroke-width="6"') + T('Modal terkumpul', 0, -4, 66, 900, GD) + T('belum kira naik turun harga', 0, 50, 44, 700, W)));
  if (m > 0) { // graf harga sebenar
    const X = y => 110 + (y - 2006) / 21 * 830, Y0 = v => 1170 - v / 750 * 560, pts = PX.map(([a, b]) => [X(a), Y0(b)]);
    const p1 = P(t, Q.hemas - .1, Q.pnaik - Q.hemas + .35), p2 = out(P(t, Q.turun - .15, .45)), d1 = 'M' + pts.slice(0, 5).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'), d2 = `M${pts[4].join(' ')}L${pts[5].join(' ')}`;
    const tag = (q, x, y, a, b, c) => pop(t, q, x, y, R(-130, -72, 260, 144, 24, c, ol(8)) + T(a, 0, -14, 46, 800, W) + T(b, 0, 46, 56, 900, W));
    s += g(`translate(${(1 - m) * 1100} 0)`, R(50, 460, 980, 870, 44, W, ol(11)) + [0, 1, 2, 3].map(i => R(90, 610 + i * 187 - 2, 900, 4, 2, GL)).join('') + L(d1, '#fff', 34, p1) + L(d1, OK, 22, p1) + L(d2, RED, 22, p2) + C(pts[0][0], pts[0][1], 17, OK, ol(6)) +
      (p1 >= 1 ? C(pts[4][0], pts[4][1], 19, OK, ol(6)) : '') + (p2 >= 1 ? C(pts[5][0], pts[5][1], 20 + 5 * Math.sin(t * 9), RED, ol(6)) : '') +
      tag(Q.hemas - .1, 220, 985, '2006', 'RM71', '#3b7f5a') + tag(Q.pnaik + .2, 720, 590, 'Jan 2026', 'RM692', OK) + tag(Q.turun + .1, 885, 1042, 'Dis 2026', '±RM500', RED) +
      T('Harga emas segram. Sumber: MeltValue', 540, 1275, 44, 700, G));
  }
  s += syed(t, m > .5 ? 250 : 230, 1580, .74, { md: 'think', talk: mu(t), look: .6, dy: -.8, tilt: 4, ar: m > .5 ? [[330, 560], [262, 340, 'point', 8]] : [[330, 560], [74, 286, 'chin', -30]] });
  s += pop(t, Q.ingat - .1, 735, 1520, bubble(560, 230, ['Ada naik,', 'ada turun!'], [-190, 160, -70], 80));
  return s + (m < .5 ? ribbon(t, S.e + .25, coinF(74), 'RM100 SEBULAN', GD) : ribbon(t, Q.tapi - .1, coinF(74), 'TAPI INGAT!', '#ff5a5a', W));
}
// ---- 6: seruan tindakan ----
function F(t) {
  let s = burst(t, '#4b2394', '#5a2eac', 540, 900) + tone('#2a1060', 1300, .5);
  for (let i = 0; i < 9; i++) s += spark(60 + rnd(i) * 960, 560 + rnd(i + 5) * 700, 26 + rnd(i + 2) * 26, GD, t, i);
  const bk = back(P(t, Q.jangan + .1, .5), 1.2), fp = Math.sin(t * 7) * 16;
  s += g(at(800, 850 + Math.sin(t * 2.2) * 8, Math.max(.001, bk) * .98, 5), bar(t), cl(bk * 3));
  s += syed(t, 330, 850, .93, { md: 'happy', talk: mu(t), look: t > Q.follow ? .2 : .5, dy: t > Q.follow ? .9 : 0, tilt: Math.sin(t * 3) * 2, al: [[-330, 440], [-250, 170 + fp, 'fist', -8]], ar: t > Q.follow ? [[330, 430], [290, 250, 'thumb', 0]] : undefined });
  const dk = (1 - back(P(t, Q.emas + .45, .5), 1.1)) * 640;
  s += g(`translate(0 ${dk.toFixed(1)})`, D('M-20 1210Q540 1160 1100 1210V2100H-20Z', '#1c0b45', ol(10)));
  [[700, 1230, 4], [850, 1236, 6], [992, 1228, 3]].forEach(([x, y, n], i) => { s += g(at(x, y - 20 + dk, .8), stack(Math.max(.001, n * P(t, Q.emas + .3 + i * .12, .6)), 170, 34)); });
  s += pop(t, Q.syed - .15, 540, 1325, T('@syedashadi', 0, 30, 118, 900, W));
  const hit = P(t, Q.syed + .5, .35), on = hit > .3, h2 = P(t, Q.link + .15, .35), pr = h => 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.follow - .1, 540, 1462, g(`scale(${pr(hit)})`, R(-270, -66, 540, 132, 66, on ? OK : '#ff3355', 'stroke="#fff" stroke-width="7"') + T(on ? 'Following' : 'Follow', on ? 46 : 0, 28, 80, 900, W) + (on ? L('M-206 2L-188 22L-154 -20', W, 14, P(t, Q.syed + .65, .25)) : '')));
  s += pop(t, Q.klik - .12, 540, 1626, g(`scale(${pr(h2)})`, R(-440, -76, 880, 152, 36, GD, ol(10)) + g(at(-344, 0, .85), linkI(K)) + T('KLIK LINK DI BIO', 58, 30, 86, 900, K)));
  if (h2 > 0 && h2 < 1) s += R(100 - h2 * 40, 1550 - h2 * 40, 880 + h2 * 80, 152 + h2 * 80, 36 + h2 * 40, 'none', `stroke="${GD}" stroke-width="${14 * (1 - h2)}" opacity="${1 - h2}"`);
  const c1 = io(P(t, Q.syed - .1, .5)), c2 = io(P(t, Q.klik - .1, .45)), cx = mix(mix(1050, 760, c1), 900, c2), cy = mix(mix(1750, 1480, c1), 1650, c2), go = P(t, Q.link + 1.6, .4);
  s += g(at(cx + go * 60, cy + go * 120, 1.25 * (1 - .15 * Math.sin(Math.PI * hit) - .15 * Math.sin(Math.PI * h2))), cursor, P(t, Q.syed - .1, .1) * (1 - go));
  for (const [q, y] of [[Q.syed + .6, 1462], [Q.link + .2, 1600]]) for (let i = 0; i < 22; i++) { const u = P(t, q + rnd(i) * .15, 1.3); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 380); s += g(at(540 + Math.cos(a) * d, y + Math.sin(a) * d * .8 + u * u * 240, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [GD, W, '#ff3355', '#5fe08d'][i % 4]), 1 - u); } }
  return s + ttl(lines(t, 330, 160, W, [['JANGAN TUNGGU KAYA', Q.jangan - .3, 99]])) + ttl(lines(t, 480, 160, GD, [['BARU SIMPAN EMAS', Q.baru - .1, 99]]));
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
