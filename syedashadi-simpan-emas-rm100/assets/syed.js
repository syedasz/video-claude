const _cx = document.createElement('canvas').getContext('2d');
const wid = (s, z, w = 900) => { _cx.font = `${w} ${z}px Fig`; return _cx.measureText(s).width - z * .02 * s.length; };
const fit = (s, z, m = 930) => Math.min(z, z * m / wid(s, z));
// tajuk huruf besar condong seperti poster; mengecil sendiri jika melebihi lebar m
const IT = (s, x, y, z, f, m) => `<g transform="translate(${x} ${y}) skewX(-9)">${T(s, 0, 0, fit(s, z, m), 900, f)}</g>`;
const lines = (t, y, z, f, it) => it.map(([s, a, b]) => { const i = P(t, a, .28), o = P(t, b, .16); return i > 0 && o < 1 ? g(`translate(${((1 - out(i)) * -160 + io(o) * 120).toFixed(1)} 0)`, IT(s, 540, y, z, f), i * (1 - o)) : ''; }).join('');
// Aset @syedashadi: watak kartun Syed (kaca mata, janggut nipis, kemeja biru, tali leher), emas dan elemen komik
const O = '#17110d', SK = '#e3a676', SK2 = '#cf8c5c', SH = '#1f5cab', SH2 = '#164684', HR = '#191512', GD = '#ffc928', GD2 = '#e09a08', GD3 = '#fff0a0';
const ol = (w = 9) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// tangan berpusat di tapak tangan, jari ke atas (-y). Pose: fist, point, thumb, open, phone, chin
const hand = p => {
  const k = L('M-22 -46V-8M2 -50V-8M26 -46V-10', O, 6), palm = R(-48, -50, 96, 102, 36, SK, ol(8));
  if (p == 'point') return R(-46, -146, 36, 124, 18, SK, ol(8)) + palm + L('M2 -46V-8M26 -44V-10', O, 6) + D('M-54 22Q-20 -14 16 8Q18 28 -8 32Q-34 40 -54 22Z', SK, ol(7));
  if (p == 'thumb') return `<g transform="rotate(12 -26 -60)">${R(-48, -140, 42, 126, 21, SK, ol(8))}</g>` + R(-52, -48, 108, 104, 34, SK, ol(8)) + L('M8 -20H50M4 4H52M8 28H48', O, 6);
  if (p == 'open') return [[-40, -112, -10], [-15, -130, -3], [11, -128, 4], [35, -106, 12]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} -30)">${R(x - 14, y, 28, 110, 14, SK, ol(7))}</g>`).join('') + D('M-48 -28Q0 -44 48 -28Q56 40 20 54H-24Q-52 40 -48 -28Z', SK, ol(8)) + R(-40, -34, 80, 30, 6, SK) + `<g transform="rotate(-52 -40 20)">${R(-54, -52, 30, 88, 15, SK, ol(7))}</g>` + R(-36, -10, 34, 46, 12, SK);
  if (p == 'chin') return R(-10, -118, 34, 110, 17, SK, ol(8)) + palm + k;
  if (p == 'phone') return R(-62, -178, 124, 236, 22, '#22262f', ol(8)) + R(-50, -164, 100, 208, 12, '#3b4250') + C(-32, -146, 9, O) + C(-32, -122, 9, O) + [0, 1, 2].map(i => R(30, -40 + i * 30, 44, 26, 13, SK, ol(6))).join('') + `<g transform="rotate(14 -58 0)">${R(-78, -58, 32, 96, 16, SK, ol(7))}</g>`;
  return palm + k + D('M-52 26Q-20 -8 18 8Q22 28 -6 34Q-34 42 -52 26Z', SK, ol(7));
};
// lengan: bahu -> siku e -> tangan h. h = [x, y, pose, putaran]
const armS = (q, e, h) => { const d = `M${q * 192} 335Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`, dx = h[0] - e[0], dy = h[1] - e[1], n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, bx = h[0] - ux * 52, by = h[1] - uy * 52;
  const d2 = `M${q * 192} 345Q${e[0]} ${e[1]} ${bx} ${by}`; return L(d2, O, 112) + L(d2, SH, 94) + g(at(bx, by, 1, Math.atan2(uy, ux) * 57.3 + 90), R(-56, -22, 112, 44, 12, SH2, ol(8))) + g(at(h[0], h[1], 1, h[3] || 0), hand(h[2])); };
// Syed. md: happy, sad, think, wow. talk 0..1 = bukaan mulut. al/ar = [siku, tangan]. look = -1..1
const syed = (t, x, y, s, { md = 'happy', talk = 0, look = 0, dy = 0, tilt = 0, al, ar, hop = 0 } = {}) => {
  const br = Math.sin(t * 2.4) * 4, bl = (t % 3.1) > 2.98 ? .08 : 1, sad = md == 'sad', th = md == 'think', bw = sad ? 16 : md == 'wow' ? -20 : th ? -4 : -8;
  const body = R(-62, 140, 124, 130, 40, SK2, ol()) + D('M-280 1700V760C-290 420 -262 300 -120 256L-58 226L0 300L58 226L120 256C262 300 290 420 280 760V1700Z', SH, ol(10)) + L('M-176 1700V430M176 1700V430', SH2, 10) +
    D('M-26 296H26L38 336L30 350L58 720L0 790L-58 720L-30 350L-38 336Z', '#77818f', ol(8)) + L('M-34 344H34', O, 7) + L('M-40 480L44 420M-46 560L50 490M-50 640L54 570', '#5b6573', 9) +
    D('M-64 214L-104 262L-58 356L0 296Z', '#2b6fc6', ol(9)) + D('M64 214L104 262L58 356L0 296Z', '#2b6fc6', ol(9));
  const eye = q => g(`translate(${q * 56} 4) scale(1 ${bl})`, `<ellipse rx="27" ry="${sad ? 17 : md == 'wow' ? 27 : 23}" fill="#fff" ${ol(4)}/>` + C(look * 11, dy * 8 + (sad ? 3 : 0), 14, '#4a2a15') + C(look * 11, dy * 8 + (sad ? 3 : 0), 7, O) + C(look * 11 - 5, dy * 8 - 5, 4.5, W));
  const m = cl(talk), w = sad ? 34 : 50, h = 10 + 54 * m;
  const mouth = sad || th ? (m < .12 ? L(sad ? 'M-32 116Q0 98 32 116' : 'M-26 110Q4 104 30 100', O, 8) : `<ellipse cx="0" cy="110" rx="${26 + 6 * m}" ry="${7 + 20 * m}" fill="#5a1414" ${ol(7)}/>`)
    : `<clipPath id="mt${Math.round(x)}"><path d="M${-w} 90Q0 100 ${w} 90Q${w * .85} ${96 + h} 0 ${100 + h}Q${-w * .85} ${96 + h} ${-w} 90Z"/></clipPath><g clip-path="url(#mt${Math.round(x)})">${R(-70, 80, 140, 110, 0, '#6d1616')}${R(-60, 84, 120, 25, 8, W)}<ellipse cx="0" cy="${112 + h}" rx="32" ry="24" fill="#e0605e"/></g>` + `<path d="M${-w} 90Q0 100 ${w} 90Q${w * .85} ${96 + h} 0 ${100 + h}Q${-w * .85} ${96 + h} ${-w} 90Z" fill="none" ${ol(7)}/>`;
  const jaw = m * 7;
  const head = `<ellipse cx="-124" cy="22" rx="25" ry="38" fill="${SK2}" ${ol(8)}/><ellipse cx="124" cy="22" rx="25" ry="38" fill="${SK2}" ${ol(8)}/>` +
    D(`M-120 -70C-126 50 -112 126 -54 ${184 + jaw}Q0 ${212 + jaw} 54 ${184 + jaw}C112 126 126 50 120 -70C110 -170 -110 -170 -120 -70Z`, SK, ol(10)) +
    D(`M-116 40C-112 118 -96 138 -52 ${180 + jaw}Q0 ${206 + jaw} 52 ${180 + jaw}C96 138 112 118 116 40C96 96 84 108 62 78Q0 56 -62 78C-84 108 -96 96 -116 40Z`, HR, 'opacity=".2"') +
    D('M-58 84Q-34 58 0 68Q34 58 58 84Q30 74 0 80Q-30 74 -58 84Z', HR) + D(`M-34 ${164 + jaw + h * .25}Q0 ${150 + jaw + h * .25} 34 ${164 + jaw + h * .25}Q24 ${198 + jaw} 0 ${201 + jaw}Q-24 ${198 + jaw} -34 ${164 + jaw + h * .25}Z`, HR) +
    mouth + L('M4 18Q22 50 2 54Q-10 55 -14 48', '#a8673d', 7) + eye(-1) + eye(1) +
    [-1, 1].map(q => R(q * 58 - 47, -36, 94, 78, 22, '#ffffff14', `stroke="${O}" stroke-width="12"`) + L(`M${q * 104} -14L${q * 128} -6`, O, 11)).join('') + L('M-12 -10Q0 -18 12 -10', O, 11) +
    [-1, 1].map(q => L(`M${q * 24} ${-58 + bw * .4 - (sad ? 12 : 0)}Q${q * 58} ${-78 + bw * .3 - (sad ? 2 : 6)} ${q * 98} ${-58 - bw * .1 + (sad ? 14 : 0)}`, HR, 16)).join('') +
    D('M-130 6C-144 -60 -152 -128 -106 -176C-60 -226 20 -238 76 -204C128 -196 156 -120 130 6L116 -8C118 -56 110 -86 84 -104C44 -96 -10 -104 -58 -128C-92 -112 -112 -72 -116 -8Z', HR, ol(8)) +
    L('M-84 -160C-40 -204 20 -208 60 -184M-60 -142C-20 -170 30 -178 78 -162M96 -160C116 -138 124 -110 122 -84', '#4c5a78', 8);
  return g(at(x, y - hop, s), `<g transform="translate(0 ${br.toFixed(1)})">${body}</g>` + `<g transform="translate(0 ${(br * 1.5).toFixed(1)}) rotate(${tilt.toFixed(2)} 0 200)">${head}</g>` + `<g transform="translate(0 ${br.toFixed(1)})">` + (al ? armS(-1, al[0], al[1]) : '') + (ar ? armS(1, ar[0], ar[1]) : '') + '</g>');
};
// emas
const coin = (w = 150, h = 34) => D(`M${-w / 2} 0V${h}A${w / 2} ${w * .16} 0 0 0 ${w / 2} ${h}V0Z`, GD2, ol(6)) + `<ellipse rx="${w / 2}" ry="${w * .16}" fill="${GD}" ${ol(6)}/><ellipse rx="${w * .34}" ry="${w * .095}" fill="none" stroke="${GD2}" stroke-width="5"/>`;
const stack = (n, w = 150, h = 34) => Array.from({ length: Math.ceil(n) }, (_, i) => { const k = cl(n - i); return g(`translate(${(rnd(i + n | 0) - .5) * 0 + (rnd(i * 3) - .5) * 14} ${-i * h - (1 - k) * 220})`, coin(w, h), cl(k * 3)); }).join('');
const coinF = (r, s = 'RM') => C(0, 0, r, GD, ol(r * .09)) + C(0, 0, r * .76, 'none', `stroke="${GD2}" stroke-width="${r * .09}"`) + T(s, 0, r * .27, r * .72, 900, '#8a5600');
let _u = 0;
const bar = (t, w = 330, h = 520, a = '10g', b = '999.9') => { const id = 'gb' + (_u++), sh = ((t * .45) % 1) * (w + 500) - w / 2 - 250; return R(-w / 2 + 16, -h / 2 + 18, w, h, 34, '#a86c00', ol(10)) + `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${GD3}"/><stop offset=".45" stop-color="${GD}"/><stop offset="1" stop-color="${GD2}"/></linearGradient>` + R(-w / 2, -h / 2, w, h, 34, `url(#${id})`, ol(10)) + R(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, 20, 'none', `stroke="${GD2}" stroke-width="7"`) +
  T('EMAS', 0, -h * .2, w * .24, 900, '#8a5600') + T(a, 0, h * .08, fit(a, w * .36, w * .72), 900, '#8a5600') + T(b, 0, h * .3, w * .2, 800, '#8a5600') + `<clipPath id="${id}c">${R(-w / 2, -h / 2, w, h, 34, W)}</clipPath><g clip-path="url(#${id}c)">${D(`M${sh} ${-h / 2}h70l-160 ${h}h-70Z`, '#ffffff88')}</g>`; };
const ingot = () => D('M-62 40L-40 -26H40L62 40Z', GD, ol(7)) + D('M-40 -26L-24 -44H56L40 -26Z', GD3, ol(7)) + D('M40 -26L56 -44L80 18L62 40Z', GD2, ol(7));
// elemen komik
const burst = (t, a, b, cx, cy) => { let s = R(0, 0, 1080, 1920, 0, a); for (let i = 0; i < 16; i++) { const q = i * Math.PI / 8 + t * .12, r = 2200; s += D(`M${cx} ${cy}L${(cx + Math.cos(q) * r).toFixed(0)} ${(cy + Math.sin(q) * r).toFixed(0)}L${(cx + Math.cos(q + .2) * r).toFixed(0)} ${(cy + Math.sin(q + .2) * r).toFixed(0)}Z`, b); } return s; };
const tone = (c, y0 = 1300, o = .35) => { let s = ''; for (let j = 0; j < 13; j++) for (let i = 0; i < 24; i++) s += C(i * 46 + (j % 2) * 23, y0 + j * 46, 2 + j * 1.35, c); return `<g opacity="${o}">${s}</g>`; };
// papan tajuk seperti dalam poster, n = ikon bulat di kiri
const ribbon = (t, a, n, s, f, c = K, y = 300) => pop(t, a, 540, y, D('M-440 -76H450L432 80H-452Z', f, ol(10)) + T(s, 48, fit(s, 104, 730) * .35, fit(s, 104, 730), 900, c) + g(at(-428, 0), n), -1.2);
const bubble = (w, h, s, tail, z = 60, f = W) => D(`M${tail[0] - 34} ${h / 2 * Math.sign(tail[1]) - 14 * Math.sign(tail[1])}L${tail[0] + (tail[2] || 0)} ${tail[1]}L${tail[0] + 40} ${h / 2 * Math.sign(tail[1]) - 14 * Math.sign(tail[1])}Z`, f, ol(9)) + R(-w / 2, -h / 2, w, h, Math.min(h / 2, 64), f, ol(9)) + D(`M${tail[0] - 27} ${(h / 2 - 16) * Math.sign(tail[1])}L${tail[0] + 24} ${(h / 2 - 16) * Math.sign(tail[1])}L${tail[0] + 10} ${(h / 2 + 3) * Math.sign(tail[1])}L${tail[0] - 16} ${(h / 2 + 4) * Math.sign(tail[1])}Z`, f) + s.map((q, i) => T(q, 0, (i - (s.length - 1) / 2) * z * 1.15 + z * .34, z, 800, K)).join('');
const cloud = (f, o = 1) => { const p = [[-120, 10, 92], [-50, -58, 96], [60, -52, 98], [130, 16, 90], [50, 66, 96], [-60, 68, 94]]; return `<g opacity="${o}">` + p.map(([x, y, r]) => C(x, y, r + 8, O)).join('') + p.map(([x, y, r]) => C(x, y, r, f)).join('') + R(-120, -60, 240, 130, 40, f) + '</g>'; };
const spark = (x, y, r, c, t, i = 0) => g(at(x, y, .5 + .5 * Math.sin(t * 4 + i * 1.7) ** 2, 0), D(`M0 ${-r}Q${r * .12} ${-r * .12} ${r} 0Q${r * .12} ${r * .12} 0 ${r}Q${-r * .12} ${r * .12} ${-r} 0Q${-r * .12} ${-r * .12} 0 ${-r}Z`, c));
const note = (w = 280, h = 150) => R(-w / 2, -h / 2, w, h, 16, '#7fd08c', ol(8)) + R(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 8, 'none', 'stroke="#2f8a45" stroke-width="5"') + T('RM', 0, h * .18, h * .52, 900, '#1d6b33');
