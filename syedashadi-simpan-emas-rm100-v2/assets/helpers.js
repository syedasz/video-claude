// Pembantu SVG umum: masa, bentuk, watak (av), telefon, kursor
const K = '#0b1220', W = '#fff', N = '#050a18', B = '#1f7fe0', LB = '#1f73b7', LN = '#2b3c49', CY = '#23c4ff', PU = '#7b3ff2', Y = '#ffc20e', G = '#5b6780', GR = '#cdd6e6', GL = '#e9eff9', OK = '#14b45c', RED = '#ff3b4e', AM = Y;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const rnd = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const g = (tf, c, o = 1) => o <= .001 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, w = 800, f = K, e = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" letter-spacing="${(-z * .02).toFixed(2)}" ${e}>${s}</text>`;
const TL = (s, x, y, z, w = 700, f = K) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${f}" ${e}/>`;
const D = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c, w, k = 1) => k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k.toFixed(4) + ' 2'}"/>`;
const up = (t, a, c, dy = 50) => { const k = P(t, a, .45); return g(`translate(0 ${((1 - out(k)) * dy).toFixed(1)})`, c, out(cl(k * 1.6))); };
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .45)), r), c, P(t, a, .08));
const check = (r, f, k = 1) => C(0, 0, r, f) + L(`M${-r * .42} ${r * .04}L${-r * .1} ${r * .36}L${r * .45} ${-r * .32}`, W, r * .24, k);
const star = (r, f) => D('M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z', f, `stroke="${f}" stroke-width="${r * .18}" stroke-linejoin="round"`);

const bg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>` + R(0, 0, 1080, 1920, 0, `url(#${id})`);
const dots = (t, c, o = .25) => { let s = ''; for (let i = 0; i < 26; i++) { const y = (rnd(i + 40) * 1920 - t * (20 + rnd(i) * 40) + 3840) % 1920; s += C(rnd(i) * 1080, y, 4 + rnd(i + 9) * 9, c, `opacity="${(o * (.4 + .6 * rnd(i + 3))).toFixed(2)}"`); } return s; };
const cursor = L('', W, 1) + D('M0 0L0 82L22 62L38 98L56 90L40 56L70 54Z', K, 'stroke="#fff" stroke-width="7" stroke-linejoin="round"');
const linkI = (c, w = 13) => `<g transform="rotate(-45)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M-8 -19H-34A19 19 0 0 0 -34 19H-8M8 -19H34A19 19 0 0 1 34 19H8M-18 0H18"/></g>`;
const play = (r, f, c) => C(0, 0, r, f) + D(`M${-r * .3} ${-r * .45}L${r * .5} 0L${-r * .3} ${r * .45}Z`, c, `stroke="${c}" stroke-width="${r * .12}" stroke-linejoin="round"`);
// telefon 520x1000 berpusat 0,0
const phone = (id, c, f = '#0a0a1c') => R(-270, -510, 540, 1020, 76, '#0b0b16', 'stroke="#8d84c9" stroke-width="7"') + `<clipPath id="${id}"><rect x="-246" y="-486" width="492" height="972" rx="56"/></clipPath><g clip-path="url(#${id})">${R(-246, -486, 492, 972, 0, f)}${c}</g>` + R(-60, -466, 120, 26, 13, '#0b0b16');
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(mix(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16).padStart(2, '0')).join('');
