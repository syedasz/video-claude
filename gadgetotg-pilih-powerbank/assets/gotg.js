// Aset GadgetOnTheGoMY: tajuk condong, logo, maskot Gogo (powerbank) dan gadget generik tanpa jenama
const _cx = document.createElement('canvas').getContext('2d');
const wid = (s, z, w = 900) => { _cx.font = `${w} ${z}px Fig`; return _cx.measureText(s).width - z * .02 * s.length; };
const fit = (s, z, m = 930) => Math.min(z, z * m / wid(s, z));
// tajuk huruf besar condong seperti poster; mengecil sendiri jika melebihi lebar m
const IT = (s, x, y, z, f, m) => `<g transform="translate(${x} ${y}) skewX(-9)">${T(s, 0, 0, fit(s, z, m), 900, f)}</g>`;
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .16); return i > 0 && o < 1 ? g(`translate(${((1 - out(i)) * -160 + io(o) * 120).toFixed(1)} 0)`, IT(s, 540, y, z, f), i * (1 - o)) : ''; }).join('');
const chip = (t, a, n, f, c) => pop(t, a, 540, 232, C(0, 0, 66, f) + T(n, -2, 33, 94, 900, c));
const bolt = (s, f) => `<g transform="scale(${s})">${D('M8 -50H-22L-34 6H-10L-22 52L36 -14H10L24 -50Z', f, `stroke="${f}" stroke-width="5" stroke-linejoin="round"`)}</g>`;
const arc = (r, c, w, o = 1) => `<path d="M${-r * .707} ${-r * .707}A${r} ${r} 0 0 1 ${r * .707} ${-r * .707}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
// ikon WiFi, n = bilangan lengkung menyala (0-3), titik di 0,0
const wifi = (c, n = 3, dim = .2) => C(0, 0, 15, c, `opacity="${n > 0 ? 1 : dim}"`) + [46, 82, 118].map((r, i) => arc(r, c, 20, n > i ? 1 : dim)).join('');
// logo profil dilukis semula: a mula, tx huruf, bt kilat, wv gelombang
const logo = (t, a, tx = a + .35, bt = a + .6, wv = a + .75) => { const r = (q, c, w, d) => L(`M${-q} 0A${q} ${q} 0 0 1 ${q} 0`, c, w, io(P(t, a + d, .6))) + L(`M${q} 0A${q} ${q} 0 0 1 ${-q} 0`, c, w, io(P(t, a + d, .6))), s = 'GadgetOnTheGo', z = fit(s, 120, 625);
  return g(at(0, 0, back(P(t, a - .15, .45), 1.1)), C(0, 0, 412, '#e7eef2') + C(0, 0, 366, W) + r(287, LB, 38, 0) + r(188, LN, 36, .15) + R(-345, -54, 690, 108, 0, W)) +
    up(t, tx, T(s, 0, z * .34, z, 700, '#2f3c46'), 34) + pop(t, bt, 0, -106, bolt(.86, LB)) + pop(t, wv, 0, 66, [22, 40, 58].map((q, i) => `<path d="M${-q * .8} ${i * 12}Q0 ${i * 12 + q * .5} ${q * .8} ${i * 12}" fill="none" stroke="${LB}" stroke-width="8" stroke-linecap="round" opacity="${i == 1 ? .6 : 1}"/>`).join('')); };
// maskot Gogo. la, ra = hujung tangan; run = 0..1 berlari; lvl = lampu 0..4
const gogo = (t, x, y, s, { look = 0, dy = 0, la = [-190, 90], ra = [190, 90], run = 0, hop = 0, lvl = 4, sad = 0 } = {}) => {
  const ph = t * 13, b = run ? Math.abs(Math.sin(ph)) * 16 : Math.sin(t * 5) * 4, bl = (t % 2.6) > 2.48 ? .12 : 1;
  const arm = (q, h) => L(`M${q * 118} 40Q${(q * 118 + h[0]) / 2 + q * 30} ${(40 + h[1]) / 2 + 40} ${h[0]} ${h[1]}`, '#1557b0', 30) + C(h[0], h[1], 27, W) + C(h[0], h[1], 27, 'none', 'stroke="#1557b0" stroke-width="8"');
  const leg = q => { const w = Math.sin(ph + (q > 0 ? 0 : Math.PI)), fx = q * 52 * (1 - run * .6) + run * w * 92, fy = 288 - run * Math.max(0, Math.cos(ph + (q > 0 ? 0 : Math.PI))) * 66 + b; return L(`M${q * 52} 185Q${q * 52 + run * 44} 240 ${fx} ${fy}`, '#8fc4ff', 32) + g(at(fx + 14, fy + 12, 1, run * w * -22), R(-46, -20, 88, 42, 21, Y)); };
  return g(at(x, y - hop, s, run * 7), (run ? '' : '') + leg(-1) + leg(1) + `<g transform="translate(0 ${-b.toFixed(1)})">` + arm(-1, la) +
    R(-76, -236, 48, 26, 8, '#0f3f86') + R(-14, -236, 40, 26, 8, '#0f3f86') + R(-134, -218, 268, 422, 52, '#1557b0') + R(-134, -218, 246, 422, 52, '#2f97ff') + R(-98, -178, 180, 146, 34, N) +
    [-1, 1].map(q => `<g transform="translate(${-8 + q * 36 + look * 12} ${-108 + dy * 10}) scale(1 ${sad ? .7 : bl})">${R(-13, -24, 26, 48, 13, CY)}</g>`).join('') + L(sad ? `M${-22 + look * 12} -58Q${-8 + look * 12} -72 ${6 + look * 12} -58` : `M${-24 + look * 12} -66Q${-8 + look * 12} -50 ${8 + look * 12} -66`, CY, 8) +
    g(at(-10, 62, 1.15), bolt(1, Y)) + [0, 1, 2, 3].map(i => C(-64 + i * 36, 162, 10, i < lvl ? '#7dffb0' : '#0f3f86')).join('') + arm(1, ra) + '</g>'); };
// gadget generik, lebih kurang 200x200 berpusat 0,0
const gP = R(-62, -100, 124, 200, 26, '#1a2234') + R(-62, -100, 112, 200, 26, '#2d3850') + R(-42, -78, 72, 46, 12, N) + T('100', -6, -44, 34, 800, CY) + g(at(-6, 34, .7), bolt(1, Y));
const gE = R(-88, -14, 176, 112, 46, '#2d3850') + D('M-88 -22C-88 -84 -62 -96 0 -96S88 -84 88 -22Z', '#1a2234') + C(-36, -18, 27, W) + C(36, -18, 27, W) + R(-46, -14, 20, 48, 10, GR) + R(26, -14, 20, 48, 10, GR) + C(0, 62, 8, '#4dff9a');
const gC = R(-34, -112, 14, 40, 4, '#9aa7bd') + R(20, -112, 14, 40, 4, '#9aa7bd') + R(-78, -78, 156, 176, 34, W, `stroke="${GR}" stroke-width="7"`) + R(-44, -44, 88, 30, 14, N) + R(-44, 2, 88, 30, 14, N) + R(-44, 48, 88, 30, 8, LB);
const gK = `<path d="M-70 78C-120 10 -60 -70 0 -30S70 60 0 62S-60 0 6 -40S96 -40 84 -78" fill="none" stroke="#1a2234" stroke-width="20" stroke-linecap="round"/>` + g(at(-76, 88, 1, 38), R(-18, -6, 36, 40, 9, '#2d3850') + R(-11, 34, 22, 20, 5, '#9aa7bd')) + g(at(86, -84, 1, 200), R(-18, -6, 36, 40, 9, '#2d3850') + R(-11, 34, 22, 20, 5, '#9aa7bd'));
// modem poket: n = bar WiFi, 300x500
const gM = (t, n = 3) => R(-150, -250, 306, 506, 66, '#0c111d') + R(-150, -250, 290, 500, 66, '#2d3850') + R(-104, -196, 198, 262, 34, N) + g(at(-5, -14, .72), wifi(CY, n)) + [0, 1, 2, 3].map(i => R(-72 + i * 36, 40 - i * 0 - (10 + i * 9) + 8, 22, 10 + i * 9, 5, i <= n ? W : '#ffffff33')).join('') + C(-5, 150, 38, '#1a2234', 'stroke="#46546f" stroke-width="7"') + C(-60, 218, 8, (t * 3 | 0) % 2 ? '#4dff9a' : '#1d8a55') + C(-32, 218, 8, CY);
const gMs = t => g('scale(.4)', gM(t));
const suit = R(-46, -150, 92, 70, 20, 'none', 'stroke="#7a4b00" stroke-width="18"') + R(-110, -96, 220, 226, 34, Y) + R(-62, -96, 18, 226, 0, '#d99a00') + R(44, -96, 18, 226, 0, '#d99a00') + C(-66, 142, 17, K) + C(66, 142, 17, K);
const plane = f => D('M-60 14L-84 -26H-64L-40 -4H-6L-34 -58H-10L34 -4H64Q86 0 86 10Q86 20 64 22H-46Q-58 22 -60 14Z', f);
const heart = (s, f) => `<g transform="scale(${s})">${D('M0 34C-60 -6 -34 -46 0 -18C34 -46 60 -6 0 34Z', f)}</g>`;
