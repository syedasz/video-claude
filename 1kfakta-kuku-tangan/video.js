// 1000 Fakta: Kuku tangan tumbuh lebih 2 kali ganda lebih laju daripada kuku kaki (30s)
const shake = (t, a, z = 16, d = .4) => t < a || t > a + d ? 0 : Math.sin((t - a) * 75) * z * (1 - (t - a) / d);
const chip = (s, w, z = 54, f = 'url(#gold)', c = K) => R(-w / 2, -48, w, 96, 48, f) + M(s, 0, z * .36, z, 900, c);
const DF2 = `<defs><linearGradient id="skA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6cba2"/><stop offset=".55" stop-color="#dc9f6e"/><stop offset="1" stop-color="#9c6239"/></linearGradient>
<linearGradient id="btm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050608" stop-opacity="0"/><stop offset=".25" stop-color="#050608"/></linearGradient>
<linearGradient id="skB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9794c"/><stop offset=".3" stop-color="#f3c497"/><stop offset=".65" stop-color="#e0a675"/><stop offset="1" stop-color="#8f5833"/></linearGradient>
<linearGradient id="nail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e79a86"/><stop offset=".35" stop-color="#ffd3c4"/><stop offset="1" stop-color="#dc8a76"/></linearGradient>
<linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cbb2"/><stop offset=".35" stop-color="#fffaf0"/><stop offset="1" stop-color="#cbb995"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2d6bd"/></linearGradient>
<linearGradient id="old" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9b98a"/><stop offset="1" stop-color="#94703f"/></linearGradient></defs>`;
// kuku kecil atas hujung jari (hujung di 0,0; jari ke bawah), lebar w, tumbuh gr px
const nl = (w, h, gr) => (gr > 1 ? D(`M${-w / 2} 6V${-gr + w * .32}Q0 ${-gr - w * .3} ${w / 2} ${-gr + w * .32}V6Z`, 'url(#edge)', 'stroke="#a88f63" stroke-width="2"') : '') + R(-w / 2, -4, w, h, w * .38, 'url(#nail)') + E(0, h - 13, w * .3, 8, '#fff0e8', 'opacity=".8"') + R(-w * .3, 6, w * .14, h * .5, 4, '#fff', 'opacity=".45"');
// belakang tangan, pergelangan ke bawah. gr = panjang kuku tumbuh
const hand = (t, gr = 0) => { let s = D('M-86 200L-74 520H86L98 200Z', 'url(#skB)') + g('translate(-118 60) rotate(-46)', R(-36, -170, 72, 260, 36, 'url(#skB)') + g('translate(0 -150)', nl(46, 58, gr * .9)));
  [[-93, -190, -7], [-31, -246, -2], [33, -222, 3], [92, -146, 9]].forEach(([x, y, r]) => s += g(`rotate(${r + Math.sin(t * 3 + x) * .8} ${x} 60)`, R(x - 32, y, 64, 330, 32, 'url(#skB)') + L(`M${x - 14} ${y + 118}Q${x} ${y + 126} ${x + 14} ${y + 118}M${x - 13} ${y + 132}Q${x} ${y + 140} ${x + 13} ${y + 132}`, '#8f5833', 4, 'opacity=".55"') + g(`translate(${x} ${y + 14})`, nl(44, 60, gr))));
  return s + D('M-130 60Q-132 20 -100 18H100Q132 20 130 70L112 230Q60 290 -80 262Q-130 190 -130 60Z', 'url(#skA)') + [-66, 0, 66].map(x => L(`M${x} 40Q${x * .8} 110 ${x * .5} 170`, '#9c6239', 5, 'opacity=".35"')).join(''); };
// kaki dari atas, tumit ke bawah
const foot = (t, gr = 0) => { let s = D('M-128 -60Q-150 60 -104 190Q-84 300 -78 400Q-60 500 20 500Q96 496 92 390Q96 260 132 130Q160 20 120 -40Q0 -110 -128 -60Z', 'url(#skA)');
  [[-88, -196, 86, -4], [-14, -178, 54, 0], [42, -150, 50, 4], [90, -112, 46, 8], [130, -66, 44, 14]].forEach(([x, y, w, r], i) => s += g(`rotate(${r + Math.sin(t * 2.4 + i) * .8} ${x} 20)`, R(x - w / 2, y, w, 200 - i * 16, w / 2, 'url(#skB)') + g(`translate(${x} ${y + 12})`, nl(w * .68, w * .74, gr))));
  return s + L('M-60 40Q-30 160 -20 260M20 30Q24 140 20 240', '#9c6239', 6, 'opacity=".3"'); };
// hujung jari dekat; hujung di 0,0. grow px, re 0-1 kuku tumbuh semula (0 = tiada kuku)
let uid = 0;
const tip = (o = {}) => { const { toe = 0, grow = 0, re = 1, H = 420 } = o, w = toe ? 300 : 236, n = toe ? 206 : 166, h = toe ? 176 : 204, id = 'tp' + (++uid);
  let s = '';
  if (grow > 1) s += D(`M${-n / 2} 60V${34 - grow + n * .2}Q0 ${34 - grow - n * .22} ${n / 2} ${34 - grow + n * .2}V60Z`, 'url(#edge)', 'stroke="#a88f63" stroke-width="4"') + D(`M${-n * .3} 50V${30 - grow + n * .16}h${n * .1}V50Z`, '#fff', 'opacity=".7"');
  s = g('', s) + D(`M${-w / 2} ${H}V${w * .46}Q${-w / 2} 0 0 0Q${w / 2} 0 ${w / 2} ${w * .46}V${H}Z`, 'url(#skB)') + R(-n / 2 - 9, 25, n + 18, h + 18, n * .34, '#a5633c', 'opacity=".6"') + R(-n / 2, 34, n, h, n * .3, '#d98872');
  s += `<clipPath id="${id}"><rect x="${-n / 2 - 5}" y="${34 + h * (1 - re)}" width="${n + 10}" height="${h * re + 5}"/></clipPath><g clip-path="url(#${id})">${R(-n / 2, 34, n, h, n * .3, 'url(#nail)')}${E(0, 34 + h - 10, n * .32, 34, '#fff0e8', 'opacity=".85"')}${R(-n * .32, 56, n * .13, h * .55, 10, '#fff', 'opacity=".5"')}</g>` + (grow > 1 ? D(`M${-n / 2} 62Q0 24 ${n / 2} 62V${34}H${-n / 2}Z`, 'url(#edge)') : '') + (re < 1 && re > .02 ? L(`M${-n / 2 + 6} ${34 + h * (1 - re)}H${n / 2 - 6}`, '#fffaf0', 9) : '');
  return s + D(`M${-n / 2 - 16} ${h + 6}Q0 ${h + 74} ${n / 2 + 16} ${h + 6}V${h + 60}Q0 ${h + 104} ${-n / 2 - 16} ${h + 60}Z`, '#c98a5c', 'opacity=".9"') + L(`M${-w * .3} ${H - 60}Q0 ${H - 40} ${w * .3} ${H - 60}`, '#8f5833', 7, 'opacity=".5"'); };
// A: hook. Tangan lawan kaki, 4x?
function A(t) {
  const h = w0(5), st = P(t, h, .1), q = t < .1 ? 1 : 1, gh = 10 + 100 * io(P(t, .2, 3.9)), gf = 6 + 30 * io(P(t, .2, 3.9));
  let s = DF2 + bg(t, 540, 980, 900) + rays(540, 1000, t, .05 + .05 * st);
  s += g(at(325, 1090 + Math.sin(t * 2.6) * 10, 1.0, -3), hand(t, gh)) + g(at(785, 1090 - Math.sin(t * 2.6) * 6, .92, 3), foot(t, gf));
  s += `<rect y="1420" width="1080" height="500" fill="url(#btm)"/>`;
  s += T('KUKU TANGAN TUMBUH', 540, 420, 108) + g(at(540, 520, 1 + .12 * Math.sin(Math.PI * P(t, h, .4)), 0), T('4× LEBIH LAJU?', 0, 50, 146, 'url(#gold)'));
  s += pop(t, w0(2), 300, 1410, chip('TANGAN', 300, 56)) + pop(t, w0(10), 780, 1410, chip('KAKI', 220, 56, CR));
  if (t > h) s += C(540, 1010, 90 + 330 * out(P(t, h, .55)), 'none', `stroke="${GD}" stroke-width="${14 * (1 - P(t, h, .55))}"`);
  return s;
}
// B: anggaran lama dipangkah, kajian 2010
function B(t) {
  const x = w0(14) - .05, m = w0(15) - .15, q = io(P(t, m, .4)), hit = w0(22), st = P(t, hit, .1); let s = DF2 + bg(t) + rays(540, 1000, t, .05 + .05 * st);
  if (q < 1) { const k = P(t, x, .2); s += g(at(540 - q * 950, 1010, back(P(t, SCENES[1] + .1, .4)), -5 - q * 20), R(-270, -340, 540, 680, 14, '#000', 'opacity=".4" transform="translate(16 20)"') + D('M-270 -340H200L270 -270V340H-270Z', 'url(#old)') + D('M200 -340V-270H270Z', '#6f5028') + M('Anggaran lama', 0, -190, 56, 800, '#3a2608') + T('4×', 0, 130, 330, '#3a2608') + [210, 250].map((y, i) => R(-190, y, 380 - i * 120, 16, 8, '#3a2608', 'opacity=".35"')).join('') + E(-150, 260, 60, 40, '#6f5028', 'opacity=".35"') + (k > 0 ? L(`M-230 200L${mix(-230, 230, k)} ${mix(200, -170, k)}`, RED, 40) : '')); }
  if (q > 0) { const sh = shake(t, hit, 14); s += g(at(540 + (1 - q) * 950 + sh, 1010, 1, 3 - q * 1), R(-330, -370, 660, 760, 18, '#000', 'opacity=".4" transform="translate(16 20)"') + R(-330, -370, 660, 760, 18, 'url(#paper)') + R(-330, -370, 660, 120, 18, K) + M('Kadar tumbuh kuku', 0, -290, 52, 900, GD) + [-200, -160, -120].map((y, i) => R(-270, y, 540 - i * 90, 18, 9, '#bfb193')).join('')
      + (t > hit ? stampBox(t, hit) : g('', [[-170, 3.47, GD2, 'Tangan'], [50, 1.62, '#c9b98f', 'Kaki']].map(([x, v, c, l], i) => { const H = v * 74 * out(P(t, m + .3 + i * .25, .5)); return R(x, 180 - H, 120, H, 8, c) + M(l, x + 60, 226, 38, 800, '#6a5b3d'); }).join('')))
      + M('22 orang dewasa muda', 0, 296, 40, 700, '#6a5b3d') + M('Yaemsiri dkk., JEADV', 0, 346, 32, 600, '#8a7a58')); }
  s += t < m ? stamp(t, w0(12), T('4 KALI GANDA?', 540, 420, 134), 380) + stamp(t, w0(13), T('ANGGARAN LAMA', 540, 560, 120, RED), 520) : stamp(t, m + .1, T('KAJIAN 2010 DAPAT', 540, 420, 120), 380) + stamp(t, w0(21), T('LEBIH 2 KALI GANDA', 540, 555, 112, 'url(#gold)'), 520);
  return s;
}
const stampBox = (t, a) => { const k = P(t, a, .2); return g(`rotate(-6) scale(${(1 + .8 * (1 - out(k))).toFixed(3)})`, R(-235, -90, 470, 300, 30, 'none', `stroke="${GD2}" stroke-width="16"`) + M('LEBIH', 0, -18, 58, 900, '#8a5a10') + T('2×', 0, 186, 200, '#8a5a10'), cl(k * 2)); };
// C: dua hujung jari dengan pembaris, skala sama
function CC(t) {
  const mm = 92, y0 = 1130, gh = 3.47 * mm * io(P(t, w0(27) - .1, w1(29) - w0(27))), gf = 1.62 * mm * io(P(t, w0(34) - .1, w1(36) - w0(34))), tk = P(t, w0(31) - .1, .2);
  let s = DF2 + bg(t); const base = y0 + 34;
  s += g(at(262, y0, 1), tip({ grow: gh })) + g(at(812, y0, .98), tip({ toe: 1, grow: gf / .98 }));
  s += R(468, base - 4.4 * mm, 144, 4.4 * mm + 130, 14, 'url(#gold)', 'stroke="#7a4c18" stroke-width="5"'); for (let i = 0; i <= 40; i++) { const y = base - i * mm / 10; s += L(`M474 ${y}h${i % 10 ? (i % 5 ? 22 : 38) : 58}`, K, i % 10 ? 3 : 6); if (i % 10 == 0) s += T(i / 10, 572, y + 17, 46, K); } s += M('mm', 540, base + 84, 44, 900, K);
  const line = (x1, x2, y, k) => k > 0 ? L(`M${x1} ${y}H${x2}`, W, 6, `stroke-dasharray="14 14" opacity="${k}"`) : '';
  s += line(180, 466, base - gh - 14, P(t, w0(27), .2)) + line(614, 912, base - gf - 14, P(t, w0(34), .2));
  s += `<rect y="1420" width="1080" height="500" fill="url(#btm)"/>`;
  s += pop(t, w0(25), 262, 1412, chip('TANGAN', 300, 54)) + pop(t, w0(31), 812, 1412, chip('KAKI', 220, 54, CR));
  s += stamp(t, w0(27), T((gh / mm).toFixed(1) + ' MM', 262, 700, 120, 'url(#gold)'), 660) + stamp(t, w0(34), T((gf / mm).toFixed(1) + ' MM', 812, 860, 120), 820);
  s += stamp(t, w0(25), T('DALAM SEBULAN', 540, 420, 130), 380) + (tk > 0 ? stamp(t, w0(33), T('KUKU KAKI PERLAHAN', 540, 545, 104, 'url(#gold)'), 510) : '');
  return s;
}
// D: teori aliran darah
function DD(t) {
  const m = w0(40) - .1, fl = P(t, w0(42) - .1, .3), hn = P(t, w0(47) - .05, .2), Z = 1.32, X = 540, Y = 1440, bt = 1 + .13 * Math.abs(Math.sin(t * 5));
  let s = DF2 + bg(t) + rays(540, 900, t, .04) + ground(1440, 0, false) + E(540, 1446, 200, 20, '#000', 'opacity=".5"');
  const pts = d => [[[0, -384], [d * 60, -412], [d * 98, -345], [d * 119, -262]], [[0, -384], [d * 14, -230], [d * 34, -120], [d * 38, -14]]];
  const pos = (p, k) => { const n = p.length - 1, i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i; return [mix(p[i][0], p[i + 1][0], u), mix(p[i][1], p[i + 1][1], u)]; };
  let v = man(t, 0, 0, 0) + R(-90, -440, 180, 440, 0, '#000', 'opacity="0"');
  if (fl > 0) [-1, 1].forEach(d => pts(d).forEach((p, j) => { v += L('M' + p.map(q => q.join(' ')).join('L'), '#7d140c', 15, `opacity="${.9 * fl}"`) + L('M' + p.map(q => q.join(' ')).join('L'), RED, 9, `opacity="${fl}"`); const N = j ? 4 : 5; for (let i = 0; i < N; i++) { const k = (t * (j ? .42 : 1.15) + i / N) % 1, [x, y] = pos(p, k); v += C(x, y, j ? 6 : 8, '#ffd7cf', `opacity="${fl}"`); } }));
  v += g(at(0, -384, .62 * bt), D('M0 34C-70 -14 -46 -66 -4 -36C0 -32 0 -32 4 -36C46 -66 70 -14 0 34Z', '#ff5a45', 'stroke="#7d140c" stroke-width="7"'));
  if (t > w0(37) && t < m) [[-190, -560, .1], [190, -540, .3]].forEach(([x, y, d], i) => v += pop(t, w0(37) + d, x, y + Math.sin(t * 4 + i) * 10, T('?', 0, 50, 140, 'url(#gold)')));
  s += g(at(X, Y, t < m ? mix(1.2, 1.2, 1) : Z * .98), v);
  if (hn > 0) [-1, 1].forEach(d => { const u = (t * 1.6) % 1, x = X + d * 120 * Z, y = Y - 250 * Z; s += C(x, y, 62, 'none', `stroke="${GD}" stroke-width="12" opacity="${hn}"`) + C(x, y, 62 + u * 60, 'none', `stroke="${GD}" stroke-width="7" opacity="${(1 - u).toFixed(2)}"`); });
  s += t < m ? stamp(t, w0(37), T('KENAPA?', 540, 420, 140, 'url(#gold)'), 380) + stamp(t, w0(38), T('PUNCA BELUM PASTI', 540, 555, 112), 520) : stamp(t, m, T('SATU TEORI', 540, 420, 136), 380) + stamp(t, w0(42), T('ALIRAN DARAH', 540, 560, 130, 'url(#gold)'), 520);
  return s;
}
// E: kuku tercabut, 6 bulan lawan 18 bulan
const cal = (n, k, hot) => R(-150, -120, 300, 270, 24, 'url(#paper)') + D('M-150 -52V-96A24 24 0 0 1 -126 -120H126A24 24 0 0 1 150 -96V-52Z', hot ? RED : GD2) + [-80, 80].map(x => R(x - 9, -146, 18, 52, 9, '#d8d2c4')).join('') + M('BULAN', 0, -66, 42, 900, W) + T(n, 0, 122, 170, K) + (k > 0 && k < 1 ? D(`M-150 -52H150V${-52 + 90 * (k * 2 % 1)}H-150Z`, '#fff', 'opacity=".5"') : '');
function EE(t) {
  const off = w0(51), a1 = w0(52) - .1, b1 = w1(55), a2 = w0(58) - .1, b2 = w0(61) + .1, k1 = P(t, a1, b1 - a1), k2 = P(t, a2, b2 - a2), two = P(t, w0(56) - .15, .3), sh = shake(t, b2 - .1, 12);
  let s = DF2 + bg(t); const fly = P(t, off, .5);
  const row = (y, toe, k, max, hot, off, lab) => { const nm = t > off, F = P(t, off, .55); return R(70, y - 200, 940, 390, 40, '#14110c', `stroke="${GD2}" stroke-width="4"`) + `<clipPath id="rw${toe}"><rect x="70" y="${y - 200}" width="940" height="388" rx="40"/></clipPath><g clip-path="url(#rw${toe})">${g(at(265, y - 130, toe ? .9 : 1), tip({ toe, re: nm ? k : 1 }))}</g>` + (F > 0 && F < 1 ? g(at(265 + F * 260, y - 60 - 300 * F + 420 * F * F, .8, F * 400), R(-70, -80, 140, 160, 44, 'url(#nail)'), 1 - inn(F)) : '') + M(lab, 520, y - 30, 58, 900, CR) + L(`M445 ${y + 40}H600`, '#3a3226', 22) + (k > .01 ? L(`M445 ${y + 40}H${mix(445, 600, k)}`, hot ? RED : GD, 22) : '') + g(at(820, y - 14, 1.0 + .08 * Math.sin(Math.PI * P(t, hot ? b2 - .1 : b1 - .1, .3))), cal(Math.round(max * k), k, hot)); };
  s += g(`translate(${sh} 0)`, row(850, 0, k1, 6, 0, off, 'Tangan'));
  if (two > 0) s += g(`translate(${sh} ${(1 - out(two)) * 200})`, row(1270, 1, k2, 18, 1, w0(57) + .05, 'Kaki'), two);
  s += stamp(t, w0(49), T('KUKU TERCABUT?', 540, 420, 130), 380) + (t < w0(60) ? stamp(t, w0(54), T('TUMBUH SEMULA', 540, 555, 116, 'url(#gold)'), 520) : stamp(t, w0(60), T('HINGGA SETAHUN SETENGAH!', 540, 545, 92, 'url(#gold)'), 515));
  return s;
}
// F: logo dan CTA
function F(t, a) {
  const k = P(t, a + .15, .8), c = w0(67), tap = Math.sin(Math.PI * P(t, w0(68), .3));
  return R(0, 0, 1080, 1920, 0, BG) + E(540, 760, 950, 950, 'url(#halo)', 'opacity=".5"') + rays(540, 640, t, .07) + dust(t)
    + g(at(540, 790, .96 + .04 * out(k) + .012 * Math.sin(t * 3)), logo(0, 0, 1040, k, t))
    + (t > c ? pop(t, c, 540, 1400, g(`scale(${1 - .06 * tap})`, R(-400, -70, 800, 140, 70, 'url(#gold)') + M('IKUTI 1000 FAKTA', 0, 24, 68, 900, K))) : '');
}
play([A, B, CC, DD, EE, F]);
