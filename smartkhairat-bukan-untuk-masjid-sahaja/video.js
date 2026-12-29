// Khairat Bukan Untuk Masjid Sahaja (SmartKhairat). Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 35.5;
// Permulaan babak (0 hingga c ialah satu jalan yang berterusan)
const S = { c: 16.2, d: 24.1, e: 28.5 };
// Masa sebutan dalam video (VO)
const Q = { masjid: 1.45, banyak: 3.2, guna: 5.2, n: [7.17, 8.72, 10.27, 11.82, 13.39, 14.8],
  ahli: 16.67, kutipan: 17.7, kebajikan: 18.76, urus: 20.0, sk: 21.3, mudah: 22.15, sistem: 22.8,
  kecil: 24.58, percuma: 25.68, seratus: 27.1, mana: 28.9, layari: 30.6, url: 31.15 };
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


const win = (x, y, w, h, f = '#0a5c20') => `<path d="M${x} ${y + h}v${-h * .6}q0 ${-h * .3} ${w / 2} ${-h * .4}q${w / 2} ${h * .1} ${w / 2} ${h * .4}v${h * .6}z" fill="${f}"/>`;
const tree = (x, y, s, f = '#2f9e48') => g(at(x, y, s), R(-7, -50, 14, 50, 4, '#8a6242') + C(0, -88, 46, f) + C(-26, -62, 32, f) + C(26, -62, 32, f));
const mnr = x => `<g transform="translate(${x} 0)">${R(-24, -400, 48, 400, 4, '#fff')}${R(-36, -300, 72, 16, 4, G2)}${R(-36, -405, 72, 16, 4, G2)}<path d="M-26 -405v-24c0 -34 20 -40 26 -70c6 30 26 36 26 70v24z" fill="${G2}"/>${win(-9, -375, 18, 46)}${win(-9, -270, 18, 46)}</g>`;
const bMasjid = mnr(-235) + mnr(235) + R(-205, -190, 410, 190, 8, '#fff') + `<path d="M-128 -190c-18 -110 96 -132 128 -222c32 90 146 112 128 222z" fill="url(#gg)"/>` + R(-4, -452, 8, 45, 3, Y) + moon(0, -470, 18, Y) + R(-215, -200, 430, 18, 6, '#cfe9d7') + win(-42, -140, 84, 140) + [-175, -112, 72, 135].map(x => win(x, -120, 40, 70)).join('') + R(-260, -8, 520, 16, 5, '#cfe9d7');

// ---- bangunan sepanjang jalan: tapak di y = 0 ----
const tingkat = (x, y, c, r, w, hh, gx, gy, f) => { let s = ''; for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) s += R(x + i * (w + gx), y + j * (hh + gy), w, hh, 4, f[(i * 3 + j * 5) % f.length]); return s; };
const papan = (n, y, w, f = G) => R(-w / 2, y, w, 46, 10, f) + T(n, 0, y + 34, 32, 900, '#fff');
const bPersatuan = R(-210, -190, 420, 190, 8, '#fff') + `<path d="M-240 -186L-180 -280H180L240 -186z" fill="#e79a2b"/>` + papan('PERSATUAN', -178, 300) + R(-46, -112, 92, 112, 6, '#0a5c20') + R(-3, -112, 6, 112, 0, '#ffffff66') + [-184, -118, 72, 138].map(x => R(x, -112, 46, 58, 6, '#bfe3ef')).join('') + R(-235, -10, 470, 16, 5, '#e6dcc8');
const kotakB = (x, y, f) => R(x, y, 74, 58, 6, f) + R(x + 31, y, 12, 58, 0, '#ffffff77') + `<path transform="translate(${x + 37} ${y + 33}) scale(.13)" d="${HATI}" fill="${RED}"/>`;
const bNgo = R(-220, -210, 12, 210, 0, '#8b97a0') + R(208, -210, 12, 210, 0, '#8b97a0') + `<path d="M-250 -205L0 -330L250 -205z" fill="#e8564f"/><path d="M-84 -205L0 -330L84 -205z" fill="#fff"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${-250 + i * 100} -205h100a50 34 0 0 1 -100 0z" fill="${i % 2 ? '#fff' : '#e8564f'}"/>`).join('') + R(-190, -78, 380, 78, 8, '#b9793f') + kotakB(-170, -136, '#d9a05e') + kotakB(-86, -136, '#c98d4b') + kotakB(96, -136, '#d9a05e') + kotakB(-130, -194, '#c98d4b') + papan('NGO', -62, 150, '#e8564f') + `<rect x="-3" y="-392" width="6" height="66" fill="#8b97a0"/><path d="M3 -392h74l-18 22l18 22h-74z" fill="${Y}"/>`;
const bSyarikat = R(-60, -520, 250, 520, 12, '#2f6fb0') + tingkat(-38, -496, 4, 9, 42, 38, 12, 14, ['#bfe3ef', '#d8f0f8', '#ffe9a3']) + R(-210, -350, 180, 350, 12, '#4d8fd0') + tingkat(-192, -326, 3, 6, 38, 36, 14, 14, ['#d8f0f8', '#ffe9a3', '#bfe3ef']) + R(-215, -60, 410, 60, 0, '#1d4d80') + papan('SYARIKAT', -118, 270, '#1d4d80') + R(-36, -62, 72, 62, 4, '#bfe3ef');
const bKeluarga = [-190, -70, 60, 178].map(x => R(x, -76, 18, 76, 3, '#6b4423')).join('') + R(-215, -210, 430, 140, 6, '#c98d4b') + [0, 1, 2].map(i => `<path d="M-215 ${-175 + i * 35}H215" stroke="#a4692f" stroke-width="4"/>`).join('') + `<path d="M-265 -205L-120 -345H120L265 -205z" fill="#8a3f2b"/><path d="M-120 -345L-90 -392M120 -345L90 -392" stroke="${Y}" stroke-width="12" stroke-linecap="round"/>` + R(-36, -180, 72, 110, 5, '#5b3719') + [-170, 90].map(x => R(x, -178, 80, 62, 6, '#ffe9a3') + R(x + 37, -178, 6, 62, 0, '#6b4423')).join('') + [0, 1, 2].map(i => R(-52 - i * 7, -70 + i * 25, 104 + i * 14, 18, 3, '#a4692f')).join('');
const topi = `<path d="M-48 -4V38C-20 62 20 62 48 38V-4Z" fill="#1f3f7a"/><path d="M0 -58L98 -16L0 26L-98 -16Z" fill="#2b539c"/><path d="M0 -16L70 0V44" fill="none" stroke="${Y}" stroke-width="7"/>` + C(70, 50, 10, Y);
const bAlumni = R(-250, -200, 500, 200, 6, '#fff3d6') + R(-85, -300, 170, 300, 6, '#ffe3a6') + `<path d="M-110 -296L0 -385L110 -296z" fill="#2b539c"/>` + C(0, -262, 30, '#fff', 'stroke="#2b539c" stroke-width="6"') + L('M0 -262V-280M0 -262L13 -254', '#26382c', 5) + papan('ALUMNI', -216, 156, '#2b539c') + R(-36, -110, 72, 110, 6, '#7b4a2a') + tingkat(-232, -170, 2, 2, 58, 56, 14, 24, ['#bfe3ef']) + tingkat(104, -170, 2, 2, 58, 56, 14, 24, ['#bfe3ef']) + R(-265, -10, 530, 16, 5, '#e6dcc8');
const bola = C(0, 0, 40, '#fff', 'stroke="#26382c" stroke-width="5"') + `<path d="M0 -17L16 -5L10 14H-10L-16 -5Z" fill="#26382c"/>` + [0, 72, 144, 216, 288].map(a => `<path d="M0 -17V-38" stroke="#26382c" stroke-width="5" transform="rotate(${a})"/>`).join('');
const bKelab = R(-205, -200, 410, 200, 10, '#7a5bb0') + R(-225, -222, 450, 34, 10, '#5b3f94') + [...Array(8)].map((_, i) => `<path d="M${-205 + i * 51.25} -128h51.25v26a25.6 20 0 0 1 -51.25 0z" fill="${i % 2 ? '#fff' : Y}"/>`).join('') + papan('KELAB', -182, 190, '#3f2a70') + R(-172, -92, 110, 92, 6, '#d8f0f8') + R(-34, -96, 68, 96, 6, '#3f2a70') + R(62, -92, 110, 60, 6, '#d8f0f8') + R(262, -190, 9, 190, 0, '#8b97a0') + R(228, -250, 76, 62, 6, '#fff', 'stroke="#e8564f" stroke-width="7"') + `<path d="M240 -186h52l-9 34h-34z" fill="none" stroke="#fff" stroke-width="5"/>`;
const NAMA = ['Persatuan', 'NGO', 'Syarikat', 'Keluarga besar', 'Alumni', 'Kelab'];
const TEMPAT = [
  [bMasjid, 1.5, [['atuk', '#4f8a68', -290, 0], ['ayah', '#0f6b33', 300, 2]]],
  [bPersatuan, 1.6, [['ayah', '#e79a2b', -270, 2], ['ibu', '#0f6b33', 0, 3], ['atuk', '#7d8894', 270, 0]]],
  [bNgo, 1.55, [['ibu', '#e8564f', -250, 3], ['anak', '#e8564f', 260, 1]]],
  [bSyarikat, 1.45, [['anak', '#1d4d80', -255, 1], ['ibu', '#3a4d63', 10, 1], ['ayah', '#2f6fb0', 270, 2]]],
  [bKeluarga, 1.55, [['atuk', '#4f8a68', -350, 0], ['ibu', '#e6b8c4', -180, 3], ['budak', '#ffb400', -20, 5], ['adik', '#7cc78f', 130, 6], ['ayah', '#8a5bb0', 310, 2]]],
  [bAlumni, 1.5, [['anak', '#2b539c', -260, 1], ['ibu', '#2b539c', 260, 3]]],
  [bKelab, 1.55, [['budak', '#ffcf2e', -260, 5], ['anak', '#7a5bb0', 0, 1], ['adik', '#7a5bb0', 260, 6]]]];
const JRK = 900;
// Jalan penuh. cx = pusat kamera (unit dunia), z = zum, gy = aras tanah pada skrin
function jalan(t, cx, z, gy, orangOn = 1, malam = 0) {
  let s = ''; const vis = x => Math.abs(x - cx) * z < 560 + 420 * z, w0 = cx - 700 / z, w1 = 1400 / z;
  s += R(w0, 0, w1, 1600 / z, 0, '#7fcf93') + R(w0, -8, w1, 24, 0, '#5fbf79');
  for (let i = -3; i < 22; i++) { const x = i * 450 + 315; if (Math.abs(x - cx) * z < 640) s += tree(x, 4, 1.7, i % 2 ? '#4fb765' : '#3da456'); }
  TEMPAT.forEach(([b, k], i) => { if (vis(i * JRK)) s += g(at(i * JRK, 0, k), b); });
  if (orangOn) TEMPAT.forEach(([, , p], i) => { if (!vis(i * JRK)) return; const a = i ? Q.n[i - 1] - .25 : -2; p.forEach(([k, c, x, n], j) => { const e = back(P(t, a + j * .09, .45), 1.4); if (e > 0) s += g(at(i * JRK + x, 292 + (1 - e) * 330 + bob(t, n + j), 1.15, Math.sin(t * 2.6 + j * 2) * 3), orang(k, c, t, n, k == 'atuk' ? { kaca: 1 } : {})); }); });
  for (let i = Math.floor(w0 / 120) - 1; i < (w0 + w1) / 120 + 1; i++) s += C(i * 120 + 60, 296, 62, i % 2 ? '#2f9e48' : '#38ab52');
  s += R(w0, 296, w1, 40, 0, '#2f9e48') + R(w0, 330, w1, 26, 0, '#e6e2d6') + R(w0, 356, w1, 1300 / z, 0, '#5d666e');
  for (let i = Math.floor(w0 / 220) - 1; i < (w0 + w1) / 220 + 1; i++) s += R(i * 220, 470, 120, 16, 4, '#fff');
  return `<g transform="translate(540 ${gy}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(2)} 0)">${s}</g>`;
}
const kereta = f => R(-110, -62, 220, 46, 18, f) + `<path d="M-72 -58L-44 -104H42L78 -58z" fill="${f}"/><path d="M-54 -62L-34 -94H-4V-62zM6 -62V-94H36L58 -62z" fill="#d8f0f8"/>` + [-62, 62].map(x => C(x, -16, 23, '#20262b') + C(x, -16, 10, '#c9d1d6')).join('') + R(98, -52, 12, 12, 4, '#ffe9a3');
function kamera(t) {
  // zum keluar menyapu seluruh jalan, kemudian singgah satu per satu
  const zo = io(P(t, 2.95, .75)), zi = io(P(t, 6.2, .8)), z = mix(mix(1, .4, zo), 1, zi);
  let x = mix(0, JRK * 6 - 700, io(P(t, 3.3, 2.7))); x = mix(x, JRK, zi);
  for (let i = 1; i < 6; i++) x = mix(x, JRK * (i + 1), t > Q.n[i] - .6 ? io(P(t, Q.n[i] - .6, .62)) : 0);
  return [x, z];
}
function A(t) {
  const [x, z] = kamera(t), k = cl(t / 16);
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + R(0, 0, 1080, 1920, 0, '#ffd9a0', `opacity="${(.45 * k * k).toFixed(3)}"`);
  s += C(890 - 60 * k, 640 + 130 * k, 120, '#ffe48a44') + C(890 - 60 * k, 640 + 130 * k, 78, '#ffd84d');
  for (let i = 0; i < 7; i++) s += g(at(((i * 370 - x * .12 + t * 9) % 1500 + 1500) % 1500 - 200, 600 + (i * 83) % 170, .7 + (i % 3) * .2), C(0, 0, 40, '#fff') + C(45, -18, 50, '#fff') + C(95, 0, 38, '#fff') + R(-38, 0, 170, 40, 20, '#fff'), .9);
  const p = -(x * .22) % 1080; s += [0, 1080, 2160].map(o => `<g transform="translate(${p + o} ${1330 - 40 * (1 - z)})"><path d="M0 40V-90C180 -190 330 -190 540 -90C740 0 900 -170 1080 -90V40Z" fill="#a9dcc0"/></g>`).join('');
  s += jalan(t, x, z, 1330);
  for (let i = 0; i < 2; i++) { const u = ((t * .16 + i * .5) % 1); s += g(at(-200 + 1500 * u, 1330 + (470 + i * 150) * mix(.62, 1, z), mix(.6, 1.15, z)), kereta(['#e8564f', '#2f6fb0'][i])); }
  // teks
  if (t < 3.05) { s += T('Khairat untuk', 540, 285, 104, 800); const m = out(P(t, Q.masjid - .1, .4)); s += R(90, 330, 900 * m, 156, 26, Y) + T('masjid sahaja?', 540, 447, 132, 900, G); }
  else if (t < 6.55) s += up(t, Q.banyak - .1, T('Sebenarnya,', 540, 285, 92, 700)) + pop(t, Q.banyak + .7, 540, 400, R(-450, -78, 900, 156, 46, 'url(#gg)') + T('banyak organisasi', 0, 30, 104, 900, '#fff'), -1.5) + up(t, Q.guna - .1, T('boleh guna!', 540, 575, 104, 900, G));
  else {
    let n = 0; Q.n.forEach((a, i) => { if (t >= a - .12) n = i; }); const a = Q.n[n], w = NAMA[n].length * 62 + 120;
    s += T('Boleh guna untuk', 540, 265, 62, 600, '#26382c') + g(at(540, 385, back(P(t, a - .12, .3)), (n % 2 ? 1.5 : -1.5)), R(-w / 2, -88, w, 176, 52, ['#e79a2b', '#e8564f', '#2f6fb0', '#8a3f2b', '#2b539c', '#7a5bb0'][n]) + T(NAMA[n], 0, 42, 124, 900, '#fff'));
    for (let i = 0; i < 6; i++) s += g(at(330 + i * 84, 530, i <= n ? back(P(t, Q.n[i] - .05, .3)) || .5 : 1), i <= n ? check(26, G2, P(t, Q.n[i], .25)) : C(0, 0, 22, '#ffffffaa', 'stroke="#8fd0a3" stroke-width="4"'));
  }
  return s;
}
// ---- C: ahli, kutipan, kebajikan -> satu tempat ----
function CC(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#deep)') + pattern('#fff', .07, t);
  const m = io(P(t, Q.urus, 1.1)), cx = 540, cy = 950;
  if (t < Q.urus + .1) s += up(t, S.c + .2, T('Kalau ada...', 540, 300, 110, 800, '#fff'), 50); else s += up(t, Q.urus, T('Urus semuanya dalam', 540, 300, 100, 800, '#fff'));
  const it = [['Ahli', Q.ahli, g('translate(0 78) scale(.78)', orang('ayah', '#0f6b33', t, 2)), '#dcf3df'], ['Kutipan', Q.kutipan, g('translate(-26 14)', syiling(42)) + g('translate(34 -14)', syiling(50)), '#fdeec4'], ['Kebajikan', Q.kebajikan, `<path transform="translate(0 6) scale(.78)" d="${HATI}" fill="${RED}"/>`, '#fbdcd5']];
  const an = i => -Math.PI / 2 + i * 2.0944 + m * (Math.PI * 2 / 3) + Math.max(0, t - Q.urus - 1.1) * .35, r = mix(352, 345, m);
  if (m > 0) s += C(cx, cy, 345 * m, 'none', 'stroke="#ffffff33" stroke-width="6" stroke-dasharray="4 22" stroke-linecap="round"');
  it.forEach(([n, a, ic, f], i) => { const x = cx + Math.cos(an(i)) * r, y = cy + Math.sin(an(i)) * r + (1 - m) * 70, l = P(t, Q.urus + .7 + i * .12, .4); if (l > 0) for (let j = 0; j < 3; j++) { const u = ((t * .9 + j / 3 + i * .2) % 1); s += C(mix(x, cx, u), mix(y, cy, u), 11, Y, `opacity="${(Math.sin(Math.PI * u) * l).toFixed(2)}"`); } });
  const lg = back(P(t, Q.urus + .75, .5), 1.4), pu = 1 + .1 * Math.sin(Math.PI * P(t, Q.sk, .4)); if (lg > 0) s += g(at(cx, cy, lg * pu), C(0, 0, 205, '#ffffff22') + MARK(172));
  it.forEach(([n, a, ic, f], i) => { const x = cx + Math.cos(an(i)) * r, y = cy + Math.sin(an(i)) * r + (1 - m) * 70, z = mix(1.12, .78, m); s += pop(t, a - .1, x, y, C(0, 10, 172, '#00000022') + C(0, 0, 168, '#fff') + C(0, -18, 116, f) + `<clipPath id="ck${i}"><circle cy="-18" r="116"/></clipPath><g clip-path="url(#ck${i})"><g transform="translate(0 -18)">${ic}</g></g>` + R(-150, 72, 300, 82, 41, Y) + T(n, 0, 131, 56, 900), 0, z); });
  if (t > Q.sk - .15) s += pop(t, Q.sk - .1, 540, 1560, `<text x="0" y="0" font-size="138" font-weight="900" text-anchor="middle" fill="#fff" letter-spacing="-3.5">Smart<tspan fill="${Y}">Khairat</tspan></text>`);
  return s + pop(t, Q.mudah - .1, 325, 1660, R(-205, -58, 410, 116, 36, '#fff') + T('lebih mudah', 0, 21, 62, 900, G), -2) + pop(t, Q.sistem - .1, 762, 1660, R(-205, -58, 410, 116, 36, '#fff') + T('& sistematik', 0, 21, 62, 900, G), 2);
}
// ---- D: kumpulan kecil, percuma ----
const RAMAI = []; { const K = ['ayah', 'ibu', 'anak', 'atuk', 'ibu', 'budak', 'adik'], W = ['#0f6b33', '#e6b8c4', '#2f6fb0', '#4f8a68', '#d8c3a5', '#e8564f', '#7cc78f', '#7a5bb0', '#e79a2b'];
  [[10, .62, 1150], [9, .74, 1245], [8, .88, 1355], [6, 1.06, 1490], [5, 1.3, 1670]].forEach(([n, z, y], r) => { for (let i = 0; i < n; i++) RAMAI.push([K[(i * 3 + r * 2) % 7], W[(i * 5 + r * 4) % 9], 540 + (i - (n - 1) / 2) * 1120 / n, y + (i % 2) * 14, z, i * 7 + r, r == 4 && i > 0 && i < 4 ? 0 : 1]); }); }
function D(t) {
  let s = R(0, 0, 1080, 1920, 0, '#ffd23f') + `<g transform="translate(540 1100) rotate(${t * 6})" fill="#ffdf73">` + [...Array(12)].map((_, i) => `<path d="M-60 0L-260 -1700H260L60 0z" transform="rotate(${i * 30}) scale(.55 1)"/>`).join('') + '</g>';
  s += up(t, Q.kecil - .1, T('Kumpulan kecil?', 540, 270, 112, 800));
  const k = P(t, Q.percuma - .12, .35);
  RAMAI.forEach(([o, c, x, y, z, i, l], j) => { const a = l ? Q.percuma + .15 + ((RAMAI.length - j) / RAMAI.length) * 1.25 : S.d + .15 + (j % 5) * .1, e = back(P(t, a, .4), 1.4); if (e > 0) s += g(at(x, y + (1 - e) * 260 + bob(t, i), z * Math.min(e, 1.05), Math.sin(t * 2.2 + i) * 2.5), orang(o, c, t, i, o == 'atuk' ? { kaca: i % 2 } : {})); });
  s += `<path d="M0 1690C260 1640 780 1640 1080 1690V1920H0Z" fill="url(#gg)"/>`;
  if (k > 0) s += g(at(540, 440, mix(2.4, 1, back(k, 1.2)), -4), R(-405, -110, 810, 220, 60, 'url(#gg)') + T('PERCUMA', 0, 56, 158, 900, '#fff'), cl(k * 4));
  const hz = 1 + .12 * Math.sin(Math.PI * P(t, Q.seratus, .4));
  return s + up(t, Q.percuma + .45, g(at(540, 660, hz), T('sehingga 100 individu', 0, 20, 88, 900)));
}
// ---- E: yang mana satu? ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + C(180, 380, 250, '#ffffff88');
  for (let i = 0; i < 4; i++) s += g(at(((i * 330 + t * 14) % 1300) - 120, 1290 + (i * 47) % 90, .7), C(0, 0, 40, '#fff') + C(45, -18, 50, '#fff') + C(95, 0, 38, '#fff') + R(-38, 0, 170, 40, 20, '#fff'), .9);
  s += `<g transform="translate(0 1560)"><path d="M0 40V-50C180 -120 330 -120 540 -50C740 10 900 -110 1080 -50V40Z" fill="#a9dcc0"/></g>` + jalan(t, JRK * 3, .175, 1560, 0);
  for (let i = 0; i < 3; i++) { const u = (t * .11 + i / 3) % 1; s += g(at(-80 + 1240 * u, 1665, .3), kereta(['#e8564f', '#ffcf2e', '#2f6fb0'][i])); }
  s += pop(t, S.e + .15, 190, 285, MARK(92)) + up(t, S.e + .25, `<text x="306" y="318" font-size="112" font-weight="900" letter-spacing="-2.8"><tspan fill="${DK}">Smart</tspan><tspan fill="${G}">Khairat</tspan></text>`);
  s += up(t, Q.mana - .15, T('Kumpulan anda', 540, 490, 96, 800)) + up(t, Q.mana + .45, T('yang mana satu?', 540, 600, 116, 900, G));
  const N = ['Masjid & surau', ...NAMA], F = [G2, '#e79a2b', '#e8564f', '#2f6fb0', '#8a3f2b', '#2b539c', '#7a5bb0'], hi = t > 29.9 ? Math.floor((t - 29.9) / .42) % 7 : -1; let q = 0;
  [[0, 1], [2, 3], [4, 5, 6]].forEach((r, j) => { const ws = r.map(i => N[i].length * 27 + 74), tot = ws.reduce((a, b) => a + b, 0) + 24 * (r.length - 1); let x = 540 - tot / 2; r.forEach((i, k) => { const on = i == hi; s += pop(t, Q.mana + .1 + q++ * .09, x + ws[k] / 2, 730 + j * 122, R(-ws[k] / 2, -48, ws[k], 98, 49, on ? F[i] : '#fff', `stroke="${F[i]}" stroke-width="6"`) + T(N[i], 0, 18, 50, 800, on ? '#fff' : F[i]), 0, on ? 1.07 : 1); x += ws[k] + 24; }); });
  const u = 'www.smartkhairat.org', n = Math.round(u.length * P(t, Q.url, 1.1)), cur = t < 33.2 && Math.floor(t * 3) % 2 == 0, pu = 1 + (t > 32.8 ? .025 * Math.sin((t - 32.8) * 5) : 0);
  return s + g(at(540, 1165, back(P(t, Q.layari - .1, .45)) * pu), R(-430, -74, 860, 156, 74, '#0000001a', 'transform="translate(0 10)"') + R(-430, -74, 860, 148, 74, 'url(#gg)') + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-350 0)"><circle r="33"/><ellipse rx="14" ry="33"/><path d="M-33 0H33M-29 -16H29M-29 16H29"/></g>` + TL(u.slice(0, n) + (cur ? '|' : ''), -293, 22, 63, 800, '#fff'));
}
const DEFS = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9a2b"/><stop offset="1" stop-color="#005c17"/></linearGradient><linearGradient id="bgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcf6e5"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fffa"/><stop offset=".6" stop-color="#cdeffa"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#078a2a"/><stop offset="1" stop-color="#003d12"/></radialGradient></defs>`;
function frame(t) {
  const X = .55; let s = '';
  if (t < S.c + .6) s += A(t);
  if (t >= S.c && t < S.d + X) s += iris('i1', P(t, S.c, .6), CC(t), 950);
  if (t >= S.d && t < S.e + X) { const k = io(P(t, S.d, X)); s = k < 1 ? `<g transform="translate(${-1080 * k} 0)">${CC(t)}</g><clipPath id="kd"><rect width="1080" height="1920"/></clipPath><g transform="translate(${1080 * (1 - k)} 0)"><g clip-path="url(#kd)">${D(t)}</g></g>` : D(t); }
  if (t >= S.e) { const k = io(P(t, S.e, X)); s = k < 1 ? `<g transform="translate(0 ${1920 * k})"><clipPath id="kd"><rect width="1080" height="1920"/></clipPath><g clip-path="url(#kd)">${D(t)}</g></g><g transform="translate(0 ${-1920 * (1 - k)})"><g clip-path="url(#kd)">${E(t)}</g></g>` : E(t); }
  return DEFS + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), document.fonts.load('40px Tulis')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
