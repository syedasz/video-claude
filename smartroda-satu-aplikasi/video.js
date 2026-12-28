// SmartRoda: Satu Aplikasi. Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 36.5;
// Permulaan babak
const S = { b: 3.5, c: 7.9, d: 11.1, e: 18.2, f: 29.5 };
// Masa sebutan dalam video (VO). Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { roadtax: .28, servis: 1.94, jenama: 3.97, semua: 5.12, satu: 6.6, motor: 8.41, keluarga: 9.34,
  rekod: 11.58, pantau: 12.92, ingat: 14.35, percuma: 16.09, satuK: 16.8,
  plus: 18.67, tiga: 19.54, rm29: 20.54, family: 22.38, lapan: 23.21, rm59: 24.4, sekali: 26.4, founder: 28.1,
  urus: 30.08, mula: 32.19, url: 33.13 };
const RED = '#e30613', RD = '#a3000c', NAVY = '#17232e', N2 = '#22323f', SKY = '#dff0fb', GRN = '#1f8a3b', GOLD = '#c18a12', UNG = '#5a2fc2', Y = '#ffc928', BLUE = '#1f6fe0';

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const g = (tf, c, o = 1) => o <= .001 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, w = 800, f = NAVY, e = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" letter-spacing="${(-z * .018).toFixed(2)}" ${e}>${s}</text>`;
const TL = (s, x, y, z, w = 700, f = NAVY) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const D = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c, w, k = 1) => k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k.toFixed(4) + ' 2'}"/>`;
const up = (t, a, c, dy = 50) => { const k = P(t, a, .45); return g(`translate(0 ${((1 - out(k)) * dy).toFixed(1)})`, c, out(cl(k * 1.6))); };
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .45)), r), c, P(t, a, .08));
const check = (r, f, k = 1) => C(0, 0, r, f) + L(`M${-r * .42} ${r * .04}L${-r * .1} ${r * .36}L${r * .45} ${-r * .32}`, '#fff', r * .24, k);
const logo = (x, y, s, r = 0) => `<g transform="${at(x, y, s, r)}"><use href="#logo"/></g>`;

// ---- kenderaan (pandangan sisi, menghala ke kanan, tanah pada y=0) ----
const whl = (x, r, a, rim = '#cfd6dc') => `<g transform="translate(${x} ${-r}) rotate(${a.toFixed(1)})">` + C(0, 0, r, '#14181c') + C(0, 0, r * .66, rim) + [0, 72, 144, 216, 288].map(q => `<rect x="${-r * .07}" y="${-r * .6}" width="${r * .14}" height="${r * .55}" fill="#6d7880" transform="rotate(${q})"/>`).join('') + C(0, 0, r * .17, '#3b454d') + '</g>';
const shade = w => `<ellipse cx="0" cy="2" rx="${w}" ry="11" fill="#00000030"/>`;
const GL = '#9fc4d8', LAMP = '#ffe9a0';
const sedan = (c, a = 0) => shade(225) + D('M-210 -45L-206 -96Q-200 -112 -170 -115L-122 -120L-78 -174Q-67 -186 -45 -186L42 -186Q60 -186 74 -172L122 -122L184 -109Q208 -103 210 -76L210 -45Q210 -34 198 -34L-198 -34Q-210 -34 -210 -45Z', c) + D('M-104 -122L-68 -164Q-62 -170 -50 -170L-8 -170L-8 -122Z', GL) + D('M6 -122L6 -170L38 -170Q50 -170 60 -159L96 -122Z', GL) + R(-210, -98, 16, 24, 4, RED) + R(190, -100, 20, 20, 6, LAMP) + R(-200, -66, 400, 5, 2, '#ffffff30') + R(-30, -106, 26, 6, 3, '#ffffff66') + whl(-125, 43, a) + whl(125, 43, a);
const ev = (c, a = 0) => shade(228) + D('M-215 -52Q-216 -106 -176 -120Q-92 -186 8 -186Q88 -183 138 -126L188 -110Q216 -98 216 -62Q216 -35 198 -35L-198 -35Q-215 -35 -215 -52Z', c) + D('M-132 -122Q-70 -168 -6 -170L-6 -122Z', GL) + D('M8 -122L8 -170Q70 -166 108 -122Z', GL) + D('M-214 -94L-188 -100L-190 -84L-215 -80Z', RED) + D('M208 -86L174 -106L184 -84Z', LAMP) + whl(-128, 45, a, '#8c98a1') + whl(130, 45, a, '#8c98a1');
const mpv = (c, a = 0) => shade(228) + D('M-215 -46L-215 -196Q-212 -230 -178 -232L52 -232Q84 -232 104 -204L146 -140L196 -124Q216 -116 216 -88L216 -46Q216 -34 202 -34L-202 -34Q-215 -34 -215 -46Z', c, 'stroke="#aeb9c1" stroke-width="4"') + [[-196, 78], [-108, 88], [-10, 60]].map(([x, w]) => R(x, -210, w, 76, 8, '#3d5463')).join('') + D('M60 -134L60 -210Q78 -208 88 -192L124 -134Z', GL) + R(-216, -168, 14, 54, 4, RED) + D('M214 -104L176 -118L186 -94L216 -88Z', LAMP) + L('M-118 -124L-118 -48M58 -124L58 -48', '#aeb9c1', 4) + R(-94, -116, 28, 7, 3, '#aeb9c1') + whl(-130, 45, a) + whl(132, 45, a);
const moto = (c, a = 0, rider = 0) => shade(135) + whl(-90, 50, a, '#3a444c') + L('M-90 -50L-6 -58', '#5b666f', 13) + L('M4 -36L-40 -30L-124 -48', '#89949c', 13) + whl(92, 50, a, '#3a444c') + L('M92 -50L62 -158', '#7d8890', 11) + C(-4, -62, 28, '#55606a') + D('M-134 -128L-14 -112L4 -76L-58 -70L-104 -94Z', c) + D('M-122 -130Q-66 -148 -4 -122L8 -106L-104 -116Z', '#14181c') + D('M74 -172L44 -64L2 -44L-22 -72L14 -90L38 -158Z', c) + D('M50 -92Q92 -122 134 -88L128 -80Q92 -106 56 -80Z', c) + L('M62 -166L38 -188L22 -184', '#14181c', 10) + C(76, -160, 13, LAMP) + R(-142, -132, 16, 12, 4, RED)
  + (rider ? L('M-44 -132L18 -98L10 -52', N2, 27) + L('M-46 -140L-18 -218', RED, 48) + L('M-14 -216L10 -174L40 -182', RD, 19) + C(-2, -270, 36, '#fff', `stroke="${NAVY}" stroke-width="5"`) + D('M6 -286L36 -280Q38 -262 32 -252L6 -254Z', NAVY) : '');
const EIGHT = [a => sedan('#cc1420', a), a => ev(BLUE, a), a => mpv('#fff', a), a => moto(NAVY, a), a => ev('#4a545d', a), a => sedan('#1b1f23', a), a => mpv('#c9d2d8', a), a => moto(BLUE, a)];

// ---- latar ----
const cloud = (x, y, s) => g(at(x, y, s), D('M-90 20A34 34 0 0 1 -80 -40A52 52 0 0 1 16 -56A42 42 0 0 1 84 -24A24 24 0 0 1 92 20Z', '#fff'), .9);
const BLD = [[0, 90, 210], [80, 70, 300], [140, 100, 170], [250, 60, 380], [300, 90, 240], [400, 120, 180], [520, 64, 460], [600, 64, 460], [690, 100, 230], [800, 70, 330], [880, 110, 190], [980, 80, 270]];
const city = (x0, y, f) => [0, 1080].map(o => BLD.map(([x, w, h], i) => R(x + o - x0 % 1080, y - h, w, h, 6, f) + (h > 400 ? D(`M${x + o - x0 % 1080 + 10} ${y - h}L${x + o - x0 % 1080 + 32} ${y - h - 90}L${x + o - x0 % 1080 + 54} ${y - h}Z`, f) : '')).join('')).join('');
const trees = (x0, y, f) => { let s = ''; for (let i = 0; i < 14; i++) { const x = ((i * 180 - x0) % 2520 + 2520) % 2520 - 200; s += C(x, y - 40 - (i * 37 % 40), 88 + (i * 53 % 40), f); } return s; };
const dash = (x0, y, h = 16) => { let s = ''; for (let i = -1; i < 7; i++) s += R(i * 210 - x0 % 210, y, 120, h, h / 2, '#fff'); return s; };
// roda gergasi bergolek menukar babak
const bigWheel = (x, r) => `<g transform="translate(${x} 960) rotate(${(x / r * 57.3).toFixed(2)})">` + C(0, 0, r, '#101418') + Array.from({ length: 40 }, (_, i) => `<rect x="-22" y="${-r - 14}" width="44" height="78" rx="10" fill="#101418" stroke="#2c353d" stroke-width="6" transform="rotate(${i * 9})"/>`).join('') + C(0, 0, r * .8, 'none', 'stroke="#2c353d" stroke-width="10"') + C(0, 0, r * .68, '#dfe5e9') + C(0, 0, r * .6, '#1c252d') + [0, 72, 144, 216, 288].map(q => `<path transform="rotate(${q})" d="M${-r * .06} ${-r * .1}L${-r * .13} ${-r * .64}L${r * .13} ${-r * .64}L${r * .06} ${-r * .1}Z" fill="#dfe5e9"/>`).join('') + C(0, 0, r * .16, RED) + C(0, 0, r * .07, '#fff') + '</g>';
const wipe = (id, k, c) => { if (k >= 1) return c; const r = 1120, x = mix(-r - 40, 1080 + r + 40, k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2); return `<clipPath id="${id}"><rect x="-10" y="0" width="${cl(x + 10, .01, 1200)}" height="1920"/></clipPath><g clip-path="url(#${id})">${c}</g>${bigWheel(x, r)}`; };

// ---- A: hook. Kalendar tertanya-tanya dan meter ----
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#red)') + g(`translate(${-t * 26} 0)`, [0, 1, 2, 3, 4, 5, 6, 7].map(i => D(`M${i * 230 - 300} 1920L${i * 230 + 300} 0h90L${i * 230 - 210} 1920Z`, '#ffffff0c')).join(''));
  const hl = (a, y, w) => R(540 - w / 2, y, w * out(P(t, a, .4)), 150, 22, Y), on = a => t > a + .1;
  s += hl(Q.roadtax, 242, 900) + T('Road tax bila mati?', 540, 352, 102, 900, on(Q.roadtax) ? NAVY : '#fff');
  s += hl(Q.servis, 422, 830) + T('Servis bila lagi?', 540, 532, 110, 900, on(Q.servis) ? NAVY : '#fff');
  const a1 = Q.roadtax, b1 = back(P(t, a1, .4)), sh = Math.sin(t * 22) * 3 * Math.exp(-P(t, a1, 1) * 3);
  // kalendar: helaian terselak
  const f = (t * 2.2) % 1, face = q => T(q, 0, 150, 300, 900, RED);
  s += g(at(300, 960, .94 + .06 * b1, -6 + sh), R(-210, -220, 420, 480, 44, '#00000030', 'transform="translate(0 18)"') + R(-210, -220, 420, 480, 44, '#fff') + face('?') + (f < .4 ? `<g transform="translate(0 -110) scale(1 ${Math.cos(Math.PI * io(f / .8)).toFixed(3)})">${R(-210, 0, 420, 370, 24, '#eef2f5')}${f < .4 ? T(1 + Math.floor(t * 2.2 + 3) * 7 % 28, 0, 250, 230, 900) : ''}</g>` : '') + D('M-210 -110V-176A44 44 0 0 1 -166 -220H166A44 44 0 0 1 210 -176V-110Z', NAVY) + T('Road tax', 0, -142, 62, 800, '#fff') + [-110, 110].map(x => R(x - 13, -256, 26, 74, 13, '#cfd6dc')).join(''));
  // meter
  const nd = mix(-120, 70, io(P(t, .2, 2.4))) + Math.sin(t * 17) * 5, b2 = 1 + .07 * Math.sin(Math.PI * P(t, Q.servis, .4));
  let m = C(0, 14, 252, '#00000030') + C(0, 0, 250, NAVY) + C(0, 0, 224, '#0e171f') + Array.from({ length: 13 }, (_, i) => `<rect x="-6" y="-206" width="12" height="${i % 3 ? 26 : 44}" rx="5" fill="${i > 9 ? RED : '#fff'}" transform="rotate(${-120 + i * 20})"/>`).join('');
  m += R(-110, 78, 220, 74, 16, '#000') + T('? ? ?', 0, 134, 58, 900, Y) + `<g transform="rotate(${nd.toFixed(2)})">${D('M-11 34L-5 -168L5 -168L11 34Z', RED)}</g>` + C(0, 0, 28, '#fff');
  s += g(at(775, 1010, b2), m);
  // jalan + kereta
  s += R(0, 1500, 1080, 420, 0, N2) + R(0, 1500, 1080, 14, 0, '#ffffff50') + dash(t * 520, 1650) + g(at(430 + t * 24, 1610, 1.45), sedan('#f4f6f7', t * 420));
  const w = Math.floor(t * 3) % 2; s += g(at(720 + t * 24, 1290, 1), D('M0 -62L66 52H-66Z', w ? Y : '#ffe48f', `stroke="${NAVY}" stroke-width="10" stroke-linejoin="round"`) + T('!', 0, 40, 84, 900));
  return s;
}
// ---- telefon ----
const phone = (inner, w = 600, h = 1080) => R(-w / 2 - 18, -18, w + 36, h + 36, 88, '#00000022', 'transform="translate(0 22)"') + R(-w / 2 - 18, -18, w + 36, h + 36, 88, '#0f151a') + `<clipPath id="ph${w}"><rect x="${-w / 2}" y="0" width="${w}" height="${h}" rx="70"/></clipPath><g clip-path="url(#ph${w})">${R(-w / 2, 0, w, h, 0, '#f3f6f8')}${inner}</g>` + R(-80, 22, 160, 34, 17, '#0f151a');
// ---- B: jenama ----
const ROW = [['Motor', a => moto(BLUE, a), .5], ['Sedan', a => sedan('#1b1f23', a), .36], ['MPV', a => mpv('#fff', a), .34], ['Kereta EV', a => ev('#4a545d', a), .36]];
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + cloud(180 - t * 8, 250, 1) + cloud(930 - t * 5, 420, .8);
  const k = out(P(t, S.b + .3, .75)), e = P(t, S.b + 1.05, .3);
  s += logo(mix(-320, 540, k), 435, .46 * (1 + .04 * Math.sin(Math.PI * e)), (1 - k) * -360);
  s += up(t, Q.semua - .05, T('Semua Kenderaan Anda.', 540, 845, 88, 900)) + (t > Q.satu - .1 ? g(at(540, 965, mix(1.5, 1, back(P(t, Q.satu - .1, .4), 1.2))), T('Satu Aplikasi.', 0, 0, 124, 900, RED), P(t, Q.satu - .1, .12)) : '');
  const r = out(P(t, Q.semua - .3, .6));
  let q = R(-300, 0, 600, 130, 0, RED) + T('Kenderaan saya', 0, 104, 46, 800, '#fff');
  ROW.forEach(([n, f, z], i) => { const a = Q.semua + .1 + i * .32, u = out(P(t, a, .5)); q += R(-275, 152 + i * 148, 550, 132, 28, '#fff') + g(`translate(${(1 - u) * -760} 0)`, g(at(-165, 268 + i * 148, z), f(-(1 - u) * 900)) + TL(n, -45, 233 + i * 148, 44, 800), P(t, a, .05)) + g(at(236, 218 + i * 148, back(P(t, a + .45, .3)) * .9), check(22, GRN)); });
  s += g(at(540, mix(1980, 1055, r), 1), phone(q, 600, 1000));
  return s;
}
// ---- C: dari motor ke kereta keluarga ----
function CC(t) {
  const u = t - S.c;
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + C(860, 640, 90, '#fff3c4') + cloud(260 - u * 22, 640, 1.2) + cloud(760 - u * 16, 760, .9) + city(u * 50, 1090, '#b5cfe0') + trees(u * 190, 1120, '#7fb77e') + trees(u * 260 + 90, 1165, '#4f9a5b');
  s += R(0, 1130, 1080, 790, 0, '#44525d') + R(0, 1130, 1080, 26, 0, '#cfd8de') + dash(u * 900, 1375, 18) + R(0, 1760, 1080, 14, 0, '#ffffff90');
  s += up(t, Q.motor - .06, T('Dari Motor', 540, 330, 148, 900)) + up(t, Q.keluarga - .05, T('ke Kereta Keluarga', 540, 480, 112, 900, RED));
  for (let i = 0; i < 6; i++) { const x = 1200 - ((u * 1500 + i * 330) % 1700); s += R(x, 1210 + i * 88, 150, 6, 3, '#ffffff60'); }
  const go = (a, x, y, z, f, v) => { const k = back(P(t, a, .75), 1.0); return P(t, a, .75) <= 0 ? '' : g(at(mix(-420, x, k), y + Math.sin(t * 15 + x) * 2.2, z), f(t * v)); };
  s += go(Q.keluarga + .55, 285, 1325, 1, a => ev('#4a545d', a), 700) + go(Q.keluarga + .25, 795, 1325, 1, a => sedan('#1b1f23', a), 700);
  s += go(Q.keluarga, 330, 1700, 1.32, a => mpv('#fff', a), 640) + go(S.c + .3, 850, 1715, 1.22, a => moto(BLUE, a, 1), 760);
  return s;
}
// ---- D: ciri dalam telefon ----
const spanner = f => `<g transform="rotate(45)">${R(-15, -40, 30, 130, 15, f)}<path d="M-46 -100A50 50 0 1 0 46 -100L20 -72H-20Z" fill="${f}"/></g>`;
const DT = [['Rekod servis', 'rekod'], ['Pantau mileage', 'pantau'], ['Terima peringatan', 'ingat']];
const digit = (v, x) => { const i = Math.floor(v) % 10, f = io(cl((v % 1 - .5) * 2)); return `<clipPath id="dg${x + 300}"><rect x="${x}" y="-75" width="84" height="150" rx="14"/></clipPath>${R(x, -75, 84, 150, 14, '#0e171f')}<g clip-path="url(#dg${x + 300})">${T(i, x + 42, 38 - f * 150, 108, 900, '#fff')}${T((i + 1) % 10, x + 42, 188 - f * 150, 108, 900, '#fff')}</g>`; };
const SCR = [
  t => { const a = Q.rekod; return g(at(0, 290, back(P(t, a - .15, .45))), C(0, 0, 118, '#ffe1e3') + `<g transform="rotate(${(Math.sin(P(t, a, 1.3) * 15) * 22).toFixed(1)}) scale(.85)">${spanner(RED)}</g>`) + ['Minyak enjin', 'Tayar', 'Brek', 'Bateri'].map((n, i) => up(t, a + .1 + i * .13, R(-265, 450 + i * 128, 530, 108, 26, '#fff') + TL(n, -230, 520 + i * 128, 48, 700) + g(at(212, 504 + i * 128, back(P(t, a + .42 + i * .14, .3))), check(30, GRN)))).join(''); },
  t => { const a = Q.pantau, k = io(P(t, a, 1.25)); let m = ''; for (let i = 0; i < 6; i++) { const e = 10 ** (5 - i); m += digit((mix(45820, 46350, k) / e) % 10 - (i < 5 ? Math.max(0, (mix(45820, 46350, k) / e % 1) - .9 < 0 ? mix(45820, 46350, k) / e % 1 : 0) : 0), -273 + i * 92); } return g('translate(0 370)', C(0, 0, 205, NAVY) + Array.from({ length: 11 }, (_, i) => `<rect x="-5" y="-184" width="10" height="${i % 2 ? 22 : 38}" rx="4" fill="${i > 8 ? RED : '#fff'}" transform="rotate(${-120 + i * 24})"/>`).join('') + `<g transform="rotate(${mix(-120, 62, out(P(t, a, 1.1))).toFixed(1)})">${D('M-10 28L-4 -146L4 -146L10 28Z', RED)}</g>` + C(0, 0, 24, '#fff')) + g('translate(0 720)', m) + T('km', 0, 868, 62, 800, '#5b6974') ; },
  t => { const a = Q.ingat, r = Math.sin((t - a) * 26) * 20 * Math.exp(-Math.max(0, t - a) * 1.6); return g(at(0, 330, back(P(t, a - .1, .45)) * 1.5, r), D('M-78 48Q-56 26 -56 -24Q-56 -84 0 -90Q56 -84 56 -24Q56 26 78 48Z', Y) + R(-84, 42, 168, 20, 10, '#e0a500') + C(0, 76, 19, '#e0a500') + C(0, -94, 12, '#e0a500')) + g(at(92, 218, back(P(t, a + .25, .35))), C(0, 0, 44, RED) + T('1', 0, 20, 58, 900, '#fff')) + [['Servis akan tiba', 'Semak tarikh servis'], ['Kemas kini mileage', 'Rekod bacaan terkini']].map(([h, b], i) => up(t, a + .4 + i * .25, R(-270, 560 + i * 178, 540, 154, 30, '#fff') + R(-270, 584 + i * 178, 12, 106, 6, RED) + TL(h, -228, 628 + i * 178, 46, 800) + TL(b, -228, 680 + i * 178, 36, 500, '#5b6974'))).join(''); }];
function DD(t) {
  let s = R(0, 0, 1080, 1920, 0, '#eef4f8') + D('M0 1180L1080 820V1920H0Z', RED) + D('M0 1180L1080 820V842L0 1202Z', NAVY);
  const p1 = io(P(t, Q.pantau - .32, .4)), p2 = io(P(t, Q.ingat - .32, .4)), pos = p1 + p2, i0 = pos < .5 ? 0 : pos < 1.5 ? 1 : 2;
  DT.forEach(([n, q], i) => { const a = Q[q] - .1, z = i < 2 ? P(t, Q[DT[i + 1][1]] - .2, .2) : 0; if (t > a) s += g(`translate(0 ${(1 - out(P(t, a, .35))) * 60 - z * 50})`, T(n, 540, 375, n.length > 14 ? 116 : 138, 900), P(t, a, .15) * (1 - z)); });
  s += DT.map((_, i) => R(540 - 105 + i * 76, 440, i == i0 ? 58 : 58, 14, 7, i == i0 ? RED : '#c3cfd8')).join('');
  let q = SCR.map((f, i) => Math.abs(i - pos) < 1 ? g(`translate(${((i - pos) * 640).toFixed(1)} 0)`, f(t)) : '').join('') + R(-300, 0, 600, 130, 0, NAVY) + T('SmartRoda', 0, 106, 46, 800, '#fff');
  const r = out(P(t, S.d + .15, .6)), v = io(P(t, Q.percuma - .3, .5));
  s += g(at(540, mix(1980, 540, r) - v * 20, mix(1, .93, v)), phone(q));
  // jalur percuma
  if (v > 0) s += g(`translate(${(1 - v) * -1200} 0)`, R(-40, 1285, 1160, 400, 0, NAVY) + R(-40, 1285, 1160, 14, 0, Y) + R(-40, 1671, 1160, 14, 0, Y)) + (t > Q.percuma - .05 ? g(at(320, 1480, mix(2, 1, back(P(t, Q.percuma - .05, .35), 1.2)), -4), T('RM0', 0, 55, 220, 900, Y), P(t, Q.percuma - .05, .1)) + up(t, Q.percuma + .1, T('PERCUMA', 320, 1630, 62, 800, '#fff')) : '') + g(at(mix(-300, 775, out(P(t, Q.satuK - .15, .7))), 1555, 1.25), moto(BLUE, P(t, Q.satuK - .15, .7) * 900), P(t, Q.satuK - .15, .05)) + up(t, Q.satuK + .1, T('1 kenderaan', 775, 1640, 60, 800, '#fff'));
  return s;
}
// ---- E: pelan ----
const row = (t, a, n, y, z, gap) => { let s = ''; const per = 4; for (let i = 0; i < n; i++) { const c = Math.min(per, n - (i / per | 0) * per), k = P(t, a + i * (n > 4 ? .09 : .2), .35), x = ((i % per) - (c - 1) / 2) * gap; s += g(at(x - (1 - out(k)) * 60, y + (i / per | 0) * 105, z * back(k, 1.3)), EIGHT[i](0), cl(k * 3)); } return s; };
const card = (t, o) => { const h = 960; let s = R(-410, -480, 820, h, 56, '#00000026', 'transform="translate(0 20)"') + R(-410, -480, 820, h, 56, '#fff', `stroke="${o.c}" stroke-width="12"`) + D('M-404 -330V-424A50 50 0 0 1 -354 -474H354A50 50 0 0 1 404 -424V-330Z', o.c) + T(o.n, 0, -372, o.z || 92, 900, '#fff');
  s += T(o.k, 0, o.v > 4 ? -262 : -242, 64, 800, NAVY) + row(t, o.a, o.v, o.v > 4 ? -146 : -70, o.v > 4 ? .36 : .52, o.v > 4 ? 184 : 245);
  if (t > o.p) s += g(at(0, 135, mix(1.7, 1, back(P(t, o.p, .35), 1.2))), T(o.rm, 0, 0, 178, 900, o.c), P(t, o.p, .1)) + up(t, o.p + .15, T(o.u, 0, 205, 60, 700, '#4b5964'), 20);
  s += o.l.map((x, i) => up(t, o.p + .3 + i * .16, g(at(-320, 282 + i * 72, 1), check(24, o.c)) + TL(x, -278, 299 + i * 72, 48, 600), 24)).join('');
  if (o.pop) s += g(at(0, -500, back(P(t, o.a, .4)), -2), R(-250, -44, 500, 88, 44, Y) + T('PALING POPULAR', 0, 18, 50, 900));
  return s; };
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, NAVY) + D('M400 1920L520 0H560L680 1920Z', '#22323f'); for (let i = 0; i < 9; i++) { const y = ((i * 240 + t * 260) % 2160) - 140; s += R(530 - y * .006, y, 20 + y * .012, 120, 8, '#ffffff24'); }
  const m1 = io(P(t, Q.family - .4, .5)), m2 = io(P(t, Q.sekali - .4, .5)), h2 = P(t, Q.sekali - .2, .3);
  s += up(t, S.e + .35, T('Pilih pelan anda', 540, 280, 104, 900, '#fff'));
  const plus = card(t, { n: 'SmartRoda Plus', c: GRN, k: '3 Kenderaan', v: 3, a: Q.tiga - .05, rm: 'RM29', u: '/ tahun', p: Q.rm29, l: ['Road tax &amp; insurans', 'Perbelanjaan', 'Peringatan tarikh penting'] });
  const fam = card(t, { n: 'SmartRoda Family', c: RED, k: '8 Kenderaan', v: 8, a: Q.lapan - .05, rm: 'RM59', u: '/ tahun', p: Q.rm59, l: ['Semua ciri Plus', 'Pengurusan keluarga', 'Laporan &amp; eksport PDF'], pop: 1 });
  const k = back(P(t, Q.plus - .15, .5), 1.1);
  if (m2 < 1 || 1) s += g(at(mix(540, mix(-500, 285, m2), m1), mix(mix(1680 + 900, 990, k), 640, m1), mix(1.12, .56, m1), 0), plus);
  if (m1 > 0) s += g(at(mix(mix(1700, 540, m1), 795, m2), mix(990, 640, m2), mix(1.12, .56, m2), (1 - m1) * 12), fam);
  if (m2 > 0) {
    s += up(t, Q.sekali, R(90, 962, 900, 126, 63, Y) + T('Atau bayar sekali sahaja', 540, 1045, 74, 900));
    [['Founder Plus', GOLD, '3 Kenderaan', 3, 'RM99', 285, 0], ['Founder Family', UNG, '8 Kenderaan', 8, 'RM199', 795, .25]].forEach(([n, c, kk, v, rm, x, d]) => { const a = Q.founder - .55 + d, z = back(P(t, a, .45), 1.2); if (z > 0) s += g(at(x, 1390, .56 * z), card(t, { n, c, k: kk, v, a: a + .1, rm, u: 'sekali bayar', p: a + .25, l: ['Tiada bayaran tahunan', 'Ciri Premium semasa', 'Akses founder'] })); });
  }
  return s;
}
// ---- F: seruan tindakan ----
function F(t) {
  const u = t - S.f;
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + cloud(150 - u * 10, 230, .9) + cloud(960 - u * 7, 330, .8) + city(u * 14, 1290, '#dceaf3') + trees(u * 40, 1320, '#7fb77e') + trees(u * 60 + 90, 1352, '#4f9a5b') + R(0, 1330, 1080, 590, 0, '#44525d') + R(0, 1330, 1080, 22, 0, '#cfd8de') + dash(u * 700, 1680, 18);
  const k = out(P(t, S.f + .3, .7));
  s += logo(540, 470, .52 * back(P(t, S.f + .3, .55), 1.1), (1 - k) * -200);
  s += up(t, Q.urus, T('Urus Kenderaan.', 540, 905, 104, 900)) + up(t, Q.urus + .95, T('Lebih Mudah.', 540, 1015, 104, 900, RED));
  const a = 'smartroda.com', n = Math.round(a.length * P(t, Q.url, .85)), pu = 1 + (t > 34.4 ? .025 * Math.sin((t - 34.4) * 6) : 0);
  s += pop(t, Q.mula - .1, 540, 1120, R(-300, -56, 600, 112, 56, NAVY) + T('Mula Percuma', 0, 23, 70, 800, '#fff'));
  s += g(at(540, 1262, back(P(t, Q.url - .25, .4)) * pu), R(-400, -66, 800, 142, 66, '#00000022', 'transform="translate(0 10)"') + R(-400, -66, 800, 132, 66, RED) + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-318 0)"><circle r="33"/><ellipse rx="14" ry="33"/><path d="M-33 0H33M-28 -16H28M-28 16H28"/></g>` + TL(a.slice(0, n) + (t < 34.6 && Math.floor(t * 3) % 2 ? '|' : ''), -250, 26, 84, 900, '#fff'));
  const V = [[a => moto(BLUE, a, 1), 900, 1640, .9, 0], [EIGHT[5], 570, 1560, .74, .12], [EIGHT[2], 205, 1560, .78, .24]];
  V.forEach(([f, x, y, z, d]) => { const q = out(P(t, S.f + .45 + d, .9)); s += g(at(mix(-400, x, q), y + Math.sin(t * 14 + x) * 1.8, z), f(t * 620)); });
  { const x = mix(-500, 1500, P(t, 33.2, 3.4)); s += g(at(x, 1845, 1.1), ev('#cc1420', t * 760)); }
  return s;
}
const DEFS = `<defs><linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8101d"/><stop offset="1" stop-color="#a3000c"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9e6f8"/><stop offset=".65" stop-color="#fff"/></linearGradient></defs>`;
function frame(t) {
  const X = .7, N = [['b', B, 'c'], ['c', CC, 'd'], ['d', DD, 'e'], ['e', E, 'f'], ['f', F, null]]; let s = '';
  if (t < S.b + X) s += A(t);
  for (const [k, f, n] of N) if (t >= S[k] && (!n || t < S[n] + X)) s += wipe('w' + k, P(t, S[k], X), f(t));
  return DEFS + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = 'assets/logo.png'; })]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
