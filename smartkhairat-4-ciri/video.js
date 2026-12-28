// SmartKhairat: 4 Ciri. Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 33;
// Permulaan babak
const S = { f1: 5.0, f2: 9.4, f3: 13.3, f4: 18.0, g: 22.2, h: 27.8 };
// Masa sebutan dalam video (VO)
const Q = { ini: 1.87, jenama: 3.0, satu: 5.38, ahli: 6.28, teratur: 7.1, dua: 9.85, rekod: 10.62, mudah: 11.7,
  tiga: 13.66, qr: 14.5, kad: 15.25, ada: 16.25, empat: 18.37, laporan: 19.18, anda: 20.4,
  kekal: 22.6, percuma: 23.3, untuk: 24.0, seratus: 26.4, jom: 28.2, url: 28.65, ciri: 30.0 };
const G = '#00691b', G2 = '#0b8f22', DK = '#0c1f12', Y = '#ffcf2e', MINT = '#e3f7ea', RED = '#ff5a5f', DEEP = '#004d17';

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, inn = x => x ** 3;
const back = (x, s = 1.7) => x <= 0 ? 0 : 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const mix = (a, b, k) => a + (b - a) * k;
const g = (tf, c, o = 1) => o <= 0.001 ? '' : `<g transform="${tf}" opacity="${o.toFixed(3)}">${c}</g>`;
const at = (x, y, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, .0001).toFixed(4)})`;
const T = (s, x, y, z, w = 800, f = DK, extra = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" letter-spacing="${(-z * .018).toFixed(2)}" ${extra}>${s}</text>`;
const TL = (s, x, y, z, w = 700, f = DK) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
const W = (s, x, y, z, f = G) => `<text x="${x}" y="${y}" font-size="${z}" font-family="Tulis" fill="${f}" text-anchor="middle">${s}</text>`;
const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const L = (d, c, w, k = 1, e = '') => k <= 0 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${k >= 1 ? 'none' : k.toFixed(4) + ' 2'}" ${e}/>`;
// teks naik masuk
const up = (t, a, c, dy = 50) => { const k = P(t, a, .45); return g(`translate(0 ${((1 - out(k)) * dy).toFixed(1)})`, c, out(cl(k * 1.6))); };
const pop = (t, a, x, y, c, r = 0, s = 1) => g(at(x, y, s * back(P(t, a, .45)), r), c, P(t, a, .08));

// ---- aset ----
const person = f => `<circle cx="0" cy="-15" r="11" fill="${f}"/><path d="M-20 20v-6a20 17 0 0 1 40 0v6z" fill="${f}"/>`;
const check = (r, f, k = 1) => C(0, 0, r, f) + L(`M${-r * .42} ${r * .04}L${-r * .1} ${r * .36}L${r * .45} ${-r * .32}`, '#fff', r * .24, k);
// Tanda logo (dijejak dari poster), pusat (0,0), lebar bulatan ~ 960
const logo = (t, a) => {
  const ring = io(P(t, a, .7)), d = P(t, a + .25, .6), tx = out(P(t, a + .55, .4));
  return `<g transform="translate(-542 -522)">${C(542, 522, 470, '#fff')}<g transform="rotate(-90 542 522)">${ring > 0 ? `<circle cx="542" cy="522" r="477" fill="none" stroke="${G}" stroke-width="18" pathLength="1" stroke-dasharray="${ring >= 1 ? 'none' : ring + ' 2'}"/>` : ''}</g>
  <clipPath id="lc${a}"><rect x="200" y="${650 - 560 * io(d)}" width="700" height="${560 * io(d) + .01}"/></clipPath><path clip-path="url(#lc${a})" d="${LOGO.dome}" fill="url(#gg)"/>
  <g opacity="${tx}" transform="translate(0 ${(1 - tx) * 40})"><path d="${LOGO.smart}" fill="#0b0b0b"/><path d="${LOGO.khairat}" fill="${G2}"/></g></g>`;
};
const wordmark = (x, y, z) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" text-anchor="middle" letter-spacing="${-z * .02}"><tspan fill="#0b0b0b">SMART</tspan><tspan fill="${G}">KHAIRAT</tspan></text>`;
const DOME = 'M0,-640 C90,-430 330,-330 470,-190 C590,-70 600,90 560,230 L560,60000 L-560,60000 L-560,230 C-600,90 -590,-70 -470,-190 C-330,-330 -90,-430 0,-640Z';
// Peralihan: bukaan berbentuk kubah
const iris = (id, k, c, y = 1000) => k <= 0 ? '' : k >= 1 ? c : `<clipPath id="${id}"><path d="${DOME}" transform="${at(540, y, 3.1 * inn(k) + .02 + .4 * out(k))}"/></clipPath><path d="${DOME}" transform="${at(540, y, 3.1 * inn(k) + .06 + .45 * out(k))}" fill="${Y}"/><g clip-path="url(#${id})">${c}</g>`;
const star8 = (x, y, r, c, w) => { const q = [0, 45].map(a => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(${a})"/>`).join(''); return `<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="${w}">${q}<circle r="${r * .55}"/></g>`; };
const pattern = (c, o, t) => { let s = ''; for (let i = -1; i < 6; i++) for (let j = -1; j < 10; j++) s += star8(i * 220 + (j % 2 ? 110 : 0), j * 215, 72, c, 3); return `<g opacity="${o}" transform="translate(${-t * 6} ${-t * 8})">${s}</g>`; };
const moon = (x, y, r, f) => `<path transform="translate(${x} ${y})" d="M${r * .5} ${-r * .8}A${r} ${r} 0 1 0 ${r * .5} ${r * .8}A${r * .8} ${r * .8} 0 1 1 ${r * .5} ${-r * .8}Z" fill="${f}"/>`;
const skyline = (f, y) => `<g transform="translate(0 ${y})" fill="${f}"><path d="M610 0v-120h20c0-110 90-130 120-200c30 70 120 90 120 200h20V0z"/><rect x="745" y="-352" width="10" height="40"/>${moon(750, -372, 20, f)}<path d="M930 0v-330h-12v-22h12v-70c0-26 22-34 30-60c8 26 30 34 30 60v70h12v22h-12V0z"/><path d="M1020 0v-70c0-60 50-70 64-110V0z"/><path d="M70 0v-190h-9v-16h9v-46c0-20 16-24 22-44c6 20 22 24 22 44v46h9v16h-9V0z"/><path d="M150 0v-60c0-60 60-70 78-110c18 40 78 50 78 110V0z"/></g>`;
const hills = (t, a, b) => { const w = Math.sin(t * .7) * 14; return `<path d="M0 ${1690 + w}C260 ${1590 - w} 520 ${1760 + w} 1080 ${1560 - w}V1920H0Z" fill="${a}"/><path d="M0 ${1830 - w}C330 ${1860 + w} 640 ${1800 - w} 1080 ${1640 + w}V1920H0Z" fill="${b}"/>`; };

const qr = (z) => { const n = LOGO.qr.length, u = z / n; let d = ''; LOGO.qr.forEach((r, y) => [...r].forEach((v, x) => { if (v == '1') d += `M${(x * u).toFixed(2)} ${(y * u).toFixed(2)}h${(u + .3).toFixed(2)}v${(u + .3).toFixed(2)}h${(-u - .3).toFixed(2)}z`; })); return `<path d="${d}" fill="${DEEP}"/>`; };
const NAMA = ['Ahmad', 'Siti', 'Yusof', 'Aminah', 'Hafiz', 'Zainab'], COL = ['#38b34e', '#ffb400', '#3c86b8', '#e4736c', '#8a5bb0', '#0b8f22'];

// ---- ikon ciri (dalam bulatan r=100) ----
const ICON = [
  (f = '#fff') => g('translate(0 6) scale(1.75)', g('translate(-26 4) scale(.8)', person(f), .75) + g('translate(26 4) scale(.8)', person(f), .75) + person(f)),
  (f = '#fff', b = G2) => `<path d="M-50 -58H28L50 -36V58H-50Z" fill="${f}" stroke="${f}" stroke-width="12" stroke-linejoin="round"/>` + R(-32, -34, 46, 10, 5, b) + R(-32, -8, 62, 10, 5, b) + R(-32, 18, 34, 10, 5, b) + g('translate(38 42)', C(0, 0, 32, Y) + T('RM', 0, 10, 28, 900)),
  (f = '#fff', b = G2) => [[-54, -54], [8, -54], [-54, 8]].map(([x, y]) => R(x, y, 46, 46, 8, f) + R(x + 11, y + 11, 24, 24, 3, b)).join('') + R(10, 10, 18, 18, 3, f) + R(36, 10, 18, 18, 3, f) + R(23, 36, 18, 18, 3, f),
  (f = '#fff') => R(-52, 6, 26, 48, 6, f) + R(-13, -22, 26, 76, 6, f) + R(26, -54, 26, 108, 6, Y)];
const JUDUL = ['Urus ahli', 'Rekod sumbangan', 'QR & kad ahli', 'Laporan asas'];
// nombor besar masuk, kemudian mengecil di atas; tajuk ciri muncul bila disebut
function head(t, n, a, b, sub, c1, c2, c3) {
  const k = back(P(t, a - .12, .4), 1.4), m = io(P(t, b - .32, .4)), z = mix(1, .3, m) * k, y = mix(860, 235, m);
  return g(at(540, y, z, (1 - k) * -40), C(0, 0, 330, c1) + C(0, 0, 330, 'none', `stroke="${c2}" stroke-width="10" opacity=".35"`) + T(n, 0, 165, 470, 900, c2), cl(k * 3))
    + up(t, b - .08, T(JUDUL[n - 1], 540, 455, JUDUL[n - 1].length > 14 ? 116 : 136, 900, c3)) + up(t, b + .35, T(sub, 540, 535, 62, 500, c3, 'opacity=".85"'));
}
// ---- A: hook, 4 jubin ----
const TX = [300, 780, 300, 780], TY = [850, 850, 1290, 1290];
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .45, t) + hills(t, '#d3f1dd', '#a9dfba');
  s += T('Nak urus khairat', 540, 300, 112, 800) + R(140, 352, 800 * out(P(t, .55, .45)), 150, 18, Y) + T('lebih mudah?', 540, 466, 132, 900, G);
  const w = up(t, Q.ini, T('4 ciri dalam SmartKhairat Free', 540, 580, 62, 700)); s += w;
  for (let i = 0; i < 4; i++) {
    const f = P(t, Q.ini + .25 + i * .32, .45), sx = Math.abs(Math.cos(Math.PI * io(f))), side = f > .5, bob = Math.sin(t * 2.4 + i * 1.3) * 7, z = P(t, S.f1 - .1, .5);
    if (i == 0 && z > 0) continue;
    s += `<g transform="translate(${TX[i]} ${TY[i] + bob}) scale(${Math.max(sx, .02)} 1)">` + R(-205, -192, 410, 400, 56, '#00000014', 'transform="translate(0 14)"') + (side ? R(-205, -200, 410, 400, 56, '#fff') + g('translate(0 -48)', C(0, 0, 105, 'url(#gg)') + ICON[i]()) + T(JUDUL[i], 0, 135, i == 1 ? 46 : 54, 800) : R(-205, -200, 410, 400, 56, 'url(#gg)') + T('?', 0, 85, 240, 900, i % 3 ? Y : '#fff')) + '</g>';
  }
  return s;
}
// ---- 1: urus ahli: kad bersepah -> tersusun ----
const N8 = [...NAMA, 'Rahman', 'Laila'], C8 = [...COL, '#d9694f', '#3c86b8'];
const MESS = [[230, 760, -24], [760, 700, 17], [480, 900, 8], [850, 1010, -19], [250, 1130, 21], [640, 1230, -11], [330, 1420, 13], [800, 1440, -22]];
function F1(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#deep)') + pattern('#fff', .07, t) + head(t, 1, Q.satu, Q.ahli, 'dengan lebih teratur', '#fff', G, '#fff');
  N8.forEach((n, i) => {
    const a = back(P(t, Q.ahli + .02 + i * .04, .4), 1.3), m = back(P(t, Q.teratur + i * .06, .55), 1.1); if (a <= 0) return;
    const [mx, my, r] = MESS[i], gx = 292 + (i % 2) * 496, gy = 735 + (i >> 1) * 220, wob = (1 - cl(m)) * Math.sin(t * 5 + i * 2) * 5;
    const c = R(-228, -92, 456, 196, 34, '#00000030') + R(-228, -96, 456, 192, 34, '#fff') + g('translate(-145 0)', C(0, 0, 60, C8[i] + '33') + g('scale(1.6)', person(C8[i]))) + TL(n, -66, 2, 48, 800) + R(-66, 24, 150, 16, 8, '#d5e6db') + g(at(172, -44, back(P(t, Q.teratur + .5 + i * .07, .3))), check(32, G2, P(t, Q.teratur + .58 + i * .07, .22)));
    s += g(at(mix(mx, gx, m), mix(my, gy, m), a * mix(.9, 1, m), r * (1 - m) + wob), c);
  });
  return s;
}
// ---- 2: rekod sumbangan: tabung + rekod ----
function F2(t) {
  let s = R(0, 0, 1080, 1920, 0, '#ffd23f') + pattern('#e9ae00', .35, t) + head(t, 2, Q.dua, Q.rekod, 'dengan mudah', G, '#fff', DK);
  const k = back(P(t, Q.rekod + .05, .45), 1.2); if (k <= 0) return s;
  const drops = [0, 1, 2, 3].map(i => Q.rekod + .35 + i * .42), hit = drops.reduce((m, a) => m + Math.exp(-Math.max(0, t - a - .38) * 12) * (t > a + .38 ? 1 : 0), 0);
  drops.forEach((a, i) => { const u = P(t, a, .4); if (u > 0 && u < 1) s += g(at(540, mix(665, 830, inn(u)), 1, 0), `<ellipse rx="${20 + 42 * Math.abs(Math.cos(u * 7 + i))}" ry="62" fill="#fff3b8" stroke="#a86f00" stroke-width="9"/>`); });
  s += g(at(540, 985, k), `<g transform="scale(${1 + hit * .03} ${1 - hit * .04})">` + R(-250, -150, 500, 300, 46, '#00000022', 'transform="translate(0 18)"') + R(-250, -150, 500, 300, 46, 'url(#gg)') + R(-275, -185, 550, 78, 28, DEEP) + R(-95, -160, 190, 24, 12, '#001d08') + T('TABUNG', 0, 15, 74, 900, '#fff') + T('KHAIRAT', 0, 92, 74, 900, Y) + '</g>');
  s += g(`translate(0 ${(1 - out(P(t, Q.rekod + .2, .5))) * 700})`, R(110, 1200, 860, 440, 40, '#00000018', 'transform="translate(0 14)"') + R(110, 1200, 860, 440, 40, '#fff') + [0, 1, 2, 3].map(i => { const q = P(t, drops[i] + .38, .3); return R(150, 1227 + i * 100, 780, 84, 22, '#f1f8f3') + (q > 0 ? g(`translate(${(1 - out(q)) * -80} 0)`, g(at(200, 1269 + i * 100, 1.1), person(COL[i])) + TL(NAMA[i], 255, 1285 + i * 100, 46, 800) + R(620, 1243 + i * 100, 210, 52, 26, '#dff5e5') + T('Diterima', 725, 1280 + i * 100, 36, 700, G), out(q)) + g(at(880, 1269 + i * 100, back(P(t, drops[i] + .5, .3))), check(27, G2)) : ''); }).join(''));
  return s;
}
// ---- 3: QR & kad ahli ----
function F3(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .45, t) + hills(t, '#d3f1dd', '#a9dfba') + head(t, 3, Q.tiga, Q.qr, 'dua-dua ada', 'url(#gg)', '#fff', G);
  const k = back(P(t, Q.qr + .05, .4), 1.2);
  if (k > 0) {
    const n = LOGO.qr.length, z = 380, u = z / n; let d = '';
    LOGO.qr.forEach((r, y) => [...r].forEach((v, x) => { if (v != '1') return; const e = P(t, Q.qr + .1 + (x + y) / (2 * n) * .7, .15), w = (u + .3) * e; if (e > 0) d += `M${(x * u + (u - w) / 2).toFixed(1)} ${(y * u + (u - w) / 2).toFixed(1)}h${w.toFixed(1)}v${w.toFixed(1)}h${(-w).toFixed(1)}z`; }));
    s += g(at(540, 830, k), R(-240, -240, 480, 480, 48, '#00000014', 'transform="translate(0 16)"') + R(-240, -240, 480, 480, 48, '#fff', `stroke="${G2}" stroke-width="10"`) + `<path transform="translate(-190 -190)" d="${d}" fill="${DEEP}"/>`);
    const v = P(t, Q.kad + .6, 1.6); if (v > 0 && v < 1) s += R(290, 610 + 420 * Math.sin(Math.PI * v), 500, 10, 5, Y);
  }
  const c = P(t, Q.kad, .5), e = out(c), fl = Math.cos(Math.PI * 2 * io(P(t, Q.kad, .7)));
  if (c > 0) s += `<g transform="translate(540 ${1370 + (1 - e) * 700}) rotate(${-3 * e}) scale(${Math.max(.03, Math.abs(fl))} 1)">` + R(-370, -205, 740, 420, 44, '#00000020', 'transform="translate(0 16)"') + R(-370, -205, 740, 410, 44, 'url(#gg)') + (fl > 0 ? `<g opacity=".16">${star8(280, 110, 90, '#fff', 5)}</g>` + TL('KAD AHLI', -320, -128, 50, 900, Y) + T('SMARTKHAIRAT', 205, -130, 32, 800, '#fff') + R(-320, -85, 210, 240, 26, '#fff') + g(at(-215, 48, 3), person(G2)) + TL('Ahmad', -75, -15, 72, 800, '#fff') + TL('Ahli Khairat', -75, 45, 42, 500, '#d6f5de') + R(-75, 85, 250, 16, 8, '#ffffff66') + R(-75, 117, 170, 16, 8, '#ffffff44') : '') + '</g>';
  s += pop(t, Q.ada, 790, 620, check(62, Y), 8) + pop(t, Q.ada + .22, 895, 1545, check(62, Y), 8);
  return s;
}
// ---- 4: laporan asas ----
function F4(t) {
  let s = R(0, 0, 1080, 1920, 0, '#063d18') + pattern('#fff', .06, t) + C(540, 1100, 620, '#0b8f2226') + head(t, 4, Q.empat, Q.laporan, 'untuk organisasi anda', Y, DK, '#fff');
  const k = out(P(t, Q.laporan + .05, .5)); if (k <= 0) return s; const a = Q.laporan + .35;
  let c = R(-400, -500, 800, 1030, 44, '#00000040', 'transform="translate(0 20)"') + R(-400, -500, 800, 1030, 44, '#c98d4b') + R(-360, -450, 720, 940, 20, '#fff') + R(-130, -535, 260, 90, 26, '#8b97a0') + C(0, -505, 16, '#fff') + T('Laporan Khairat', 0, -360, 60, 900);
  c += [.3, .46, .4, .62, .78, 1].map((h, i) => { const b = back(P(t, a + i * .1, .45), 1.2); return R(-310 + i * 106, 60 - 350 * h * b, 80, Math.max(0, 350 * h * b), 14, i == 5 ? Y : i % 2 ? G2 : '#38b34e'); }).join('') + R(-325, 62, 650, 8, 4, '#d5e6db');
  c += L('M-270 -75L-164 -130L-58 -112L48 -190L154 -245L260 -320', DEEP, 11, out(P(t, a + .6, .6)));
  c += ['Ahli', 'Sumbangan'].map((n, i) => `<g transform="translate(${-180 + i * 360} 220) rotate(-90)"><circle r="78" fill="none" stroke="#e0f2e6" stroke-width="30"/><circle r="78" fill="none" stroke="${i ? '#ffb400' : G2}" stroke-width="30" pathLength="1" stroke-linecap="round" stroke-dasharray="${(i ? .62 : .78) * out(P(t, a + .6 + i * .15, .8)) + .001} 2"/></g>` + g(`translate(${-180 + i * 360} 220)`, i ? T('RM', 0, 17, 46, 900) : g('scale(1.35)', person(G2))) + T(n, -180 + i * 360, 375, 46, 800)).join('') + [0, 1].map(i => R(-310, 415 + i * 28, i ? 380 : 620, 12, 6, '#dfe9e2')).join('');
  s += g(at(540, 1110 + (1 - k) * 1100, 1, (1 - k) * 12 - 1.5), c);
  const m = P(t, Q.anda - .1, 1.7), mk = back(P(t, Q.anda - .1, .35)); if (mk > 0) s += g(at(mix(300, 770, io(m)), 1010 - Math.sin(Math.PI * m) * 170, mk), `<path d="M70 70L160 160" stroke="${DK}" stroke-width="42" stroke-linecap="round"/>` + C(0, 0, 105, '#ffffff33', `stroke="${Y}" stroke-width="22"`));
  return s;
}
// ---- G: kekal percuma, 100 individu ----
const RING = []; [[250, 22], [345, 33], [440, 45]].forEach(([r, n]) => { for (let i = 0; i < n; i++) RING.push([r * Math.sin(i / n * 6.2832), -r * Math.cos(i / n * 6.2832)]); });
function GG(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .4, t) + hills(t, '#d3f1dd', '#a9dfba');
  s += up(t, Q.kekal - .1, T('Kekal', 540, 235, 92, 800)); const k = P(t, Q.percuma - .1, .35);
  if (k > 0) s += g(at(540, 365, mix(2.2, 1, back(k, 1.2)), -3), R(-375, -88, 750, 176, 50, 'url(#gg)') + T('PERCUMA', 0, 48, 138, 900, '#fff'), cl(k * 4));
  s += up(t, Q.untuk, T('untuk organisasi kecil sehingga', 540, 560, 60, 600, '#26382c'));
  const n = Math.round(100 * io(P(t, Q.untuk + .2, Q.seratus - Q.untuk - .1)));
  RING.forEach(([x, y], i) => { const on = i < n, a = on ? cl((n - i) / 8 + P(t, Q.seratus - .1, .3)) : 0; s += g(at(540 + x, 1110 + y, 1.1 * (on ? 1 + .5 * Math.sin(Math.PI * a) : 1)), person(on ? (i % 6 == 2 ? '#ffb400' : G2) : '#c3e6cf'), P(t, Q.untuk, .3)); });
  const h = Math.sin(Math.PI * P(t, Q.seratus, .4)); s += up(t, Q.untuk + .1, g(at(540, 1110, 1 + .12 * h), T(n, 0, 45, 210, 900, G) + T('individu', 0, 120, 72, 800)));
  return s;
}
// ---- H: seruan tindakan ----
function H(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .4, t) + `<g transform="translate(${-(t - S.h) * 3} 0)" opacity=".8">${skyline('#b9e6c8', 1700)}</g>` + hills(t, '#7fcf93', G);
  s += g(at(540, 440, .5), logo(t, S.h + .15)) + up(t, S.h + .45, wordmark(540, 815, 124)) + up(t, S.h + .6, T('Urus Khairat. Lebih Mudah.', 540, 895, 60, 600, '#26382c'));
  const u = 'www.smartkhairat.org', n = Math.round(u.length * P(t, Q.url, 1.0)), cur = t < 30.6 && Math.floor(t * 3) % 2 == 0, pu = 1 + (t > 30.6 ? .025 * Math.sin((t - 30.6) * 5) : 0);
  s += g(at(540, 1040, back(P(t, Q.jom, .45)) * pu), R(-420, -66, 840, 140, 66, '#00000014', 'transform="translate(0 10)"') + R(-420, -66, 840, 132, 66, 'url(#gg)') + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-345 0)"><circle r="31"/><ellipse rx="13" ry="31"/><path d="M-31 0H31M-27 -15H27M-27 15H27"/></g>` + TL(u.slice(0, n) + (cur ? '|' : ''), -290, 21, 60, 800, '#fff'));
  ['Urus ahli', 'Sumbangan', 'QR & kad', 'Laporan'].forEach((l, i) => s += pop(t, Q.ciri + i * .14, 165 + i * 250, 1255, C(0, 0, 82, '#fff', `stroke="${G2}" stroke-width="7"`) + g('scale(.72)', ICON[i](G2, '#fff')) + T(l, 0, 135, 42, 800)));
  s += pop(t, Q.ciri + .75, 540, 1500, R(-385, -50, 770, 100, 28, Y) + T('FREE selamanya, sehingga 100 individu', 0, 15, 42, 800), -2);
  return s;
}
const DEFS = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9a2b"/><stop offset="1" stop-color="#005c17"/></linearGradient><linearGradient id="bgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcf6e5"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fffa"/><stop offset=".6" stop-color="#cdeffa"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#078a2a"/><stop offset="1" stop-color="#003d12"/></radialGradient></defs>`;
// Peralihan: bulatan warna membuka daripada bawah
const ring = (id, k, c, y = 1250) => { if (k >= 1) return c; const r = 1500 * io(k); return `<clipPath id="${id}"><circle cx="540" cy="${y}" r="${r}"/></clipPath>${C(540, y, r + 40 * (1 - k) + 14, '#fff')}<g clip-path="url(#${id})">${c}</g>`; };
function frame(t) {
  const X = .5; let s = '';
  if (t < S.f1 + X) s += A(t);
  if (t >= S.f1 - .1 && t < S.f2 + X) { const k = io(P(t, S.f1 - .1, .5)), w = mix(410, 1090, k), h = mix(400, 1930, k), x = mix(TX[0] - 205, -5, k), y = mix(TY[0] - 200, -5, k);
    s += k >= 1 ? F1(t) : `<clipPath id="z"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${56 * (1 - k)}"/></clipPath><g clip-path="url(#z)">${F1(t)}</g>`; }
  if (t >= S.f2 && t < S.f3 + X) s += ring('r2', P(t, S.f2, X), F2(t));
  if (t >= S.f3 && t < S.f4 + X) s += ring('r3', P(t, S.f3, X), F3(t));
  if (t >= S.f4 && t < S.g + X) s += ring('r4', P(t, S.f4, X), F4(t));
  if (t >= S.g && t < S.h + .6) s += ring('r5', P(t, S.g, X), GG(t));
  if (t >= S.h) s += iris('i3', P(t, S.h, .6), H(t), 760);
  return DEFS + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), document.fonts.load('40px Tulis')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
