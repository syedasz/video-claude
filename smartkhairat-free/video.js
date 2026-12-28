// SmartKhairat Free: motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 38;
// Permulaan babak
const S = { b: 3.05, c: 10.3, d: 14.95, e: 22.95, f: 30.45 };
// Masa sebutan dalam video (VO)
const Q = {
  guna: 1.35, jenama: 3.75, kekal: 5.3, selamanya: 6.15, untuk: 6.85, seratus: 8.75,
  surau: 11.35, masjid: 12.0, persatuan: 12.75, komuniti: 13.6,
  ahli: 15.1, rekod: 17.4, qr: 19.2, laporan: 21.1,
  sumbangan: 23.2, sukarela: 24.6, server: 26.2, selamat: 27.25, selenggara: 28.2, terima: 29.1,
  layari: 30.8, url: 31.35, nama: 33.36, urus: 34.45, mudah: 35.4, free: 36.2 };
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
const DOME = 'M0,-640 C90,-430 330,-330 470,-190 C590,-70 600,90 560,230 L560,2600 L-560,2600 L-560,230 C-600,90 -590,-70 -470,-190 C-330,-330 -90,-430 0,-640Z';
// Peralihan: bukaan berbentuk kubah
const iris = (id, k, c, y = 1000) => k <= 0 ? '' : k >= 1 ? c : `<clipPath id="${id}"><path d="${DOME}" transform="${at(540, y, 3.1 * inn(k) + .02 + .4 * out(k))}"/></clipPath><path d="${DOME}" transform="${at(540, y, 3.1 * inn(k) + .06 + .45 * out(k))}" fill="${Y}"/><g clip-path="url(#${id})">${c}</g>`;
const star8 = (x, y, r, c, w) => { const q = [0, 45].map(a => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(${a})"/>`).join(''); return `<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="${w}">${q}<circle r="${r * .55}"/></g>`; };
const pattern = (c, o, t) => { let s = ''; for (let i = -1; i < 6; i++) for (let j = -1; j < 10; j++) s += star8(i * 220 + (j % 2 ? 110 : 0), j * 215, 72, c, 3); return `<g opacity="${o}" transform="translate(${-t * 6} ${-t * 8})">${s}</g>`; };
const moon = (x, y, r, f) => `<path transform="translate(${x} ${y})" d="M${r * .5} ${-r * .8}A${r} ${r} 0 1 0 ${r * .5} ${r * .8}A${r * .8} ${r * .8} 0 1 1 ${r * .5} ${-r * .8}Z" fill="${f}"/>`;
const skyline = (f, y) => `<g transform="translate(0 ${y})" fill="${f}"><path d="M610 0v-120h20c0-110 90-130 120-200c30 70 120 90 120 200h20V0z"/><rect x="745" y="-352" width="10" height="40"/>${moon(750, -372, 20, f)}<path d="M930 0v-330h-12v-22h12v-70c0-26 22-34 30-60c8 26 30 34 30 60v70h12v22h-12V0z"/><path d="M1020 0v-70c0-60 50-70 64-110V0z"/><path d="M70 0v-190h-9v-16h9v-46c0-20 16-24 22-44c6 20 22 24 22 44v46h9v16h-9V0z"/><path d="M150 0v-60c0-60 60-70 78-110c18 40 78 50 78 110V0z"/></g>`;
const hills = (t, a, b) => { const w = Math.sin(t * .7) * 14; return `<path d="M0 ${1690 + w}C260 ${1590 - w} 520 ${1760 + w} 1080 ${1560 - w}V1920H0Z" fill="${a}"/><path d="M0 ${1830 - w}C330 ${1860 + w} 640 ${1800 - w} 1080 ${1640 + w}V1920H0Z" fill="${b}"/>`; };

// ---- A: buku & kertas ----
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, '#f4ecdb'), z = 1 + t * .015;
  for (let i = 0; i < 9; i++) s += L(`M0 ${760 + i * 150}C300 ${740 + i * 150} 700 ${790 + i * 150} 1080 ${755 + i * 150}`, '#e8dcc2', 5);
  s += T('Masih urus khairat', 540, 330, 104, 800);
  const m = out(P(t, Q.guna, .4)); s += R(78, 385, 924 * m, 126, 14, Y) + T('guna buku & kertas?', 540, 480, 96, 900);
  const row = (x, i, k) => L(`M${x} ${-228 + i * 62}q14 -26 28 0t28 0t28 0t28 0t28 0t28 0`, '#34507c', 6, k) + L(`M${x + 215} ${-228 + i * 62}q10 -22 20 0t20 0t20 0`, i % 3 ? '#34507c' : '#c04a3f', 6, k);
  const page = (x) => { let q = ''; for (let i = 0; i < 9; i++) q += `<path d="M${x} ${-214 + i * 62}h310" stroke="#c9d6e6" stroke-width="3"/>`; return q + `<path d="M${x + 200} -290v560" stroke="#eba9a2" stroke-width="3"/>`; };
  let b = R(-405, -330, 810, 660, 22, '#7b4a2a') + `<path d="M0 -300C-120 -335 -280 -325 -385 -305V310C-280 290 -120 285 0 315z" fill="#fffdf6"/><path d="M0 -300C120 -335 280 -325 385 -305V310C280 290 120 285 0 315z" fill="#fdf8ea"/><path d="M0 -300V315" stroke="#d9ccb0" stroke-width="7"/>` + page(-355) + page(45);
  for (let i = 0; i < 7; i++) b += row(-350, i, P(t, -1 + i * .16, .3)); for (let i = 0; i < 6; i++) b += row(50, i, P(t, .2 + i * .38, .38));
  const pi = cl((t - .2) / .38, 0, 5.99), pr = Math.floor(pi), pf = pi - pr;
  b += g(at(50 + pf * 270, -232 + pr * 62, 1, 32), '<path d="M0 0l-13 -34h26z" fill="#e9c79a"/><path d="M0 0l-5 -13h10z" fill="#222"/><rect x="-13" y="-210" width="26" height="176" fill="#e0a21c"/><rect x="-13" y="-236" width="26" height="28" rx="6" fill="#e4736c"/>');
  s += g(at(540, 1050, z, -3), b);
  // helaian jatuh
  const sh = [[190, 1390, -16, -1, '#fff'], [880, 1420, 14, -.7, '#fffaf0'], [560, 1470, 5, .25, '#fff'], [140, 800, 19, .7, '#fffaf0'], [930, 830, -13, 1.1, '#fff'], [330, 1500, -24, 1.55, '#fff'], [770, 1520, 21, 1.9, '#fffaf0']];
  sh.forEach(([x, y, r, a, f], i) => { const k = P(t, a, .6); if (k <= 0) return; let q = R(-108, -140, 220, 290, 8, '#0002') + R(-110, -145, 220, 290, 8, f); q += R(-85, -118, 100, 16, 6, '#b9ab8c'); for (let j = 0; j < 6; j++) q += R(-85, -78 + j * 34, j % 2 ? 120 : 165, 8, 4, '#ddd3bd'); if (i % 2) q += `<circle cx="48" cy="95" r="26" fill="none" stroke="#c04a3f" stroke-width="5" opacity=".7"/>`; s += g(at(x + (1 - out(k)) * 80, y - (1 - out(k)) * 700, 1, r + (1 - out(k)) * 60), q); });
  [[180, 640, 120, -14, 1.7], [905, 650, 150, 12, 1.95]].forEach(([x, y, zz, r, a]) => s += pop(t, a, x, y, T('?', 0, zz * .35, zz, 900, '#c04a3f'), r + Math.sin(t * 6) * 4));
  return s;
}
// ---- B: jenama, FREE selamanya, 100 individu ----
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .4, t) + `<g opacity=".5">${skyline('#bfe8cd', 1700)}</g>` + hills(t, '#d3f1dd', '#a9dfba');
  const m = io(P(t, 4.85, .5)), y = mix(760, 330, m);
  s += g(at(540, y, mix(.62, .3, m)), logo(t, S.b + .2));
  s += g(`translate(0 ${mix(0, 60, m)})`, up(t, Q.jenama, wordmark(540, 1200, 124)) + up(t, Q.jenama + .35, T('Urus Khairat. Lebih Mudah.', 540, 1275, 54, 500, '#4a5a50')), 1 - cl(m * 2.5));
  // lencana
  const k = P(t, Q.kekal - .12, .38);
  if (k > 0) {
    const sc = mix(2.6, 1, back(k, 1.2)), sh = k >= 1 ? Math.sin((t - Q.kekal) * 40) * 10 * Math.exp(-(t - Q.kekal - .2) * 9) : 0;
    let b = R(-330, -170, 660, 350, 92, '#0001', 'transform="translate(0 18)"') + R(-330, -170, 660, 340, 90, 'url(#gg)') + T('FREE', 0, 78, 238, 900, '#fff');
    const rb = back(P(t, Q.selamanya, .4)); b += g(`translate(0 165) scale(${Math.max(rb, .001)} 1)`, R(-262, -58, 524, 118, 26, Y) + T('SELAMANYA', 0, 28, 80, 900), P(t, Q.selamanya, .06));
    s += g(at(540 + sh, 735, sc, -7), b, cl(k * 4));
    [[900, 480, -58], [968, 545, -32], [1000, 635, -6]].forEach(([x, yy, r], i) => { const q = out(P(t, Q.kekal + .2 + i * .07, .3)) * (1 + .12 * Math.sin(t * 7 + i)); s += g(at(x, yy, 1, r), R(0, -11, 78 * q, 22, 11, Y)); });
  }
  s += up(t, Q.untuk, T('untuk organisasi kecil sehingga', 540, 1110, 58, 500, '#26382c'));
  const n = Math.round(100 * io(P(t, Q.untuk + .3, Q.seratus - Q.untuk - .1))), hit = P(t, Q.seratus, .35);
  s += up(t, Q.untuk + .2, g(at(540, 1215, 1 + .1 * Math.sin(Math.PI * hit)), T(`${n} individu`, 0, 40, 146, 900, G)));
  s += L('M330 1290C450 1268 620 1268 750 1282', '#ffb400', 11, out(P(t, Q.seratus + .3, .4)));
  for (let i = 0; i < 100; i++) { const c = i % 20, r = Math.floor(i / 20), on = i < n; const age = on ? cl((n - i) / 8 + P(t, Q.seratus - .1, .3)) : 0; s += t < Q.untuk + .2 ? '' : g(at(103 + c * 46, 1348 + r * 54, .78 * (on ? 1 + .5 * Math.sin(Math.PI * age) : 1)), person(on ? (i % 7 == 3 ? '#38b34e' : G2) : '#c3e6cf'), P(t, Q.untuk + .2, .3)); }
  return s;
}
// ---- C: surau, masjid, persatuan, komuniti ----
const win = (x, y, w, h, f = '#0a5c20') => `<path d="M${x} ${y + h}v${-h * .6}q0 ${-h * .3} ${w / 2} ${-h * .4}q${w / 2} ${h * .1} ${w / 2} ${h * .4}v${h * .6}z" fill="${f}"/>`;
const tree = (x, y, s, f = '#2f9e48') => g(at(x, y, s), R(-7, -50, 14, 50, 4, '#8a6242') + C(0, -88, 46, f) + C(-26, -62, 32, f) + C(26, -62, 32, f));
function rise(t, a, x, y, c, s = 1) { const k = P(t, a, .5), b = back(k, 1.5); return k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${s * mix(.75, 1, b)} ${s * Math.max(b, .001)})">${c}</g>`; }
const bSurau = R(-125, -120, 250, 120, 6, '#fff') + `<path d="M-150 -118L0 -215L150 -118z" fill="${G2}"/><path d="M-34 -205c0 -34 26 -40 34 -62c8 22 34 28 34 62z" fill="${Y}"/>` + win(-28, -88, 56, 88) + win(-98, -84, 38, 50) + win(60, -84, 38, 50) + R(-150, -8, 300, 14, 4, '#cfe9d7');
const mnr = x => `<g transform="translate(${x} 0)">${R(-24, -400, 48, 400, 4, '#fff')}${R(-36, -300, 72, 16, 4, G2)}${R(-36, -405, 72, 16, 4, G2)}<path d="M-26 -405v-24c0 -34 20 -40 26 -70c6 30 26 36 26 70v24z" fill="${G2}"/>${win(-9, -375, 18, 46)}${win(-9, -270, 18, 46)}</g>`;
const bMasjid = mnr(-235) + mnr(235) + R(-205, -190, 410, 190, 8, '#fff') + `<path d="M-128 -190c-18 -110 96 -132 128 -222c32 90 146 112 128 222z" fill="url(#gg)"/>` + R(-4, -452, 8, 45, 3, Y) + moon(0, -470, 18, Y) + R(-215, -200, 430, 18, 6, '#cfe9d7') + win(-42, -140, 84, 140) + [-175, -112, 72, 135].map(x => win(x, -120, 40, 70)).join('') + R(-260, -8, 520, 16, 5, '#cfe9d7');
const bDewan = R(-140, -150, 280, 150, 6, '#fff') + `<path d="M-160 -148L-120 -205H120L160 -148z" fill="#e79a2b"/>` + R(-98, -135, 196, 36, 8, G) + T('DEWAN', 0, -108, 28, 800, '#fff') + R(-32, -80, 64, 80, 5, '#0a5c20') + [-118, 62].map(x => R(x, -80, 54, 44, 6, '#bfe3ef')).join('') + R(-160, -8, 320, 14, 4, '#cfe9d7');
const house = (f, r) => R(-80, -95, 160, 95, 6, f) + `<path d="M-98 -92L0 -165L98 -92z" fill="${r}"/>` + R(-18, -62, 36, 62, 4, '#7b4a2a') + R(-64, -70, 32, 32, 5, '#bfe3ef') + R(34, -70, 32, 32, 5, '#bfe3ef');
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + C(860, 640, 74, '#ffe48a') + C(860, 640, 110, '#ffe48a55');
  [[160, 640, 1], [620, 590, .7], [980, 780, .8]].forEach(([x, y, z], i) => s += g(at(x + (t - S.c) * (10 + i * 5), y, z), C(0, 0, 40, '#fff') + C(45, -18, 50, '#fff') + C(95, 0, 38, '#fff') + R(-38, 0, 170, 40, 20, '#fff'), .9));
  const z = 1 + (t - S.c) * .012; let q = `<path d="M-100 1130C250 1060 760 1070 1180 1130V2000H-100Z" fill="#a6dfb4"/>`;
  q += tree(345, 1140, .9, '#4fb765') + tree(765, 1140, .8, '#4fb765') + tree(40, 1160, 1, '#4fb765') + tree(1050, 1160, 1, '#4fb765');
  q += rise(t, Q.masjid, 555, 1165, bMasjid, 1.02) + `<path d="M-100 1230C300 1180 760 1190 1180 1230V2000H-100Z" fill="#7fcf93"/>` + rise(t, Q.surau, 178, 1270, bSurau, 1.02) + rise(t, Q.persatuan, 893, 1270, bDewan, 1.0);
  q += `<path d="M-100 1430C300 1370 760 1370 1180 1430V2000H-100Z" fill="#4fb56a"/>`;
  [['#fff6df', '#d9694f', 150], ['#fff', '#3c86b8', 385], ['#ffeccc', '#8a5bb0', 660], ['#fff', '#d9694f', 910]].forEach(([f, r, x], i) => q += rise(t, Q.komuniti + i * .08, x, 1500 + (i % 2) * 14, house(f, r), 1.05));
  q += tree(268, 1530, .8) + tree(525, 1540, .9) + tree(785, 1530, .8);
  for (let i = 0; i < 9; i++) q += pop(t, Q.komuniti + .25 + i * .05, 110 + i * 105, 1600 + (i % 2) * 22 - Math.abs(Math.sin(t * 5 + i)) * 9, person(['#fff', Y, '#0a5c20', '#ffd9b0'][i % 4]), 0, 1.35);
  s += g(`translate(540 1300) scale(${z}) translate(-540 -1300)`, q);
  s += up(t, S.c + .15, T('Sesuai untuk', 540, 270, 72, 600, '#26382c'));
  const w = [['surau', Q.surau], ['masjid', Q.masjid], ['persatuan', Q.persatuan], ['komuniti kecil', Q.komuniti], ['', 99]];
  w.forEach(([x, a], i) => { if (!x || t < a - .05 || t >= w[i + 1][1] - .05) return; s += g(at(540, 390, back(P(t, a - .05, .3))), T(x, 0, 40, 150, 900, G)); });
  w.slice(0, 4).forEach(([x, a], i) => { const px = [178, 555, 905, 540][i], py = [955, 610, 1005, 1290][i]; if (i == 1) return; s += pop(t, a + .25, px, py, R(-x.length * 11 - 30, -34, x.length * 22 + 60, 68, 34, G) + T(x[0].toUpperCase() + x.slice(1), 0, 13, 40, 700, '#fff'), 0, .92); });
  return s;
}
// ---- D: ciri dalam telefon ----
const F = [[Q.ahli, 'Urus ahli', 'dengan lebih teratur'], [Q.rekod, 'Rekod sumbangan', 'dengan mudah'], [Q.qr, 'QR & kad ahli', 'untuk setiap ahli'], [Q.laporan, 'Laporan asas', 'lihat ringkasan']];
F[2][2] = 'dalam satu tempat'; F[3][2] = 'mudah disemak';
const qr = (z) => { const n = LOGO.qr.length, u = z / n; let d = ''; LOGO.qr.forEach((r, y) => [...r].forEach((v, x) => { if (v == '1') d += `M${(x * u).toFixed(2)} ${(y * u).toFixed(2)}h${(u + .3).toFixed(2)}v${(u + .3).toFixed(2)}h${(-u - .3).toFixed(2)}z`; })); return `<path d="${d}" fill="${DEEP}"/>`; };
const NAMA = ['Ahmad', 'Siti', 'Yusof', 'Aminah', 'Hafiz', 'Zainab'], COL = ['#38b34e', '#ffb400', '#3c86b8', '#e4736c', '#8a5bb0', '#0b8f22'];
const SCR = [
  (t, a) => TL('Senarai Ahli', 40, 160, 46, 800) + NAMA.map((n, i) => { const k = P(t, a + .1 + i * .1, .35); return g(`translate(${(1 - out(k)) * 260} ${205 + i * 122})`, R(30, 0, 500, 104, 24, '#fff') + g(at(92, 52), C(0, 0, 36, COL[i] + '33') + g('scale(.95)', person(COL[i]))) + TL(n, 150, 50, 36, 700) + R(150, 66, 130, 12, 6, '#d5e6db') + g(at(472, 52, back(P(t, a + .55 + i * .12, .3))), check(25, G2, P(t, a + .6 + i * .12, .25))), out(k)); }).join(''),
  (t, a) => TL('Rekod Sumbangan', 40, 160, 46, 800) + NAMA.slice(0, 5).map((n, i) => { const k = P(t, a + .1 + i * .13, .3); return g(`translate(0 ${430 + i * 104 + (1 - out(k)) * 60})`, R(30, 0, 500, 90, 22, '#fff') + g(at(84, 45, .8), C(0, 0, 34, '#ffe9a3') + T('RM', 0, 11, 30, 900, '#a86f00')) + TL(n, 140, 57, 34, 700) + R(340, 22, 168, 46, 23, '#dff5e5') + T('Diterima', 424, 54, 28, 700, G), out(k)); }).join('') + g('translate(30 200)', R(0, 0, 500, 200, 30, 'url(#gg)') + g(at(250, 158), `<path d="M-120 0a120 26 0 0 0 240 0z" fill="#ffffff44"/>` + [0, 1, 2, 3, 4].map(i => { const k = P(t, a + .15 + i * .16, .35); return k <= 0 ? '' : C(-64 + i * 32, -18 - (i % 2) * 34 - (1 - inn(k)) * 220, 28, Y, 'stroke="#e0a200" stroke-width="5"'); }).join(''))),
  (t, a) => TL('Kad Ahli', 40, 160, 46, 800) + g(at(280, 560, back(P(t, a + .05, .45), 1.3)), R(-240, -340, 480, 690, 40, 'url(#gg)') + `<g opacity=".18">${star8(170, -260, 80, '#fff', 4)}${star8(-190, 290, 80, '#fff', 4)}</g>` + g(at(-165, -270), C(0, 0, 46, '#fff') + g(at(0, 4, 1.15), person(G2))) + TL('Ahmad', -100, -272, 44, 800, '#fff') + TL('Ahli Khairat', -100, -232, 30, 500, '#d6f5de') + R(-165, -175, 330, 330, 26, '#fff') + g('translate(-137 -147)', qr(274)) + (() => { const u = P(t, a + .45, .9), y = -160 + 300 * (u < .5 ? io(u * 2) : 1 - io(u * 2 - 1)); return u > 0 && u < 1 ? R(-180, y, 360, 9, 4, Y) + R(-165, y - 40, 330, 40, 0, '#ffcf2e44') : ''; })() + T('SMARTKHAIRAT', 0, 240, 42, 900, '#fff') + T('Imbas untuk semak', 0, 290, 30, 500, '#d6f5de')),
  (t, a) => TL('Laporan', 40, 160, 46, 800) + R(30, 200, 500, 440, 30, '#fff') + [.35, .5, .45, .68, .8, 1].map((h, i) => { const k = back(P(t, a + .1 + i * .09, .45), 1.2); return R(66 + i * 74, 600 - 330 * h * k, 52, Math.max(0, 330 * h * k), 12, i == 5 ? Y : i % 2 ? G2 : '#38b34e'); }).join('') + R(56, 602, 448, 6, 3, '#d5e6db') + L('M90 470L164 425L240 440L312 365L386 325L458 255', DEEP, 9, out(P(t, a + .55, .6))) + ['Ahli', 'Sumbangan'].map((n, i) => { const k = P(t, a + .4 + i * .15, .35); return g(`translate(${30 + i * 260} ${670 + (1 - out(k)) * 60})`, R(0, 0, 240, 240, 28, '#fff') + `<g transform="translate(120 100) rotate(-90)"><circle r="54" fill="none" stroke="#e0f2e6" stroke-width="20"/><circle r="54" fill="none" stroke="${i ? '#ffb400' : G2}" stroke-width="20" pathLength="1" stroke-linecap="round" stroke-dasharray="${.78 * out(P(t, a + .5, .8)) + .001} 2"/></g>` + T(n, 120, 210, 34, 700), out(k)); }).join('')];
function D(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#deep)') + pattern('#fff', .07, t) + C(540, 1000, 520, '#1fae3a22') + C(540, 1000, 400, '#1fae3a22');
  let n = 0; F.forEach((f, i) => { if (t >= f[0] - .2) n = i; });
  const [a, h1, h2] = F[n], k = out(P(t, a - .2, .35));
  s += g(`translate(${(1 - k) * 120} 0)`, T(h1, 540, 270, h1.length > 14 ? 112 : 124, 900, '#fff') + T(h2, 540, 352, 60, 500, '#bff0cb'), k);
  F.forEach((_, i) => s += R(400 + i * 72, 402, 58, 10, 5, '#ffffff40') + R(400 + i * 72, 402, 58 * (i < n ? 1 : i == n ? P(t, a - .2, (F[i + 1] ? F[i + 1][0] : S.e + .1) - a) : 0), 10, 5, Y));
  const e = back(P(t, S.d + .1, .6), 1.1), fy = Math.sin(t * 1.6) * 8;
  const sx = n == 0 ? 0 : (n - 1 + io(P(t, a - .25, .4))), c = SCR.map((f, i) => Math.abs(i - sx) < 1 ? `<g transform="translate(${(i - sx) * 560} 0)">${f(t, F[i][0] - .05)}</g>` : '').join('');
  s += g(at(540, 1020 + (1 - e) * 1100 + fy, 1, Math.sin(t * .9) * .8), R(-306, -546, 612, 1112, 84, '#00000040', 'transform="translate(0 26)"') + R(-306, -556, 612, 1112, 84, '#0a120c') + `<clipPath id="ph"><rect x="-280" y="-530" width="560" height="1060" rx="60"/></clipPath><g clip-path="url(#ph)"><g transform="translate(-280 -530)">${R(0, 0, 560, 1060, 0, '#eef9f1') + c + R(0, 0, 560, 82, 0, '#eef9f1') + R(210, 22, 140, 38, 19, '#0a120c') + TL('SMART', 30, 54, 0, 800)}</g></g>`);
  // objek terapung di tepi telefon
  const side = [[Q.ahli + .5, 0, 150, 760, -10, C(0, 0, 76, '#fff') + g('scale(1.9)', person(G2))], [Q.ahli + .7, 0, 930, 1180, 9, check(70, Y)], [Q.rekod + .3, 1, 935, 720, 10, C(0, 0, 76, Y, 'stroke="#fff" stroke-width="10"') + T('RM', 0, 22, 64, 900, '#8a5a00')], [Q.rekod + .5, 1, 140, 1240, -9, R(-62, -76, 124, 152, 18, '#fff') + [0, 1, 2].map(i => R(-40, -46 + i * 36, i == 2 ? 50 : 80, 12, 6, '#9fd9ae')).join('')], [Q.qr + .3, 2, 140, 800, -10, R(-74, -52, 148, 104, 18, '#fff') + C(-36, -8, 18, G2) + R(-6, -22, 60, 12, 6, '#9fd9ae') + R(-6, 2, 44, 12, 6, '#cfe9d7')], [Q.qr + .5, 2, 940, 1230, 9, check(66, Y)], [Q.laporan + .3, 3, 935, 760, 9, R(-74, -74, 148, 148, 26, '#fff') + R(-48, 4, 24, 42, 5, '#38b34e') + R(-12, -20, 24, 66, 5, G2) + R(24, -46, 24, 92, 5, Y)]];
  side.forEach(([b, i, x, y, r, c]) => { if (i == n) s += pop(t, b, x, y + Math.sin(t * 3 + x) * 10, c, r); });
  return s;
}
// ---- E: sumbangan sukarela ----
const heart = 'M0 70C-130 -20 -92 -110 -38 -104C-16 -102 -4 -86 0 -72C4 -86 16 -102 38 -104C92 -110 130 -20 0 70Z';
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .35, t) + hills(t, '#d3f1dd', '#a9dfba');
  s += up(t, Q.sumbangan - .05, T('Sumbangan sokongan', 540, 270, 92, 800));
  const m = out(P(t, Q.sukarela - .1, .4)); s += up(t, Q.sukarela - .2, T('adalah sukarela', 540, 385, 118, 900, G)) + L('M235 422C400 398 700 398 850 416', '#ffb400', 11, m);
  s += C(540, 760, 270 + Math.sin(t * 2) * 8, '#d2f3dd');
  const hk = out(P(t, S.e + .1, .6)), beat = 1 + .07 * Math.max(0, Math.sin((t - S.e) * 6.5)) ** 3;
  // tapak tangan
  s += g(at(540 - (1 - hk) * 500, 925), `<path d="M-255 -10L-170 -45L-120 90L-205 125z" fill="${G2}" stroke="#101010" stroke-width="13" stroke-linejoin="round"/><path d="M-160 -28C-120 -62 -70 -72 -20 -55L70 -38C104 -30 104 14 66 14H0H70C110 12 160 -34 205 -58C246 -78 268 -34 236 -8C190 32 130 88 70 104C10 118 -60 100 -118 78z" fill="#fff0dd" stroke="#101010" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M-10 14H62" stroke="#101010" stroke-width="13" stroke-linecap="round"/>`);
  s += g(at(550, 735 - Math.sin(t * 2.4) * 8, 1.45 * back(P(t, S.e + .45, .5)) * beat), `<path d="${heart}" fill="${RED}"/><path d="M-62 -58c4 -18 18 -26 30 -26" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".7"/>`);
  for (let i = 0; i < 6; i++) { const u = ((t - S.e) * .45 + i / 6) % 1; if (t > Q.sukarela) s += g(at(540 + (i % 2 ? 1 : -1) * (215 + i * 18) + Math.sin(u * 6 + i) * 18, 860 - u * 330, .13 + .1 * (i % 3)), `<path d="${heart}" fill="${i % 2 ? RED : G2}"/>`, Math.sin(Math.PI * u) * .8); }
  s += up(t, 25.5, T('untuk membantu', 540, 1132, 54, 500, '#26382c'));
  const ic = [R(-44, -46, 88, 40, 10, '#fff') + R(-44, 6, 88, 40, 10, '#fff') + C(-24, -26, 7, G2) + C(-24, 26, 7, G2) + R(-4, -30, 34, 8, 4, '#9fd9ae') + R(-4, 22, 34, 8, 4, '#9fd9ae'),
    `<path d="M0 -56L46 -38V4C46 34 22 50 0 60C-22 50 -46 34 -46 4V-38Z" fill="#fff"/>` + L('M-20 0L-5 17L22 -17', G2, 12),
    g(`rotate(${t * 60})`, [0, 45, 90, 135].map(a => R(-11, -56, 22, 112, 6, '#fff', `transform="rotate(${a})"`)).join('') + C(0, 0, 40, '#fff') + C(0, 0, 17, G2))];
  [['Kos server', Q.server], ['Keselamatan', Q.selamat], ['Penyelenggaraan', Q.selenggara]].forEach(([n, a], i) => s += pop(t, a - .1, 200 + i * 340, 1290, C(0, -20, 92, 'url(#gg)') + g('translate(0 -20)', ic[i]) + T(n, 0, 128, i == 2 ? 40 : 44, 700)));
  const w = P(t, Q.terima, .9); if (w > 0) s += `<clipPath id="tk"><rect x="60" y="1450" width="${980 * io(w)}" height="220"/></clipPath><g clip-path="url(#tk)">${W('Terima kasih', 540, 1540, 82)}${W('atas sokongan anda!', 540, 1625, 66)}</g>`;
  return s;
}
// ---- F: seruan tindakan ----
function FF(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .4, t) + `<g transform="translate(${-(t - S.f) * 3} 0)">${skyline('#b9e6c8', 1700)}</g>` + hills(t, '#7fcf93', G);
  s += g(at(540, 520, .62), logo(t, S.f + .15));
  const p = 1 + .06 * Math.sin(Math.PI * P(t, Q.nama, .4));
  s += up(t, S.f + .5, g(at(540, 965, p), wordmark(0, 0, 124)));
  const u = 'www.smartkhairat.org', n = Math.round(u.length * P(t, Q.url, 1.0)), cur = t < Q.nama + 1 && Math.floor(t * 3) % 2 == 0;
  const kk = back(P(t, Q.layari, .45)), pu = 1 + .025 * Math.sin((t - 32.5) * 5) * (t > 32.5 ? 1 : 0);
  s += g(at(540, 1105, kk * pu), R(-420, -66, 840, 140, 66, '#00000014', 'transform="translate(0 10)"') + R(-420, -66, 840, 132, 66, 'url(#gg)') + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-345 0)"><circle r="31"/><ellipse rx="13" ry="31"/><path d="M-31 0H31M-27 -15H27M-27 15H27"/></g>` + TL(u.slice(0, n) + (cur ? '|' : ''), -290, 21, 60, 800, '#fff'));
  s += up(t, Q.urus - .1, `<text x="540" y="1278" font-size="76" font-weight="800" text-anchor="middle" fill="${DK}" letter-spacing="-1.4">Urus Khairat. <tspan fill="${G}" opacity="${out(P(t, Q.mudah - .1, .3))}">Lebih Mudah.</tspan></text>`);
  s += pop(t, Q.free, 540, 1400, R(-385, -50, 770, 100, 28, Y) + T('FREE selamanya, sehingga 100 individu', 0, 15, 42, 800), -2);
  return s;
}
const DEFS = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9a2b"/><stop offset="1" stop-color="#005c17"/></linearGradient><linearGradient id="bgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcf6e5"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fffa"/><stop offset=".6" stop-color="#cdeffa"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#078a2a"/><stop offset="1" stop-color="#003d12"/></radialGradient></defs>`;
function frame(t) {
  const X = .6; let s = '';
  if (t < S.b + X) s += A(t);
  if (t >= S.b && t < S.c + .55) s += iris('i1', P(t, S.b, X), B(t));
  if (t >= S.c && t < S.d + X) { const k = io(P(t, S.c, .55)); s = `<g transform="translate(0 ${-1920 * k})">${k < 1 ? B(t) : ''}</g><g transform="translate(0 ${1920 * (1 - k)})">${CC(t)}</g>`; }
  if (t >= S.d && t < S.e + .5) s += iris('i2', P(t, S.d, X), D(t), 950);
  if (t >= S.e && t < S.f + X) { const k = io(P(t, S.e, .5)); s = `${k < 1 ? `<g transform="translate(${-1080 * k} 0)">${D(t)}</g>` : ''}<g transform="translate(${1080 * (1 - k)} 0)">${E(t)}</g>`; }
  if (t >= S.f) s += iris('i3', P(t, S.f, X), FF(t), 760);
  return DEFS + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), document.fonts.load('40px Tulis')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
