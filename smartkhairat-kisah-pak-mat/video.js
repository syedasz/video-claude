// Kisah Pak Mat dan Buku Khairat (SmartKhairat). Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 38.5;
// Permulaan babak
const S = { b: 4.4, c: 11.7, d: 15.5, e: 22.7, f: 28.1 };
// Masa sebutan dalam video (VO)
const Q = { cari: 2.05, buku: 3.25, bayar: 4.9, belum: 6.17, nama: 7.45, resit: 9.6, mana: 10.6,
  esok: 12.2, anak: 13.15, sk: 13.85, ahli: 16.05, susun: 17.08, sumb: 18.53, rekod: 19.3, lapor: 20.63, ada: 21.4,
  malam: 23.25, teh: 25.1, cucu: 25.9, free: 28.57, percuma: 30.07, seratus: 32.1, layari: 33.94, url: 34.5 };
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


const WM = (x, y, z) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" text-anchor="middle" letter-spacing="${-z * .025}"><tspan fill="${DK}">Smart</tspan><tspan fill="${G}">Khairat</tspan></text>`;
const MARK = (r) => { const k = r / 480; return `<g transform="scale(${k})">` + C(0, 0, 470, '#fff', `stroke="${G}" stroke-width="20"`) + `<path transform="scale(1.22) translate(-537 -384)" d="${LOGO.dome}" fill="url(#gg)"/></g>`; };
// ---- watak: tapak di (0,0), tinggi ~260 ----
const HATI = 'M0 70C-130 -20 -92 -110 -38 -104C-16 -102 -4 -86 0 -72C4 -86 16 -102 38 -104C92 -110 130 -20 0 70Z';
// o: look (-1..1), risau (0..1), kaca (cermin mata), pejam
function orang(k, c, t, i = 0, o = {}) {
  const lk = (o.look || 0) * 9, ri = o.risau || 0;
  const skin = i % 2 ? '#f2c79f' : '#eab98d', bl = o.pejam || (t * .37 + i * .29) % 1 > .955 ? .12 : 1, w = k == 'ibu' || k == 'adik';
  let s = `<path d="M-100 0C-104 -78 -62 -108 0 -108C62 -108 104 -78 100 0Z" fill="${c}"/>`;
  if (w) s += `<path d="M-76 -165C-80 -270 80 -270 76 -165C88 -110 84 -62 52 -38C22 -20 -22 -20 -52 -38C-84 -62 -88 -110 -76 -165Z" fill="${k == 'ibu' ? '#0b7a34' : '#38a852'}" ${i % 3 == 1 ? 'style="fill:#d9b48c"' : ''}/>` + `<ellipse cx="0" cy="-160" rx="49" ry="56" fill="${skin}"/><path d="M-49 -172C-44 -232 44 -232 49 -172C30 -205 -30 -205 -49 -172Z" fill="#00000018"/>`;
  else {
    s += R(-20, -125, 40, 34, 14, skin) + `<path d="M-34 -108L0 -80L34 -108" fill="none" stroke="#ffffff88" stroke-width="7" stroke-linejoin="round"/><path d="M0 -80V-28" stroke="#ffffff88" stroke-width="6"/>` + C(0, -62, 5, Y) + C(0, -40, 5, Y);
    s += C(-55, -160, 12, skin) + C(55, -160, 12, skin) + `<ellipse cx="0" cy="-162" rx="55" ry="62" fill="${skin}"/>`;
    const bd = k == 'atuk' ? '#f7f7f4' : '#2b211c';
    if (k != 'budak' && k != 'anak') s += `<path d="M-55 -168C-56 -78 56 -78 55 -168C46 -140 34 -138 22 -141C10 -146 -10 -146 -22 -141C-34 -138 -46 -140 -55 -168Z" fill="${bd}"/>`;
    s += k == 'anak' ? `<path d="M-58 -165C-66 -250 -20 -252 6 -240C50 -250 66 -215 57 -165C52 -190 40 -204 18 -206C-10 -200 -40 -206 -46 -196Z" fill="#211a17"/>` : k == 'ayah' ? `<path d="M-57 -186L-50 -248Q0 -260 50 -248L57 -186Q0 -204 -57 -186Z" fill="#17181c"/>` : `<path d="M-57 -184C-58 -252 58 -252 57 -184Q0 -204 -57 -184Z" fill="#fff" stroke="#d9e4dc" stroke-width="4"/>`;
  }
  s += [-20, 20].map(x => `<ellipse cx="${x + lk}" cy="-165" rx="6.5" ry="${8.5 * bl}" fill="#2a1d16"/>`).join('') + C(-32, -146, 9, '#f08a7a55') + C(32, -146, 9, '#f08a7a55');
  if (o.kaca) s += [-20, 20].map(x => C(x + lk * .3, -165, 17, '#ffffff33', 'stroke="#3a3f45" stroke-width="4.5"')).join('') + `<path d="M${-3 + lk * .3} -166h6" stroke="#3a3f45" stroke-width="4.5"/>`;
  if (ri > .05) s += `<path d="M-32 ${-184 + 4 * (1 - ri)}L-10 ${-184 - 9 * ri}M32 ${-184 + 4 * (1 - ri)}L10 ${-184 - 9 * ri}" stroke="${k == 'atuk' ? '#dfe3df' : '#2b211c'}" stroke-width="6" stroke-linecap="round"/>` + `<path transform="translate(44 ${-192 + ((t * 26) % 26)})" d="M0 -12C8 0 8 8 0 9C-8 8 -8 0 0 -12Z" fill="#8fd3f5"/>`;
  return s + (ri > .5 ? `<ellipse cx="${lk * .4}" cy="-130" rx="8" ry="6" fill="#7a2f2b"/>` : `<path d="M-15 -138Q0 -117 15 -138Z" fill="#a83f3a" stroke="#a83f3a" stroke-width="4" stroke-linejoin="round"/>`);
}
const bob = (t, i) => Math.sin(t * 2.6 + i * 1.4) * 6;
const awan = (w, h) => R(-w / 2, -h / 2, w, h, h / 2.2, '#fff');
const tabung = (lbl = 'KHAIRAT') => R(-190, -110, 380, 230, 38, 'url(#gg)') + R(-210, -140, 420, 62, 24, DEEP) + R(-75, -120, 150, 20, 10, '#001d08') + T('TABUNG', 0, 10, 56, 900, '#fff') + T(lbl, 0, 72, 56, 900, Y);
const syiling = (r) => C(0, 0, r, Y, 'stroke="#e0a200" stroke-width="7"') + T('RM', 0, r * .33, r * .85, 900, '#8a5a00');


const ATUK = (t, o = {}) => orang('atuk', '#4f8a68', t, 0, { kaca: 1, ...o });
const jam = (r, jm, mn, t) => C(0, 0, r + 12, '#7b4a2a') + C(0, 0, r, '#fffdf6') + [...Array(12)].map((_, i) => `<rect x="-3" y="${-r + 8}" width="6" height="14" rx="3" fill="#26382c" transform="rotate(${i * 30})"/>`).join('') + `<g stroke-linecap="round"><path d="M0 0V${-r * .5}" stroke="#26382c" stroke-width="11" transform="rotate(${jm * 30 + mn / 2})"/><path d="M0 0V${-r * .74}" stroke="#26382c" stroke-width="7" transform="rotate(${mn * 6})"/><path d="M0 12V${-r * .78}" stroke="#d0463c" stroke-width="4" transform="rotate(${Math.floor(t * 2) * 6 + 40})"/></g>` + C(0, 0, 8, '#d0463c');
const bukuT = (w, h, f) => R(-w / 2, -h, w, h, 6, f) + R(-w / 2 + 14, -h, 10, h, 0, '#ffffff55') + R(w / 2 - 46, -h + h * .3, 32, h * .4, 3, '#ffffffaa');
const timbun = (n, t, sd) => { const F = ['#7b4a2a', '#2f6f8f', '#a8483e', '#4d7a4f', '#8a6a2f', '#5b4b86']; let s = '', y = 0; for (let i = 0; i < n; i++) { const h = 40 + (i * 7 + sd) % 16, w = 210 - (i * 23 + sd * 9) % 50; s += g(at(((i * 37 + sd * 13) % 30) - 15, -y, 1, ((i * 5 + sd) % 5) - 2), bukuT(w, h, F[(i + sd) % 6])); y += h; } return s; };
const kertas = (v = 0) => R(-62, -82, 124, 164, 6, v % 2 ? '#fffaf0' : '#fff') + R(-44, -64, 60, 12, 4, '#b9ab8c') + [0, 1, 2, 3].map(j => R(-44, -36 + j * 22, j % 2 ? 66 : 88, 7, 3, '#ddd3bd')).join('') + (v % 3 == 0 ? T('RESIT', 0, 70, 24, 800, '#c04a3f') : '');
const malam = (t, warm) => R(0, 0, 1080, 1920, 0, warm ? 'url(#senja)' : '#17324d') + (warm ? '' : R(0, 0, 1080, 1920, 0, 'url(#lampu)'));
const bintang = (t, n, y1) => [...Array(n)].map((_, i) => C((i * 197 + 60) % 1080, (i * 131 + 40) % y1, 3 + i % 3, '#fff', `opacity="${(.35 + .5 * Math.abs(Math.sin(t * 1.3 + i))).toFixed(2)}"`)).join('');
const tingkap = (x, y, t, pagi) => `<g transform="translate(${x} ${y})">` + R(-150, -170, 300, 340, 22, '#7b4a2a') + `<clipPath id="tk${pagi ? 1 : 0}"><rect x="-130" y="-150" width="260" height="300" rx="10"/></clipPath><g clip-path="url(#tk${pagi ? 1 : 0})">` + R(-130, -150, 260, 300, 0, pagi ? '#bfe9fb' : '#0b1d33') + (pagi ? C(50, mix(150, -50, out(P(t, S.c + .1, 1.3))), 46, '#ffd84d') : moon(50, -70, 36, '#ffe9a3') + [[-80, -110], [-40, -50], [-95, -20], [90, 0]].map(([a, b], i) => C(a, b, 3.5, '#fff', `opacity="${(.4 + .5 * Math.abs(Math.sin(t * 2 + i))).toFixed(2)}"`)).join('')) + `<g fill="${pagi ? '#6cc583' : '#12324a'}"><path d="M-60 150V60C-72 20 -20 10 0 -28C20 10 72 20 60 60V150Z"/><rect x="80" y="10" width="22" height="140"/></g></g>` + R(-6, -150, 12, 300, 0, '#7b4a2a') + R(-130, -6, 260, 12, 0, '#7b4a2a') + '</g>';
const meja = (y) => R(-20, y, 1120, 50, 0, '#b9793f') + R(-20, y + 44, 1120, 900, 0, '#8f5a2c') + R(60, y + 110, 400, 190, 14, '#a4692f') + R(620, y + 110, 400, 190, 14, '#a4692f') + C(260, y + 205, 15, Y) + C(820, y + 205, 15, Y);

// ---- A: pukul 10 malam ----
function A(t) {
  let s = malam(t) + tingkap(235, 840, t, 0) + g(at(850, 800), jam(118, 10, 0, t));
  s += T('Pukul 10 malam', 540, 270, 118, 900, Y) + T('Pak Mat masih cari', 540, 395, 86, 700, '#fff');
  const m = out(P(t, Q.buku - .1, .4)); s += R(540 - 330, 432, 660 * m, 124, 20, 'url(#gg)') + T('buku khairat', 540, 522, 104, 900, '#fff');
  const lk = Math.sin(t * 2.6);
  for (let i = 0; i < 5; i++) { const u = ((t + .6) * .55 + i / 5) % 1, d = i % 2 ? 1 : -1; s += g(at(540 + d * (60 + 400 * u), 1400 - 560 * Math.sin(Math.PI * u), .8, d * u * 320), i % 2 ? kertas(i) : g('translate(0 25)', bukuT(150, 50, ['#a8483e', '#2f6f8f', '#8a6a2f'][i >> 1])), cl(Math.sin(Math.PI * u) * 3)); }
  s += g(at(540 + lk * 26, 1450 + bob(t, 0), 2.35, lk * 3), ATUK(t, { look: lk, risau: 1 }));
  return s + meja(1420) + g(at(165, 1425), timbun(6, t, 1)) + g(at(905, 1425), timbun(5, t, 4)) + g(at(540, 1428, 1, 0), timbun(1, t, 2)) + pop(t, 1.2, 330, 1010, T('?', 0, 40, 130, 900, Y), -14) + pop(t, 1.6, 730, 1040, T('?', 0, 40, 110, 900, Y), 12);
}
// ---- B: siapa dah bayar? ----
function B(t) {
  let s = malam(t);
  const r = t >= Q.resit - .15;
  if (!r) s += g(`translate(0 0)`, up(t, Q.bayar - .1, T('Siapa dah bayar?', 540, 285, 122, 900, '#fff')) + up(t, Q.belum - .1, T('Siapa belum?', 540, 425, 122, 900, Y)));
  else s += up(t, Q.resit - .15, T('Resit pula...', 540, 285, 122, 900, '#fff')) + pop(t, Q.mana - .1, 540, 390, T('entah di mana!', 0, 35, 122, 900, Y), -2);
  const nk = P(t, Q.nama - .1, .45);
  let b = R(-410, -330, 820, 690, 24, '#5d3820') + R(-385, -310, 770, 650, 10, '#f3e6c4') + `<ellipse cx="230" cy="230" rx="95" ry="88" fill="none" stroke="#b98d5a" stroke-width="15" opacity=".45"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M-350 ${-205 + i * 96}H350" stroke="#c9b48a" stroke-width="4"/>`).join('') + `<path d="M130 -300V330" stroke="#d99a8f" stroke-width="5"/>`;
  ['Ahmad', 'Siti', 'Yusof', 'Aminah', 'Hafiz', 'Zainab'].forEach((n, i) => { b += `<text x="-340" y="${-225 + i * 96}" font-size="68" font-family="Tulis" fill="#3b4a6b" opacity="${[1, .55, .9, .35, .8, .5][i]}">${n}</text>` + (i == 3 ? L('M-345 40C-250 20 -180 60 -90 35', '#3b4a6b', 6) : ''); const q = t < Q.belum ? (i % 2 == 0) : (i % 2 == 1); b += pop(t, Q.bayar + (i % 2 ? Q.belum - Q.bayar : 0) + (i >> 1) * .16, 235, -248 + i * 96, T('?', 0, 28, 84, 900, i % 2 ? '#d0463c' : '#b06a00'), Math.sin(t * 7 + i) * (q ? 10 : 3)); });
  s += g(at(540, 900, back(P(t, S.b + .1, .5), 1.2), -2 + Math.sin(t * 1.4) * 1), b);
  if (nk > 0 && !r) s += g(at(540, 1235, back(nk)), R(-330, -56, 660, 112, 30, '#5d3820') + T('nama dalam buku lama', 0, 20, 60, 800, '#f3e6c4'));
  s += g(at(540, 1790 + bob(t, 0), 1.9, Math.sin(t * 3) * 4), ATUK(t, { look: Math.sin(t * 3.2), risau: 1 })) + g('translate(0 0)', meja(1720));
  for (let i = 0; i < 16; i++) { const a = Q.resit - .1 + i * .085, k = P(t, a, .55); if (k <= 0) continue; const x = 100 + (i * 263) % 900, y = 640 + (i * 197) % 960, e = out(k); s += g(at(x + (1 - e) * 60, y - (1 - e) * 900, 1.05, ((i * 47) % 70) - 35 + (1 - e) * 120 + Math.sin(t * 3 + i) * 2), R(-58, -74, 124, 164, 6, '#0003') + kertas(i % 2 ? 3 : i)); }
  return s;
}
// ---- C: esoknya, anaknya tunjuk SmartKhairat ----
const tel = (c) => R(-150, -290, 300, 590, 46, '#00000030', 'transform="translate(0 16)"') + R(-150, -290, 300, 580, 46, '#0a120c') + R(-134, -274, 268, 548, 34, '#f2fbf5') + R(-42, -260, 84, 20, 10, '#0a120c') + c;
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, '#fdf1d3') + R(0, 0, 1080, 1920, 0, 'url(#pagi)') + tingkap(210, 800, t, 1) + g(at(880, 760), jam(100, 9, 0, t));
  s += up(t, Q.esok - .1, T('Esoknya...', 540, 275, 124, 900, G)) + up(t, Q.anak - .1, T('anaknya tunjuk', 540, 395, 84, 700));
  const k = back(P(t, S.c + .15, .5), 1.2), w = P(t, Q.sk, .3);
  s += g(at(300, 1450 + bob(t, 0), 2.0), ATUK(t, { look: 1, risau: 0 })) + g(at(840 + (1 - k) * 500, 1450 + bob(t, 1), 2.0), orang('anak', '#2f6fb0', t, 1, { look: -1 }));
  const p = back(P(t, Q.anak, .5), 1.2), z = 1 + .28 * back(P(t, Q.sk - .1, .4));
  if (p > 0) { for (let i = 0; i < 12; i++) s += g(`translate(570 880) rotate(${i * 30 + t * 18})`, `<path d="M-16 0L0 -${430 * w + 1}L16 0Z" fill="${Y}" opacity=".35"/>`, w); s += g(at(570, 890 + (1 - p) * 700 + Math.sin(t * 2) * 6, .92 * z * p, 5 - 5 * w), tel(g('translate(0 -70)', MARK(92)) + WM(0, 95, 41) + T('Urus Khairat.', 0, 150, 25, 600) + T('Lebih Mudah.', 0, 182, 25, 600, G) + R(-85, 205, 170, 44, 22, 'url(#gg)') + T('Mula', 0, 236, 26, 800, '#fff'))); }
  s += meja(1430).replaceAll('#8f5a2c', '#c98d4b').replaceAll('#a4692f', '#d9a05e');
  return s + pop(t, Q.sk - .05, 540, 1610, R(-400, -85, 800, 170, 50, 'url(#gg)') + `<text x="0" y="42" font-size="124" font-weight="900" text-anchor="middle" fill="#fff" letter-spacing="-3">Smart<tspan fill="${Y}">Khairat</tspan></text>`, -2);
}
// ---- D: sebelum dan selepas ----
function panel(t, a, y, tajuk, kata, akata, sebelum, selepas, id) {
  const e = back(P(t, a - .1, .4), 1.2), w = io(P(t, akata - .15, .55)), x = -450 + 900 * w; if (e <= 0) return '';
  return g(at(540, y, e), R(-450, -170, 900, 356, 46, '#00000018', 'transform="translate(0 8)"') + `<clipPath id="pn${id}"><rect x="-450" y="-170" width="900" height="340" rx="46"/></clipPath><g clip-path="url(#pn${id})">` + R(-450, -170, 900, 340, 0, '#cfd6d9') + g('translate(210 0)', sebelum)
    + `<clipPath id="pw${id}"><rect x="-450" y="-170" width="${900 * w + .01}" height="340"/></clipPath><g clip-path="url(#pw${id})">` + R(-450, -170, 900, 340, 0, '#fff') + R(-10, -170, 460, 340, 0, '#dff5e5') + g('translate(210 0)', selepas) + '</g>' + (w > 0 && w < 1 ? R(x - 7, -170, 14, 340, 0, Y) : '') + '</g>'
    + TL(tajuk, -405, w > .3 ? -20 : 22, 68, 900, w > .3 ? DK : '#5b666c') + (w > .3 ? g(at(-405, 70, 1), g(at(38, -20, back(P(t, akata + .1, .35))), check(36, G2, P(t, akata + .15, .3))) + TL(kata, 92, 4, 68, 900, G), P(t, akata + .02, .2)) : ''));
}
function D(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .45, t) + hills(t, '#d3f1dd', '#a9dfba');
  s += up(t, S.d + .15, `<text x="540" y="300" font-size="112" font-weight="900" text-anchor="middle" letter-spacing="-2"><tspan fill="#7d888e">Bersepah</tspan></text>`) + pop(t, Q.susun - .15, 540, 405, T('jadi tersusun', 0, 25, 112, 900, G)) + L('M262 272C420 256 640 256 818 268', '#d0463c', 14, out(P(t, Q.susun - .3, .3)));
  const nm = ['Ahmad', 'Siti', 'Yusof'], kad = (n, i, z = 1) => R(-165 * z, -38, 330 * z, 76, 18, '#fff') + g('translate(-125 0) scale(.95)', person(COL3[i])) + TL(n, -90, 14, 38, 800);
  s += panel(t, Q.ahli, 660, 'Senarai ahli', 'tersusun', Q.susun, nm.map((n, i) => g(at([-40, 50, -20][i], [-80, 10, 90][i], .9, [-18, 14, -9][i]), kad(n, i))).join(''), nm.map((n, i) => g(at(0, -96 + i * 96), kad(n, i) + g('translate(128 0)', check(20, G2)))).join(''), 1);
  s += panel(t, Q.sumb, 1040, 'Sumbangan', 'direkod', Q.rekod, [0, 1, 2, 3, 4].map(i => g(at([-120, -30, 70, 140, 10][i], [20, -50, 30, -40, 70][i], .95, [-24, 12, 28, -15, -6][i]), kertas(i))).join(''), g('translate(0 0)', R(-175, -130, 350, 260, 24, '#fff') + [0, 1, 2].map(i => g(`translate(0 ${-82 + i * 82})`, g('translate(-130 0)', syiling(26)) + R(-88, -22, 170, 44, 22, '#dff5e5') + T('Direkod', -3, 11, 30, 700, G) + g('translate(125 0)', check(20, G2)))).join('')), 2);
  const bar = P(t, Q.ada - .05, .6);
  s += panel(t, Q.lapor, 1420, 'Laporan asas', 'pun ada', Q.ada, R(-130, -130, 260, 260, 18, '#eef1f2') + T('?', 0, 62, 180, 900, '#98a3a9'), R(-175, -130, 350, 260, 24, '#fff') + [.4, .55, .5, .75, 1].map((h, i) => { const q = 190 * h * out(cl(bar * 1.5 - i * .1)); return R(-145 + i * 60, 100 - q, 44, q, 9, i == 4 ? Y : i % 2 ? G2 : '#38b34e'); }).join('') + R(-155, 102, 310, 6, 3, '#d5e6db'), 3);
  return s;
}
const COL3 = ['#38b34e', '#ffb400', '#3c86b8'];
// ---- E: minum teh dengan cucu ----
const cawan = (t, i) => [0, 1].map(j => L(`M${-10 + j * 20} -62c-14 -20 14 -34 0 -${54 + 6 * Math.sin(t * 3 + j + i)}`, '#ffffffaa', 6)).join('') + `<path d="M-42 -50H42C42 -8 28 0 0 0C-28 0 -42 -8 -42 -50Z" fill="#fff"/><path d="M42 -42c26 -4 26 28 -4 28" fill="none" stroke="#fff" stroke-width="9"/>` + `<ellipse cx="0" cy="-50" rx="42" ry="9" fill="#b5652b"/>`;
function E(t) {
  let s = malam(t, 1) + bintang(t, 34, 800) + moon(935, 588, 48, '#ffe9a3') + `<g opacity=".55">${skyline('#1c4a55', 1400)}</g>`;
  for (let i = 0; i < 11; i++) { const x = 40 + i * 100, y = 660 + 60 * Math.sin(i / 10 * Math.PI); s += (i < 10 ? L(`M${x} ${y}L${x + 100} ${660 + 60 * Math.sin((i + 1) / 10 * Math.PI)}`, '#00000055', 5) : '') + C(x, y + 20, 32, `rgba(255,216,77,${(.18 + .1 * Math.sin(t * 3 + i)).toFixed(2)})`) + C(x, y + 20, 14, i % 3 ? '#ffd84d' : '#ff9f6b'); }
  s += up(t, Q.malam - .1, T('Malam ini', 540, 285, 128, 900, Y)) + up(t, Q.malam + .85, T('Pak Mat sempat', 540, 400, 84, 700, '#fff')) + pop(t, Q.teh - .15, 540, 490, T('minum teh dengan cucu', 0, 25, 90, 900, '#fff'));
  s += g(at(540, 1455 + bob(t, 0), 2.3, Math.sin(t * 1.5) * 2), ATUK(t, { look: Math.sin(t * 1.2), pejam: Math.sin(t * 1.2) > .85 }));
  const c = back(P(t, Q.malam + .9, .55), 1.2); s += g(at(215 - (1 - c) * 500, 1470 + bob(t, 3) * 1.6, 1.75, Math.sin(t * 2.4) * 3), orang('budak', '#ffb400', t, 5, { look: 1 })) + g(at(865 + (1 - c) * 500, 1470 + bob(t, 5) * 1.6, 1.75, -Math.sin(t * 2.4) * 3), orang('adik', '#7cc78f', t, 6, { look: -1 }));
  s += meja(1450).replace(/<rect x="(60|620)"[^>]*>/g, '').replace(/<circle[^>]*>/g, '');
  s += g(at(540, 1462, 1.25), `<path d="M-80 0C-110 -70 -60 -120 0 -120C60 -120 110 -70 80 0Z" fill="${G2}"/><path d="M80 -70C130 -80 120 -110 150 -118" fill="none" stroke="${G2}" stroke-width="22" stroke-linecap="round"/><path d="M-86 -80C-150 -90 -150 -10 -84 -22" fill="none" stroke="${G2}" stroke-width="16"/>` + R(-36, -134, 72, 18, 8, DEEP) + C(0, -142, 12, Y));
  [[330, 0], [770, 1], [150, 2], [935, 3]].forEach(([x, i]) => s += g(at(x, 1468, 1.15), cawan(t, i)));
  for (let i = 0; i < 6; i++) { const u = ((t - Q.cucu) * .42 + i / 6) % 1; if (t > Q.cucu - .2) s += g(at(170 + i * 150 + Math.sin(u * 6 + i) * 18, 1080 - u * 380, .2 + .06 * (i % 3)), `<path d="${HATI}" fill="${i % 2 ? '#ff8b8e' : Y}"/>`, Math.sin(Math.PI * u)); }
  return s;
}
// ---- F: seruan tindakan ----
function FF(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#deep)') + pattern('#fff', .07, t);
  s += pop(t, S.f + .2, 540, 335, MARK(150)) + up(t, Q.free - .1, `<text x="540" y="620" font-size="150" font-weight="900" text-anchor="middle" fill="#fff" letter-spacing="-4">Smart<tspan fill="${Y}">Khairat</tspan></text>`);
  const k = P(t, Q.percuma - .12, .35); if (k > 0) s += g(at(540, 755, mix(2.2, 1, back(k, 1.2)), -3), R(-330, -84, 660, 168, 48, Y) + T('PERCUMA', 0, 46, 134, 900), cl(k * 4));
  s += up(t, Q.percuma + .5, T('untuk organisasi kecil', 540, 925, 62, 500, '#d6f5de')) + pop(t, Q.seratus - .9, 540, 1000, T('sehingga 100 individu', 0, 20, 80, 900, '#fff'));
  const u = 'www.smartkhairat.org', n = Math.round(u.length * P(t, Q.url, 1.1)), cur = t < 36.6 && Math.floor(t * 3) % 2 == 0, pu = 1 + (t > 36.2 ? .025 * Math.sin((t - 36.2) * 5) : 0);
  s += g(at(540, 1160, back(P(t, Q.layari - .1, .45)) * pu), R(-420, -66, 840, 132, 66, '#fff') + `<g fill="none" stroke="${G2}" stroke-width="6" transform="translate(-345 0)"><circle r="31"/><ellipse rx="13" ry="31"/><path d="M-31 0H31M-27 -15H27M-27 15H27"/></g>` + TL(u.slice(0, n) + (cur ? '|' : ''), -290, 21, 60, 800, G));
  [['anak', '#2f6fb0', 215, 1.6, 1, {}], ['budak', '#ffb400', 850, 1.4, 5, {}]].forEach(([p, c, x, z, i, o], j) => { const q = back(P(t, S.f + .4 + j * .1, .5), 1.2); s += g(at(x, 1770 + (1 - q) * 500 + bob(t, i), z, Math.sin(t * 1.8 + i) * 2), orang(p, c, t, i, o)); });
  const q = back(P(t, S.f + .3, .5), 1.2); s += g(at(540, 1780 + (1 - q) * 600 + bob(t, 0), 2.05, Math.sin(t * 1.6) * 2), ATUK(t));
  return s + hills(t, '#0b8f22', '#7fcf93');
}
const DEFS = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9a2b"/><stop offset="1" stop-color="#005c17"/></linearGradient><linearGradient id="bgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcf6e5"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fffa"/><stop offset=".6" stop-color="#cdeffa"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#078a2a"/><stop offset="1" stop-color="#003d12"/></radialGradient></defs>`;
// Peralihan: bulatan warna membuka daripada bawah
const ring = (id, k, c, y = 1250) => { if (k >= 1) return c; const r = 1500 * io(k); return `<clipPath id="${id}"><circle cx="540" cy="${y}" r="${r}"/></clipPath>${C(540, y, r + 40 * (1 - k) + 14, '#fff')}<g clip-path="url(#${id})">${c}</g>`; };
const EXTRA = `<defs><radialGradient id="lampu" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#ffdf8a" stop-opacity=".5"/><stop offset="1" stop-color="#ffdf8a" stop-opacity="0"/></radialGradient><linearGradient id="senja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2440"/><stop offset=".55" stop-color="#1f4f66"/><stop offset=".8" stop-color="#e09a5b"/></linearGradient><radialGradient id="pagi" cx=".2" cy=".42" r=".8"><stop offset="0" stop-color="#fff7cf"/><stop offset="1" stop-color="#fdf1d3" stop-opacity="0"/></radialGradient></defs>`;
function frame(t) {
  const X = .55; let s = '';
  if (t < S.b + X) s += A(t);
  if (t >= S.b && t < S.c + X) { const k = io(P(t, S.b, X)); s = k < 1 ? `<g transform="translate(${-1080 * k} 0)">${A(t)}</g><g transform="translate(${1080 * (1 - k)} 0)">${B(t)}</g>` : B(t); }
  if (t >= S.c && t < S.d + X) s += ring('r1', P(t, S.c, X), CC(t), 900);
  if (t >= S.d && t < S.e + X) s += ring('r2', P(t, S.d, X), D(t), 900);
  if (t >= S.e && t < S.f + .6) { const k = io(P(t, S.e, X)); s = k < 1 ? `<g transform="translate(0 ${-1920 * k})">${D(t)}</g><g transform="translate(0 ${1920 * (1 - k)})">${E(t)}</g>` : E(t); }
  if (t >= S.f) s += iris('i2', P(t, S.f, .6), FF(t), 760);
  return DEFS + EXTRA + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), document.fonts.load('40px Tulis')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
