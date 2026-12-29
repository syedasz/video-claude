// 1000 Fakta: Semut angkat beban sehingga 50 kali berat badannya (30s)
const shake = (t, a, z = 16, d = .4) => t < a || t > a + d ? 0 : Math.sin((t - a) * 75) * z * (1 - (t - a) / d);
const chip = (s, w, z = 54, f = 'url(#gold)', c = K) => R(-w / 2, -48, w, 96, 48, f) + M(s, 0, z * .36, z, 900, c);
// A: hook. Batu makin besar, kiraan 1x ke 50x
function A(t) {
  const n = t < .12 ? 50 : Math.min(50, 1 + 49 * io(P(t, .12, w1(6) - .12))), k = t < .12 ? 1 : mix(.45, 1, io(P(t, .12, w1(6) - .12))), hit = w1(6), st = P(t, hit, .1), sx = Math.sin(t * 38) * 2.5 * (1 + st), z = 1.1 + .05 * out(P(t, hit, .5)), b = 26 * k;
  let s = bg(t, 540, 900, 950) + rays(540, 900, t, .05 + .06 * st) + ground(1400, -t * 60);
  s += T('SEMUT BOLEH ANGKAT', 540, 420, 112) + g(at(540, 520, 1 + .12 * Math.sin(Math.PI * P(t, hit, .35))), T('50× BERAT BADANNYA', 0, 40, 120, 'url(#gold)'));
  const X = 470 + shake(t, hit, 12), Y = 1400 - 150 * z;
  s += E(500, 1408, 360, 26, '#000', 'opacity=".45"') + g(at(X, Y, z), ant(t, { head: -58, sq: b, lift: 1, ph: t * 7 }));
  s += g(at(X + 165 + sx, Y - 225 * z + b * z - 195 * k + 30, .88 * k, Math.sin(t * 7) * 2), rock(T(Math.round(n) + '×', 0, 78, 210, W, 'stroke="#2a241d" stroke-width="14" paint-order="stroke"')));
  for (let i = 0; i < 12; i++) { const q = P(t, hit, .7), a = i / 12 * Math.PI * 2; if (q > 0 && q < 1) s += C(635 + Math.cos(a) * (270 + 200 * out(q)), 850 + Math.sin(a) * (220 + 150 * out(q)), 14 * (1 - q), GD); }
  return s;
}
// B: manusia 70 kg = 3.5 tan, lebih dua buah kereta
function B(t) {
  const w = w0(17), c = w0(21), up = io(P(t, w - .1, .3)), k2 = w0(22), k3 = w0(24) - .1, st = P(t, w + .25, .1), dn = 10 * Math.sin(Math.PI * P(t, k2, .3)) + 10 * Math.sin(Math.PI * P(t, k3, .3));
  let s = bg(t, 540, 1000, 900) + rays(540, 900, t, .05) + ground(1390, 0, false);
  s += stamp(t, w0(10), T('KALAU MANUSIA 70 KG', 540, 420, 108), 390);
  if (t > w0(16)) s += pop(t, w0(16), 540, 520, T(num(mix(70, 3500, io(P(t, w0(16), w1(20) - w0(16))))) + ' KG', 0, 60, 158, 'url(#gold)'));
  const Y = 1390 + dn * .4, sh = shake(t, w + .25, 8) + shake(t, k2 + .15, 14) + shake(t, k3 + .15, 18);
  s += E(540, 1396, 180, 20, '#000', 'opacity=".5"') + g(at(540 + sh * .4, Y, .84), man(t, up, st, st > 0));
  const hy = Y - 600 * .84 + 10, off = P(t, k2 - .2, .25);
  if (t > w - .15 && off < 1) s += g(at(540 + off * 1000, mix(-300, hy, out(P(t, w - .15, .4))), 1, off * 40), R(-60, -196, 120, 60, 30, 'none', `stroke="${GY}" stroke-width="24"`) + D('M-170 0L-120 -160H120L170 0Z', 'url(#rock)', 'stroke="#2a241d" stroke-width="7" stroke-linejoin="round"') + T('3.5 TAN', 0, -46, 86, K));
  if (t > k2 - .2) s += g(at(540 + sh, mix(-200, hy - 70, inn(P(t, k2 - .2, .32))), .84), car('#d43d2c', '#9f2417'));
  if (t > k3 - .1) s += g(at(540 - sh, mix(-250, hy - 221, inn(P(t, k3 - .1, .28))), .83, -2), car('#e9e4d8', '#b5ad9b'));
  if (t < w0(16)) s += pop(t, w0(12), 540, 840, chip('70 KG', 270, 62));
  return s;
}
// C: rahsia. Kanta pembesar, kemudian nisbah kekuatan kepada berat
const ele = () => E(0, -70, 100, 66, '#8f929b') + E(-90, -96, 46, 44, '#9da0a9') + L('M-122 -90Q-150 -60 -140 -14', '#9da0a9', 24) + E(-66, -100, 27, 36, '#7a7d87') + C(-104, -106, 5, K) + [-62, -22, 32, 70].map((x, i) => R(x - 16, -40, 32, 60, 8, i % 2 ? '#7a7d87' : '#8f929b')).join('') + L('M96 -90Q118 -70 110 -40', '#7a7d87', 7);
function CC(t) {
  const m = w0(29) - .12, q = P(t, m, .3); let s = bg(t, 540, 950, 900);
  if (q < 1) { const z = out(P(t, w0(26) - .1, .5)), a = P(t, w0(25) - .2, .4); let c = ground(1240) + g(at(560, 1240 - 150 * .16, .16), ant(t, { ph: t * 10 }));
    c += stamp(t, w0(25) - .05, T('RAHSIANYA?', 540, 455, 160, 'url(#gold)'), 390) + stamp(t, w0(28) - .02, T('BADAN YANG KECIL', 540, 585, 116), 540);
    const mx = mix(1300, 560, out(P(t, w0(25), .7))), my = mix(700, 1010, out(P(t, w0(25), .7))), r = 285;
    c += L(`M${mx + 205} ${my + 205}L${mx + 390} ${my + 390}`, '#7a4c18', 62) + L(`M${mx + 205} ${my + 205}L${mx + 240} ${my + 240}`, 'url(#gold)', 70) + `<clipPath id="mg"><circle cx="${mx}" cy="${my}" r="${r}"/></clipPath>` + C(mx, my, r, '#1c1408') + `<g clip-path="url(#mg)">${E(mx, my, 330, 330, 'url(#halo)')}${R(mx - 300, my + 150, 600, 200, 0, 'url(#soil)')}${g(at(mx + 15, my + 150 - 150 * mix(.5, .84, z), mix(.5, .84, z)), ant(t, { ph: t * 10 }))}</g>` + C(mx, my, r, 'none', 'stroke="url(#gold)" stroke-width="30"') + L(`M${mx - 200} ${my - 90}Q${mx - 160} ${my - 180} ${mx - 70} ${my - 212}`, W, 14, 'opacity=".5"');
    s += g(`translate(0 ${-q * 80})`, c, 1 - q); }
  if (q > 0) { const y = 1390; let c = T('MAKIN KECIL BADAN', 540, 420, 118) + stamp(t, w0(32), T('MAKIN KUAT OTOTNYA*', 540, 560, 118, 'url(#gold)'), 520);
    [[200, 90, 0], [540, 190, .22], [880, 520, w0(33) - m - .15]].forEach(([x, h, d], i) => { const k = back(P(t, m + .1 + d, i == 2 ? .7 : .4), 1.1), H = h * k, f = i == 2 ? 'url(#gold)' : '#4b4a4d'; c += R(x - 115, y - H, 230, H, 16, f) + R(x - 115, y - H, 230, Math.min(14, H), 7, '#ffffff66');
      const ic = i == 0 ? g(at(8, -22, 1.02), ele()) : i == 1 ? g(at(0, 0, .36), man(t, i == 1 ? 0 : 0)) : g(at(26, -58 - 6 * Math.abs(Math.sin(t * 8)) * P(t, w0(33), .1), .4), ant(t, { head: -20 }));
      c += g(at(x, y - H, back(P(t, m + d, .35))), ic) + M(['Gajah', 'Manusia', 'Semut'][i], x, y + 52, 42, 800, i == 2 ? GD : CR); });
    c += R(60, y, 960, 6, 3, GD2) + g('', M('*berbanding berat badan. Ilustrasi, bukan ikut skala.', 540, 640, 32, 600, '#cfc8b8'), P(t, w0(35) - .1, .25));
    s += g(`translate(0 ${(1 - out(q)) * 80})`, c, q); }
  return s;
}
// D: sendi leher, kemudian ujian makmal (emparan)
function DD(t) {
  const m = w0(41) - .1, q = io(P(t, m, .35)); let s = bg(t, 540, 960, 900);
  if (q < 1) { const z = mix(1.5, 3.1, io(P(t, w0(37) - .2, .7))), k = P(t, w0(39) - .1, .3), nx = 540, ny = 985; let c = g(at(nx - 86 * z, ny + 8 * z, z), ant(t, { head: Math.sin(t * 4) * 5, ph: 1.2 }));
    c += [0, .5].map(d => { const u = (t * 1.2 + d) % 1; return C(nx, ny, 80 + u * 130, 'none', `stroke="${GD}" stroke-width="10" opacity="${((1 - u) * P(t, w0(37) + .2, .2)).toFixed(2)}"`); }).join('') + C(nx, ny, 84 * back(P(t, w0(37) + .15, .4)), 'none', 'stroke="#fff" stroke-width="9"');
    c += R(0, 300, 1080, 330, 0, BG, 'opacity=".55"') + stamp(t, w0(37), T('SENDI LEHER', 540, 455, 160, 'url(#gold)'), 390) + stamp(t, w0(39), T('LUAR BIASA', 540, 580, 120), 540);
    s += g(at(540, 960, 1 + q * .5) + ' translate(-540 -960)', c, 1 - q); }
  if (q > 0) { const sp = P(t, m, 3.2), an = 1500 * sp ** 2, e = w1(48), n = 3000 * io(P(t, w0(44) - .1, e - w0(44) + .1)), on = P(t, e, .1), X = 540 + shake(t, e, 12) + Math.sin(t * 60) * 2.5 * sp, Y = 1010; let r = '';
    for (let i = 0; i < 6; i++) r += g(`rotate(${i * 60})`, L('M0 -150V-330', '#6d6a66', 16) + g(at(0, -285, .3, -90), ant(0, {})));
    let c = C(X, Y, 385, '#17130d', `stroke="url(#gold)" stroke-width="20"`) + C(X, Y, 340, 'none', 'stroke="#3a2f1c" stroke-width="4" stroke-dasharray="16 22"');
    for (let j = 4; j >= 0; j--) c += g(at(X, Y, 1, an - j * sp * 8), r, j ? .1 * sp : 1);
    c += C(X, Y, 172, '#050608', `stroke="${GD}" stroke-width="10"`) + g(at(X, Y, 1 + .14 * Math.sin(Math.PI * P(t, e, .35))), M('LEBIH', 0, -72, 44, 900, CR, `opacity="${on}"`) + T(num(n) + '×', 0, 46, 104, 'url(#gold)') + M('berat badan', 0, 104, 36, 700, CR));
    c += C(X, Y, 410 + 50 * out(P(t, e, .5)), 'none', `stroke="${GD}" stroke-width="${12 * (1 - P(t, e, .5))}"`);
    c += stamp(t, w0(42) - .1, T('UJIAN MAKMAL', 540, 420, 140), 380) + stamp(t, w0(45), T('LEHERNYA TAHAN', 540, 555, 110, 'url(#gold)'), 520) + M('Nguyen dkk., Journal of Biomechanics, 2014', 540, 1455, 31, 600, '#cfc8b8');
    s += g(at(540, 960, mix(.7, 1, q)) + ' translate(-540 -960)', c, q); }
  return s;
}
// E: semut sebesar manusia, kekuatan hilang
function EE(t) {
  const g1 = io(P(t, w0(54), w1(56) - w0(54))), f = P(t, w0(57) + .05, .55), h = w0(58) + .1, fall = inn(P(t, h - .15, .28)), Y = 1390, z = mix(.12, 1.42, g1), sh = shake(t, h + .12, 26, .5), sq = 26 * g1 + 10 * io(f) + 34 * fall;
  let s = bg(t, 600, 950, 900), c = '';
  for (let i = 0; i < 9; i++) { const x = i * 130 - 30, H = 260 + rnd(i + 5) * 330; c += R(x, Y - H, 112, H + 10, 4, '#15120d'); for (let j = 0; j < 12; j++) if (rnd(i * 13 + j) > .45) c += R(x + 18 + (j % 3) * 30, Y - H + 28 + (j / 3 | 0) * 52, 16, 24, 3, '#6b4d17'); }
  c += ground(Y, 0, false) + g(at(170, Y, .9), man(t, 0, 0, 0));
  const X = 660, aY = Y - 150 * z; c += E(X, Y + 6, 330 * z, 24, '#000', 'opacity=".5"');
  c += g(at(X + Math.sin(t * 45) * 5 * f * (1 - fall), aY, z), ant(t, { head: mix(-50, 28, fall), sq, lift: g1 > .5 ? 1 - fall : 0, sad: f > .3 ? 1 : 0 }));
  const rk = P(t, w0(56), .3); if (rk > 0) { const y0 = mix(-200, aY - 235 * z + sq * z * .8 - 110, out(rk)); c += g(at(mix(X + 175, 560, fall), mix(y0, Y - 300, fall), .56, -fall * 24 + Math.sin(t * 40) * 1.5 * f), rock(fall > .9 ? L('M-40 -240L10 -120L-50 -20L30 90L-10 232', '#1a1510', 14) : '')); }
  if (t > h + .1) for (let i = 0; i < 14; i++) { const q = P(t, h + .1, .7), a = Math.PI + i / 13 * Math.PI; c += E(600 + Math.cos(a) * 480 * out(q), Y + Math.sin(a) * 130 * out(q), 46 * (1 - q * .4), 34 * (1 - q * .4), '#8a6a3a', `opacity="${(.5 * (1 - q)).toFixed(2)}"`); }
  s += g(`translate(${sh} ${sh * .5})`, c);
  s += stamp(t, w0(54) - .1, T('SEMUT SEBESAR MANUSIA?', 540, 420, 95), 380) + stamp(t, h, T('KEKUATAN HILANG!', 540, 560, 132, RED), 520);
  return s;
}
// F: logo dan CTA
function F(t, a) {
  const k = P(t, a + .15, .8), c = w0(65), p = P(t, c, .08), tap = Math.sin(Math.PI * P(t, w0(66), .3));
  return R(0, 0, 1080, 1920, 0, BG) + E(540, 760, 950, 950, 'url(#halo)', 'opacity=".5"') + rays(540, 640, t, .07) + dust(t) + C(540, 790, 540, BG, 'opacity=".0"')
    + g(at(540, 790, .96 + .04 * out(k) + .012 * Math.sin(t * 3)), logo(0, 0, 1040, k, t))
    + (p ? pop(t, c, 540, 1400, g(`scale(${1 - .06 * tap})`, R(-400, -70, 800, 140, 70, 'url(#gold)') + M('IKUTI 1000 FAKTA', 0, 24, 68, 900, K))) : '')
    + g(at(540, 1400), C(0, 0, 430, 'none', `stroke="${GD}" stroke-width="0"`));
}
play([A, B, CC, DD, EE, F]);
