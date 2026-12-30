// 1000 Fakta: enjin motion (guna semula untuk setiap video). Pembantu, latar, logo, kapsyen, peralihan, watak.
const BG = '#050608', GD = '#f6bd3b', GD2 = '#b97f1c', W = '#fff', CR = '#f4efe4', K = '#120c06', GY = '#8d8a84', RED = '#e5432f';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, inn = x => x ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const rnd = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const w0 = i => WORDS[i][1], w1 = i => WORDS[i][2];            // mula / tamat perkataan ke-i
const g = (tf, c, o = 1) => o <= .002 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, f = W, e = '') => `<text x="${x}" y="${y}" font-family="Anton" font-size="${z}" fill="${f}" text-anchor="middle" ${e}>${s}</text>`;
const M = (s, x, y, z, w = 700, f = W, e = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" ${e}>${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${f}" ${e}/>`;
const E = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const D = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c, w, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .4)), r), c, P(t, a, .08));
const num = n => Math.round(n).toLocaleString('en-US');
const stamp = (t, a, c, y) => { const k = P(t, a, .22); return k <= 0 ? '' : `<g transform="translate(540 ${y}) scale(${(1 + .22 * (1 - out(k))).toFixed(3)}) translate(-540 ${-y})" opacity="${cl(k * 2).toFixed(2)}">${c}</g>`; };
const DEFS = `<defs>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#f6bd3b"/><stop offset="1" stop-color="#c4851c"/></linearGradient>
<linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97f1c"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#d9992a"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#f6a91f" stop-opacity=".55"/><stop offset=".5" stop-color="#a8650f" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="body" cx=".45" cy=".25" r=".85"><stop offset="0" stop-color="#e98a3a"/><stop offset=".45" stop-color="#a84d18"/><stop offset="1" stop-color="#4a1a08"/></radialGradient>
<linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8cfc0"/><stop offset=".5" stop-color="#8f8577"/><stop offset="1" stop-color="#453e36"/></linearGradient>
<linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b451b"/><stop offset=".12" stop-color="#2e1c0b"/><stop offset="1" stop-color="#0b0704"/></linearGradient>
<radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="626" cy="640" r="627"><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<mask id="lm"><rect width="1254" height="1254" fill="url(#fade)"/></mask><clipPath id="lc"><circle cx="626" cy="632" r="520"/></clipPath>
</defs>`;
// ---- latar: hitam, halo emas, habuk terapung, tanah dengan rumput ----
const dust = (t, n = 40) => { let s = ''; for (let i = 0; i < n; i++) { const y = 1920 - ((rnd(i) * 1920 + t * (18 + 40 * rnd(i + 50))) % 1920), x = rnd(i + 9) * 1080 + Math.sin(t * .7 + i) * 18; s += C(x.toFixed(1), y.toFixed(1), 1.5 + rnd(i + 3) * 4, GD, `opacity="${(.12 + .3 * Math.abs(Math.sin(t + i))).toFixed(2)}"`); } return s; };
const rays = (x, y, t, o = .1, n = 14) => { let s = ''; for (let i = 0; i < n; i++) s += D('M0 0L-70 -1300L70 -1300Z', GD, `transform="rotate(${(i * 360 / n + t * 7).toFixed(2)})"`); return g(`translate(${x} ${y})`, s, o); };
const bg = (t, x = 540, y = 950, r = 900) => R(0, 0, 1080, 1920, 0, BG) + E(x, y, r, r, 'url(#halo)') + dust(t);
const ground = (y, dx = 0, grass = true) => { let s = ''; if (grass) for (let i = 0; i < 26; i++) { const x = ((rnd(i) * 1300 + dx * .6) % 1300 + 1300) % 1300 - 110, h = 60 + rnd(i + 30) * 150, l = (rnd(i + 60) - .5) * 110; s += D(`M${x} ${y + 20}Q${x + l * .2} ${y - h * .6} ${x + l} ${y - h}Q${x + l * .5 + 16} ${y - h * .5} ${x + 18} ${y + 20}Z`, i % 3 ? '#2b2410' : '#4a3a14'); }
  s += D(`M-20 ${y + 12}Q270 ${y - 16} 540 ${y + 4}T1100 ${y}V1940H-20Z`, 'url(#soil)');
  for (let i = 0; i < 24; i++) { const x = ((rnd(i + 200) * 1200 + dx) % 1200 + 1200) % 1200 - 60, yy = y + 40 + rnd(i + 230) * 360, r = 7 + rnd(i + 260) * 20; s += E(x, yy, r * 1.4, r, i % 2 ? '#5a3c18' : '#3d2810') + E(x - r * .3, yy - r * .35, r * .6, r * .3, '#8a6330'); } return s; };
// ---- logo asal (raster), dibuka dari mentol ke luar ----
const logo = (x, y, w, k = 1, t = 0) => { const z = w / 1254; return `<g transform="translate(${x} ${y}) scale(${z}) translate(-627 -632)">` + (k < 1 ? `<clipPath id="lr"><circle cx="627" cy="290" r="${1000 * out(k)}"/></clipPath>` : '') + `<g ${k < 1 ? 'clip-path="url(#lr)"' : ''}><image href="assets/logo.jpg" width="1254" height="1254" mask="url(#lm)"/></g>${C(627, 290, 210, 'url(#halo)', `opacity="${(.45 + .35 * Math.sin(t * 5)).toFixed(2)}"`)}</g>`; };
const badge = t => `<g transform="translate(540 205) scale(.17) translate(-626 -632)"><circle cx="626" cy="632" r="520" fill="#050608"/><g clip-path="url(#lc)"><image href="assets/logo.jpg" width="1254" height="1254"/></g></g>`;
// ---- kapsyen ikut sebutan ----
const CAP = (() => { const o = []; let c = []; WORDS.forEach((w, i) => { c.push(i); const nx = WORDS[i + 1]; if (/[.,!?]$/.test(w[0]) || !nx || c.map(j => WORDS[j][0]).join(' ').length + nx[0].length > 21) { o.push(c); c = []; } }); if (c.length) o.push(c); return o; })();
const caption = (t, y = 1545) => { const q = CAP.find((c, i) => t >= w0(c[0]) - .06 && t < (CAP[i + 1] ? Math.min(w0(CAP[i + 1][0]) - .06, w1(c[c.length - 1]) + .5) : w1(c[c.length - 1]) + .4)); if (!q) return '';
  const z = 54, tx = q.map(i => WORDS[i][0].toUpperCase()), w = tx.join(' ').length * z * .72 + 90, k = back(P(t, w0(q[0]) - .06, .2), 1.2);
  return g(at(540, y, .85 + .15 * k), R(-w / 2, -66, w, 100, 24, '#000000c8', `stroke="${GD2}" stroke-width="3"`) + M(tx.map((s, n) => `<tspan fill="${t >= w0(q[n]) - .02 ? GD : W}">${s}</tspan>`).join(' '), 0, 4, z, 900)); };
// ---- peralihan: helaian buku emas menyapu skrin. Babak bertukar ketika skrin tertutup (a + .2) ----
const TR = .2;
const wipe = (t, a) => { const k = (t - a) / (TR * 2); if (k <= 0 || k >= 1) return ''; let s = '';
  [['url(#goldH)', 0], ['#fff6df', .06], ['#0c0a08', .12]].forEach(([f, d], i) => { const q = cl((k - d) / (1 - .12)), x = mix(-1750, 1500, q), w = 1650 - i * 170; s += D(`M${x} -20H${x + w}Q${x + w - 330} 960 ${x + w - 60} 1940H${x - 60}Q${x - 330} 960 ${x} -20Z`, f); }); return s; };
// ---- semut (menghadap kanan). Toraks di 0,0; tanah di y=150. o: head sudut kepala, sq merendah, lift 0-1 kaki depan naik, ph fasa jalan, sad ----
const leg = (hx, hy, kx, ky, fx, fy, c, w) => L(`M${hx} ${hy}L${kx.toFixed(1)} ${ky.toFixed(1)}`, c, w) + L(`M${kx.toFixed(1)} ${ky.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}`, c, w * .62) + L(`M${fx.toFixed(1)} ${fy.toFixed(1)}l16 2`, c, w * .5);
const ant = (t, o = {}) => { const { head = 0, sq = 0, lift = 0, ph = null, sad = 0, tilt = 0 } = o, b = sq; let far = '', near = '';
  [[-42, -150], [0, 10], [44, 130]].forEach(([hx, fx], i) => [0, 1].forEach(n => { const s = ph == null ? 0 : Math.sin(ph + (i + n) * Math.PI), u = ph == null ? 0 : Math.max(0, Math.cos(ph + (i + n) * Math.PI)) * 22;
    let F = fx + (n ? 0 : 34) + s * 34, Y = 150 - u, kx = mix(hx, F, .62), ky = -48 + b * .9 + (n ? 0 : -8); if (i == 2 && lift) { F = mix(F, 120 + (n ? 0 : 40), lift); Y = mix(Y, -205, lift); kx = mix(kx, 150 + (n ? 0 : 26), lift); ky = mix(ky, -70, lift); }
    const c = leg(hx, 14 + b, kx, ky, F, Y, n ? '#8a3c12' : '#54220b', n ? 19 : 16); if (n) near += c; else far += c; }));
  const hd = E(58, -8, 62, 54, 'url(#body)') + D('M96 -40Q150 -40 150 -4Q134 -18 104 -14Z', '#7a3110') + D('M96 24Q150 26 152 -2Q134 12 104 6Z', '#93411a') + L('M70 -52Q92 -110 150 -112' , '#7a3110', 9) + L(`M150 -112Q190 -108 ${206 + Math.sin(t * 9) * 8} ${-84 + Math.cos(t * 7) * 8}`, '#93411a', 8) + L(`M52 -56Q60 -120 112 -136Q150 -140 ${168 + Math.cos(t * 8) * 8} -122`, '#54220b', 8)
    + E(62, -20, 17, 21, '#120603') + C(68, -28, 6, '#fff') + (sad ? L('M40 -50L78 -38', '#2a0d03', 7) + D(`M50 ${2 + (t * 40) % 26}q-9 14 0 18q9 -4 0 -18`, '#9fd8ff') : L('M44 -40L80 -46', '#2a0d03', 6)) + E(40, -36, 20, 9, '#ffc58a', 'opacity=".45" transform="rotate(-24 40 -36)"');
  return g(`rotate(${tilt})`, far + g(`translate(0 ${b})`, g('rotate(-8 -80 10)', E(-196, 6, 122, 80, 'url(#body)') + [-250, -205, -158].map(x => L(`M${x} ${-66 + Math.abs(x + 200) * .16}Q${x + 22} 6 ${x} ${74 - Math.abs(x + 200) * .16}`, '#3d1405', 7, 'opacity=".55"')).join('') + E(-220, -36, 56, 18, '#ffc58a', 'opacity=".35"')) + E(-72, 6, 22, 26, 'url(#body)') + E(4, 0, 74, 42, 'url(#body)') + E(-4, -20, 40, 11, '#ffc58a', 'opacity=".35"') + E(84, -8, 17, 16, '#c65f22') + g(`translate(88 -10) rotate(${head})`, hd)) + near); };
// ---- batu besar, pusat 0,0, lebih kurang 600x480 ----
const rock = (c = '') => D('M-290 60L-250 -120L-130 -225L60 -240L225 -160L300 -10L262 150L130 226L-110 232L-240 176Z', 'url(#rock)', 'stroke="#2a241d" stroke-width="8" stroke-linejoin="round"') + D('M-250 -120L-130 -225L60 -240L-20 -130L-170 -70Z', '#fff', 'opacity=".22"') + D('M262 150L130 226L-110 232L-240 176L-60 150L150 110Z', '#000', 'opacity=".28"') + L('M-20 -130L-170 -70L-200 40M225 -160L150 -90', '#3c352c', 6, 'opacity=".6"') + c;
// ---- orang (pandangan depan), kaki di y=0, tinggi ~560. up 0-1 tangan ke atas ----
const man = (t, up = 0, st = 0, face = 0) => { const s = Math.sin(t * 34) * 2.5 * st, q = st * 12, hy = mix(-250, -590, up), hx = mix(120, 118, up), ey = mix(-320, -470, up), ex = mix(118, 138, up);
  return R(-62, -230 + q, 52, 230 - q, 18, '#2c3346') + R(10, -230 + q, 52, 230 - q, 18, '#262c3d') + D('M-72 0h70v-16q-6 -18 -40 -18q-30 4 -30 34ZM72 0h-70v-16q6 -18 40 -18q30 4 30 34Z', CR) + g(`translate(${s} ${q})`, R(-16, -470, 32, 50, 10, '#b97a4e') + D('M-86 -432Q0 -462 86 -432L68 -216H-68Z', 'url(#gold)') + D('M-86 -432Q-40 -446 -30 -448L-20 -216H-68Z', '#fff', 'opacity=".18"')
    + [-1, 1].map(d => L(`M${d * 74} -414L${d * ex} ${ey}`, d < 0 ? '#e0a126' : '#c98a1f', 40) + L(`M${d * ex} ${ey}L${d * hx} ${hy}`, '#d99a6c', 30) + C(d * hx, hy, 23, '#d99a6c')).join('')
    + E(0, -512, 50, 58, '#d99a6c') + D('M-52 -512Q-58 -580 0 -580Q58 -580 52 -512Q44 -546 20 -550Q-20 -544 -40 -548Q-50 -534 -52 -512Z', '#1d1410') + C(-18, -512, 6, K) + C(18, -512, 6, K) + (face ? L('M-32 -534L-10 -526M32 -534L10 -526', K, 6) + R(-20, -492, 40, 16, 6, W, `stroke="${K}" stroke-width="4"`) + D(`M58 ${-540 + (t * 60) % 40}q-9 14 0 18q9 -4 0 -18`, '#9fd8ff') : L('M-16 -486Q0 -472 16 -486', K, 6))); };
const car = (c, c2) => D('M-215 40Q-226 -8 -180 -18L-118 -30Q-76 -92 -20 -94H50Q100 -92 140 -30L190 -20Q222 -12 215 40Z', c) + D('M-94 -32Q-62 -74 -22 -76H2V-32ZM18 -76H48Q84 -74 112 -32H18Z', '#1a2230') + D('M-94 -32Q-62 -74 -40 -76L-66 -32Z', '#fff', 'opacity=".25"') + R(-215, 6, 430, 14, 6, c2) + R(186, -10, 26, 16, 6, '#ffe9a8') + R(-214, -8, 20, 16, 5, RED) + [-125, 125].map(x => C(x, 42, 42, '#15161a') + C(x, 42, 21, '#b9bcc4') + C(x, 42, 7, '#15161a')).join('');
const $s = document.getElementById('s');
const play = scenes => { window.draw = t => { let i = 0; SCENES.forEach((a, n) => { if (t >= a) i = n; }); let s = DEFS + scenes[i](t, SCENES[i]); if (i < scenes.length - 1) s += badge(t); s += caption(t); SCENES.slice(1).forEach(a => s += wipe(t, a - TR)); $s.innerHTML = s; };
  window.ready = Promise.all([document.fonts.load('20px Anton'), document.fonts.load('900 20px Mont'), new Promise(r => { const m = new Image(); m.onload = r; m.src = 'assets/logo.jpg'; })]).then(() => draw(0));
  if (!location.search.includes('r')) { const t0 = performance.now(); ready.then(function f() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(f); }); } };
