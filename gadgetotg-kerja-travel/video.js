// GadgetOnTheGoMY: Gadget Kerja & Travel. Motion 9:16. Semua babak dilukis semula daripada masa t (saat). Logo, maskot dan produk: assets/gotg.js
const DUR = 35;
// Mula peralihan gelang
const S = { b: 3.45, c: 8.85, d: 13.5, e: 17.8, f: 23.25, g: 28.45 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { bateri: .15, habis: .9, net: 1.86, lahan: 2.6,
  kenal: 3.8, gotg: 4.78, on: 5.25, go: 5.49, my: 5.97, untuk: 6.71, kerja: 7.33, travel: 8.0,
  satu: 9.2, modem: 9.9, wifi: 10.43, buka: 11.5, laptop: 11.75, terus: 12.39, boleh: 12.95,
  dua: 13.86, power: 14.54, aks: 15.32, cas: 16.2, tel: 16.48, sambil: 17.0,
  tiga: 18.2, gadget: 18.85, bajet: 19.25, produk: 19.97, viral: 20.37, cari: 21.05, mana: 21.7, betul: 22.29, baloi: 22.77,
  tapi: 23.66, beli: 24.37, semak: 24.95, spek: 25.73, harga: 26.77, perlu: 27.57,
  jom: 28.86, follow: 29.19, gotg2: 29.51, pilih: 31.03, link: 32.35 };
const neon = (t, c1, c2) => [[-60, 700, 260, 1], [1140, 1180, 300, 2]].map(([x, y, r, i]) => C(x, y, r, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="16" opacity="${(.45 + .15 * Math.sin(t * 3 + i)).toFixed(2)}"`) + C(x, y, r + 60, 'none', `stroke="${i == 1 ? c1 : c2}" stroke-width="5" opacity=".3"`)).join('');
// ---- A: hook. Bateri habis, internet perlahan ----
function A(t) {
  const m = io(P(t, Q.net - .2, .4)), lv = mix(.16, .01, P(t, .1, 1.3)), pc = Math.max(1, Math.round(lv * 100)), pu = .5 + .5 * Math.sin(t * 9);
  let s = bg('gA', '#1a1350', N) + dots(t, CY, .25) + neon(t, CY, PU);
  for (let i = 0; i < 3; i++) { const u = ((t * .7 + i / 3) % 1); s += C(540, 1080, 300 + u * 420, 'none', `stroke="${m > .5 ? PU : RED}" stroke-width="${18 * (1 - u)}" opacity="${((1 - u) * .55).toFixed(2)}"`); }
  if (t < Q.net) s += g(`translate(${-m * 200} 0)`, IT('BATERI', 540, 340, 170, Y) + IT('NAK HABIS…', 540, 490, 150, W), 1 - m);
  s += lines(t, 340, 170, CY, [['INTERNET', Q.net - .06, 99]]) + lines(t, 490, 150, W, [['PERLAHAN?', Q.lahan - .06, 99]]);
  const sh = (t > .75 && t < 1.5 || t > Q.lahan && t < Q.lahan + .45) ? Math.sin(t * 60) * 9 : 0;
  const bat = R(-246, -486, 492, 972, 0, mixc('#2a0a18', '#5a0f20', pu)) + R(-46, -300, 92, 40, 14, W) + R(-140, -262, 280, 470, 48, 'none', 'stroke="#fff" stroke-width="20"') + R(-112, 180 - 414 * lv, 224, 414 * lv, 14, RED) + T(pc + '%', 0, 6, 130, 900, W) + T('Bateri lemah', 0, 330, 66, 800, '#ffb3bd');
  const n = t > Q.lahan ? 1 : t > Q.lahan - .3 ? 2 : 3;
  const net = R(-246, -486, 492, 972, 0, '#0d1530') + g(at(0, -190, 1.35), wifi(n == 1 ? RED : CY, n)) + R(-206, -40, 412, 240, 28, '#1c2850') + g(`translate(0 80) rotate(${(t * 260).toFixed(1)})`, L('M0 -56A56 56 0 1 1 -56 0', W, 18)) + R(-206, 236, 412, 18, 9, '#ffffff2a') + R(-206, 236, 412 * mix(0, .13, P(t, Q.net, 1.4)), 18, 9, CY) + T('Memuatkan…', 0, 344, 66, 800, '#b9c8ee');
  s += g(at(540 + sh, 1110, 1.06, Math.sin(t * 2) * 2), phone('hA', `<g transform="translate(${-m * 492} 0)">${bat}<g transform="translate(492 0)">${net}</g></g>`, N));
  s += pop(t, -1, 185, 1590, C(0, 0, 134, '#ffffff22') + av(1, 121, '#cfe0ff', 3)); 
  for (let i = 0; i < 2; i++) { const u = (t * 1.3 + i * .5) % 1; s += g(at(296 + i * 16, 1500 + u * 100, 1), D('M0 -26C14 -4 18 4 0 18C-18 4 -14 -4 0 -26Z', CY), 1 - u); }
  return s;
}
// ---- B: jenama. Logo, Gogo, kerja dan travel ----
function BB(t) {
  let s = bg('gB', '#2b93ff', '#0b2f86') + dots(t, W, .22);
  for (let i = 0; i < 3; i++) { const u = P(t, Q.my + i * .2, 1); if (u > 0 && u < 1) s += C(540, 800, 380 + u * 420, 'none', `stroke="${[Y, W, CY][i]}" stroke-width="${24 * (1 - u)}" opacity="${1 - u}"`); }
  s += lines(t, 320, 150, W, [['KENALKAN', Q.kenal - .05, Q.untuk - .15]]) + lines(t, 320, 130, Y, [['KERJA & TRAVEL', Q.untuk - .03, 99]]);
  s += g(at(540, 800, .96 + .02 * Math.sin(t * 2.5)), logo(t, S.b + .4, Q.gotg - .06, Q.go - .05, Q.my - .05));
  const lap = R(-120, -110, 240, 160, 20, K) + R(-104, -94, 208, 128, 10, CY) + [0, 1, 2].map(i => R(-84, -70 + i * 32, [150, 110, 130][i], 16, 8, W)).join('') + R(-150, 52, 300, 28, 14, '#8fa0bd');
  const card = (x, q, c, l, r) => pop(t, q, x, 1420, R(-160, -196, 320, 392, 48, '#00000022', 'transform="translate(0 14)"') + R(-160, -196, 320, 392, 48, W) + g(at(0, -30, 1), c) + T(l, 0, 158, 76, 900, K), r + Math.sin(t * 3 + x) * 1.5);
  const a = t > Q.kerja - .1, b = t > Q.travel - .1;
  s += g(`translate(0 ${((1 - out(P(t, S.b + .4, .5))) * 800).toFixed(1)})`, gogo(t, 540, 1430, .74, { look: b ? 1 : a ? -1 : 0, dy: a ? 0 : -1, la: a ? [-190, -40] : [-170, -170], ra: b ? [190, -40] : a ? [180, 110] : [170, -170], hop: t > Q.my && t < Q.my + .6 ? Math.sin((t - Q.my) / .6 * Math.PI) * 34 : 0 }));
  return s + card(195, Q.kerja - .1, lap, 'Kerja', -5) + card(885, Q.travel - .1, g(at(0, -22, .8), suit), 'Travel', 5) + (b ? g(at(mix(620, 1150, io(P(t, Q.travel, 1.1))), mix(1200, 1090, P(t, Q.travel, 1.1)), 1.1, -12), plane(W)) : '');
}
// ---- C: modem WiFi portable, buka laptop, terus kerja ----
function CC(t) {
  let s = bg('gC', '#ffd23d', '#ffae00') + dots(t, W, .4); const m = io(P(t, Q.buka - .15, .5));
  s += chip(t, Q.satu - .1, '1', K, Y) + lines(t, 430, 150, K, [['MODEM WIFI', Q.modem - .06, Q.buka - .12], ['BUKA LAPTOP', Q.buka - .02, 99]]) + lines(t, 570, 140, W, [['PORTABLE', Q.wifi + .22, Q.buka - .12], ['TERUS KERJA', Q.terus - .05, 99]]).replaceAll('fill="#fff"', `fill="#0b5cc4"`);
  const px = mix(540, 215, m), py = mix(1160, 1330, m), ps = mix(1.42, .72, m) * back(P(t, S.c + .3, .5), 1.2);
  for (let i = 0; i < 4; i++) { const u = ((t * .8 + i / 4) % 1), o = P(t, Q.wifi - .1, .3) * (1 - m); if (o > 0) s += C(px, py - 60, 230 + u * 420, 'none', `stroke="#fff" stroke-width="${22 * (1 - u)}" opacity="${((1 - u) * o).toFixed(2)}"`); }
  if (m > 0) { // laptop dibuka
    const op = back(P(t, Q.laptop - .2, .5), 1.1), lx = 640 + (1 - m) * 700, ty = P(t, Q.terus, 1.1);
    const scr = R(-330, -430, 660, 430, 30, K) + R(-304, -404, 608, 378, 14, W) + R(-304, -404, 608, 62, 14, B) + [0, 1, 2].map(i => C(-272 + i * 34, -373, 10, '#ffffffaa')).join('')
      + [0, 1, 2, 3, 4].map(i => R(-274, -308 + i * 52, [300, 250, 290, 200, 260][i] * cl(ty * 5 - i), 24, 12, i ? GR : B)).join('') + g(at(176, -196, back(P(t, Q.terus + .1, .4))), av(4, 104, '#bfe0ff'));
    s += g(`translate(${lx.toFixed(1)} 1370)`, `<g transform="scale(1 ${Math.max(.02, op).toFixed(3)})">${scr}</g>` + R(-390, -6, 780, 46, 23, '#8fa0bd') + R(-70, -6, 140, 18, 9, G));
    const w = P(t, Q.laptop - .1, .3); for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; s += g(at(205, 1130, 1), arc(50 + u * 150, W, 22), w * Math.sin(u * Math.PI)); }
    s += pop(t, Q.boleh - .1, 690, 1560, R(-290, -66, 580, 132, 66, K) + g(at(-216, 0), check(42, OK, P(t, Q.boleh + .05, .25))) + T('Siap hantar', 42, 24, 76, 800, W));
  }
  return s + g(at(px, py + Math.sin(t * 3) * 8, ps, Math.sin(t * 2.2) * 3), gM(t, t < Q.wifi ? 1 : t < Q.wifi + .15 ? 2 : 3));
}
// ---- D: powerbank dan aksesori. Gogo cas telefon sambil berlari ----
function DD(t) {
  const run = io(P(t, Q.sambil - .1, .3)), c = io(P(t, Q.cas - .15, .4)), d = Math.max(0, t - Q.sambil + .1) * 900;
  let s = bg('gD', '#7b3ff2', '#2a0f78') + dots(t, W, .22) + C(850, 760, 130, '#ffffff1c') + C(850, 760, 96, '#ffffff22');
  for (let i = 0; i < 9; i++) { const w = 200, x = ((i * w - d * .45) % 1800 + 1800) % 1800 - 300, h = 220 + rnd(i) * 330; s += R(x, 1500 - h, 172, h + 10, 14, '#4a1fb4') + [0, 1, 2, 3, 4, 5].map(j => R(x + 30 + (j % 2) * 66, 1530 - h + (j / 2 | 0) * 62, 44, 32, 7, rnd(i * 7 + j) > .45 ? '#ffd85a' : '#5f34cc')).join(''); }
  s += R(0, 1500, 1080, 420, 0, '#1a0a50') + [0, 1, 2, 3, 4, 5].map(i => R(((i * 260 - d) % 1560 + 1560) % 1560 - 260, 1610, 150, 20, 10, Y)).join('');
  const gx = mix(540, 370, c), gy = mix(1150, 1200, c), gs = mix(1.12, 1.02, c) * back(P(t, S.d + .35, .45), 1.2), lv = P(t, Q.tel, 1.15);
  if (c < 1) [[gC, 190, 880, 0], [gK, 890, 900, .1], [gE, 185, 1330, .2], [hp, 895, 1340, .3]].forEach(([p, x, y, k], i) => { s += g(`translate(${c * (x < 540 ? -500 : 500)} 0)`, pop(t, Q.aks - .08 + k, x, y + Math.sin(t * 4 + i) * 8, C(0, 0, 142, W) + p, 0, 1)); });
  const ph = [835, 1080 + (run ? Math.sin(t * 13) * 12 : 0)];
  if (c > 0) s += L(`M${gx + 40} ${gy - 230}C${gx + 60} 800 640 1420 ${ph[0]} ${ph[1] + 262}`, K, 26, io(P(t, Q.cas - .1, .4))) + L(`M${gx + 40} ${gy - 230}C${gx + 60} 800 640 1420 ${ph[0]} ${ph[1] + 262}`, Y, 14, io(P(t, Q.cas - .1, .4)));
  s += gogo(t, gx, gy, gs, { run, look: c > .5 ? 1 : 0, la: run ? [-180 + Math.sin(t * 13) * 40, 60] : [-180, t > Q.power && t < Q.cas ? -110 : 90], ra: c > .5 ? [250, 30] : [180, t > Q.power && t < Q.cas ? -110 : 90], hop: t > Q.power && t < Q.power + .5 ? Math.sin((t - Q.power) * 2 * Math.PI) * 60 : 0 });
  if (c > 0) { const col = lv > .3 ? OK : RED; s += g(at(ph[0], ph[1], .5 * back(P(t, Q.cas - .1, .4))), phone('hD', R(-34, -266, 68, 34, 12, W) + R(-120, -236, 240, 420, 44, 'none', 'stroke="#fff" stroke-width="20"') + R(-94, 158 - 368 * mix(.05, 1, lv), 188, 368 * mix(.05, 1, lv), 14, col) + g(at(0, -30, 1.7), bolt(1, W)) + T(Math.round(mix(5, 100, lv)) + '%', 0, 340, 140, 900, W), '#101a3a')); }
  if (run > 0) for (let i = 0; i < 6; i++) { const x = 1100 - ((t * 1900 + i * 390) % 1500); s += R(x, 760 + i * 118, 170, 10, 5, '#ffffff66', `opacity="${run}"`); }
  return s + chip(t, Q.dua - .1, '2', Y, K) + lines(t, 430, 150, W, [['POWERBANK', Q.power - .06, Q.cas - .12], ['CAS TELEFON', Q.cas - .02, 99]]) + lines(t, 570, 130, Y, [['& AKSESORI', Q.aks - .1, Q.cas - .12], ['SAMBIL BERGERAK', Q.sambil - .05, 99]]);
}
// ---- E: gadget bajet dan produk viral. Kanta pembesar cari yang berbaloi ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, '#eaf3ff') + C(540, 1150, 620, '#d3e6ff') + dots(t, B, .16);
  const pr = [gE, gP, gC, gK, gMs(t), hp], xy = i => [215 + (i % 3) * 325, 900 + (i / 3 | 0) * 390], sel = back(P(t, Q.betul - .05, .45), 1.3), dim = P(t, Q.betul - .1, .3), c = P(t, Q.cari - .15, .25);
  const tile = (i, z) => { const [x, y] = xy(i), k = i == 4 ? sel : 0, on = back(P(t, S.e + .35 + i * .07, .4), 1.3); return g(at(mix(x, 540, k), mix(y, 1090, k), on * (1 + k * 1.05)), R(-148, -168, 296, 336, 44, '#1f7fe022', 'transform="translate(0 12)"') + R(-148, -168, 296, 336, 44, W, i == 4 && k > 0 ? `stroke="${OK}" stroke-width="${8 * cl(k)}"` : '') + g(at(0, 0, 1.02), pr[i]), z ? 1 : 1 - dim * .82); };
  for (const i of [0, 1, 2, 3, 5]) s += tile(i);
  for (let i = 0; i < 3; i++) { const [x, y] = xy(i), q = Q.bajet - .12 + i * .1; s += g('', pop(t, q, x + 62, y - 158, D('M-92 -38H54L92 0L54 38H-92Z', Y, `stroke="${Y}" stroke-width="14" stroke-linejoin="round"`) + C(60, 0, 9, W) + T('Bajet', -18, 18, 54, 900, K), -8), 1 - dim); }
  s += tile(4, 1);
  for (let i = 0; i < 12; i++) { const u = P(t, Q.viral - .1 + i * .06, 1); if (u > 0 && u < 1) { const [x, y] = xy(3 + i % 3); s += g(at(x + Math.sin(u * 7 + i) * 40, y + 60 - u * 330, .6 + rnd(i) * .7), heart(1, i % 2 ? RED : PU), Math.sin(u * Math.PI)); } }
  if (c > 0 && dim < 1) { const pt = [[215, 900], [865, 900], [215, 1290], [540, 1290]], u = cl((t - Q.cari) / (Q.betul - Q.cari - .15)) * 3, n = Math.min(2, u | 0), e = io(u - n), x = mix(pt[n][0], pt[n + 1][0], e), y = mix(pt[n][1], pt[n + 1][1], e);
    s += g(at(x, y, back(c)), R(-22, 150, 44, 200, 22, '#0b5cc4', 'transform="rotate(-42)"') + C(0, 0, 158, '#23c4ff2e', `stroke="${B}" stroke-width="28"`) + L('M-92 -44Q-70 -88 -26 -100', W, 14), 1 - cl(dim * 2.5)); }
  if (sel > 0) { for (let i = 0; i < 14; i++) { const u = P(t, Q.baloi - .05 + rnd(i) * .1, .8), a = i / 14 * 6.28; if (u > 0 && u < 1) s += g(at(540 + Math.cos(a) * (330 + 260 * out(u)), 1090 + Math.sin(a) * (360 + 260 * out(u)), 1 - u, t * 120), star(34, i % 2 ? Y : CY)); }
    s += pop(t, Q.baloi - .08, 540, 1510, R(-330, -88, 660, 176, 88, OK) + g(at(-232, 0), C(0, 0, 54, W) + L('M-24 2L-6 21L26 -18', OK, 14, P(t, Q.baloi + .05, .25))) + T('Berbaloi', 60, 36, 112, 900, W), -4); }
  return s + chip(t, Q.tiga - .1, '3', B, W) + lines(t, 430, 145, K, [['GADGET BAJET', Q.gadget - .06, Q.cari - .14], ['YANG MANA', Q.cari - .02, 99]]) + lines(t, 570, 130, B, [['& PRODUK VIRAL', Q.produk - .15, Q.cari - .14], ['BETUL BERBALOI?', Q.mana - .05, 99]]);
}
// ---- F: nota jujur. Senarai semak ----
function F(t) {
  let s = bg('gF', '#0c3a8c', N) + dots(t, CY, .28) + neon(t, Y, CY);
  const k = back(P(t, S.f + .3, .5), 1.1), rows = [['Spesifikasi', Q.spek, B, g(at(0, 0, .8), bolt(1, W))], ['Harga', Q.harga, PU, T('RM', 0, 22, 62, 900, W)], ['Keperluan', Q.perlu, '#ff8a1f', C(0, -18, 20, W) + D('M-36 40Q-34 6 0 6Q34 6 36 40Z', W)]];
  s += g(at(540, 1070 + (1 - k) * 900, 1, (1 - k) * 8), R(-420, -400, 840, 850, 60, '#00000033', 'transform="translate(0 18)"') + R(-420, -400, 840, 850, 60, W) + R(-150, -450, 300, 96, 34, Y) + C(0, -404, 18, K)
    + rows.map(([l, q, c, ic], i) => { const y = -215 + i * 230, o = P(t, q - .1, .25), a = out(o); return R(-370, y - 92, 740, 184, 40, mixc('#eef3fb', '#dff6e8', a)) + g(at(-275, y, 1 + .16 * Math.sin(Math.PI * P(t, q - .1, .4))), C(0, 0, 62, c) + ic) + `<text x="-190" y="${y + 25}" font-size="74" font-weight="800" fill="${K}">${l}</text>` + C(285, y, 48, 'none', `stroke="${GR}" stroke-width="9"`) + (o > 0 ? g(at(285, y, back(P(t, q + .05, .35))), check(54, OK, P(t, q + .1, .25))) : ''); }).join(''));
  const pt = t > Q.perlu ? 2 : t > Q.harga ? 1 : 0;
  s += g(`translate(0 ${((1 - out(P(t, S.f + .5, .45))) * 700).toFixed(1)})`, gogo(t, 890, 1540, .5, { look: -.9, dy: -1, la: [-200, [-190, -150, -90][pt]], ra: [180, 90], hop: [Q.spek, Q.harga, Q.perlu].reduce((a, q) => a + (t > q && t < q + .35 ? Math.sin((t - q) / .35 * Math.PI) * 40 : 0), 0) }));
  return s + lines(t, 340, 145, W, [['SEBELUM BELI', Q.tapi - .02, 99]]) + lines(t, 490, 145, Y, [['SEMAK DULU', Q.semak - .05, 99]]);
}
// ---- G: seruan tindakan ----
function H(t) {
  let s = bg('gG', '#1b3fae', N) + dots(t, CY, .35) + neon(t, CY, PU);
  s += lines(t, 320, 165, Y, [['JOM FOLLOW', Q.jom - .1, 99]]);
  s += g(at(540, 700, .72 + .012 * Math.sin(t * 3)), logo(t, S.g + .3));
  const hit = P(t, Q.gotg2 + .55, .4), on = hit > .3, cu = io(P(t, Q.gotg2, .5)), h2 = P(t, Q.link, .4), c2 = io(P(t, Q.pilih + .75, .5)), pr = h => 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.follow - .1, 540, 1115, g(`scale(${pr(hit).toFixed(3)})`, R(-340, -84, 680, 168, 84, on ? OK : RED) + T(on ? 'Following' : 'Follow', on ? 54 : 0, 36, 104, 900, W) + (on ? L('M-262 2L-240 26L-200 -24', W, 17, P(t, Q.gotg2 + .7, .25)) : '')));
  if (hit > 0 && hit < 1) s += R(200 - hit * 60, 1031 - hit * 60, 680 + hit * 120, 168 + hit * 120, 84 + hit * 60, 'none', `stroke="${CY}" stroke-width="${14 * (1 - hit)}" opacity="${1 - hit}"`);
  s += up(t, Q.gotg2 - .1, T('@GadgetOnTheGoMY', 540, 1320, fit('@GadgetOnTheGoMY', 120), 900, W), 40);
  s += pop(t, Q.pilih - .08, 540, 1475, g(`scale(${pr(h2).toFixed(3)})`, R(-450, -86, 900, 172, 40, Y) + g(at(-358, 0, .95), linkI(K)) + IT('GADGET DI LINK BIO', 62, 28, 90, K, 690)));
  if (h2 > 0 && h2 < 1) s += R(90 - h2 * 40, 1389 - h2 * 40, 900 + h2 * 80, 172 + h2 * 80, 40 + h2 * 40, 'none', `stroke="${Y}" stroke-width="${14 * (1 - h2)}" opacity="${1 - h2}"`);
  const cx = mix(mix(1020, 868, cu), 840, c2), cy = mix(mix(1700, 1120, cu), 1510, c2), go = P(t, Q.link + 1.1, .4);
  s += g(at(cx + go * 90, cy + go * 120, 1.35 * (1 - .15 * Math.sin(Math.PI * hit) - .15 * Math.sin(Math.PI * h2))), cursor, P(t, Q.gotg2, .1) * (1 - go));
  for (const [q, y] of [[Q.gotg2 + .65, 1115], [Q.link + .1, 1475]]) for (let i = 0; i < 24; i++) { const u = P(t, q + rnd(i) * .15, 1.4); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (260 + rnd(i + 11) * 400); s += g(at(540 + Math.cos(a) * d, y + Math.sin(a) * d * .8 + u * u * 240, 1, t * 200 + i * 40), R(-13, -8, 26, 16, 5, [CY, PU, Y, W][i % 4]), 1 - u); } }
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
