// Apa Itu Khairat? (SmartKhairat). Motion 9:16. Semua babak dilukis semula daripada masa t (saat).
const DUR = 42;
// Permulaan babak
const S = { b: 3.1, c: 11.4, d: 18.2, e: 29.0, f: 34.3 };
// Masa sebutan dalam video (VO)
const Q = { kematian: 1.0, asal: 3.5, arab: 4.9, maksud: 6.0, m1: 6.85, m2: 7.95, m3: 8.85, manfaat: 9.7,
  malaysia: 11.87, biasa: 13.2, tabung: 15.1, bantu: 16.2,
  tapi: 18.5, luas: 19.5, k1: 20.88, k2: 22.5, k3: 24.1, k4: 25.77, k5: 27.37,
  nilai: 29.5, tolong: 30.45, kasih: 31.85, sama: 32.85,
  urus: 34.7, mudah: 35.9, sistem: 36.5, layari: 37.6, url: 38.05, sesuai: 39.6 };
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
function orang(k, c, t, i = 0) {
  const skin = i % 2 ? '#f2c79f' : '#eab98d', bl = (t * .37 + i * .29) % 1 > .955 ? .12 : 1, w = k == 'ibu' || k == 'adik';
  let s = `<path d="M-100 0C-104 -78 -62 -108 0 -108C62 -108 104 -78 100 0Z" fill="${c}"/>`;
  if (w) s += `<path d="M-76 -165C-80 -270 80 -270 76 -165C88 -110 84 -62 52 -38C22 -20 -22 -20 -52 -38C-84 -62 -88 -110 -76 -165Z" fill="${k == 'ibu' ? '#0b7a34' : '#38a852'}" ${i % 3 == 1 ? 'style="fill:#d9b48c"' : ''}/>` + `<ellipse cx="0" cy="-160" rx="49" ry="56" fill="${skin}"/><path d="M-49 -172C-44 -232 44 -232 49 -172C30 -205 -30 -205 -49 -172Z" fill="#00000018"/>`;
  else {
    s += R(-20, -125, 40, 34, 14, skin) + `<path d="M-34 -108L0 -80L34 -108" fill="none" stroke="#ffffff88" stroke-width="7" stroke-linejoin="round"/><path d="M0 -80V-28" stroke="#ffffff88" stroke-width="6"/>` + C(0, -62, 5, Y) + C(0, -40, 5, Y);
    s += C(-55, -160, 12, skin) + C(55, -160, 12, skin) + `<ellipse cx="0" cy="-162" rx="55" ry="62" fill="${skin}"/>`;
    const bd = k == 'atuk' ? '#f7f7f4' : '#2b211c';
    if (k != 'budak') s += `<path d="M-55 -168C-56 -78 56 -78 55 -168C46 -140 34 -138 22 -141C10 -146 -10 -146 -22 -141C-34 -138 -46 -140 -55 -168Z" fill="${bd}"/>`;
    s += k == 'ayah' ? `<path d="M-57 -186L-50 -248Q0 -260 50 -248L57 -186Q0 -204 -57 -186Z" fill="#17181c"/>` : `<path d="M-57 -184C-58 -252 58 -252 57 -184Q0 -204 -57 -184Z" fill="#fff" stroke="#d9e4dc" stroke-width="4"/>`;
  }
  s += [-20, 20].map(x => `<ellipse cx="${x}" cy="-165" rx="6.5" ry="${8.5 * bl}" fill="#2a1d16"/>`).join('') + C(-32, -146, 9, '#f08a7a55') + C(32, -146, 9, '#f08a7a55');
  return s + `<path d="M-15 -138Q0 -117 15 -138Z" fill="#a83f3a" stroke="#a83f3a" stroke-width="4" stroke-linejoin="round"/>`;
}
const bob = (t, i) => Math.sin(t * 2.6 + i * 1.4) * 6;
const awan = (w, h) => R(-w / 2, -h / 2, w, h, h / 2.2, '#fff');
const tabung = (lbl = 'KHAIRAT') => R(-190, -110, 380, 230, 38, 'url(#gg)') + R(-210, -140, 420, 62, 24, DEEP) + R(-75, -120, 150, 20, 10, '#001d08') + T('TABUNG', 0, 10, 56, 900, '#fff') + T(lbl, 0, 72, 56, 900, Y);
const syiling = (r) => C(0, 0, r, Y, 'stroke="#e0a200" stroke-width="7"') + T('RM', 0, r * .33, r * .85, 900, '#8a5a00');

// ---- A: hook ----
function A(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .45, t);
  s += T('Apa itu', 540, 290, 120, 800) + T('Khairat?', 540, 470, 214, 900, G) + L('M240 520C420 494 660 494 850 512', Y, 18, out(P(t, .1, .5)));
  [['atuk', '#5c8a6b', 200, 0], ['ibu', '#d8c3a5', 860, 1], ['ayah', '#0f6b33', 540, 2]].forEach(([k, c, x, i]) => s += g(at(x, (i == 2 ? 1730 : 1740) + bob(t, i), i == 2 ? 2.0 : 1.65, Math.sin(t * 1.7 + i) * 1.5), orang(k, c, t, i)));
  s += hills(t, '#c4ecd1', '#7fcf93');
  const b = P(t, Q.kematian - .1, .4);
  s += C(660, 1110, 16, '#fff') + C(625, 1050, 27, '#fff');
  if (b < .3) s += pop(t, -1, 540, 850, awan(300, 260) + T('?', 0, 72, 210, 900, '#ffb400'), Math.sin(t * 5) * 4);
  if (b > 0) s += g(at(540, 850, back(b)), R(-420, -150, 840, 300, 110, '#00000012', 'transform="translate(0 14)"') + awan(840, 300) + T('Untuk kematian', 0, -18, 92, 800) + T('sahaja ke?', 0, 88, 100, 900, '#d0463c'));
  [[150, 700, -14, 1.7], [950, 660, 12, 1.9]].forEach(([x, y, r, a]) => s += pop(t, a, x, y - 40, T('?', 0, 40, 130, 900, '#ffb400'), r + Math.sin(t * 6) * 4));
  return s;
}
// ---- B: makna ----
function B(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#deep)') + pattern('#fff', .08, t);
  s += `<g transform="translate(540 520) rotate(${t * 5})">${star8(0, 0, 300, '#ffcf2e55', 6)}</g>` + C(540, 520, 285, '#00000030');
  const k = io(P(t, S.b + .25, 1.0));
  s += `<clipPath id="ar"><rect x="${900 - 760 * k}" y="180" width="${760 * k + .1}" height="560"/></clipPath><g clip-path="url(#ar)"><text x="540" y="590" font-size="270" font-family="Arab" font-weight="700" text-anchor="middle" direction="rtl" fill="${Y}">خَيْرَات</text></g>`;
  s += up(t, Q.asal + .6, T('Khayrāt', 540, 910, 110, 900, '#fff')) + up(t, Q.arab - .1, T('daripada bahasa Arab', 540, 985, 56, 500, '#bff0cb'));
  const ic = [`<path d="${HATI}" transform="translate(0 6) scale(.62)" fill="${RED}"/>`, C(0, 0, 26, Y) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="-5" y="-54" width="10" height="20" rx="5" fill="${Y}" transform="rotate(${i * 45 + t * 25})"/>`).join(''), R(-42, -18, 84, 60, 8, G2) + R(-50, -34, 100, 26, 8, '#38b34e') + R(-8, -34, 16, 76, 0, Y) + `<path d="M0 -36C-40 -80 -50 -38 0 -36C50 -38 40 -80 0 -36" fill="none" stroke="${Y}" stroke-width="10"/>`];
  ['Kebajikan', 'Kebaikan', 'Sumbangan'].forEach((n, i) => s += pop(t, [Q.m1, Q.m2, Q.m3][i] - .08, 200 + i * 340, 1230, R(-155, -150, 310, 300, 44, '#fff') + g('translate(0 -35) scale(1.25)', ic[i]) + T(n, 0, 105, 54, 800, G)));
  s += up(t, Q.manfaat - .05, R(150, 1445, 780, 116, 34, Y) + T('untuk manfaat orang lain', 540, 1522, 62, 800));
  return s;
}
// ---- C: konteks Malaysia ----
function bendera(w, h, t) {
  const wv = x => Math.sin(x / w * 5.5 - t * 5) * h * .055 * (.25 + x / w), row = (y, hh, x1, f) => { let a = '', b = ''; for (let i = 0; i <= 16; i++) { const x = x1 * i / 16; a += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y + wv(x)).toFixed(1)}`; b = `L${x.toFixed(1)} ${(y + hh + wv(x)).toFixed(1)}` + b; } return `<path d="${a}${b}Z" fill="${f}"/>`; };
  let s = ''; for (let i = 0; i < 14; i++) s += row(i * h / 14, h / 14 + .8, w, i % 2 ? '#fff' : '#cc0001');
  s += row(0, h * 8 / 14, w * .5, '#010066'); const cy = h * 4 / 14;
  let st = ''; for (let i = 0; i < 28; i++) { const r = (i % 2 ? .055 : .125) * w * .85, a = i / 28 * 6.2832; st += `${i ? 'L' : 'M'}${(w * .335 + r * Math.sin(a)).toFixed(1)} ${(cy + wv(w * .335) - r * Math.cos(a)).toFixed(1)}`; }
  const r = h * .2, x = w * .185, y = cy + wv(x);
  return s + `<path d="${st}Z" fill="#fc0"/><path d="M${x + r * .62} ${y - r * .78}A${r} ${r} 0 1 0 ${x + r * .62} ${y + r * .78}A${r * .84} ${r * .84} 0 1 1 ${x + r * .62} ${y - r * .78}Z" fill="#fc0"/>`;
}
const rumah = () => R(-150, -150, 300, 150, 8, '#fff6df') + `<path d="M-185 -145L0 -262L185 -145z" fill="#d9694f"/>` + R(-32, -100, 64, 100, 6, '#7b4a2a') + R(-120, -112, 60, 54, 8, '#bfe3ef') + R(60, -112, 60, 54, 8, '#bfe3ef');
function CM(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#sky)') + `<path d="M0 1400C300 1340 780 1350 1080 1400V1920H0Z" fill="#a6dfb4"/><path d="M0 1610C300 1560 780 1570 1080 1610V1920H0Z" fill="#6cc583"/>`;
  s += pop(t, S.c + .2, 255, 280, R(-172, -110, 10, 330, 5, '#8b97a0') + C(-167, -114, 11, Y) + `<g transform="translate(-162 -100)">${bendera(330, 185, t)}</g>`);
  s += up(t, Q.malaysia - .05, TL('Di Malaysia,', 470, 255, 84, 800)) + up(t, Q.malaysia + .5, TL('kita biasa dengar', 470, 330, 60, 500, '#26382c'));
  s += pop(t, Q.biasa, 540, 520, R(-445, -72, 890, 144, 44, 'url(#gg)') + T('khairat kematian', 0, 34, 106, 900, '#fff'));
  const a = Q.tabung;
  [['ayah', '#0f6b33'], ['ibu', '#d8c3a5'], ['atuk', '#5c8a6b'], ['ibu', '#e6b8c4']].forEach(([k, c], i) => { const x = 165 + i * 250; s += pop(t, Q.biasa + .45 + i * .12, x, 810 + bob(t, i), C(0, 0, 112, '#fff') + `<clipPath id="av${i}"><circle r="102"/></clipPath>` + C(0, 0, 102, ['#c9ecd4', '#fdeec4', '#d6e6f5', '#fbdcd5'][i]) + `<g clip-path="url(#av${i})"><g transform="translate(0 122) scale(.88)">${orang(k, c, t, i)}</g></g>`); });
  let hit = 0; for (let i = 0; i < 8; i++) { const st = a + .05 + i * .17, u = P(t, st, .5), x0 = 165 + (i % 4) * 250; if (u >= 1) hit += Math.exp(-(t - st - .5) * 12); if (u > 0 && u < 1) s += g(at(mix(x0, 540, io(u)), mix(880, 1085, u * u) - 60 * Math.sin(Math.PI * u), 1 - .3 * u), syiling(34)); }
  s += pop(t, a - .55, 540, 1190, `<g transform="scale(${1 + hit * .03} ${1 - hit * .04})">${tabung()}</g>`) + pop(t, a + .2, 850, 1215, R(-125, -40, 250, 80, 40, '#fff') + T('bersama', 0, 16, 48, 800, G), 5);
  s += pop(t, Q.bantu - .15, 540, 1650, g('translate(-205 0) scale(1.15)', rumah()) + g('translate(105 0) scale(.95)', orang('ibu', '#e6b8c4', t, 4)) + g('translate(255 0) scale(.72)', orang('budak', '#38a852', t, 5)));
  for (let i = 0; i < 6; i++) { const u = ((t - Q.bantu) * .8 + i / 6) % 1; if (t > Q.bantu + .1) s += g(at(540 + Math.sin(i * 2.1 + u * 4) * 90, 1300 + u * 210, .22 + .06 * (i % 2)), `<path d="${HATI}" fill="${RED}"/>`, Math.sin(Math.PI * u)); }
  return s;
}
// ---- D: makna lebih luas, 6 kad ----
const KAD = [
  ['Khairat Kematian', 'Bantuan kepada', 'keluarga ahli', '#dbe9f7', `<path d="M-46 62V-20C-46 -84 46 -84 46 -20V62Z" fill="#7d8894"/><path d="M-46 62V-20C-46 -84 -6 -78 6 -66C-24 -60 -26 -30 -26 62Z" fill="#929dA8"/>` + R(-72, 54, 144, 18, 9, '#5f6a75') + `<path d="M58 54C52 20 76 4 92 2C96 26 84 48 58 54Z" fill="#38a852"/>`],
  ['Bantuan Perubatan', 'Ahli yang menghadapi', 'masalah kesihatan', '#fdeec4', `<path d="M-30 -42V-62H30V-42" fill="none" stroke="#0a5c20" stroke-width="12" stroke-linejoin="round"/>` + R(-78, -44, 156, 112, 20, G2) + C(0, 12, 38, '#fff') + R(-7, -13, 14, 50, 4, G2) + R(-25, 5, 50, 14, 4, G2)],
  ['Bantuan Pendidikan', 'Menyokong pendidikan', 'anak ahli', '#dcf3df', `<path d="M-48 -4V38C-20 62 20 62 48 38V-4Z" fill="#1f3f7a"/><path d="M0 -58L98 -16L0 26L-98 -16Z" fill="#2b539c"/><path d="M0 -16L70 0V44" fill="none" stroke="${Y}" stroke-width="7"/>` + C(70, 50, 10, Y)],
  ['Kebajikan Keluarga', 'Ahli atau keluarga', 'yang memerlukan', '#fbdcd5', null],
  ['Dana Kecemasan', 'Situasi seperti bencana', 'atau musibah', '#e6def7', C(0, 0, 54, 'none', `stroke="#e8483f" stroke-width="34"`) + [45, 135, 225, 315].map(a => `<rect x="-13" y="-72" width="26" height="36" fill="#fff" transform="rotate(${a})"/>`).join('') + C(0, 0, 71, 'none', 'stroke="#b5332c" stroke-width="4"')],
  ['Tabung Komuniti', 'Aktiviti sosial, program', 'dan pembangunan', '#d3f3ee', g('translate(-46 -8) scale(1.6)', person('#38b34e')) + g('translate(46 -8) scale(1.6)', person('#38b34e')) + g('translate(0 14) scale(2.1)', person(G)) + g('translate(66 48)', syiling(27))]];
function D(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .45, t) + hills(t, '#d3f1dd', '#a9dfba');
  s += up(t, Q.tapi - .1, T('Tapi maknanya', 540, 285, 92, 800));
  const w = back(P(t, Q.luas, .5), 1.5); if (w > 0) s += g(at(540, 400, mix(.45, 1, w)), R(-330 * mix(.5, 1, w), -82, 660 * mix(.5, 1, w), 164, 46, 'url(#gg)') + T('lebih luas', 0, 42, 128, 900, '#fff'));
  for (let i = 0; i < 3; i++) { const u = P(t, Q.luas + i * .16, .9); if (u > 0 && u < 1) s += C(540, 400, 200 + 800 * out(u), 'none', `stroke="${Y}" stroke-width="${14 * (1 - u)}"`); }
  const st = [Q.tapi + .2, Q.k1, Q.k2, Q.k3, Q.k4, Q.k5], ord = [];
  KAD.forEach((_, i) => { const u = P(t, st[i] - .1, .4); if (u > 0) ord.push(i); });
  const kot = i => [300 + (i % 2) * 480, 715 + (i >> 1) * 335];
  for (let i = 0; i < 6; i++) { const [x, y] = kot(i); if (t > Q.luas + .2) s += pop(t, Q.luas + .2 + i * .05, x, y, R(-222, -150, 444, 300, 40, 'none', 'stroke="#8fd0a3" stroke-width="5" stroke-dasharray="18 14"')); }
  ord.forEach(i => {
    const u = back(P(t, st[i] - .1, .4), 1.3), m = io(P(t, st[i] + (i ? 1.05 : 1.0), .42)), [gx, gy] = kot(i), [n, d1, d2, f, ic] = KAD[i], z = mix(i ? 1.95 : 1.75, 1, m) * u;
    const c = R(-222, -150, 444, 304, 40, '#0000001c', 'transform="translate(0 10)"') + R(-222, -150, 444, 300, 40, '#fff') + R(-222, -150, 444, 300, 40, f, 'opacity=".85"')
      + g(`translate(0 ${mix(-60, -30, m)}) scale(${mix(.82, 1.12, m)})`, ic || g('translate(-58 72) scale(.52)', orang('ayah', '#0f6b33', t, 2)) + g('translate(58 72) scale(.52)', orang('ibu', '#e6b8c4', t, 3)) + g('translate(0 74) scale(.4)', orang('budak', '#ffb400', t, 5)))
      + T(n, 0, mix(48, 112, m), 43, 800) + (m < 1 ? g('', T(d1, 0, 90, 28, 500, '#26382c') + T(d2, 0, 124, 28, 500, '#26382c'), 1 - cl(m * 3)) : '');
    s += g(at(mix(540, gx, m), mix(1050, gy, m), z, (1 - u) * -8), c);
  });
  return s;
}
// ---- E: nilai khairat ----
function E(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + `<g opacity=".7">${skyline('#bfe8cd', 1560)}</g>`;
  const bt = 1 + .04 * Math.max(0, Math.sin((t - S.e) * 6.2)) ** 3;
  s += g(at(540, 1190, 5.2 * back(P(t, S.e + .15, .6), 1.1) * bt), `<path d="${HATI}" fill="#ffd9d6"/>`);
  s += up(t, Q.nilai - .1, T('Khairat ialah nilai', 540, 270, 84, 700));
  [['tolong-menolong', Q.tolong, G, '#fff'], ['kasih sayang', Q.kasih, RED, '#fff'], ['kebersamaan', Q.sama, Y, DK]].forEach(([n, a, f, c], i) => { const w = n.length * 46 + 90; s += pop(t, a - .08, 540, 395 + i * 146, R(-w / 2, -62, w, 124, 40, f) + T(n, 0, 30, 90, 900, c), [-2, 1.5, -1][i]); });
  for (let i = 0; i < 8; i++) { const u = ((t - S.e) * .38 + i / 8) % 1; if (t > Q.kasih) s += g(at(90 + i * 128 + Math.sin(u * 6 + i) * 20, 1350 - u * 480, .16 + .07 * (i % 3)), `<path d="${HATI}" fill="${i % 2 ? RED : G2}"/>`, Math.sin(Math.PI * u) * .85); }
  const F = [['ibu', '#e6b8c4', 850, 1540, 1.55, 3], ['atuk', '#5c8a6b', 215, 1540, 1.55, 0], ['ibu', '#d8c3a5', 385, 1560, 1.5, 1], ['ayah', '#0f6b33', 625, 1540, 1.85, 2], ['budak', '#ffb400', 420, 1610, 1.12, 5], ['adik', '#7cc78f', 705, 1610, 1.12, 6]];
  F.forEach(([k, c, x, y, z, i], j) => { const u = back(P(t, S.e + .25 + j * .09, .5), 1.3); s += u <= 0 ? '' : g(at(x, y + (1 - u) * 400 + bob(t, i), z, Math.sin(t * 1.6 + i) * 1.6), orang(k, c, t, i)); });
  const k = out(P(t, S.e + .6, .6));
  s += hills(t, '#7fcf93', '#4fb56a') + g(`translate(540 1580) scale(${Math.max(k, .001)} 1)`, `<path d="M-500 -40L-430 -62V72L-500 92L-466 26Z M500 -40L430 -62V72L500 92L466 26Z" fill="#004d17"/><path d="M-450 -70Q0 -34 450 -70V74Q0 110 -450 74Z" fill="${G}"/>` + `<text y="-2" font-size="48" font-family="Tulis" fill="#fff" text-anchor="middle">Bersama membina komuniti</text><text y="62" font-size="48" font-family="Tulis" fill="#fff" text-anchor="middle">yang lebih baik</text>`);
  return s;
}
// ---- F: seruan tindakan ----
const SES = ['Masjid & surau', 'Persatuan', 'NGO', 'Syarikat', 'Keluarga besar', 'Alumni', 'Kelab'];
function FF(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#bgl)') + pattern('#bfe6cc', .4, t) + hills(t, '#7fcf93', G);
  s += pop(t, S.f + .2, 540, 370, MARK(185)) + up(t, S.f + .4, WM(540, 695, 158)) + up(t, S.f + .55, T('Urus khairat dengan', 540, 800, 62, 600, '#26382c'));
  s += pop(t, Q.mudah - .1, 325, 905, R(-215, -62, 430, 124, 36, Y) + T('lebih mudah', 0, 22, 66, 900), -2) + pop(t, Q.sistem - .1, 765, 905, R(-205, -62, 410, 124, 36, Y) + T('& sistematik', 0, 22, 64, 900), 2);
  const u = 'www.smartkhairat.org', n = Math.round(u.length * P(t, Q.url, 1.1)), cur = t < 40 && Math.floor(t * 3) % 2 == 0, pu = 1 + (t > 39.8 ? .025 * Math.sin((t - 39.8) * 5) : 0);
  s += g(at(540, 1080, back(P(t, Q.layari - .1, .45)) * pu), R(-420, -66, 840, 140, 66, '#00000014', 'transform="translate(0 10)"') + R(-420, -66, 840, 132, 66, 'url(#gg)') + `<g fill="none" stroke="#fff" stroke-width="6" transform="translate(-345 0)"><circle r="31"/><ellipse rx="13" ry="31"/><path d="M-31 0H31M-27 -15H27M-27 15H27"/></g>` + TL(u.slice(0, n) + (cur ? '|' : ''), -290, 21, 60, 800, '#fff'));
  s += up(t, Q.sesuai - .1, T('Sesuai untuk', 540, 1245, 50, 600, '#26382c'));
  const rows = [[0, 1, 2], [3, 4], [5, 6]]; let q = 0;
  rows.forEach((r, j) => { const ws = r.map(i => SES[i].length * 23 + 70), tot = ws.reduce((a, b) => a + b, 0) + 22 * (r.length - 1); let x = 540 - tot / 2; r.forEach((i, k) => { s += pop(t, Q.sesuai + q++ * .09, x + ws[k] / 2, 1315 + j * 96, R(-ws[k] / 2, -38, ws[k], 78, 39, '#fff', `stroke="${G2}" stroke-width="5"`) + T(SES[i], 0, 16, 44, 700, G)); x += ws[k] + 22; }); });
  return s + up(t, Q.sesuai + .7, T('AVTS Ventures Sdn Bhd', 540, 1625, 36, 600, '#0c3d1c'));
}
const DEFS = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9a2b"/><stop offset="1" stop-color="#005c17"/></linearGradient><linearGradient id="bgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcf6e5"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fffa"/><stop offset=".6" stop-color="#cdeffa"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#078a2a"/><stop offset="1" stop-color="#003d12"/></radialGradient></defs>`;
// Peralihan: bulatan warna membuka daripada bawah
const ring = (id, k, c, y = 1250) => { if (k >= 1) return c; const r = 1500 * io(k); return `<clipPath id="${id}"><circle cx="540" cy="${y}" r="${r}"/></clipPath>${C(540, y, r + 40 * (1 - k) + 14, '#fff')}<g clip-path="url(#${id})">${c}</g>`; };
function frame(t) {
  const X = .55; let s = '';
  if (t < S.b + X) s += A(t);
  if (t >= S.b && t < S.c + X) s += iris('i1', P(t, S.b, .6), B(t));
  if (t >= S.c && t < S.d + X) s += ring('r1', P(t, S.c, X), CM(t));
  if (t >= S.d && t < S.e + X) s += ring('r2', P(t, S.d, X), D(t), 520);
  if (t >= S.e && t < S.f + .6) s += ring('r3', P(t, S.e, X), E(t));
  if (t >= S.f) s += iris('i2', P(t, S.f, .6), FF(t), 760);
  return DEFS + s;
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([document.fonts.load('800 40px Fig'), document.fonts.load('40px Tulis'), document.fonts.load('700 40px Arab', 'خ')]).then(() => draw(0));
// Buka index.html dalam browser untuk pratonton berulang; ?r = mod render
if (!location.search) { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); }
