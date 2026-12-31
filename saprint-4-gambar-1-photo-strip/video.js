// SA Print video 2: 4 Gambar, 1 Photo Strip. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 34;
const S = { b: 3.4, c: 13.4, d: 17.2, e: 22.45, f: 27.95 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { empat: .25, gambar: .55, boleh: 1.57, satu: 2.17, cerita: 2.45,
  n1: 3.9, belon: 4.5, n2: 5.85, tiup: 6.5, n3: 7.7, alamak: 8.5, krim: 9.6, n4: 11.2, peluk: 12.25,
  semua: 13.95, satu2: 15.0, photo: 15.42, strip: 15.74, sa: 16.25, pilih: 17.63, gambar2: 18.2, pilih2: 19.0, templ: 19.25, tengok: 20.04, hasil: 20.6, baru: 21.4, tempah: 21.72,
  simpan: 22.87, dompet: 23.4, lekat: 24.2, peti: 24.77, hadiah: 25.97, sayang: 27.13, cerita2: 28.3, pula: 28.95, cipta: 29.66, sap: 30.5, my: 31.18 };
const MINI = [925, 412, .37];                                        // kedudukan strip kecil dalam babak kamera
// ---- A: hook. Strip kosong menunggu cerita ----
function A(t) {
  let s = web(t, 'wA'); const k2 = P(t, Q.satu, .3);
  s += C(540, 1090, 560, 'url(#gg)', `opacity="${(.35 + .1 * Math.sin(t * 3)).toFixed(2)}"`);
  // empat gambar kabur beralih masuk ke empat slot
  s += g(at(540, 1110 + Math.sin(t * 1.8) * 8, 1.28, -3 + Math.sin(t * 1.3) * 1.5), strip(() => 0, [M1, GO], '') + [0, 1, 2, 3].map(i => { const y = -406 + i * 170, a = P(t, Q.boleh - .5 + i * .22, .35), sh = 1 + .06 * Math.sin(t * 5 - i);
    return IM('hj' + (i + 1) + '-b', -130, y, 260, 164, 1, .5, FY[i]) + R(-130, y, 260, 164, 0, M3, 'opacity=".42"') + g(at(0, y + 82, sh), C(0, 0, 52, a > 0 ? GO : '#ffffff30') + T(i + 1, 0, 25, 72, 900, a > 0 ? M2 : W)); }).join('') + g('', `<text y="356" font-family="Yell" font-size="72" fill="#fff" text-anchor="middle">…</text>`, 1));
  return s + lines(t, 375, 180, GO, [['4 GAMBAR', -1, Q.satu - .1], ['1 CERITA', Q.satu, 99]]) + lines(t, 200, 84, W, [['Tahu tak?', -1, Q.boleh - .1], ['boleh jadi', Q.boleh, 99]], SR);
}
// ---- B: empat tangkapan kamera ----
const SHOT = [[S.b, 'Belon dah siap!', Q.belon, 395, 800], [Q.n2 - .28, 'Tiup lilin!', Q.tiup, 420, 1020], [Q.n3 - .25, 'Krim di hidung!', Q.krim, 540, 760], [Q.n4 - .25, 'Peluk ibu', Q.peluk, 560, 760]];
const penuh = (i, t) => IM('hj' + (i + 1), 0, 0, 1080, 1920, 1.04 + cl(t - SHOT[i][0], 0, 4) * .028, .5, .45);
function BB(t) {
  const n = SHOT.reduce((a, q, i) => t >= q[0] ? i : a, 0), [a, txt, q, fx, fy] = SHOT[n], u = P(t, a, .5);
  let s = penuh(n, t) + R(0, 0, 1080, 1920, 0, 'url(#dk)') + pemidang(t, n + 1, fx, fy, P(t, a + .45, .35));
  const done = i => i < n - 1 || i < n && u >= 1 || n == 3 && i == 3 && t > S.c - .02 ? 1 : 0;
  s += g(at(MINI[0], MINI[1], MINI[2] * (1 + (n ? .12 * Math.sin(Math.PI * P(t, a + .42, .3)) : 0)), 4), strip(done), n ? 1 : out(P(t, S.b + .5, .3)));
  if (n && u < 1) { const k = io(u), i = n - 1, r = 4 * Math.PI / 180, dy = (-406 + i * 170 + 82) * MINI[2], tx = MINI[0] - Math.sin(r) * dy, ty = MINI[1] + Math.cos(r) * dy, w = mix(1000, 260 * MINI[2], k), h = mix(1500, 164 * MINI[2], k), b = mix(26, 0, k);
    s += g(at(mix(540, tx, k), mix(960, ty, k), 1, k * 4), R(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b, 4, W) + IM('hj' + (i + 1), -w / 2, -h / 2, w, h, 1, .5, mix(.45, FY[i], k))); }
  s += pop(t, a + (n ? .35 : .45), 150, 1475, C(0, 0, 74, GO) + T(n + 1, 0, 36, 104, 900, M2));
  const z = Math.min(108, 108 * 735 / (wid(txt, 108)));
  if (n == 2) s += lines(t, 1320, 130, GO, [['ALAMAK…', Q.alamak - .08, 99]]);
  s += [txt].map(x => { const k = P(t, q - .1, .35); return k > 0 ? g(`translate(${((1 - out(k)) * 80).toFixed(1)} 0)`, `<g transform="translate(255 ${1475 + z * .35}) skewX(-8)"><text x="4" y="8" font-size="${z}" font-weight="900" fill="#1c0008" opacity=".5">${x}</text><text font-size="${z}" font-weight="900" fill="#fff">${x}</text></g>`, cl(k * 2)) : ''; }).join('');
  if (n == 3) for (let i = 0; i < 9; i++) { const v = P(t, Q.peluk + i * .11, 1.3); if (v > 0 && v < 1) s += g(at((i % 2 ? 90 + rnd(i) * 170 : 830 + rnd(i) * 170) + Math.sin(v * 6 + i) * 24, 1330 - v * 560, .7 + rnd(i + 3) * .9), hati(1, i % 2 ? '#ff6f8f' : '#fbe08e'), Math.sin(v * Math.PI)); }
  return s + (n ? flash(t, a, .85) : '');
}
// ---- C: semuanya dalam satu photo strip ----
function CC(t) {
  let s = web(t, 'wC'); const k = io(P(t, S.c + .05, .7)), p = back(P(t, Q.strip - .1, .5), 1.2);
  s += C(540, 1060, 700, 'url(#gg)', `opacity="${(.6 * k).toFixed(2)}"`);
  if (p > 0) s += g(at(540 + p * 215, 1040, 1.1, p * 8), strip());
  s += g(at(mix(MINI[0], 540 - p * 200, k), mix(MINI[1], 1020, k), mix(MINI[2], 1.1, k), mix(4, -p * 5, k) + Math.sin(t * 2) * .6), strip());
  s += burst(t, Q.strip, 540, 1060, 470, 22);
  for (let i = 0; i < 26; i++) { const u = P(t, Q.strip + rnd(i) * .15, 1.5); if (u > 0 && u < 1) { const a = rnd(i + 5) * 6.28, d = out(u) * (420 + rnd(i + 11) * 380); s += g(at(540 + Math.cos(a) * d, 1000 + Math.sin(a) * d + u * u * 240, 1, t * 200 + i * 40), R(-14, -8, 28, 16, 4, ['#e8bb42', W, '#ff7d9c'][i % 3]), 1 - u); } }
  s += lines(t, 235, 88, W, [['Semuanya dalam', Q.semua - .05, 99]], SR) + lines(t, 395, 160, GO, [['1 PHOTO STRIP', Q.satu2 - .05, 99]]);
  return s + logo(t, Q.sa - .1, 540, 1620, 290) + flash(t, Q.strip, .35);
}
// ---- D: pilih, tukar template, lihat hasil, tempah ----
const TP = [[[M1, GO], 'Happy Day'], [['#14356b', '#e8bb42'], 'Birthday'], [['#1d5a4a', '#e9c46a'], 'Family'], [['#c2567a', '#ffe3ea'], 'Our Girl']];
function DD(t) {
  let s = web(t, 'wD');
  const n = t < Q.templ ? 0 : Math.min(3, 1 + Math.floor((t - Q.templ) / .27)), sw = n ? P(t, Q.templ + (n - 1) * .27, .2) : 1, z = 1 + .07 * Math.sin(Math.PI * cl(sw));
  const f = i => P(t, Q.gambar2 - .35 + i * .13, .3), eye = io(P(t, Q.tengok - .05, .4)), od = P(t, Q.tempah - .1, .4);
  s += C(300, 1030, 460, 'url(#gg)', 'opacity=".5"') + g(at(300, 1030 + Math.sin(t * 2) * 6, 1.3 * z * back(P(t, S.d + .25, .5), 1), -3), strip(f, ...TP[n]));
  // kanta pratonton menyusur strip
  if (eye > 0 && od < 1) { const y = mix(690, 1230, io(P(t, Q.tengok + .15, 1.1))); s += g(at(300 + 40 * Math.sin(t * 3), y, back(eye, 1.4)), L('M92 92L170 170', '#e8bb42', 34) + C(0, 0, 124, '#ffffff24', 'stroke="#fbe08e" stroke-width="20"') + L('M-72 -36Q-54 -72 -18 -80', W, 11), 1 - od); }
  const row = (i, q, a, b, ic) => { const on = P(t, q, .3), k = out(P(t, S.d + .35 + i * .08, .4)); return g(`translate(${((1 - k) * 600).toFixed(1)} ${640 + i * 212})`, R(545, -84, 480, 168, 40, '#1c0008', 'opacity=".25" transform="translate(0 10)"') + R(545, -84, 480, 168, 40, on > 0 ? W : '#ffffff24', on > 0 ? '' : 'stroke="#ffffff50" stroke-width="3"') + C(630, 0, 54, on > 0 ? GO : '#ffffff2a') + g(at(630, 0, .72), ic(on > 0 ? M2 : W)) + TL(a, 706, -8, 46, 800, on > 0 ? M2 : W) + TL(b, 706, 46, 46, 800, on > 0 ? '#a01540' : '#ffffffb0') + (on > 0 ? pop(t, q + .12, 1000, -72, check(34, OK, P(t, q + .2, .2))) : ''), k); };
  const ey = c => `<g fill="none" stroke="${c}" stroke-width="8"><path d="M-52 0Q0 -58 52 0Q0 58 -52 0Z"/></g>` + C(0, 0, 17, c);
  s += row(0, Q.gambar2 - .1, 'Pilih', '4 gambar', icUp) + row(1, Q.templ - .1, 'Pilih', 'template', icTp) + row(2, Q.tengok - .05, 'Tengok', 'hasilnya', ey);
  s += pop(t, Q.baru - .1, 785, 1330, g(`scale(${(1 - .08 * Math.sin(Math.PI * od)).toFixed(3)})`, R(-240, -74, 480, 160, 80, '#1c0008', 'opacity=".35"') + R(-240, -80, 480, 160, 80, GO) + T('Tempah', 0, 27, 80, 900, M2)));
  if (od > 0 && od < 1) s += R(545 - od * 40, 1250 - od * 40, 480 + od * 80, 160 + od * 80, 80 + od * 40, 'none', `stroke="#fbe08e" stroke-width="${12 * (1 - od)}"`);
  const c = io(P(t, Q.baru - .1, .4)); if (c > 0) s += g(at(mix(1150, 900, c), mix(1650, 1365, c), 1.3 * (1 - .16 * Math.sin(Math.PI * od))), cursor);
  return s + lines(t, 235, 88, W, [['Buat sendiri di', S.d + .3, 99]], SR) + lines(t, 390, 150, GO, [['saprint.my', S.d + .4, 99]]);
}
// ---- E: dompet, peti ais, hadiah ----
function dompet(t) {
  const d = io(P(t, Q.dompet - .15, .55)); let s = R(0, 0, 1080, 1920, 0, '#f3dfc4') + C(540, 1050, 560, '#fff', 'opacity=".45"');
  s += g(at(540, 1210, 1, -3), sh(900, 620, 50, .1) + R(-450, -310, 900, 620, 56, '#6b3a20') + R(-428, -288, 856, 576, 44, '#8a4c2a') + R(-6, -310, 12, 620, 0, '#5a2f18') + L('M-404 -264H404V264H-404Z', '#c98a55', 4)
    + [0, 1, 2].map(i => R(50, -210 + i * 92, 350, 200, 20, ['#d9b48a', '#b7cbb9', '#a86638'][i])).join('') + R(50, 66, 350, 206, 20, '#7a4224')
    + `<clipPath id="wl"><rect x="-420" y="-1200" width="420" height="1395"/></clipPath><g clip-path="url(#wl)">${g(at(-222, mix(-760, -170, d), .92, mix(8, 0, d)), strip())}</g>` + R(-400, 76, 356, 196, 20, '#7a4224') + L('M-388 90H-56', '#c98a55', 4));
  return s;
}
function peti(t) {
  const k = P(t, Q.peti - .2, .3), h = back(P(t, Q.peti + .05, .35), 2); let s = R(0, 0, 1080, 1920, 0, '#bfe0d8') + R(60, 470, 900, 1600, 60, '#8dbdb2') + R(50, 455, 900, 1600, 60, '#e4f5f0') + R(50, 1560, 900, 14, 0, '#8dbdb2') + R(840, 640, 44, 520, 22, '#9aa8a6') + R(848, 648, 12, 504, 6, '#e9f1ef');
  s += g(at(205, 700, 1, -6), sh(190, 190, 4, .1) + R(-95, -95, 190, 190, 4, '#ffe27a') + [0, 1, 2].map(i => R(-66, -44 + i * 36, [130, 100, 118][i], 12, 6, '#c9a53a')).join('') + C(0, -88, 20, '#e2466b')) + g(at(745, 1400, 1.1), star(44, '#ffc20e')) + g(at(215, 1360, 1.25), C(0, 0, 52, '#ff8a4c') + D('M-6 -50Q10 -82 34 -76Q28 -52 -6 -50Z', '#3f9b5a'));
  s += k > 0 ? g(at(mix(1000, 490, out(k)), mix(1500, 1060, out(k)), 1.18 * (1 + .5 * (1 - out(k))), mix(30, 4, out(k))), strip(), cl(k * 3)) : '';
  return s + (h > 0 ? g(at(520, 590, h * 1.5), hati(1, '#b0123c') + D('M-26 -24Q-20 -36 -10 -34', 'none', 'stroke="#ffb3c4" stroke-width="7" stroke-linecap="round"')) : '');
}
function hadiah(t) {
  const u = back(P(t, Q.hadiah - .1, .6), 1.1); let s = R(0, 0, 1080, 1920, 0, '#ffd9e0') + C(540, 1000, 620, '#fff', 'opacity=".5"');
  s += g(at(540, 1330), D('M-400 -120L0 -430L400 -120V300H-400Z', '#6a0824') + `<clipPath id="sp"><rect x="-540" y="-1400" width="1080" height="1660"/></clipPath><g clip-path="url(#sp)">` + g(at(-95, mix(300, -330, u), 1.02, -7), strip()) + g(at(120, mix(320, -300, u), 1.02, 8), strip(() => 1, ...TP[1])) + '</g>' + D('M-400 -130L0 130L400 -130V300Q400 330 370 330H-370Q-400 330 -400 300Z', '#a01540') + D('M-400 316L-20 60Q0 48 20 60L400 316Q396 330 370 330H-370Q-396 330 -400 316Z', '#8a0f34') + g(at(0, 96, 1 + .06 * Math.sin(t * 6)), C(0, 0, 84, GO) + hati(1.15, '#8a0f34')));
  for (let i = 0; i < 14; i++) { const v = ((t * .55 + i / 14) % 1); s += g(at((i % 2 ? 40 + rnd(i) * 170 : 870 + rnd(i) * 170) + Math.sin(v * 7 + i) * 24, 1500 - v * 1000, .5 + rnd(i + 3) * .8), hati(1, ['#e2466b', '#ff9ab0', '#e8bb42'][i % 3]), Math.sin(v * Math.PI) * P(t, Q.hadiah, .4) * .9); }
  return s;
}
function E(t) {
  const a = io(P(t, Q.lekat - .3, .4)), b = io(P(t, Q.hadiah - .5, .4)); let s = '';
  if (a < 1) s += g(`translate(${(-a * 1080).toFixed(1)} 0)`, dompet(t));
  if (a > 0 && b < 1) s += g(`translate(${((1 - a - b) * 1080).toFixed(1)} 0)`, peti(t));
  if (b > 0) s += g(`translate(${((1 - b) * 1080).toFixed(1)} 0)`, hadiah(t));
  s += R(0, 0, 1080, 420, 0, M1) + R(0, 420, 1080, 12, 0, GO);
  return s + lines(t, 200, 84, W, [['Simpan dalam', Q.simpan - .1, Q.lekat - .25], ['Lekat di', Q.lekat - .02, Q.hadiah - .5], ['Hadiahkan pada', Q.hadiah - .1, 99]], SR) + lines(t, 355, 150, GO, [['DOMPET', Q.dompet - .1, Q.lekat - .25], ['PETI AIS', Q.peti - .1, Q.hadiah - .5], ['TERSAYANG', Q.sayang - .1, 99]]);
}
// ---- F: seruan tindakan. Strip tergantung pada tali ----
function F(t) {
  let s = web(t, 'wF'); const y = x => 1235 + 70 * (1 - ((x - 540) / 540) ** 2);
  s += L('M-10 1233Q540 1377 1090 1233', '#fbe08e', 6, io(P(t, S.f + .2, .5)));
  [[130, 0], [335, 1], [540, 2], [745, 3], [950, 0]].forEach(([x, i], j) => { const k = P(t, S.f + .35 + j * .09, .45); if (k > 0) s += g(at(x, y(x) - (1 - out(k)) * 60, 1, Math.sin(t * 2.2 + j * 1.3) * 3 + (1 - k) * 20), g(at(0, 290, .62), strip(() => 1, ...TP[j == 4 ? 1 : i])) + penyepit('#e2b678'), cl(k * 3)); });
  s += logo(t, S.f + .2, 540, 415, 510 * (1 + .012 * Math.sin(t * 3)));
  s += lines(t, 790, 104, W, [['Cerita anda pula?', Q.cerita2 - .05, 99]], SR);
  const h = P(t, Q.my + .25, .35), b = 1 - .07 * Math.sin(Math.PI * h) + (t > Q.my + .8 ? .018 * Math.sin((t - Q.my) * 6) : 0);
  s += pop(t, Q.cipta - .1, 540, 935, g(`scale(${b.toFixed(3)})`, R(-420, -92, 840, 206, 103, '#1c0008', 'opacity=".4"') + R(-420, -103, 840, 206, 103, GO) + R(-406, -89, 812, 178, 89, 'none', 'stroke="#fff6d0" stroke-width="5" opacity=".8"') + `<g transform="skewX(-8)">${T('saprint.my', 0, 42, 126, 900, M2)}</g>`));
  if (h > 0 && h < 1) s += R(120 - h * 60, 832 - h * 60, 840 + h * 120, 206 + h * 120, 103 + h * 60, 'none', `stroke="#fbe08e" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += up(t, Q.my + .5, T('4 gambar  •  1 cerita  •  1 photo strip', 540, 1130, 48, 800, W), 40);
  const c = io(P(t, Q.sap + .05, .6)); s += g(at(mix(1180, 860, c), mix(1500, 980, c), 1.45 * (1 - .16 * Math.sin(Math.PI * h))), cursor, P(t, Q.sap + .05, .1) * (1 - P(t, Q.my + .75, .3)));
  return s;
}
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F]]; let f = A, pv = null, k = 0, n = '';
  if (t >= S.b - .22 && t < S.b) return A(t) + bilah(mix(1300, 0, io(P(t, S.b - .22, .2))));       // pengatup menutup
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; }
  if (n == 'b' && k < .4) return f(t) + bilah(mix(0, 1300, io(P(k, 0, .38))));                      // pengatup membuka
  if (!pv || n == 'b' || k >= .65) return f(t);
  if (n == 'c') { const r = io(P(k, 0, .55)) * 1750; return pv(S.c) + C(MINI[0], MINI[1], r + 22, GO) + `<clipPath id="tr"><circle cx="${MINI[0]}" cy="${MINI[1]}" r="${r.toFixed(1)}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['900 40px Mont', '800 40px Mont', '600 40px Lora', 'italic 600 40px Lora', '40px Yell'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
