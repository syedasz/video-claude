// KaitOpah video 7: Berapa Gulung Benang Milk Cotton. Motion 9:16. Setiap frame dilukis daripada masa t (saat)
const DUR = 34.9;
const S = { b: 3.85, c: 7.8, d: 11.0, e: 14.4, f: 19.35, g: 23.0, h: 30.3 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { nak: .22, kait: .4, baju: .95, perlu: 1.98, berapa: 2.46, gulung: 2.86, benang: 3.2, jom: 4.2, kira: 4.47, kaitO: 5.03, opah: 5.27, ini: 6.07, benang2: 6.4, milk: 6.75, cotton: 7.0,
  topi: 8.1, dua: 8.95, tiga: 10.0, gulung2: 10.24, skarf: 11.35, empat: 12.33, lima: 13.28, baju2: 14.75, sejuk: 15.18, wah: 16.1, sepuluh: 17.02, duab: 17.94, gulung4: 18.38, jarum: 19.75, kait2: 20.06, dua2: 21.0, tiga2: 21.82, mm: 22.14,
  ini2: 23.4, anggar: 23.87, saja: 24.3, ya: 24.88, ikut: 25.47, saiz: 25.79, cara: 26.67, mengait: 27.31, lebih: 28.19, kasih: 29.31, sayang: 29.75, anda: 30.6, kait3: 31.04, apa: 31.36, dulu: 31.52, komen: 32.25, follow: 33.48, ko: 33.8 };
const KRM = '#fff0d8';
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
const pil = (s, x, y, z, c, k = 1, r = 0) => { const w = wid(s, z, 'Fredoka') + z * 1.1; return g(at(x, y, k, r), R(-w / 2, -z * .78 + 8, w, z * 1.56, z * .78, '#5a2210', 'opacity=".25"') + R(-w / 2, -z * .78, w, z * 1.56, z * .78, c, `stroke="${PTH}" stroke-width="7"`) + `<text y="${z * .35}" font-family="Fredoka" font-weight="600" font-size="${z}" fill="#fff" text-anchor="middle">${s}</text>`); };
const meja = y => R(-20, y, 1120, 1940 - y, 0, 'url(#ky)') + R(-20, y, 1120, 22, 0, '#eebd86') + L(`M0 ${y + 114}H1080M0 ${y + 224}H1080`, '#8d5a2c', 4).replace('/>', ' opacity=".35"/>');
const sinar = (t, c, y = 1060, o = .5) => `<g opacity="${o}" transform="translate(540 ${y}) rotate(${(t * 9).toFixed(1)})">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-150 -1500H150Z" fill="${c}" transform="rotate(${i * 30})"/>`).join('')}</g>`;
const jatuh = (t, a, x, y, z, k, r) => { const u = P(t, a, .5); if (u <= 0) return ''; const b = 1 - Math.abs(Math.cos(u * Math.PI * 1.5)) * (1 - u) ** 1.1; return gulung(k, x, mix(-260, y, cl(b)), z, r + (1 - u) * 90); };
// ---- A: sehelai baju, berapa gulung? ----
function A(t) {
  let s = kb('#bfe0c4', t) + sinar(t, '#e4f4e4', 900) + C(540, 900, 640, 'url(#cw)', 'opacity=".8"') + meja(1560);
  const bt = 1 + .02 * Math.sin(t * 6);
  s += g(at(540, 980, 1.3 * bt, goyang(t, 2, 3)), D(BJU, '#fffaf0', 'opacity=".75"') + `<path d="${BJU}" fill="none" stroke="${MAG}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="30 24" stroke-dashoffset="${(-t * 70).toFixed(1)}"/>` + `<text y="110" font-family="Capra" font-size="${(330 * (1 + .05 * Math.sin(t * 8))).toFixed(0)}" fill="${MAG}" stroke="${PTH}" stroke-width="26" paint-order="stroke" stroke-linejoin="round" text-anchor="middle">?</text>`);
  s += g(at(540, 1640), bayang(430));
  [[130, 1520, 'or'], [330, 1540, 'bl'], [540, 1548, 'ms'], [750, 1540, 'ug'], [950, 1520, 'tl']].forEach(([x, y, k], i) => { s += gulung(k, x, y - Math.abs(Math.sin(t * 5 + i)) * 10, .78, [-9, 4, 0, -5, 8][i]); });
  [[235, 1360, 'pk', .5], [440, 1352, 'hj', .9], [645, 1352, 'mr', 1.4], [850, 1360, 'kn', 1.9], [60, 1340, 'bg', 2.4], [1020, 1340, 'ck', 2.6], [340, 1180, 'tl', 2.85], [745, 1180, 'or', 3.05]].forEach(([x, y, k, a], i) => { s += jatuh(t, a, x, y, .74, k, [-8, 6, -4, 9, 12, -12, 5, -6][i]); });
  return s + baris(t, 270, 180, BR, [['Sehelai baju', -1, 99]]) + baris(t, 460, 180, MAG, [['berapa gulung?', -1, 99]]);
}
// ---- B: jom kira, benang milk cotton ----
function B7(t) {
  const m = io(P(t, Q.ini - .15, .5)), z = back(P(t, Q.milk - .25, .55), 1.7), ci = Math.max(0, Math.floor((t - Q.milk) / .28));
  let s = kb(PINK, t) + sinar(t, '#ffe3e8', 1150) + C(540, 1150, 720, 'url(#cw)', 'opacity=".8"') + letus(t, Q.milk, 540, 1120, 680, 18, i => i % 2 ? hati(1.2, MAG) : bunga(48));
  const R9 = mix(470, 530, m); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .5, k = back(P(t, S.b + .2 + i * .05, .4), 1.7); if (k > 0) s += gulung(i, 540 + Math.cos(a) * R9 * .92, 1130 + Math.sin(a) * R9, .52 * k, a * 57.3 + 90); }
  s += g(at(540, 1545 + m * 1100 + (1 - back(P(t, S.b + .1, .5), 1.3)) * 800, 1, goyang(t, 1.8, 3.5)), spr('opah', 700), 1) + meja(1500);
  if (z > 0) s += g(at(540, 1512), bayang(240 * z)) + gulung(ci * 5 + 2, 540, 1212, 1.72 * z * (1 + .03 * Math.sin(t * 8)), goyang(t, 5, 3));
  return s + g(at(540, 465, back(P(t, Q.kaitO - .15, .4), 1.5) * (1 - P(t, Q.ini - .15, .15)), goyang(t, .8)), jenama(t, Q.kaitO - .15, 860, .035)) + baris(t, 270, 190, BR, [['Jom kira', Q.jom - .1, Q.ini - .12], ['Ini benang', Q.ini - .08, 99]]) + baris(t, 460, 190, MAG, [['milk cotton', Q.milk - .1, 99]]);
}
// kira: barang di atas, gulung di bawah. mn gulung pada masa q1, tambahan pada q2
function kira(t, o) {
  const { n, a, q1, q2, mn, mx, pos, z, Z, y, bg, sw, wr, yp } = o, k = io(P(t, a + .25, q2 - a - .35)), e = back(P(t, q2 - .12, .4), 2), hp = Math.sin(P(t, q2 + .1, .45) * Math.PI) * 34;
  let s = kb(bg, t) + sinar(t, '#fff', 880, .32) + C(540, 900, 700, 'url(#cw)', 'opacity=".75"') + letus(t, q2 + .05, 540, 900, 640, 16, i => i % 2 ? hati(1.1, MAG) : bunga(46)) + meja(1660);
  const [hx, hy] = hujungB(n, k), X = 540 + hx * Z, Y = y + hy * Z, af = k > 0 && k < 1 ? 1 : 1 - P(t, q2 - .1, .15), [px, py] = pos[0];
  s += g(at(540, y - hp, Z * back(P(t, a + .05, .4), 1.4), goyang(t, 1.6, 2.6)), (n == 'skarf' ? `<g transform="rotate(${(24 * io(P(t, q2 - .3, .5))).toFixed(1)})">${k >= 1 ? '<use href="#b-skarf"/>' : ''}</g>` : '') + barang(n, k, e));
  if (k > 0) s += g(at(0, 0), tali(`M${px} ${py - 60}C${px - 60 + goyang(t, 20, 8)} ${py - 330} ${(X - 220).toFixed(0)} ${(Y + 190).toFixed(0)} ${X.toFixed(0)} ${Y.toFixed(0)}`, WB[wr], 17), af) + g(at(X + 8, Y - 12, .8, -34 + Math.sin(t * 24) * 8), jarum(), af);
  pos.forEach(([x, yy], i) => { const q = !i ? a + .2 : i < mn ? q1 - .1 + i * Math.min(.13, .75 / mn) : q2 - .05 + (i - mn) * .12, u = back(P(t, q, .38), 2); if (u > 0) s += g(at(x, yy + 165 * z), bayang(100 * z * cl(u))) + gulung(sw[i % sw.length], x, yy - Math.abs(goyang(t, 8, 5, i)), z * u, goyang(t, 3, 3, i)); });
  s += g(at(mx > 9 ? 945 : 890, yp, (mx > 9 ? .9 : 1) * back(P(t, q1 - .05, .35), 2.2), goyang(t, 4, 4)), C(0, 9, 124, '#5a2210', 'opacity=".25"') + C(0, 0, 120, MAG, `stroke="${PTH}" stroke-width="11"`) + `<text y="${t < q2 ? 50 : 34}" font-family="Capra" font-size="${t < q2 ? 140 : mx > 9 ? 64 : 104}" fill="#fff" text-anchor="middle">${t < q2 ? mn : mn + '–' + mx}</text>`);
  return s; }
const jd = (t, a, b, q1) => baris(t, 270, 200, BR, [[a, q1[0] - .1, 99]]) + baris(t, 465, 180, MAG, [[b, q1[1] - .1, 99]]);
function C7(t) { return kira(t, { n: 'topi', a: S.c, q1: Q.dua, q2: Q.tiga, mn: 2, mx: 3, pos: [[240, 1510], [540, 1530], [840, 1510]], z: .86, Z: 1.32, y: 1230, bg: '#fbdf9a', sw: ['tl', 'ms', 'tl'], wr: 'tl', yp: 760 }) + jd(t, 'Topi?', '2–3 gulung', [Q.topi, Q.dua]); }
function D7(t) { return kira(t, { n: 'skarf', a: S.d, q1: Q.empat, q2: Q.lima, mn: 4, mx: 5, pos: [[130, 1520], [335, 1530], [540, 1536], [745, 1530], [950, 1520]], z: .74, Z: 1.02, y: 620, bg: '#d9c3ee', sw: ['pk', 'ug', 'kn', 'kr', 'pk'], wr: 'pk', yp: 760 }) + jd(t, 'Skarf?', '4–5 gulung', [Q.skarf, Q.empat]); }
function E7(t) { const p = []; for (let i = 0; i < 12; i++) p.push([105 + (i % 6) * 174, i < 6 ? 1570 : 1380]); const o = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => p[i]);
  return kira(t, { n: 'baju', a: S.e, q1: Q.sepuluh, q2: Q.duab, mn: 10, mx: 12, pos: o, z: .58, Z: 1.12, y: 940, bg: '#bfe3f2', sw: ['mr', 'mr', 'kr', 'mr', 'mr', 'kr'], wr: 'mr', yp: 625 }) + baris(t, 270, 190, BR, [['Baju sejuk?', Q.baju2 - .1, Q.wah - .12], ['Wah!', Q.wah - .05, 99]]) + baris(t, 465, 180, MAG, [['10–12 gulung', Q.sepuluh - .1, 99]]); }
// ---- F: jarum kait 2 hingga 3 mm ----
function F7(t) {
  let s = kb(MINT, t) + C(540, 1100, 740, 'url(#cw)', 'opacity=".8"') + letus(t, Q.tiga2, 540, 1000, 620, 16, i => i % 2 ? hati(1.1, MAG) : bunga(46)) + meja(1560);
  s += [['or', 125, -14], ['bl', 965, 12]].map(([k, x, r], i) => g(at(x, 1690), bayang(120)) + gulung(k, x, 1520 - Math.abs(goyang(t, 12, 4, i)), .84 * back(P(t, S.f + .3 + i * .12, .4), 1.8), r)).join('');
  const it = [[320, 1.08, '2 mm', Q.dua2, UNG, '#7a47a8'], [770, 1.52, '3 mm', Q.tiga2, '#f0a9b8', MAG]];
  it.forEach(([x, z, n, q, c, pc], i) => { const k = back(P(t, Q.jarum - .1 + i * .22, .55), 1.4), y0 = 1560 - 640 * z * .93; if (k <= 0) return; const hi = Math.sin(P(t, q, .5) * Math.PI);
    s += `<clipPath id="jf${i}"><rect x="0" y="0" width="1080" height="1562"/></clipPath><g clip-path="url(#jf${i})">${g(at(x, y0 + (1 - k) * 1300, z * (1 + .05 * hi), goyang(t, 1.6, 2.6, i)), jarum(c))}</g>`;
    const u = back(P(t, q - .08, .4), 2), w = 17 * z; if (u > 0) s += g(at(x, y0 + 165 * z, u), L(`M${-w - 92} 0H${-w - 14}M${w + 14} 0H${w + 92}`, pc, 11) + D(`M${-w - 8} 0l-34 -20v40zM${w + 8} 0l34 -20v40z`, pc) + L(`M${-w} -44V44M${w} -44V44`, pc, 7)) + pil(n, x, y0 + 450 * z, 78, pc, u, i ? 4 : -4); });
  return s + baris(t, 270, 190, BR, [['Jarum kait', Q.jarum - .1, 99]]) + baris(t, 465, 190, MAG, [['2–3 mm', Q.dua2 - .1, 99]]);
}
// ---- G: anggaran, saiz, cara mengait, kasih sayang ----
const petak = (c, z, g1) => { let s = ''; for (let r = 0; r < Math.round(260 / (74 * g1)); r++) for (let q = 0; q < Math.round(300 / (84 * g1)); q++) s += `<use href="#t-${c}" transform="translate(${(-150 + (q + .5) * 84 * g1).toFixed(1)} ${(-130 + (r + .5) * 74 * g1).toFixed(1)}) scale(${z})"/>`; return R(-172, -152, 344, 304, 30, gelap(WB[c], .18), `stroke="${PTH}" stroke-width="12"`) + s; };
function G7(t) {
  const f = io(P(t, Q.lebih - .25, .5)), o1 = 1 - io(P(t, Q.ikut - .2, .35)), nd = 1 + .04 * Math.max(0, Math.sin((t - Q.lebih) * 6));
  let s = kb(mixc('#f8dcc0', '#f6b9c3', f), t) + g('', sinar(t, '#ffe3e8', 1080, .6), f) + C(540, 1050, 760, 'url(#cw)', 'opacity=".8"') + (f > 0 ? naik(t, Q.kasih - .15, 20, 30, 1050, 1700, 1250, i => hati(1.2, [MAG, '#e5607c', '#fff0f2'][i % 3])) : '');
  // anggaran: gulung dan tanda lebih kurang
  if (o1 > 0) s += g(at(540, 1130, o1), g(at(-250, 0, back(P(t, S.g + .25, .45), 1.7), goyang(t, 4, 3)), gulung('tl', 0, 0, 1.15)) + g(at(250, 0, back(P(t, S.g + .4, .45), 1.7), goyang(t, 4, 3, 2)), gulung('or', 0, 0, 1.15)) + g(at(0, 0, back(P(t, Q.anggar - .1, .4), 2.2), goyang(t, 6, 5)), `<text y="104" font-family="Capra" font-size="330" fill="${MAG}" stroke="${PTH}" stroke-width="34" paint-order="stroke" stroke-linejoin="round" text-anchor="middle">±</text>`));
  const o2 = 1 - f; if (o2 > 0 && t > Q.ikut - .1) {
    [[165, .42], [440, .62], [820, .88]].forEach(([x, z], i) => { s += g(at(x, 1040, z * back(P(t, Q.saiz - .2 + i * .14, .4), 1.9) * o2, goyang(t, 3, 3, i)), '<use href="#b-topi"/>') + pil('S M L'.split(' ')[i], x, 1100, 58, '#4a86c5', back(P(t, Q.saiz - .05 + i * .14, .35), 2) * o2); });
    [[290, 'ketat', .46, .53, 'pk', -4], [790, 'longgar', .78, .9, 'ug', 4]].forEach(([x, n, z, g1, c, r], i) => { const k = back(P(t, Q.cara - .1 + i * .3, .45), 1.7) * o2; s += g(at(x, 1380, k * 1.08, r + goyang(t, 1.5, 2.5, i)), petak(c, z, g1)) + pil(n, x, 1575, 64, [MAG, '#7a47a8'][i], k); }); }
  if (f > 0) { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .55; s += gulung(i, 540 + Math.cos(a) * 425 * f, 1120 + Math.sin(a) * 480 * f, .5 * f, a * 57.3 + 90); } s += g(at(540, 1370, back(f, 1.6) * nd, goyang(t, 2, 2)), spr('hati', 560)); }
  return s + baris(t, 270, 180, BR, [['Ini anggaran', Q.ini2 - .1, Q.ikut - .15], ['Ikut saiz', Q.ikut - .1, Q.lebih - .15], ['Selebihnya…', Q.lebih - .1, 99]]) + baris(t, 460, 180, MAG, [['saja, ya!', Q.saja - .1, Q.ikut - .15], ['& cara mengait', Q.cara - .1, Q.lebih - .15], ['kasih sayang', Q.kasih - .1, 99]]);
}
// ---- H: nak kait apa dulu? ----
function H7(t) {
  let s = kb('#fbdf9a', t) + C(540, 980, 760, 'url(#cw)', 'opacity=".8"') + naik(t, Q.apa, 16, 40, 1040, 1400, 900, i => i % 2 ? hati(1.1, MAG) : bunga(44)) + R(20, 1386, 1040, 44, 18, 'url(#ky)') + R(20, 1386, 1040, 13, 7, '#eebd86') + R(50, 1430, 980, 24, 0, '#5a2210', 'opacity=".2"');
  [[190, 'topi', .78, 1380, 'Topi', '#2f8f7d', -420], [520, 'skarf', .86, 810, 'Skarf', '#7a47a8', -60], [840, 'baju', .76, 1212, 'Baju', '#b5303a', -330]].forEach(([x, n, z, y, nm, c, ty], i) => { const k = back(P(t, S.h + .15 + i * .14, .5), 1.5), q = Q.kait3 + i * .24, u = back(P(t, q, .4), 2), hp = Math.abs(Math.sin(P(t, q, .5) * Math.PI)) * 30; if (k <= 0) return;
    s += g(at(x, 1390), bayang(120)) + g(at(x, y - hp + (1 - k) * 500, z * cl(k, .01, 2), goyang(t, 1.8, 2.5, i)), (n == 'skarf' ? '<g transform="rotate(15)"><use href="#b-skarf"/></g>' : '') + `<use href="#b-${n}"/>`);
    s += g(at(x, 680 + (i == 1 ? 0 : 130) + goyang(t, 7, 2.5, i), u), C(0, 7, 66, '#5a2210', 'opacity=".25"') + C(0, 0, 62, c, `stroke="${PTH}" stroke-width="8"`) + `<text y="32" font-family="Capra" font-size="90" fill="#fff" text-anchor="middle">${i + 1}</text>`) + pil(nm, x, 1410, 56, c, u); });
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h);
  s += pop(t, Q.komen - .12, 540, 1595, g(`scale(${b.toFixed(3)})`, R(-420, -76, 840, 180, 90, '#5a2210', 'opacity=".28"') + R(-420, -90, 840, 180, 90, MAG) + R(-420, -90, 840, 180, 90, 'url(#kk)', 'opacity=".55"') + R(-404, -74, 808, 148, 74, 'none', `stroke="${PTH}" stroke-width="6" stroke-dasharray="26 16" stroke-linecap="round"`) + T(t < Q.follow - .15 ? 'Komen 1, 2 atau 3!' : 'Follow @kaitopah', 0, 26, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .35)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1505 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${MAG}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  s += g(at(540, 1790, back(P(t, Q.ko - .1, .45), 1.4), goyang(t, .8)), jenama(t, Q.ko - .1, 440, .03));
  return s + baris(t, 270, 180, BR, [['Anda nak kait', Q.anda - .1, 99]]) + baris(t, 460, 190, MAG, [['apa dulu?', Q.apa - .1, 99]]);
}
function frame(t) {
  const Z = [['b', B7, [MAG, PTH, '#8fcfae']], ['c', C7, [WB.tl, PTH, '#f3c12c']], ['d', D7, [WB.pk, PTH, UNG]], ['e', E7, [WB.mr, PTH, '#8fb7e0']], ['f', F7, [UNG, PTH, '#8fcfae']], ['g', G7, []], ['h', H7, [MAG, PTH, '#f3c12c']]]; let f = A, pv = null, k = 0, n = '', c;
  for (const [q, h, w] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; n = q; c = w; }
  if (!pv || k >= .66) return f(t);
  if (n == 'g') { const r = io(P(k, 0, .65)); return pv(t) + g(at(540, 980, r * 34), D(HD, MAG)) + `<clipPath id="tr"><path transform="translate(540 980) scale(${(r * 32).toFixed(3)})" d="${HD}"/></clipPath><g clip-path="url(#tr)">${f(t)}</g>`; }
  return sapu(k, 'tr', pv(t), f(t), c);
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
