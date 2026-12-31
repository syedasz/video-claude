// 1000 Fakta: Berat Matahari = 333,000 Bumi (30s)
const shake = (t, a, z = 16, d = .4) => t < a || t > a + d ? 0 : Math.sin((t - a) * 75) * z * (1 - (t - a) / d);
const chip = (s, w, z = 54, f = 'url(#gold)', c = K) => R(-w / 2, -48, w, 96, 48, f) + M(s, 0, z * .36, z, 900, c);
const note = (s, y = 1450, o = 1) => M(s, 540, y, 32, 700, GY, `opacity="${o}"`);
const LAND = [[-60, -40, 34, 22], [-30, -8, 20, 32], [-44, 40, 14, 24], [30, -46, 40, 20], [46, -12, 26, 18], [34, 26, 20, 26], [86, 44, 18, 11], [124, -34, 34, 22], [150, 6, 20, 30]];
const DF2 = `<defs><radialGradient id="sun" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd95a"/><stop offset=".75" stop-color="#ff9e1f"/><stop offset="1" stop-color="#e2600c"/></radialGradient>
<radialGradient id="cor"><stop offset=".55" stop-color="#ffb52e" stop-opacity=".85"/><stop offset=".72" stop-color="#ff8a12" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient>
<radialGradient id="red" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#ffb27a"/><stop offset=".35" stop-color="#f4622f"/><stop offset=".8" stop-color="#b8260f"/><stop offset="1" stop-color="#6d0f06"/></radialGradient>
<radialGradient id="redc"><stop offset=".72" stop-color="#ff4a1c" stop-opacity=".7"/><stop offset=".84" stop-color="#c42a0c" stop-opacity=".25"/><stop offset="1" stop-color="#800" stop-opacity="0"/></radialGradient>
<radialGradient id="sea" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#8fd8ff"/><stop offset=".45" stop-color="#2f86d0"/><stop offset="1" stop-color="#0c2f63"/></radialGradient>
<radialGradient id="shd" cx=".34" cy=".3" r=".8"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
<radialGradient id="glass" cx=".4" cy=".35" r=".7"><stop offset=".6" stop-color="#ffb52e" stop-opacity=".05"/><stop offset="1" stop-color="#ffb52e" stop-opacity=".38"/></radialGradient>
<clipPath id="ec"><circle r="100"/></clipPath>
<g id="me"><circle r="100" fill="url(#sea)"/><g clip-path="url(#ec)" fill="#58a848"><path d="M-80 -58Q-40 -84 -14 -56Q-22 -20 -46 -14Q-40 12 -20 30Q-22 70 -44 74Q-58 30 -66 4Q-92 -20 -80 -58Z"/><path d="M14 -66Q60 -88 92 -50Q88 -10 62 0Q60 50 38 60Q16 30 18 4Q0 -20 14 -66Z"/></g><circle r="100" fill="url(#shd)"/></g></defs>`;
const me = (x, y, r) => `<use href="#me" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(r / 100).toFixed(4)})"/>`;
const stars = (t, n = 90) => { let s = ''; for (let i = 0; i < n; i++) s += C((rnd(i + 300) * 1080).toFixed(1), (rnd(i + 400) * 1920).toFixed(1), 1 + rnd(i + 500) * 2.6, i % 5 ? W : GD, `opacity="${(.2 + .6 * Math.abs(Math.sin(t * 1.3 + i * 2))).toFixed(2)}"`); return s; };
const sky = (t, x = 540, y = 1000, r = 900) => R(0, 0, 1080, 1920, 0, BG) + E(x, y, r, r, 'url(#halo)', 'opacity=".7"') + stars(t);
// ---- matahari: korona, lidah api, permukaan bergerak ----
let uid = 0;
const flame = (r, t, amp, seed) => { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, h = Math.sin(a * 9 + t * 1.6 + seed) * .5 + Math.sin(a * 17 - t * 2.3 + seed) * .3 + Math.sin(a * 5 + t + seed) * .4, q = r * (1 + amp * (.5 + .5 * h)); d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } return d + 'Z'; };
const sun = (r, t, o = {}) => { const id = 'sn' + (++uid), red = o.red; let s = C(0, 0, r * (red ? 1.3 : 1.62), `url(#${red ? 'redc' : 'cor'})`, `opacity="${(.85 + .15 * Math.sin(t * 3)).toFixed(2)}"`) + D(flame(r, t, red ? .035 : .1, 1), red ? '#c9300f' : '#ff8a12', 'opacity=".8"') + D(flame(r, t * 1.3, red ? .02 : .055, 4), red ? '#f0521f' : '#ffc23d') + C(0, 0, r, `url(#${red ? 'red' : 'sun'})`) + `<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})">`;
  for (let i = 0; i < (red ? 26 : 22); i++) { const x = ((rnd(i + 20) * 2.6 + t * .05) % 2.6 - 1.3) * r, y = (rnd(i + 90) * 2 - 1) * r, q = r * (.08 + .16 * rnd(i + 130)); s += E(x.toFixed(1), y.toFixed(1), q * 1.5, q * .6, i % 2 ? (red ? '#ffb27a' : '#fff6c0') : (red ? '#8a1807' : '#f07a10'), `opacity="${(red ? .26 : .2)}"`); }
  if (!red) [[-.35, .3, .06], [.4, -.22, .045], [.1, .52, .035]].forEach(([x, y, q]) => s += E(x * r, y * r, q * r * 1.5, q * r, '#b04a08', 'opacity=".75"') + E(x * r, y * r, q * r * .8, q * r * .5, '#4f1a03', 'opacity=".8"'));
  return s + '</g>'; };
// A: neraca. Matahari lawan timbunan Bumi, seimbang ketika 333,000
const PILE = (() => { const o = []; [9, 8, 7, 6, 4, 2].forEach((n, r) => { for (let i = 0; i < n; i++) o.push([(i - (n - 1) / 2) * 38 + (rnd(r * 9 + i) - .5) * 6, -20 - r * 33]); }); return o; })();
function A(t) {
  const a = .25, e = w1(10), k = io(P(t, a, e - a)), hit = P(t, e, .5), num0 = t < .06 ? 1 : k, tl = (t < .06 ? 0 : -9 * (1 - k)) + Math.sin(t * 20) * 1.6 * (1 - hit) * (t > e ? 1 : 0) + Math.sin(t * 1.8) * .4, X = 540, Y = 770, arm = 285, ra = tl * Math.PI / 180;
  let s = DF2 + sky(t) + rays(540, 1000, t, .05) + g('', '');
  const lx = X - Math.cos(ra) * arm, ly = Y - Math.sin(ra) * arm, rx = X + Math.cos(ra) * arm, ry = Y + Math.sin(ra) * arm, pan = 430;
  s += D('M518 770H562L574 1372H506Z', 'url(#goldH)') + D('M360 1420Q370 1366 540 1360Q710 1366 720 1420Z', 'url(#goldH)') + R(345, 1410, 390, 20, 10, '#7a4c18');
  const hang = (x, y, c) => L(`M${x} ${y}L${x - 190} ${y + pan}M${x} ${y}L${x + 190} ${y + pan}`, '#b58a3a', 5) + c + D(`M${x - 212} ${y + pan}H${x + 212}Q${x + 170} ${y + pan + 66} ${x} ${y + pan + 68}Q${x - 170} ${y + pan + 66} ${x - 212} ${y + pan}Z`, 'url(#goldH)') + E(x, y + pan, 212, 14, '#ffe9ab');
  s += hang(lx, ly, g(at(lx, ly + pan - 142, 1), sun(142, t)));
  let pl = ''; PILE.forEach(([x, y], i) => { const b = a + (e - a) * i / PILE.length * .96, q = t < .06 ? 1 : P(t, b, .22); if (q > 0) pl += me(rx + x, ry + pan + y - (1 - inn(q)) * 260, 21); });
  s += hang(rx, ry, pl);
  s += g(at(X, Y, 1, tl), R(-arm - 20, -13, arm * 2 + 40, 26, 13, 'url(#goldH)') + [-1, 1].map(d => C(d * arm, 0, 17, '#ffe08a')).join('')) + C(X, Y, 34, 'url(#gold)', 'stroke="#7a4c18" stroke-width="6"');
  const N = t < .06 ? 333000 : Math.round(333 * k) * 1000;
  s += g(at(rx, 1330 + 0, 1 + .14 * Math.sin(Math.PI * P(t, e, .35))), chip(num(N), 300, 54, CR)) + g(at(lx, 1330), chip('MATAHARI', 330, 50));
  if (t > e) s += C(540, 1000, 80 + 320 * out(hit), 'none', `stroke="${GD}" stroke-width="${14 * (1 - hit)}"`);
  return s + T('BERAT MATAHARI', 540, 420, 136) + g(at(540, 520, 1 + .1 * Math.sin(Math.PI * P(t, w0(5), .4))), T('= 333,000 BUMI', 0, 50, 146, 'url(#gold)')) + note('Ilustrasi, bukan ikut skala', 1462);
}
// B: 109 Bumi sebaris merentas Matahari, ikut skala
function B(t) {
  const q = P(t, SCENES[1] + .05, .45), ar = P(t, w0(15) - .05, .4), a = w0(17) - .05, e = w0(20) + .1, k = P(t, a, e - a), n = Math.round(109 * k), Rr = 385, X = 540, Y = 1010, d = 2 * Rr / 109, ln = P(t, w0(19) - .1, .3);
  let s = DF2 + sky(t) + g(at(X, Y, mix(.6, 1, back(q, 1))), sun(Rr, t));
  if (ar > 0) s += R(X - Rr, Y - 14, 2 * Rr, 28, 14, '#1a0c03', `opacity="${.82 * ar}"`) + L(`M${X - Rr * out(ar)} ${Y - 62}H${X + Rr * out(ar)}M${X - Rr * out(ar) + 26} ${Y - 84}l-26 22l26 22M${X + Rr * out(ar) - 26} ${Y - 84}l26 22l-26 22`, K, 9);
  for (let i = 0; i < n; i++) s += me(X - Rr + d * (i + .5), Y, d * .5);
  if (k > 0) s += g(at(X, Y - 170, 1 + .15 * Math.sin(Math.PI * P(t, e, .35))), T(n, 0, 60, 210, K));
  if (ln > 0) s += L(`M${X} ${Y + 14}L${X} ${Y + 90}`, K, 10, `opacity="${ln}"`) + g(at(X, Y + 215, back(ln)), `<clipPath id="lz"><circle r="128"/></clipPath>` + C(0, 0, 138, 'url(#gold)', 'stroke="#1a0c03" stroke-width="6"') + C(0, 0, 128, '#0a0d14') + `<g clip-path="url(#lz)">${[-2, -1, 0, 1, 2].map(i => me(i * 84 + Math.sin(t * 2) * 6, 0, 42)).join('')}</g>`);
  s += t < w0(15) - .08 ? stamp(t, w0(12), T('ITU BARU', 540, 420, 136), 380) + stamp(t, w0(14) - .05, T('JISIM', 540, 575, 160, 'url(#gold)'), 520) : stamp(t, w0(15) - .08, T('LEBARNYA PULA', 540, 420, 136), 380) + stamp(t, w0(17) - .05, T('109 BUMI SEBARIS!', 540, 560, 128, 'url(#gold)'), 520);
  return s + note('Ikut skala sebenar', 1462, P(t, a, .3));
}
// C: Matahari kosong diisi Bumi
const FILL = (() => { const o = [], r = 27, Rr = 345; for (let j = 0; ; j++) { const y = Rr - r - 4 - j * r * 1.75; if (y < -Rr + r) break; const w = Math.sqrt((Rr - r) ** 2 - y * y), n = Math.floor((w * 2) / (2 * r)) + 1; for (let i = 0; i < n; i++) o.push([(i - (n - 1) / 2) * 2 * r + (rnd(j * 31 + i) - .5) * 5, y, rnd(j * 17 + i * 3)]); } return o; })();
function CC(t) {
  const h = w0(23) - .1, q = io(P(t, h, .4)), a = w0(25), e = w0(30) + .1, X = 540, Y = 1035, Rr = 350, full = P(t, e, .4);
  let s = DF2 + sky(t, 540, 1035); if (q < 1) s += g(at(X, Y), sun(Rr, t), 1 - q);
  if (q > 0) { let f = ''; FILL.forEach(([x, y, z], i) => { const b = a + (e - a) * (i / FILL.length) * .97 - .12, u = P(t, b, .26); if (u > 0) f += me(x * (.22 + .78 * inn(u)), mix(-Rr - 62, y, inn(u)), 27 * cl(u * 5)); });
    s += g(at(X, Y), C(0, 0, Rr * 1.5, 'url(#cor)', 'opacity=".3"') + C(0, 0, Rr, '#0a0703') + f + C(0, 0, Rr, 'url(#glass)') + `<path d="M${-Math.sin(.32) * Rr} ${-Math.cos(.32) * Rr}A${Rr} ${Rr} 0 1 0 ${Math.sin(.32) * Rr} ${-Math.cos(.32) * Rr}" fill="none" stroke="url(#gold)" stroke-width="16" stroke-linecap="round"/>` + L(`M${-Rr * .72} ${-Rr * .42}Q${-Rr * .5} ${-Rr * .74} ${-Rr * .34} ${-Rr * .78}`, W, 14, 'opacity=".45"'), q); }
  if (t > a) { const v = 1.3 * P(t, a, e - a); s += g(at(X, Y + 20, (1 + .16 * Math.sin(Math.PI * full)) * back(P(t, a, .3))), R(-265, -100, 530, 200, 40, '#050608', `stroke="${GD}" stroke-width="7" opacity=".93"`) + T(v.toFixed(1) + ' JUTA', 0, 52, 144, 'url(#gold)')); }
  s += t < w0(24) - .05 ? stamp(t, w0(21), T('KALAU MATAHARI', 540, 420, 136), 380) + stamp(t, h, T('KOSONG?', 540, 570, 150, 'url(#gold)'), 520) : stamp(t, w0(24) - .05, T('BOLEH DIISI', 540, 420, 136), 380) + stamp(t, w0(27) - .05, T('1.3 JUTA BUMI!', 540, 565, 144, 'url(#gold)'), 520);
  return s + note('Ikut isi padu. Bilangan dalam gambar ialah ilustrasi', 1462, P(t, a, .3));
}
// D: semua planet lawan Matahari, gelang 99.8%
const PL = [['#b0a79a', 16], ['#e8c27a', 25], ['E', 26], ['#d2603a', 20], ['J', 74], ['S', 60], ['#9fe0e6', 38], ['#4a78e0', 37]];
const planet = ([c, r], i) => c == 'E' ? me(0, 0, r) : (c == 'S' ? E(0, 0, r * 1.75, r * .42, 'none', 'stroke="#d8bd82" stroke-width="9" transform="rotate(-14)"') : '') + C(0, 0, r, c == 'J' ? '#d9a877' : c == 'S' ? '#ecd49a' : c) + (c == 'J' ? `<clipPath id="jc"><circle r="${r}"/></clipPath><g clip-path="url(#jc)">${[-44, -14, 18, 46].map((y, n) => R(-r, y, r * 2, 13, 0, n % 2 ? '#f3dcb8' : '#a8693e')).join('')}${E(26, 28, 15, 9, '#c2452a')}</g>` : c == 'S' ? L(`M${-r * 1.7} ${r * .42}A${r * 1.75} ${r * .42} -14 0 0 ${r * 1.7} ${-r * .42}`, '#f5e3b4', 9) : '') + C(0, 0, r, 'url(#shd)');
function DD(t) {
  const mx = w0(34) - .05, lose = w0(36) - .05, m = w0(37) - .1, k = io(P(t, mx, .5)), u = io(P(t, m, .4)), X = 540;
  let s = DF2 + sky(t), xs = [92, 158, 236, 310, 432, 632, 812, 930];
  if (u < 1) { let c = ''; PL.forEach((p, i) => { const b = SCENES[3] + .1 + i * .05, bx = mix(xs[i], 300, k), by = mix(860 + Math.sin(t * 2 + i) * 8, 1010, k); c += g(at(bx, by, back(P(t, b, .35)) * mix(1, .5, k)), planet(p, i)); });
    if (k > .75) c += g(at(300, 1010, back(P(t, mx + .4, .3))), C(0, 0, 62, '#c99a6a') + [-30, -6, 20].map((y, i) => L(`M${-Math.sqrt(3600 - y * y)} ${y}Q0 ${y + 14} ${Math.sqrt(3600 - y * y)} ${y}`, ['#4a78e0', '#f3dcb8', '#9fe0e6'][i], 11)).join('') + C(0, 0, 62, 'url(#shd)'));
    const sx = mix(1500, 850, out(P(t, mx + .15, .5))); c += g(at(sx, 1010), sun(265, t));
    if (t > lose) c += g(at(300 + shake(t, lose, 10), 1180, back(P(t, lose, .25)), -5), chip('KALAH', 290, 66, RED, W));
    s += g(`translate(${-u * 1100} 0)`, c); }
  if (u > 0) { const kk = out(P(t, w0(39) - .1, w1(43) - w0(39) + .1)), rr = 300, v = 99.8 * kk, an = Math.min(.9979, .998 * kk) * 2 * Math.PI, ex = Math.sin(an) * rr, ey = -Math.cos(an) * rr, sm = P(t, w0(44) - .1, .3);
    s += g(at(540 + (1 - u) * 1100, 1030), sun(205, t) + C(0, 0, rr, 'none', 'stroke="#2f3b52" stroke-width="54"') + (kk > .002 ? `<path d="M0 ${-rr}A${rr} ${rr} 0 ${an > Math.PI ? 1 : 0} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}" fill="none" stroke="url(#gold)" stroke-width="54"/>` : '') + g(at(0, 0, 1 + .12 * Math.sin(Math.PI * P(t, w1(43), .35))), T(v.toFixed(1) + '%', 0, 52, 150, K, 'stroke="#ffe08a" stroke-width="10" paint-order="stroke"')))
      + (sm > 0 ? g('', L('M538 700L600 668H640', '#9fc4ff', 6) + M('0.2% yang lain', 800, 680, 42, 800, '#9fc4ff'), sm) : ''); }
  s += t < m ? stamp(t, w0(32), T('SEMUA PLANET', 540, 420, 136), 380) + (t < lose ? stamp(t, mx, T('DICAMPUR', 540, 565, 140, 'url(#gold)'), 520) : stamp(t, lose, T('PUN KALAH!', 540, 565, 144, 'url(#gold)'), 520)) : stamp(t, m, T('MATAHARI PEGANG', 540, 420, 128), 380) + stamp(t, w0(39) - .05, T('LEBIH 99% JISIM', 540, 560, 136, 'url(#gold)'), 520);
  return s + note(t < m ? 'Ilustrasi, bukan ikut skala' : 'Jisim sistem suria', 1462);
}
// E: Betelgeuse, kamera undur ikut skala 1:700
function EE(t) {
  const a = w0(49) - .25, e = w0(52), k = io(P(t, a, e - a)), z = 200 * (.543 / 200) ** k, bx = 700 * z, sx = mix(440, 108, io(P(t, a, .8))), gap = mix(900, 56, out(P(t, a, .7))), cx = sx + z + gap + bx, Y = 1010, big = bx > 3000, m = w0(52) - .05, sh = shake(t, w0(51), 12);
  let s = DF2 + sky(t, 600, 1000);
  s += g(`translate(${sh} 0)`, (big ? C(cx, Y, bx * 1.0 + 26, '#c9300f', 'opacity=".5"') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => C(cx, Y, bx - i * i * 9, `rgb(${120 + i * 14},${18 + i * 9},${8 + i * 4})`)).join('') : g(at(cx, Y), sun(bx, t, { red: 1 }))) + (z > 3 ? g(at(sx, Y), sun(z, t)) : C(sx, Y, Math.max(2.2, z * 1.6), '#ffe9a0')));
  const lb = P(t, w0(52) - .1, .3); if (z > 60) s += pop(t, SCENES[4] + .3, sx, Y + 300, chip('MATAHARI', 330, 50), 0, 1);
  if (lb > 0) s += C(sx, Y, 26 + 5 * Math.sin(t * 6), 'none', `stroke="${GD}" stroke-width="6" opacity="${lb}"`) + L(`M${sx} ${Y + 34}V${Y + 300}`, GD, 6, `opacity="${lb}"`) + g(at(172, Y + 348, .74 * back(lb)), chip('MATAHARI', 330, 50));
  if (k > .97) s += pop(t, e - .02, cx, Y + 170, chip('BETELGEUSE', 390, 52, CR));
  if (t > w0(54) - .05) s += g(at(cx, Y - 40, back(P(t, w0(54) - .05, .3))), T('±700×', 0, 70, 230, W, 'stroke="#5a0d04" stroke-width="14" paint-order="stroke"'));
  s += t < m ? stamp(t, w0(47), T('TAPI BETELGEUSE', 540, 420, 128, W, 'stroke="#1a0503" stroke-width="12" paint-order="stroke"'), 380) + stamp(t, w0(50) - .05, T('LAGI GERGASI!', 540, 565, 144, 'url(#gold)', 'stroke="#1a0503" stroke-width="12" paint-order="stroke"'), 520) : stamp(t, m, T('LEBARNYA KIRA-KIRA', 540, 420, 118), 380) + stamp(t, w0(54) - .05, T('700 MATAHARI!', 540, 565, 146, 'url(#gold)'), 520);
  return s + note('Ikut skala sebenar', 1462, P(t, e, .3));
}
// F: logo dan CTA
function F(t, a) {
  const k = P(t, a + .15, .8), c = w0(62), tap = Math.sin(Math.PI * P(t, w0(63), .3));
  return DF2 + R(0, 0, 1080, 1920, 0, BG) + E(540, 760, 950, 950, 'url(#halo)', 'opacity=".5"') + rays(540, 640, t, .07) + dust(t)
    + g(at(540, 790, .96 + .04 * out(k) + .012 * Math.sin(t * 3)), logo(0, 0, 1040, k, t))
    + (t > c ? pop(t, c, 540, 1400, g(`scale(${1 - .06 * tap})`, R(-400, -70, 800, 140, 70, 'url(#gold)') + M('IKUTI 1000 FAKTA', 0, 24, 68, 900, K))) : '');
}
play([A, B, CC, DD, EE, F]);
