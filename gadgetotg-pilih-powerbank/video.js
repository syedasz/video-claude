// GadgetOnTheGoMY video 3: Cara pilih powerbank. Motion 9:16. Semua babak dilukis semula daripada masa t (saat)
const DUR = 34;
// Mula peralihan gelang
const S = { b: 3.7, c: 7.3, d: 14.0, e: 18.35, f: 23.15, g: 27.75 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { besar: .77, bagus: 1.6, belum: 2.5, tentu: 2.77,
  gotg: 4.16, kongsi: 5.2, cara: 5.93, pilih: 6.33, pb: 6.7,
  satu: 7.78, kap: 8.4, ribu: 9.35, kotak: 10.3, tak: 10.88, masuk: 11.5, tel: 11.86, cari: 12.66, out: 13.54,
  dua: 14.46, watt: 15.06, kena: 15.81, padan: 16.04, tel2: 16.72, kabel: 17.5,
  tiga: 18.78, port: 19.37, saiz: 20.0, berapa: 20.76, cas: 21.6, selesa: 22.17, bawa: 22.53,
  lagi: 23.56, kembung: 24.81, panas: 26.0, henti: 26.87,
  jom: 28.15, follow: 28.62, gotg2: 29.0, pilihan: 30.45, link: 31.95 };
const neon = (t, c1, c2) => [[-60, 700, 260, 1], [1140, 1180, 300, 2]].map(([x, y, r, i]) => C(x, y, r, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="16" opacity="${(.45 + .15 * Math.sin(t * 3 + i)).toFixed(2)}"`) + C(x, y, r + 60, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="5" opacity=".3"`)).join('');
const rays = (t, x, y, r, c, o) => g(at(x, y, 1, t * 14), Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 0L${-r * .13} ${-r}H${r * .13}Z" fill="${c}"/>`).join(''), o);
// ---- A: hook. Powerbank makin besar, tapi belum tentu ----
function A(t) {
  const big = back(P(t, Q.besar - .05, .5), 1.4), n = P(t, Q.belum - .08, .2), sh = t > Q.besar + .1 && t < Q.besar + .5 ? Math.sin(t * 60) * 9 : 0;
  let s = bg('gA', '#12b5cf', '#07306b') + rays(t, 420, 1080, 1300, W, .09) + dots(t, W, .3);
  s += g(`translate(${-n * 200} 0)`, IT('LAGI BESAR', 540, 330, 165, W) + IT('LAGI BAGUS?', 540, 475, 165, Y), 1 - n) + lines(t, 400, 190, Y, [['BELUM TENTU!', Q.belum - .04, 99]]);
  const k = mix(.62, 1, big); s += `<ellipse cx="410" cy="1560" rx="${(300 * k).toFixed(0)}" ry="34" fill="#000" opacity=".22"/>` + g(at(410 + sh, 1555 - 440 * k, k, n * -4), brick(560, 880, 1));
  s += gogo(t, 870, 1375, .76, { look: -1, dy: -1, la: n ? [-190, 60] : [-180, -90], ra: n ? [190, 60] : [180, -60], sad: 0, hop: t > Q.besar + .1 && t < Q.besar + .5 ? Math.sin((t - Q.besar - .1) / .4 * Math.PI) * 60 : 0 });
  if (n > 0) s += pop(t, Q.tentu - .1, 410, 1120, C(0, 0, 190, RED) + `<g fill="none">${L('M-70 -70L70 70', W, 46, P(t, Q.tentu, .15))}${L('M70 -70L-70 70', W, 46, P(t, Q.tentu + .12, .15))}</g>`, -6);
  return s;
}
// ---- B: jenama dan tiga perkara ----
function BB(t) {
  const m = io(P(t, Q.kongsi + .1, .55));
  let s = bg('gB', '#8b4dff', '#2a0f78') + dots(t, W, .25);
  s += lines(t, 310, 170, W, [['CARA PILIH', Q.cara - .05, 99]]) + lines(t, 455, 150, Y, [['POWERBANK', Q.pilih, 99]]);
  s += g(at(540, mix(960, 800, m), mix(.98, .62, m)), logo(t, S.b + .25, S.b + .4, Q.gotg + .5, Q.gotg + .7));
  [['Kapasiti', g(at(0, 0, .92), gP)], ['Watt', C(0, 0, 88, Y) + g(at(0, 0, 1.25), bolt(1, K))], ['Port', R(-92, -70, 184, 140, 34, '#2d3850') + g(at(0, -28, .95), USBC) + g(at(0, 32, .95), USBA)]].forEach(([n, c], i) => { s += pop(t, Q.cara + i * .22, 200 + i * 340, 1330, R(-155, -200, 310, 400, 48, '#00000033', 'transform="translate(0 14)"') + R(-155, -200, 310, 400, 48, W) + g(at(0, -40), c) + T(n, 0, 154, 68, 900, K) + C(-120, -172, 46, Y) + T(i + 1, -121, -150, 62, 900, K), (i - 1) * 4 + Math.sin(t * 3 + i) * 1.5); });
  return s;
}
// ---- C: kapasiti pada kotak berbanding output ----
function CC(t) {
  const m = io(P(t, Q.tak - .2, .4)), n = io(P(t, Q.cari - .15, .4)), f = io(P(t, Q.masuk - .15, 1.1));
  let s = bg('gC', '#fff3cf', '#ffd76a') + dots(t, '#e08a00', .2);
  s += chip(t, Q.satu - .1, '1', K, Y) + lines(t, 430, 160, K, [['KAPASITI', Q.kap - .06, Q.tak - .12], ['TAK SEMUA', Q.tak - .03, Q.cari - .12], ['CARI', Q.cari - .03, 99]]) + lines(t, 570, 130, '#0b5cc4', [['PADA KOTAK', Q.kotak - .35, Q.tak - .12], ['MASUK KE TELEFON', Q.masuk - .05, Q.cari - .12], ['KAPASITI OUTPUT', Q.cari + .3, 99]]);
  if (m < 1) s += g(`translate(${-m * 1100} 0)`, pop(t, S.c + .35, 540, 1130, g(at(0, 0, 1.22), carton + T('mAh', 0, 158, 84, 800, G)) + pop(t, Q.ribu - .08, 0, 62, T('10,000', 0, 0, 178, 900, K)), Math.sin(t * 2.4) * 1.5));
  if (m > 0 && n < 1) { const x = (1 - m) * 1100 - n * 1100, lv = 1 - f, got = f * .65;
    s += g(`translate(${x.toFixed(1)} 0)`, L('M300 760C300 640 800 640 800 770', K, 34) + L('M300 760C300 640 800 640 800 770', Y, 18)
      + [0, 1, 2].map(i => { const u = (t * 1.6 + i / 3) % 1, a = u * Math.PI; return f > 0 && f < 1 ? C(550 - Math.cos(a) * 250, 765 - Math.sin(a) * 96, 17, W, 'stroke="#0b5cc4" stroke-width="8"') : ''; }).join('')
      + R(120, 760, 360, 640, 60, '#1a2234') + `<clipPath id="tk"><rect x="146" y="786" width="308" height="588" rx="40"/></clipPath><g clip-path="url(#tk)">${R(146, 786, 308, 588, 0, '#2d3850')}${R(146, 1374 - 588 * lv, 308, 588 * lv, 0, CY)}</g>` + T('10,000', 300, 1080, 92, 900, W) + T('mAh', 300, 1150, 62, 800, W)
      + g(at(800, 1080, .625), phone('hC', R(-246, 486 - 972 * got, 492, 972 * got, 0, OK) + T(Math.round(got * 100) + '%', 0, 30, 170, 900, W), '#101a3a'))
      + [0, 1, 2, 3, 4].map(i => { const u = (t * 1.1 + i / 5) % 1; return f > 0 ? g(at(540 + Math.sin(i * 2.3 + u * 3) * 40, 800 - 0 + u * 420, 1 - u * .4), D('M0 -30C16 -4 21 4 0 21C-21 4 -16 -4 0 -30Z', RED), Math.sin(u * Math.PI) * m) : ''; }).join(''));
    s += g(`translate(${-n * 1100} 0)`, up(t, Q.masuk + .25, R(90, 1450, 900, 150, 40, W) + T('Lebih kurang 60–70% sampai', 540, 1518, 62, 900, K) + T('selebihnya hilang semasa penukaran & haba', 540, 1572, 40, 700, G))); }
  if (n > 0) { const hl = P(t, Q.out - .35, .3);
    s += g(at(540 + (1 - n) * 1100, 1120), R(-450, -330, 900, 700, 56, '#00000022', 'transform="translate(0 16)"') + R(-450, -330, 900, 700, 56, '#182238') + T('LABEL BELAKANG', 0, -240, 58, 800, '#9fb0d6') + R(-400, -190, 800, 190, 32, '#26334f') + TL('Capacity', -360, -118, 52, 700, '#c9d4f5') + TL('10,000 mAh', -360, -36, 84, 900, W)
      + g(at(0, 135, 1 + .05 * Math.sin(Math.PI * P(t, Q.out - .35, .4))), R(-400, -105, 800, 210, 32, hl > 0 ? mixc('#26334f', Y, hl) : '#26334f') + TL('Rated capacity (output)', -360, -30, 52, 700, hl > .5 ? K : '#c9d4f5') + TL('± 6,000 mAh', -360, 58, 92, 900, hl > .5 ? K : W)) + T('contoh sahaja', 0, 322, 46, 700, '#9fb0d6'));
    const c = io(P(t, Q.cari + .2, .6)); s += g(at(mix(980, 888, c), mix(1000, 1262, c), .8 * back(P(t, Q.cari + .1, .35))), R(-18, 120, 36, 170, 18, B, 'transform="rotate(-42)"') + C(0, 0, 122, '#23c4ff22', `stroke="${B}" stroke-width="24"`)); }
  return s;
}
// ---- D: watt mesti padan ----
function DD(t) {
  const m = io(P(t, Q.kena - .15, .4)), all = P(t, Q.kabel + .15, .3);
  let s = bg('gD', '#1b57d8', '#06134a') + dots(t, CY, .35) + neon(t, CY, Y);
  s += chip(t, Q.dua - .1, '2', Y, K) + lines(t, 430, 170, W, [['WATT', Q.watt - .06, Q.kena - .12], ['KENA PADAN', Q.padan - .1, 99]]) + lines(t, 570, 120, Y, [['LAJU CAS', Q.watt + .2, Q.kena - .12], ['TELEFON & KABEL', Q.tel2 - .1, 99]]);
  if (m < 1) s += g(at(540, 1180 - m * 200, back(P(t, S.d + .35, .45), 1.2)), g('scale(1.25)', gauge(mix(.08, .84, io(P(t, Q.watt - .1, .5))) + Math.sin(t * 20) * .008)) + g(at(0, 170, 1.9), bolt(1, Y)), 1 - m);
  if (m > 0) { const col = all > 0 ? mixc(CY, '#3dff9a', all) : CY, a1 = P(t, Q.kabel - .1, .35);
    s += g('', L('M250 1090H830', '#ffffff33', 22) + L('M250 1090H830', col, 22, a1) + (a1 >= 1 ? [0, 1, 2, 3].map(i => { const u = (t * 1.5 + i / 4) % 1; return C(330 + u * 420, 1090, 15, W); }).join('') : ''), m);
    s += g(`translate(${-(1 - m) * 600} 0)`, gogo(t, 215, 1110, .92, { look: 1, ra: [190, 40], la: [-180, 100], hop: all > 0 && t < Q.kabel + .6 ? Math.sin(cl((t - Q.kabel - .15) / .45) * Math.PI) * 50 : 0 }));
    s += pop(t, Q.tel2 - .1, 865, 1090, g(at(0, 0, .52), phone('hD', g(at(0, 20, 3.2), bolt(1, all > 0 ? '#3dff9a' : Y)), '#101a3a'))) + pop(t, Q.kabel - .1, 540, 1090, C(0, 0, 112, W) + g(at(0, 0, .84), gK));
    [[215, Q.padan], [865, Q.tel2 + .05], [540, Q.kabel + .05]].forEach(([x, q], i) => { const y = i == 2 ? 905 : 770; s += pop(t, q, x, y, R(-122, -62, 244, 124, 62, all > 0 ? mixc(Y, '#3dff9a', all) : Y) + T('20W', 0, 30, 84, 900, K)); });
    s += pop(t, Q.kabel + .2, 540, 1515, R(-330, -78, 660, 156, 78, OK) + g(at(-220, 0), C(0, 0, 48, W) + L('M-21 2L-5 19L23 -16', OK, 13, P(t, Q.kabel + .3, .2))) + T('Padan!', 50, 34, 100, 900, W)) + up(t, Q.kabel + .25, T('20W ialah contoh sahaja', 540, 1645, 46, 700, '#c9d9ff'), 20); }
  return s;
}
// ---- E: port dan saiz ----
function E(t) {
  const m = io(P(t, Q.selesa - .2, .4));
  let s = bg('gE', '#eaf6ff', '#a9dcff') + dots(t, B, .2);
  s += chip(t, Q.tiga - .1, '3', B, W) + lines(t, 430, 165, K, [['PORT & SAIZ', Q.port - .06, Q.berapa - .12], ['BERAPA', Q.berapa - .02, Q.selesa - .12], ['SELESA', Q.selesa - .04, 99]]) + lines(t, 570, 150, B, [['PERANTI?', Q.berapa + .28, Q.selesa - .12], ['DIBAWA?', Q.bawa - .06, 99]]);
  if (m < 1) { const sz = 1 + .06 * Math.sin(Math.PI * P(t, Q.saiz - .05, .4)), dv = [[215, ICO[0], 2.1], [540, watch, 1.15], [865, gE, .95]];
    let c = ''; dv.forEach(([x, d, z], i) => { const q = Q.berapa + .05 + i * .28; c += L(`M${x} 1330C${x} 1180 ${x} 1120 ${x} 900`, K, 26, io(P(t, q, .35))) + L(`M${x} 1330C${x} 1180 ${x} 1120 ${x} 900`, [CY, PU, Y][i], 14, io(P(t, q, .35))) + pop(t, q + .15, x, 850, C(0, 0, 122, W) + C(0, 0, 122, 'none', `stroke="${[CY, PU, Y][i]}" stroke-width="12"`) + g(at(0, 0, z), d)) + pop(t, q + .4, x + 88, 760, check(38, OK, P(t, q + .45, .2))); });
    const gx = io(P(t, Q.berapa - .15, .35)); if (gx < 1) c = g(`translate(${gx * 900} ${((1 - out(P(t, S.e + .4, .4))) * -900).toFixed(1)})`, gogo(t, 540, 1020, .86, { dy: 1, la: [-200, 190 + Math.sin(t * 14) * 12], ra: [200, 190 - Math.sin(t * 14) * 12], hop: Math.abs(Math.sin(t * 7)) * 18 })) + c;
    s += g(`translate(${-m * 1150} 0)`, c + g(at(540, 1440, sz * back(P(t, S.e + .3, .45), 1.1)), R(-470, -160, 940, 330, 70, '#121826') + R(-470, -160, 940, 306, 70, '#2d3850') + [-325, 0, 325].map((x, i) => g(at(x, -60, 1.5 * back(P(t, Q.port - .1 + i * .1, .35))), i < 2 ? USBC : USBA) + T(i < 2 ? 'USB-C' : 'USB-A', x, 55, 56, 800, '#dfe8ff')).join('') + L('M-440 210H440', B, 12, P(t, Q.saiz - .05, .35)) + (t > Q.saiz ? L('M-440 185V235M440 185V235', B, 12, 1) : ''))); }
  if (m > 0) { const a = mix(0, -13, back(P(t, Q.selesa + .15, .6), 1.2)) + Math.sin(t * 3) * .8;
    s += g(`translate(${(1 - m) * 1150} 0)`, D('M540 1290L640 1560H440Z', LB) + g(at(540, 1290, .86, a), R(-440, -18, 880, 36, 18, K) + g(at(-290, -278), brick(330, 520, 1)) + g(at(300, -140), brick(140, 244, 1, B))) + C(540, 1290, 30, Y));
    s += pop(t, Q.bawa - .05, 230, 1650, R(-150, -56, 300, 112, 56, RED) + T('Berat', 0, 24, 70, 900, W)) + pop(t, Q.bawa + .1, 850, 1500, R(-150, -56, 300, 112, 56, OK) + T('Ringan', 0, 24, 70, 900, W)); }
  return s;
}
// ---- F: keselamatan ----
function F(t) {
  const k = io(P(t, Q.kembung - .15, .6)), h = io(P(t, Q.panas - .1, .5)), st = P(t, Q.henti - .1, .2), sh = h * (1 - st) * Math.sin(t * 50) * 6;
  let s = bg('gF', mixc('#46308f', '#a3152b', h), mixc('#120a3a', '#2c040c', h)) + dots(t, W, .2);
  for (let i = 0; i < 3; i++) { const u = (t * .9 + i / 3) % 1; s += C(540, 1110, 330 + u * 330, 'none', `stroke="${h > .4 ? '#ff8a5c' : '#b9a4ff'}" stroke-width="${20 * (1 - u)}" opacity="${((1 - u) * .55).toFixed(2)}"`); }
  s += lines(t, 370, 185, W, [['SATU LAGI…', Q.lagi - .06, Q.kembung - .16], ['KEMBUNG?', Q.kembung - .06, Q.panas - .16], ['TERLALU PANAS?', Q.panas - .06, Q.henti - .12]]) + lines(t, 330, 185, Y, [['BERHENTI', Q.henti - .04, 99]]) + lines(t, 490, 185, Y, [['GUNA', Q.henti + .35, 99]]);
  for (let i = 0; i < 5; i++) { const u = (t * .9 + i * .2) % 1; s += g('', L(`M${340 + i * 100} ${780 - u * 60}q28 -30 0 -60q-28 -30 0 -60`, '#ffb08a', 16), h * (1 - st) * Math.sin(u * Math.PI)); }
  s += g(at(540 + sh, 1120, back(P(t, S.f + .3, .45), 1.2) * (1 + k * .04 * Math.sin(t * 7))), swell(k, h));
  if (k > .5 && !st) s += g('', D('M150 1080L250 1110L150 1140Z', W) + D('M930 1080L830 1110L930 1140Z', W), (.6 + .4 * Math.sin(t * 10)) * (1 - h));
  if (st > 0) s += pop(t, Q.henti - .1, 540, 1120, D('M-108 -260H108L260 -108V108L108 260H-108L-260 108V-108Z', RED, 'stroke="#fff" stroke-width="22" stroke-linejoin="round"') + T('STOP', 0, 58, 168, 900, W), Math.sin(t * 3) * 2);
  return s;
}
// ---- G: follow dan link bio ----
function H(t) {
  let s = bg('gG', '#ffd23d', '#ff9f0a') + rays(t, 540, 760, 1400, W, .2) + dots(t, W, .4);
  s += lines(t, 330, 170, K, [['JOM FOLLOW', Q.jom - .1, 99]]);
  s += g(at(345, 700, .62 + .01 * Math.sin(t * 3)), logo(t, S.g + .25)) + g(`translate(0 ${((1 - out(P(t, S.g + .3, .45))) * 900).toFixed(1)})`, gogo(t, 805, 720, .88, { look: -.6, dy: 1, la: [-190, 120], ra: [185, -120 + Math.sin(t * 12) * 34], hop: Math.abs(Math.sin(t * 4)) * 26 }));
  const h1 = P(t, Q.gotg2 + .3, .4), h2 = P(t, Q.link, .4), on = h1 > .3, c1 = io(P(t, Q.follow + .05, .5)), c2 = io(P(t, Q.link - .65, .5)), pr = h => 1 - .08 * Math.sin(Math.PI * h);
  const ring = (h, x, y, w, hh, r, c) => h > 0 && h < 1 ? R(x - h * 40, y - h * 40, w + h * 80, hh + h * 80, r + h * 40, 'none', `stroke="${c}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`) : '';
  s += pop(t, Q.follow - .15, 540, 1130, g(`scale(${pr(h1).toFixed(3)})`, R(-340, -84, 680, 168, 84, on ? OK : RED) + T(on ? 'Following' : 'Follow', on ? 54 : 0, 36, 104, 900, W) + (on ? L('M-262 2L-240 26L-200 -24', W, 17, P(t, Q.gotg2 + .45, .25)) : ''))) + ring(h1, 200, 1046, 680, 168, 84, W);
  s += up(t, Q.gotg2 - .1, T('@GadgetOnTheGoMY', 540, 1330, fit('@GadgetOnTheGoMY', 120), 900, K), 40);
  s += pop(t, Q.pilihan - .08, 540, 1485, g(`scale(${pr(h2).toFixed(3)})`, R(-450, -86, 900, 172, 44, '#0b4fae') + g(at(-358, 0, .95), linkI(W)) + IT('GADGET DI LINK BIO', 62, 28, 90, W, 690))) + ring(h2, 90, 1399, 900, 172, 44, '#0b4fae');
  const go = P(t, Q.link + 1, .4);
  s += g(at(mix(mix(1020, 850, c1), 860, c2) + go * 90, mix(mix(1750, 1140, c1), 1515, c2) + go * 120, 1.35 * (1 - .15 * Math.sin(Math.PI * h1) - .15 * Math.sin(Math.PI * h2))), cursor, P(t, Q.follow, .1) * (1 - go));
  for (const [q, y] of [[Q.gotg2 + .4, 1130], [Q.link + .1, 1485]]) for (let i = 0; i < 24; i++) { const u = P(t, q + rnd(i) * .15, 1.4); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 400); s += g(at(540 + Math.cos(a) * d, y + Math.sin(a) * d * .8 + u * u * 240, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [B, PU, RED, W][i % 4]), 1 - u); } }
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
window.ready = Promise.all([document.fonts.load('900 40px Fig'), document.fonts.load('700 40px Fig')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
