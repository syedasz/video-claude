// Aset SA Print: gambar (IM), cetakan (pr), photo strip (strip), latar marun-emas ikut saprint.my, logo, pencetak, telefon, peralihan
const M1 = '#800020', M2 = '#560016', M3 = '#2e000c', GO = 'url(#go)', GD = '#f4c430', CR = '#ffffff';
// nama: [lebar, tinggi, fail]
const IMG = { logo: [892, 892, 'logo.png'], ...Object.fromEntries([1, 2, 3, 4].flatMap(i => [['hj' + i, [1056, 1882]], ['hj' + i + '-b', [270, 480]]])) };
// titik fokus menegak setiap gambar apabila dipotong melintang untuk strip
const FY = [.36, .5, .36, .38];
document.getElementById('d').innerHTML = `<linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe08e"/><stop offset=".45" stop-color="#e8bb42"/><stop offset=".7" stop-color="#fbdf8a"/><stop offset="1" stop-color="#cfa22a"/></linearGradient>
<linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79a5c"/><stop offset="1" stop-color="#a8662f"/></linearGradient>
<linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0008" stop-opacity=".62"/><stop offset=".3" stop-color="#1c0008" stop-opacity="0"/><stop offset=".55" stop-color="#1c0008" stop-opacity="0"/><stop offset="1" stop-color="#1c0008" stop-opacity=".88"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#d02a5a" stop-opacity=".55"/><stop offset="1" stop-color="#d02a5a" stop-opacity="0"/></radialGradient>
<radialGradient id="gg"><stop offset="0" stop-color="#ffd35a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd35a" stop-opacity="0"/></radialGradient>` +
  Object.entries(IMG).map(([k, [w, h, f]]) => `<image id="i-${k}" width="${w}" height="${h}" preserveAspectRatio="none" href="assets/img/${f || k + '.jpg'}"/>`).join('');
// gambar memenuhi kotak w x h (potong lebihan), z = zum, fx/fy = titik fokus 0..1
const IM = (n, x, y, w, h, z = 1, fx = .5, fy = .5) => { const [W0, H0] = IMG[n], s = Math.max(w / W0, h / H0) * z; return `<svg x="${x}" y="${y}" width="${w}" height="${h}"><use href="#i-${n}" transform="translate(${((w - W0 * s) * fx).toFixed(2)} ${((h - H0 * s) * fy).toFixed(2)}) scale(${s.toFixed(5)})"/></svg>`; };
const sh = (w, h, r = 6, o = .16) => [26, 15, 6].map(d => R(-w / 2 - d * .5, -h / 2 + d * .9, w + d, h + d * .5, r + d / 2, '#1c0008', `opacity="${o}"`)).join('');
// cetakan bersempadan putih, berpusat 0,0
const pr = (n, w, h, b = 20, z = 1, fy = .5) => sh(w, h) + R(-w / 2, -h / 2, w, h, 5, '#fffdf8') + IM(n, -w / 2 + b, -h / 2 + b, w - 2 * b, h - 2 * b, z, .5, fy);
// photo strip 300x860, f(i) = 0..1 gambar masuk, c = [latar, hiasan]
const strip = (f = () => 1, c = [M1, GO], txt = 'Happy Day') => { let s = sh(300, 860) + R(-150, -430, 300, 860, 6, c[0]) + D('M-150 -430H-60L-150 -340Z', c[1]) + D('M150 430H40Q120 400 150 310Z', c[1]) + D('M-150 430V350Q-130 400 -70 430Z', c[1]) + R(-138, -414, 276, 690, 4, '#fff');
  for (let i = 0; i < 4; i++) { const y = -406 + i * 170, k = f(i); s += R(-130, y, 260, 164, 0, '#dde6f2'); if (k > 0) s += g('', IM('hj' + (i + 1), -130, y, 260, 164, 1 + .5 * (1 - out(k)), .5, FY[i]), out(k)); }
  return s + `<text y="356" font-family="Yell" font-size="${txt ? fit(txt, 72, 236, 400, 'Yell').toFixed(1) : 0}" fill="#fff" text-anchor="middle">${txt}</text>`; };
const _cx = document.createElement('canvas').getContext('2d');
const wid = (s, z, w = 900, f = 'Mont') => { _cx.font = `${w} ${z}px ${f}`; return _cx.measureText(s).width; };
const fit = (s, z, m = 930, w = 900, f = 'Mont') => Math.min(z, z * m / wid(s, z, w, f));
// tajuk tebal condong seperti poster, dengan bayang
const IT = (s, x, y, z, f = W, m = 930) => { z = fit(s, z, m); return `<g transform="translate(${x} ${y}) skewX(-8)">${T(s, 4, 8, z, 900, '#1c0008', 'opacity=".45"')}${T(s, 0, 0, z, 900, f)}</g>`; };
const SR = (s, x, y, z, f = W, it = 1, m = 940) => { z = fit(s, z, m, 600, 'Lora'); const e = `font-family="Lora"${it ? ' font-style="italic"' : ''}`; return `<g>${T(s, x + 2, y + 5, z, 600, '#1c0008', e + ' opacity=".55"')}${T(s, x, y, z, 600, f, e)}</g>`; };
// it = [[teks, mula, tamat]], fn = IT atau SR
const lines = (t, y, z, f, it, fn = IT) => it.map(([s, a, b]) => { const i = P(t, a, .35), o = P(t, b, .18); return i > 0 && o < 1 ? g(`translate(0 ${((1 - out(i)) * 60 - io(o) * 40).toFixed(1)})`, fn(s, 540, y, z, f), cl(i * 1.8) * (1 - o)) : ''; }).join('');
const spark = (t, c = GD, o = .5) => { let s = ''; for (let i = 0; i < 30; i++) { const y = ((rnd(i + 40) * 1920 - t * (18 + rnd(i) * 36)) % 1920 + 1920) % 1920; s += C(rnd(i) * 1080 + Math.sin(t + i) * 14, y, 2 + rnd(i + 9) * 5, c, `opacity="${(o * (.35 + .65 * Math.abs(Math.sin(t * 1.6 + i * 2)))).toFixed(2)}"`); } return s; };
// latar seperti laman saprint.my: gradien marun, lengkung lembut dan garis emas halus
const web = (t, id = 'wb', a = M2, b = '#950f38') => { const w = Math.sin(t * .8) * 26; return `<linearGradient id="${id}" x1="0" y1=".1" x2="1" y2=".9"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${M1}"/><stop offset="1" stop-color="${b}"/></linearGradient>` + R(0, 0, 1080, 1920, 0, `url(#${id})`) +
  [[430, .07, 120], [1500, .06, 170]].map(([y, o, h]) => D(`M0 ${y + w}C360 ${y - 60 + w} 760 ${y - 190} 1080 ${y - 420}V${y - 420 + h}C760 ${y - 190 + h} 360 ${y - 60 + h + w} 0 ${y + h + w}Z`, '#fff', `opacity="${o}"`) + L(`M0 ${y + w}C360 ${y - 60 + w} 760 ${y - 190} 1080 ${y - 420}`, '#e8bb42', 3)).join('') + spark(t, '#fbe08e', .45); };
// logo poster; a = masa mula; sapuan cahaya selepas muncul
const logo = (t, a, x, y, d) => { const k = back(P(t, a, .55), 1.4), u = P(t, a + .55, .8); return g(at(x, y, k * d / 892, (1 - cl(k)) * -40), C(0, 0, 640, 'url(#gg)') + `<use href="#i-logo" x="-446" y="-446"/>` + (u > 0 && u < 1 ? `<clipPath id="lg"><circle r="436"/></clipPath><g clip-path="url(#lg)"><path d="M${-900 + u * 1700} -460h130l-260 920h-130Z" fill="#fff" opacity=".38"/></g>` : ''), P(t, a, .1)); };
// letusan emas seperti poster
const burst = (t, a, x, y, r, n = 14) => { const u = P(t, a, .7); return u > 0 && u < 1 ? Array.from({ length: n }, (_, i) => { const q = i / n * 6.283, d = r + out(u) * 150; return L(`M${(x + Math.cos(q) * d).toFixed(1)} ${(y + Math.sin(q) * d).toFixed(1)}L${(x + Math.cos(q) * (d + 70 * (1 - u))).toFixed(1)} ${(y + Math.sin(q) * (d + 70 * (1 - u))).toFixed(1)}`, GD, 12 * (1 - u) + 2); }).join('') : ''; };
const flash = (t, a, o = .75) => t >= a && t < a + .28 ? R(0, 0, 1080, 1920, 0, '#fff', `opacity="${(o * (1 - P(t, a, .28)) ** 2).toFixed(3)}"`) : '';
const brush = D('M-330 -62L-296 -78L-250 -72L300 -92L350 -78L326 -58L372 -44L340 -18L380 4L338 26L356 52L300 72L-280 92L-352 76L-326 50L-384 34L-340 8L-372 -18L-322 -34Z', GO);
// ikon poster
const icUp = c => `<g fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="-42" y="-34" width="76" height="62" rx="9"/><path d="M-34 20L-14 -6L2 12L14 0L28 16"/></g>` + C(14, -16, 7, c) + D('M34 44V18H22L42 -8L62 18H50V44Z', c);
const icTp = c => `<g fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"><rect x="-38" y="-38" width="76" height="76" rx="9"/><path d="M0 -38V38M-38 -6H38"/></g>`;
const icPr = c => `<g fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"><path d="M-24 -18V-42H24V-18"/><rect x="-44" y="-18" width="88" height="42" rx="9"/><path d="M-24 8H24V42H-24Z" fill="${M2}"/></g>`;
const icon = (ic, on) => C(0, 0, 72, M3) + C(0, 0, 72, 'none', `stroke="${on ? '#f5b51e' : '#4a628f'}" stroke-width="7"`) + ic(on ? '#ffcf4a' : '#7288b5');
// pencetak 520 lebar; p = 0..1 strip keluar dari celah hadapan
const printer = (t, p, id = 'pp') => { const j = p > 0 && p < 1 ? Math.sin(t * 70) * 2 : 0; return `<g transform="translate(${j.toFixed(1)} 0)">` + R(-230, -300, 460, 120, 26, '#4a4a52') + R(-190, -340, 380, 60, 12, '#fdf8ef') + R(-280, -210, 560, 260, 42, '#26262d') + R(-280, -210, 560, 74, 36, '#3a3a44') + R(-280, -146, 560, 8, 0, GO) + C(220, -174, 13, p > 0 && p < 1 ? (Math.sin(t * 20) > 0 ? '#5dff9b' : '#1d6b3d') : '#5dff9b') + R(120, -183, 70, 18, 9, '#6b6b78') + R(-200, -40, 400, 40, 16, '#0c0c10') + '</g>' + `<clipPath id="${id}"><rect x="-260" y="-18" width="520" height="1200"/></clipPath><g clip-path="url(#${id})">${p > 0 ? g(`translate(0 ${(-470 * .86 + p * 760).toFixed(1)}) scale(.86)`, strip()) : ''}</g>` + `<g transform="translate(${j.toFixed(1)} 0)">` + R(-200, -40, 400, 22, 10, '#17171c') + '</g>'; };
// peralihan: jalur emas, putih dan navy menyapu ke atas
const sapu = (k, id, a, b) => { const e = o => 2300 * (1 - io(P(k, o, .5))), q = y => `M0 ${y}L1080 ${y - 260}V2300H0Z`; return a + D(q(e(0)), GO) + D(q(e(.045)), '#fff') + D(q(e(.075)), M1) + `<clipPath id="${id}"><path d="${q(e(.11))}"/></clipPath><g clip-path="url(#${id})">${b}</g>`; };
const FOTO = Object.keys(IMG).map(k => { const i = new Image(); i.src = 'assets/img/' + (IMG[k][2] || k + '.jpg'); return i.decode(); });

// pemidang kamera; k = 0..1 kunci fokus pada (fx, fy)
const pemidang = (t, n, fx, fy, k) => { const c = (x, y, a, b, l = 90, w = 8, col = W) => L(`M${x + a * l} ${y}H${x}V${y + b * l}`, col, w), q = mix(190, 140, back(k, 2)), col = k >= 1 ? '#7dffa8' : W;
  return c(70, 190, 1, 1) + c(1010, 190, -1, 1) + c(70, 1650, 1, -1) + c(1010, 1650, -1, -1) + g(at(fx, fy), c(-q, -q, 1, 1, 46, 7, col) + c(q, -q, -1, 1, 46, 7, col) + c(-q, q, 1, -1, 46, 7, col) + c(q, q, -1, -1, 46, 7, col), .9) + C(128, 262, 15, '#ff3b4e', `opacity="${Math.sin(t * 7) > -.3 ? 1 : .25}"`) + TL(n + ' / 4', 172, 280, 54, 800, W); };
// bilah pengatup: r = jejari lubang
const bilah = r => { const p = a => `${(540 + Math.cos(a) * r).toFixed(1)} ${(960 + Math.sin(a) * r).toFixed(1)}`; return `<path fill-rule="evenodd" fill="#120308" d="M-10 -10H1090V1930H-10ZM${[0, 1, 2, 3, 4, 5].map(i => p(i * Math.PI / 3 + r * .0009)).join('L')}Z"/>` + (r > 4 ? [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + r * .0009, x = 540 + Math.cos(a) * r, y = 960 + Math.sin(a) * r; return L(`M${x.toFixed(1)} ${y.toFixed(1)}L${(x + Math.cos(a + 1.05) * 1500).toFixed(1)} ${(y + Math.sin(a + 1.05) * 1500).toFixed(1)}`, '#4a3038', 5); }).join('') : ''); };
const hati = (s, f) => `<g transform="scale(${s})">${D('M0 38C-62 -4 -46 -48 -20 -46C-6 -45 0 -32 0 -28C0 -32 6 -45 20 -46C46 -48 62 -4 0 38Z', f)}</g>`;
const penyepit = c => R(-13, -46, 26, 84, 7, c) + R(-13, -12, 26, 7, 0, '#00000030');
