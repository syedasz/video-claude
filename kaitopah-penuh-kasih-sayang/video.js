// KaitOpah video 1: Setiap Kaitan Penuh Kasih Sayang. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 33.2;
const S = { b: 6.3, c: 8.85, c2: 10.72, c3: 12.15, d: 14.85, e: 20.0, f: 24.85 };          // mula peralihan
// Masa sebutan dalam video (VO + 0.1s). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { benang: .15, jarum: 1.8, kait: 2.55, dan: 3.4, tangan: 3.94, sabar: 5.05, inilah: 6.86, opah: 7.36, beruang: 9.6, hati: 10.1, arnab: 11.06, bunga: 11.7, comel: 12.74, main: 13.9,
  jambang: 15.46, tulip: 15.94, dikait: 16.8, cantik: 17.75, layu: 18.66, layu2: 19.38, sebab: 20.55, setiap: 21.98, kaitan: 22.6, penuh: 23.5, kasih: 23.94, sayang: 24.26, opah2: 25.5, hand: 26.95, love: 27.66, jom: 28.54, follow: 28.94, tengok: 29.4, apa: 29.74, opah3: 30.14, lagi: 30.78 };
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
const masuk = (t, a, x, y, el, r = 0, d = .6) => { const k = P(t, a, d); if (k <= 0) return ''; const b = back(k, 1.6), q = k < 1 ? Math.sin(k * Math.PI) * .08 : 0; return `<g transform="translate(${x} ${(y + (1 - b) * 900).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${(1 - q).toFixed(3)} ${(1 + q).toFixed(3)})">${el}</g>`; };
// ---- A: benang, jarum, tangan ----
const RT = 'M745 850C600 760 500 900 360 820C220 745 90 850 -80 780';
function A(t) {
  let s = kb('#f8dcc0', t); const o = io(P(t, Q.dan, .55)), x = mix(300, 470, out(P(t, -.4, 1.9))), y = 1300, rot = x * .32 + t * 6;
  const k = io(P(t, Q.jarum + .25, 1.5));
  if (o < 1) {
    let u = tali(`M-60 1620C120 1690 ${(x - 180).toFixed(0)} 1690 ${x.toFixed(0)} ${y + 342}`, MAG, 30);
    if (t > Q.jarum - .3) u += tali(`M${x + 250} ${y - 210}C${x + 420} ${y - 250} 860 ${960 + goyang(t, 14)} 748 860`, MAG, 26, P(t, Q.jarum - .3, .5));
    u += g(at(x, y + 360), bayang(350)) + g(at(x, y), bola(360, MAG, rot, 'bA'));
    u += rantai(RT, MAG, 74, k * .97);
    const j = back(P(t, Q.jarum - .1, .5), 1.2), w = Math.sin(t * 15) * (k > 0 && k < 1 ? 1 : .15);
    if (j > 0) u += g(at(mix(1400, 755, j) + w * 16, 840 + w * 20, 1.15, -34 + w * 7), jarum());
    s += g(`translate(${(-o * 200).toFixed(1)} ${(o * 1100).toFixed(1)})`, u);
  }
  if (t > Q.dan) { const z = 1 + .05 * io(P(t, Q.tangan, 2.4)); s += C(540, 1350, 640 * o, 'url(#cw)') + naik(t, Q.tangan + .3, 14, 60, 1020, 1500, 850, i => hati(1, [MAG, '#f0879a', UNG][i % 3])) + masuk(t, Q.dan + .15, 540, 1960, g(at(0, 0, z), spr('opah', 1120)), goyang(t, 1.1)); }
  return s + baris(t, 290, 150, BR, [['Segulung benang', -1, Q.jarum - .12], ['Satu jarum kait', Q.jarum - .05, Q.dan + .25], ['Sepasang tangan', Q.tangan - .1, 99]]) + baris(t, 470, 150, MAG, [['jadi apa?', -1, Q.jarum - .12], ['yang sabar', Q.sabar - .2, 99]]);
}
// ---- B: kenalkan jenama ----
const opahL = (t, r, a, k = 1, id) => lencana(r, '#fae6c8', g(at(0, r * .46 + (1 - back(P(t, a, .6), 1.5)) * r * 1.6, 1, goyang(t, 1.3)), spr('opah', r * 1.56)), k, id);
function BB(t) {
  let s = kb('#e9a0ab', t) + C(540, 980, 760, 'url(#cw)', 'opacity=".5"');
  for (let i = 0; i < 12; i++) { const q = i / 12 * 6.283 + t * .2; s += g(at(540 + Math.cos(q) * 620, 980 + Math.sin(q) * 800, .9 + .1 * Math.sin(t * 3 + i), t * 30), i % 2 ? bunga(62) : hati(1, MAG)); }
  s += g(at(540, 960, back(P(t, S.b + .1, .55), 1.3)), opahL(t, 430, S.b + .3, io(P(t, S.b + .2, .9)), 'lB'));
  s += g(at(540, 1222, 1, goyang(t, .8)), jenama(t, Q.opah - .12, 850, .065)) + letus(t, Q.opah + .1, 540, 1200, 640, 16, i => i % 2 ? bunga(52) : hati(1.1, '#fff0f2'));
  return s + baris(t, 330, 170, BR, [['Inilah…', Q.inilah - .05, 99]]);
}
// ---- C: tiga kawan comel ----
const tikar = (c, y = 1600) => `<ellipse cx="540" cy="${y + 14}" rx="480" ry="120" fill="#4a1a10" opacity=".2"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="${c}"/><ellipse cx="540" cy="${y}" rx="470" ry="112" fill="url(#kk)" opacity=".8"/>` + rantai(`M70 ${y}A470 112 0 1 1 70 ${y + .1}Z`, cerah(c, .35), 42);
function C1(t) {
  const h = Math.max(0, Math.sin((t - Q.hati) * 9)) * .03 * (t > Q.hati ? 1 : 0);
  return kb(MINT, t) + C(540, 1150, 620, 'url(#cw)', 'opacity=".7"') + tikar('#e58d9c') + naik(t, Q.hati - .05, 16, 60, 1020, 1350, 760, i => hati(1.2, [MAG, '#f0879a', '#fff0f2'][i % 3])) + masuk(t, S.c + .22, 540, 1600, g(at(0, 0, 1 + h), spr('beruang', 880)), goyang(t, 2.2, 4)) + baris(t, 300, 180, BR, [['Beruang', S.c + .35, 99]]) + baris(t, 480, 150, MAG, [['peluk hati', Q.hati - .25, 99]]);
}
function C2(t) {
  let s = kb(HIJ, t) + C(540, 1150, 620, 'url(#cw)', 'opacity=".7"');
  for (let i = 0; i < 12; i++) { const y = (rnd(i + 5) * 2100 + (t - S.c2) * (260 + rnd(i) * 200)) % 2100 - 100; s += g(at(rnd(i + 20) * 1080, y, .6 + rnd(i) * .5, t * 70 + i * 40), bunga(60, i % 3 ? '#fffaf0' : '#f7b9c4')); }
  const u = P(t, Q.arnab, .5), l = Math.sin(u * Math.PI) * 90;
  return s + tikar('#f3cf7a') + masuk(t, S.c2 + .18, 540, 1600 - l, spr('arnab', 980), goyang(t, 2, 4.4), .5) + baris(t, 300, 180, BR, [['Arnab', S.c2 + .26, 99]]) + baris(t, 480, 150, '#4d7a35', [['bawa bunga', Q.bunga - .25, 99]]);
}
function C3(t) {
  const x = mix(1300, 860, out(P(t, Q.main - .4, .9))), k = io(P(t, Q.comel, 1.5));
  return kb(UNG, t) + C(540, 1150, 620, 'url(#cw)', 'opacity=".7"') + tikar('#f0b36a') + masuk(t, S.c3 + .18, 500, 1610, spr('kucing', 860), goyang(t, 3, 5), .5) +
    tali('M-60 1500C160 1720 330 1560 420 1690C520 1820 700 1660 860 1750', ROS, 30, k) + (t > Q.main - .4 ? g(at(x, 1690), bayang(130)) + g(at(x, 1620 - Math.abs(Math.sin((t - Q.main) * 6)) * 60 * (1 - P(t, Q.main, 1))), bola(130, ROS, x * .9, 'bC')) : '') +
    baris(t, 300, 180, BR, [['Si comel', Q.comel - .12, 99]]) + baris(t, 480, 150, '#7a47a8', [['main benang', Q.main - .35, 99]]);
}
// ---- D: tulip kait tak layu ----
const tulipBiasa = (t, w, id) => { const a = w * 74, c = mixc('#ee6f8d', '#a9805f', w), h = mixc('#5f9a45', '#8b8550', w), q = a * Math.PI / 180, x = Math.sin(q) * 190, y = -330 - Math.cos(q) * 190; return L(`M0 0C0 -140 0 -250 ${(x * .12).toFixed(1)} -330Q${(x * .2).toFixed(1)} ${(-400 - 60 * (1 - w)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`, h, 15) + D(`M0 -90C-90 ${-190 + w * 90} -110 ${-250 + w * 210} ${-120 - w * 20} ${-290 + w * 260}C-60 ${-250 + w * 200} -10 -190 0 -90Z`, h) + g(at(x, y, 1, a * 1.9), D('M-62 10C-84 -70 -60 -130 -48 -150L-22 -104L0 -164L22 -104L48 -150C60 -130 84 -70 62 10C40 44 -40 44 -62 10Z', c) + D('M0 -164C-40 -100 -36 -20 0 34C36 -20 40 -100 0 -164Z', '#fff', 'opacity=".22"')) + D('M-78 -60H78L62 190Q60 206 44 206H-44Q-60 206 -62 190Z', '#ffffff', 'opacity=".5" stroke="#fff" stroke-width="6"') + D('M-70 20H70L60 186Q58 198 44 198H-44Q-58 198 -60 186Z', '#a9d6ea', 'opacity=".55"') + (w > .3 ? g(at(-110 + w * 30, 200 * P(w, .3, .5) - 10, 1, 40), D('M0 0C-24 -30 -8 -62 14 -70C26 -40 24 -12 0 0Z', c)) : ''); };
function DD(t) {
  const gr = back(P(t, S.d + .35, .9), 1.1), w = io(P(t, Q.layu - .1, 1.0)), sd = P(t, Q.cantik - .15, .5);
  let s = kb(KUN, t) + C(540, 980, 700, 'url(#cw)', 'opacity=".8"') + R(0, 1640, 1080, 300, 0, '#dba574') + R(0, 1640, 1080, 300, 0, 'url(#kt)', 'opacity=".6"') + rantai('M-20 1640H1120', '#fff3dc', 46);
  s += naik(t, Q.cantik, 10, 40, 1040, 1000, 620, i => bunga(44, ['#fffaf0', '#f7b9c4'][i % 2])) + g(at(540, 1760), bayang(330)) + `<g transform="translate(540 1420) skewX(${goyang(t, 1.8, 2)}) scale(${gr.toFixed(3)})">${spr('tulip', 860)}</g>`;
  for (const [x, a, m] of [[165, 0, 1], [915, .1, -1]]) s += g(at(x, 1690 + (1 - back(P(t, Q.cantik - .15 + a, .5), 1.2)) * 700, .7), `<g transform="scale(${m} 1)">${tulipBiasa(t, w, x)}</g>`, sd > 0 ? 1 : 0);
  s += g(at(540, 1560, 1), D('M-210 -190H210L160 180Q156 206 128 206H-128Q-156 206 -160 180Z', '#e58d9c', `stroke="${gelap('#e58d9c', .35)}" stroke-width="7"`) + D('M-210 -190H210L160 180Q156 206 128 206H-128Q-156 206 -160 180Z', 'url(#kk)') + rantai('M-214 -186H232', PTH, 52) + g(at(0, 30), hati(1.5, MAG)));
  s += letus(t, Q.layu2 - .1, 540, 850, 560, 12, i => hati(1, MAG));
  return s + baris(t, 290, 150, BR, [['Jambangan tulip', Q.jambang - .1, Q.cantik - .2], ['Cantik, dan', Q.cantik - .1, 99]]) + baris(t, 465, 160, MAG, [['boleh dikait', Q.dikait - .3, Q.cantik - .2], ['tak akan layu', Q.layu - .08, 99]]);
}
// ---- E: setiap kaitan penuh kasih sayang ----
const BX = 'M0 -485H260Q335 -485 335 -410V410Q335 485 260 485H-260Q-335 485 -335 410V-410Q-335 -485 -260 -485Z';
// rak hasil kait di dalam bingkai
const papan = y => R(-292, y, 584, 30, 0, '#b9784a') + R(-292, y, 584, 9, 0, '#dba574') + R(-292, y + 30, 584, 16, 0, '#5a2210', 'opacity=".22"');
const rak = t => { const d = (n, x, y, w, p) => { const k = back(P(t, S.e + .45 + p * .22, .5), 1.6); return k > 0 ? g(at(x, y, k, goyang(t, 2.4, 3, p * 1.7)), spr(n, w)) : ''; };
  return R(-292, -442, 584, 884, 0, '#fbe6c8') + R(-292, -442, 584, 884, 0, 'url(#kk)', 'opacity=".55"') + [-220, -110, 0, 110, 220].map((x, i) => g(at(x, -378 + Math.abs(i - 2) * -12, .62, goyang(t, 8, 2, i)), hati(1, [MAG, '#f0879a', UNG][i % 3]))).join('') + L('M-292 -442Q0 -370 292 -442', BR, 5) +
    papan(0) + papan(396) + d('beruang', -142, 4, 262, 0) + d('arnab', 142, 4, 290, 1) + d('kucing', -138, 400, 280, 2) + g(at(150, 290, back(P(t, S.e + 1.1, .5), 1.6)), bola(106, ROS, t * 10, 'bR')); };
function E(t) {
  const k = mix(0, 1, P(t, Q.sebab - .1, Q.penuh + .2 - Q.sebab)), h = back(P(t, Q.kasih - .1, .5), 2), b = t > Q.sayang ? Math.max(0, Math.sin((t - Q.sayang) * 10)) * .05 : 0;
  let s = kb(PINK, t) + C(540, 1080, 760, 'url(#cw)', 'opacity=".6"');
  for (let i = 0; i < 9; i++) s += g(at(rnd(i + 11) * 1080, ((rnd(i + 30) * 1900 - t * 40) % 1900 + 1900) % 1900, 1 + rnd(i) * .7, goyang(t, 14, 1.5, i)), hati(1, '#fbdadd'), .9);
  s += naik(t, Q.sayang, 16, 30, 1050, 1500, 900, i => hati(1.25, [MAG, '#e5607c', '#fff0f2'][i % 3]));
  const [x, y, r] = hujung(BX, 62, k);
  s += g(at(540, 1090, back(P(t, S.e + .2, .55), 1.2), -2 + goyang(t, .8, 1.6)), R(-345, -470, 690, 980, 90, '#5a2210', 'opacity=".22"') + D(BX, PTH) + `<clipPath id="pf"><rect x="-292" y="-442" width="584" height="884" rx="42"/></clipPath><g clip-path="url(#pf)">${rak(t)}</g>` + rantai(BX, MAG, 62, k) + (k > 0 && k < 1 ? g(at(x, y, .8, 150 + Math.sin(t * 22) * 9), jarum()) : ''));
  if (h > 0) s += g(at(790, 1690, h * (1 + b), 6 + goyang(t, 2)), g(at(0, 0), bayang(210)) + spr('hati', 500));
  return s + baris(t, 290, 160, BR, [['Setiap kaitan', Q.setiap - .1, 99]]) + baris(t, 462, 150, MAG, [['penuh kasih sayang', Q.penuh - .1, 99]]);
}
// ---- F: seruan tindakan ----
function F(t) {
  let s = kb('#f8dcc0', t) + C(540, 800, 760, 'url(#cw)', 'opacity=".7"');
  s += naik(t, Q.lagi, 14, 60, 1020, 1750, 1000, i => i % 2 ? hati(1.1, [MAG, '#f0879a'][i % 4 > 1 ? 1 : 0]) : bunga(44));
  const bt = 1 + .012 * Math.sin(t * 4);
  s += g(at(540, 640, back(P(t, S.f + .15, .55), 1.3) * bt), opahL(t, 385, S.f + .3, io(P(t, S.f + .2, .8)), 'lF')) + g(at(540, 888, bt, goyang(t, .7)), jenama(t, Q.opah2 - .1, 770, .065)) + letus(t, Q.opah2 + .1, 540, 860, 600, 14, i => i % 2 ? bunga(50) : hati(1, MAG));
  const w = io(P(t, Q.hand - .1, 1.05));
  s += `<clipPath id="tw"><rect x="40" y="1020" width="${(1000 * w).toFixed(1)}" height="260"/></clipPath><g clip-path="url(#tw)">${TX('Handmade with love', 540, 1180, 112, MAG, 'Paci', 860)}</g>` + pop(t, Q.love, 995, 1105, hati(1.1 + .1 * Math.sin(t * 7)), 12);
  const h = P(t, Q.follow + .25, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.jom - .1, 540, 1375, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T('Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1285 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  [['beruang', 150, 330, Q.hand], ['tulip', 410, 300, Q.hand + .25], ['arnab', 680, 380, Q.hand + .5], ['kucing', 935, 320, Q.hand + .75]].forEach(([n, x, z, a], i) => { s += masuk(t, a - .1, x, 1925 - Math.abs(Math.sin(t * 4 + i)) * 14 * P(t, a + .5, .2) - Math.sin(Math.PI * P(t, Q.tengok + i * .25, .4)) * 70, spr(n, z), goyang(t, 4, 4, i), .5); });
  return s;
}
function frame(t) {
  const Z = [['b', BB, [ROS, PTH, '#e9a0ab']], ['c', C1, [MAG, PTH, '#7fc096']], ['c2', C2, [KUN, PTH, '#8fb56a']], ['c3', C3, [ROS, PTH, '#9d72c2']], ['d', DD, [ROS, PTH, '#f3c12c']], ['e', E, []], ['f', F, [MAG, PTH, UNG]]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'e') { const r = io(P(k, 0, .65)); return pv(t) + g(at(540, 980, r * 34), D(HD, MAG)) + `<clipPath id="tr"><path transform="translate(540 980) scale(${(r * 32).toFixed(3)})" d="${HD}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
