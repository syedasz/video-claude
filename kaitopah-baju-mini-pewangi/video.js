// KaitOpah video 4: Baju Mini Botol Pewangi. Motion 9:16, kertas atas latar gelap berkilau. Setiap frame dilukis daripada masa t (saat)
const DUR = 35.8;
const S = { b: 3.45, c: 5.7, f: 21.65, h: 30.3 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { baju: .33, siapa: 2.26, pakai: 2.86, jom: 3.88, kait: 4.52, opah: 4.76, siapkan: 5.08, mula: 6.09, satu: 6.97, gelang: 7.37, pusing: 8.17, lagi: 9.77, jadi: 10.65, bulat: 10.89, macam: 11.53, donat: 11.85,
  tanda: 12.83, depan: 13.24, belakang: 14.04, dua: 15.16, lengan: 15.4, lipat: 16.2, eh: 17.0, baju2: 17.8, sambung: 19.08, badan: 19.57, tambah: 20.21, renda: 20.61, kembang: 20.97, dan: 22.03, pakai2: 22.51, botol: 23.39, pewangi: 23.71, kereta: 24.11,
  kecil: 25.5, baju3: 26.51, tapi: 27.56, kaitan: 27.83, penuh: 28.92, kasih: 29.43, sayang: 29.75, nak: 30.75, warna: 31.03, untuk: 31.55, kereta2: 31.83, anda: 32.11, komen: 32.91, follow: 33.79, ko: 34.11 };
const PK = '#ef8fa8', MN = '#79c9a2', LL = '#ab8fe3', KR = '#fff0d8', CIP = '#5fb896', NEO = '#ff5f95', EM = '#ffd27a', PS = '#6b6a7c';
document.getElementById('d').innerHTML += `<radialGradient id="bk"><stop offset="0" stop-color="#ffb877" stop-opacity=".75"/><stop offset=".7" stop-color="#ffb877" stop-opacity=".45"/><stop offset="1" stop-color="#ffb877" stop-opacity="0"/></radialGradient><radialGradient id="bp"><stop offset="0" stop-color="#ff8ab5" stop-opacity=".7"/><stop offset=".7" stop-color="#ff8ab5" stop-opacity=".4"/><stop offset="1" stop-color="#ff8ab5" stop-opacity="0"/></radialGradient><linearGradient id="kr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfaf3"/><stop offset="1" stop-color="#e6dccb"/></linearGradient>`;
const goyang = (t, a, s = 2.4, p = 0) => Math.sin(t * s + p) * a;
// latar gelap, bokeh dan kilauan
const kilau = (r, c = EM) => `<path d="M0 ${-r}Q${r * .12} ${-r * .12} ${r} 0Q${r * .12} ${r * .12} 0 ${r}Q${-r * .12} ${r * .12} ${-r} 0Q${-r * .12} ${-r * .12} 0 ${-r}Z" fill="${c}"/>`;
const malam = (t, c, id) => { let s = `<radialGradient id="${id}" cx=".5" cy=".52" r=".72"><stop offset="0" stop-color="${c}"/><stop offset=".62" stop-color="${mixc(c, '#07060f', .72)}"/><stop offset="1" stop-color="#07060f"/></radialGradient>` + R(0, 0, 1080, 1920, 0, `url(#${id})`) + R(0, 0, 1080, 1920, 0, 'url(#kt)', 'opacity=".22"');
  for (let i = 0; i < 16; i++) { const y = ((rnd(i + 3) * 2100 - t * (18 + rnd(i) * 30)) % 2100 + 2100) % 2100 - 90; s += C(rnd(i + 50) * 1080 + goyang(t, 24, .8, i), y, 16 + rnd(i + 8) * 46, i % 3 ? 'url(#bk)' : 'url(#bp)', `opacity="${(.16 + .3 * Math.abs(Math.sin(t * .9 + i * 1.7))).toFixed(2)}"`); }
  for (let i = 0; i < 26; i++) { const a = Math.max(0, Math.sin(t * 2.2 + i * 2.1)); if (a > .05) s += g(at(rnd(i + 70) * 1080, rnd(i + 90) * 1900, .4 + a, t * 20), kilau(9 + rnd(i) * 15, i % 4 ? EM : '#fff'), a); } return s; };
// label hijau seperti tajuk video kraf: [teks, mula, tamat]
const cip = (t, y, z, c, it) => it.map(([s, a, b]) => { const i = P(t, a, .35), o = P(t, b, .15); if (i <= 0 || o >= 1) return ''; const q = fit(s, z, 830, 'Fredoka'), w = wid(s, q, 'Fredoka') + q * .9, h = q * 1.5; return g(at(540, y, back(i, 1.7), (1 - out(i)) * -6), R(-w / 2, -h / 2 + 10, w, h, 22, '#000', 'opacity=".4"') + R(-w / 2, -h / 2, w, h, 22, c) + R(-w / 2, -h / 2, w, h, 22, 'url(#kk)', 'opacity=".3"') + `<text y="${q * .35}" font-family="Fredoka" font-weight="600" font-size="${q}" fill="#fff" text-anchor="middle" stroke="${gelap(c, .35)}" stroke-width="${q * .09}" stroke-linejoin="round" paint-order="stroke">${s}</text>`, cl(i * 3) * (1 - o)); }).join('');
// garis dan tulisan neon
const neonL = (d, c, w, k = 1) => [[5, .1], [3, .18], [1.8, .32]].map(([m, o]) => `<g opacity="${o}">${L(d, c, w * m, k)}</g>`).join('') + L(d, mixc(c, '#ffffff', .55), w, k);
const neonT = (s, x, y, z, c, f = 'Paci', m = 900) => { z = fit(s, z, m, f); const e = `x="${x}" y="${y}" font-family="${f}" font-size="${z.toFixed(1)}" text-anchor="middle" stroke-linejoin="round"`; return [[.42, .1], [.25, .2], [.12, .4]].map(([k, o]) => `<text ${e} fill="none" stroke="${c}" stroke-width="${z * k}" opacity="${o}">${s}</text>`).join('') + `<text ${e} fill="#fff6fa" stroke="${c}" stroke-width="${z * .02}">${s}</text>`; };
const kelip = (t, a) => t < a ? 0 : t < a + .5 ? (Math.sin((t - a) * 70) > -.2 ? 1 : .25) : .94 + .06 * Math.sin(t * 9);
const bingkai = (w, h, isi, id, c = CRM) => R(-w / 2 - 6, -h / 2 + 22, w + 12, h, 24, '#000', 'opacity=".5"') + `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="20"/></clipPath><g clip-path="url(#${id})">${isi}</g>` + rantai(`M${-w / 2 + 30} ${-h / 2}H${w / 2 - 30}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30}V${h / 2 - 30}Q${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2}H${-w / 2 + 30}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30}V${-h / 2 + 30}Q${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2}Z`, c, 30);
const masuk = (t, a, x, y, el, r = 0, d = .6) => { const k = P(t, a, d); if (k <= 0) return ''; const b = back(k, 1.6), q = k < 1 ? Math.sin(k * Math.PI) * .08 : 0; return `<g transform="translate(${x} ${(y + (1 - b) * 900).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${(1 - q).toFixed(3)} ${(1 + q).toFixed(3)})">${el}</g>`; };
// ---- baju mini: pusat gelang di 0,0 ----
const RR = [78, 118, 158, 198, 238], LBR = 42;
const ATAS = r => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, BWH = r => `M${r} 0A${r} ${r} 0 0 1 ${-r} 0`;
const KPS = (() => { const p = [...Array(6)].map((_, i) => { const q = (-80 + i * 32 - 90) * Math.PI / 180; return [(Math.cos(q) * 122).toFixed(1), (Math.sin(q) * 122).toFixed(1)]; }); return 'M0 26L' + p[0].join(' ') + p.slice(1).map(c => `A36 36 0 0 1 ${c.join(' ')}`).join('') + 'Z'; })();
const shl = c => D(KPS, gelap(c, .3), `stroke="${gelap(c, .55)}" stroke-width="8" stroke-linejoin="round"`) + [-64, 64, -32, 32, 0].map(a => `<g transform="rotate(${a})"><path d="M0 8V-106" stroke="${gelap(c, .38)}" stroke-width="38" stroke-linecap="round"/><path d="M0 8V-106" stroke="${c}" stroke-width="30" stroke-linecap="round"/><path d="M-9 -22L9 -34M-9 -44L9 -56M-9 -66L9 -78M-9 -88L9 -100" stroke="${gelap(c, .2)}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -30V-108" stroke="${cerah(c, .5)}" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`).join('');
const WRN = { pk: PK, mn: MN, ll: LL }; document.getElementById('d').innerHTML += Object.entries({ ...WRN, kr: KR }).map(([n, c]) => `<g id="sh-${n}">${shl(c)}</g>`).join('');
const TIER = [[446, 178, 5, 0], [522, 238, 6, 1], [600, 300, 8, 0]];
const renda_ = (k, n) => { let s = ''; for (let r = 2; r >= 0; r--) { const [y, hw, m, kr] = TIER[r]; for (let i = 0; i < m; i++) { const u = (i + .5) / m * 2 - 1, q = cl(k * 4.2 - r - i / m * .9); if (q > 0) s += `<use href="#sh-${kr ? 'kr' : n}" transform="translate(${(u * hw).toFixed(1)} ${(y - u * u * 16).toFixed(1)}) rotate(${(180 - u * 20).toFixed(1)}) scale(${(hw / m / 48 * back(q, 2)).toFixed(3)})"/>`; } } return s; };
const badan_ = (k, c) => { if (k <= 0) return ''; const y1 = 200 + 250 * Math.min(1, k * 1.05); let s = D(`M-140 190H140L164 ${y1}Q0 ${y1 + 18} -164 ${y1}Z`, gelap(c, .5)); for (let i = 0; i < 7; i++) { const q = cl(k * 7.4 - i); if (q > 0) { const hw = 146 + i * 4, y = 214 + i * 36; s += rantai(`M${-hw} ${y}Q0 ${y + 16} ${hw + 24} ${y}`, i % 2 ? cerah(c, .16) : c, 42, q); } } return s; };
const reben = (k, c = MAG) => k <= 0 ? '' : D('M-176 436Q0 456 176 436V466Q0 486 -176 466Z', c, `stroke="${gelap(c, .4)}" stroke-width="5"`) + g(at(0, 458, k), D('M0 0C-40 -56 -104 -50 -100 0C-104 50 -40 46 0 0C40 -56 104 -50 100 0C104 50 40 46 0 0Z', c, `stroke="${gelap(c, .4)}" stroke-width="6" stroke-linejoin="round"`) + D('M-10 8L-46 92L-18 82L-4 100L8 20ZM10 8L46 92L18 82L4 100L-8 20Z', c, `stroke="${gelap(c, .4)}" stroke-width="6" stroke-linejoin="round"`) + D('M0 0C-40 -56 -104 -50 -100 0C-104 50 -40 46 0 0C40 -56 104 -50 100 0C104 50 40 46 0 0Z', 'url(#kk)', 'opacity=".7"') + C(0, 0, 21, cerah(c, .15), `stroke="${gelap(c, .4)}" stroke-width="5"`));
const separuh = (f, c) => RR.map((r, i) => rantai(f(r), i == 4 ? KR : i % 2 ? cerah(c, .16) : c, LBR, 1)).join('');
// gelang 0..5 pusingan (bulat penuh), lipat 0..1, badan 0..1, renda 0..1, reben 0..1
const bajuMini = (o, n = 'pk') => { const c = WRN[n], cf = Math.cos(Math.PI * (o.lipat || 0)); let s = renda_(o.renda || 0, n) + badan_(o.badan || 0, c) + reben(o.reben || 0);
  if (!o.lipat) return s + RR.map((r, i) => rantai(bul(r), i == 4 ? KR : i % 2 ? cerah(c, .16) : c, LBR, cl(o.gelang - i))).join('');
  const at_ = `<g transform="scale(1 ${(Math.abs(cf) < .03 ? .03 : cf).toFixed(3)})">${separuh(ATAS, c)}</g>`; return s + separuh(BWH, c) + at_; };
const PENUH = { gelang: 5, lipat: 1, badan: 1, renda: 1, reben: 1 };
document.getElementById('d').innerHTML += Object.keys(WRN).map(n => `<g id="dr-${n}">${bajuMini(PENUH, n)}</g>`).join('') + `<linearGradient id="ky" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98348"/><stop offset=".4" stop-color="#e9bd83"/><stop offset="1" stop-color="#a06d36"/></linearGradient><linearGradient id="gla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".5" stop-color="#dff0ff" stop-opacity=".28"/><stop offset="1" stop-color="#ffffff" stop-opacity=".6"/></linearGradient>`;
const baju = n => `<use href="#dr-${n}"/>`;
// botol pewangi: tali naik sejauh h
const talib = h => L(`M0 -165V${-h}`, '#2b1712', 15) + L('M-52 0C-66 -70 -14 -96 0 -132C14 -96 66 -70 52 0', '#2b1712', 15) + C(0, -142, 35, 'url(#ky)', 'stroke="#7a4f22" stroke-width="5"') + C(-10, -153, 9, '#fff', 'opacity=".45"');
const botol = (w = '#ffb35c') => R(-44, 30, 88, 90, 12, '#dfeefa', 'opacity=".8" stroke="#fff" stroke-width="5"') + R(-140, 104, 280, 656, 46, '#e9f4ff', 'opacity=".38"') + D('M-122 330Q-60 312 0 330T122 330V704Q122 742 84 742H-84Q-122 742 -122 704Z', w, 'opacity=".82"') + R(-140, 104, 280, 656, 46, 'url(#gla)', 'stroke="#ffffff" stroke-width="8"') + R(-112, 140, 26, 520, 13, '#fff', 'opacity=".55"') + R(-74, -44, 148, 92, 18, 'url(#ky)', 'stroke="#7a4f22" stroke-width="5"') + L('M-72 -12H72M-72 18H72', '#7a4f22', 5).replace('/>', ' opacity=".55"/>') + C(-46, 420, 11, '#fff', 'opacity=".5"') + C(40, 560, 8, '#fff', 'opacity=".5"');
// ---- kesan: gelembung hati, rama-rama, kelopak ----
const gelembung = (t, n = 12) => Array.from({ length: n }, (_, i) => { const y = 2000 - ((t * (120 + rnd(i) * 130) + rnd(i + 9) * 2100) % 2150), s = .9 + rnd(i + 4) * 1.5; return g(at(rnd(i + 31) * 1080 + goyang(t, 34, 1.4, i), y, s, goyang(t, 14, 1.3, i)), D(HD, '#ffb3d0', 'opacity=".3" stroke="#ffe3ef" stroke-width="4"') + `<ellipse cx="-22" cy="-28" rx="10" ry="6" fill="#fff" opacity=".8" transform="rotate(-30 -22 -28)"/>`); }).join('');
const kupu = (s, f, c = '#efe2ff') => { const k = .25 + .75 * Math.abs(Math.cos(f)); const w = `<path d="M0 0C14 -62 78 -78 84 -36C88 -6 40 6 0 8C36 8 64 30 50 54C36 74 6 44 0 10Z" fill="${c}" stroke="#fff" stroke-width="4" opacity=".92"/><path d="M14 -8C30 -36 56 -46 66 -32" fill="none" stroke="#b08be8" stroke-width="4" opacity=".7"/>`; return `<g transform="scale(${s})"><circle r="92" fill="url(#bp)" opacity=".4"/><g transform="scale(${k} 1)">${w}</g><g transform="scale(${-k} 1)">${w}</g><path d="M0 -16V26M0 -16Q-8 -36 -18 -40M0 -16Q8 -36 18 -40" stroke="#6b4a9c" stroke-width="6" stroke-linecap="round" fill="none"/></g>`; };
const ramai = (t, n, y0 = 200, y1 = 1750) => Array.from({ length: n }, (_, i) => { const u = (t * (.055 + rnd(i) * .05) + rnd(i + 3)) % 1, d = i % 2 ? 1 : -1; return g(at(d > 0 ? -120 + u * 1320 : 1200 - u * 1320, mix(y0, y1, rnd(i + 12)) + Math.sin(u * 14 + i) * 90, 1, d * 24 + goyang(t, 10, 3, i)), kupu(.5 + rnd(i + 5) * .5, t * 13 + i, ['#efe2ff', '#ffd9ea', '#d9ecff'][i % 3])); }).join('');
const kelopak = (t, n, a) => Array.from({ length: n }, (_, i) => { const u = t - a - rnd(i) * .9; if (u < 0) return ''; const y = -60 + u * (430 + rnd(i + 2) * 320); return y > 2000 ? '' : g(at(rnd(i + 20) * 1180 - 50 + Math.sin(u * 2 + i) * 90, y, .7 + rnd(i + 6) * .8, u * 150 + i * 40), D('M0 -34C26 -22 26 18 0 36C-26 18 -26 -22 0 -34Z', i % 3 ? '#ffb5c9' : '#ffdbe5') + L('M0 -20V22', '#f08aa8', 3)); }).join('');
// ---- A: siapa yang pakai? ----
function A(t) {
  const ay = goyang(t, 4, 2.2), L0 = 'M-40 560Q540 690 1120 560';
  let s = malam(t, '#4b2a5c', 'mA') + C(540, 940, 560, 'url(#bp)', 'opacity=".45"') + tali(L0, '#d9b98a', 20);
  s += `<g transform="translate(540 628) rotate(${ay.toFixed(2)}) scale(${(.86 + .012 * Math.sin(t * 4)).toFixed(3)}) translate(0 60)">${baju('pk')}</g>`;
  for (const x of [-196, 196]) s += `<g transform="translate(540 628) rotate(${ay.toFixed(2)}) translate(${x} 22)">${R(-17, -48, 34, 112, 10, 'url(#ky)', 'stroke="#7a4f22" stroke-width="4"')}${R(-17, -6, 34, 9, 0, '#8d949e')}</g>`;
  const ty = a => 1 + .18 * Math.max(0, Math.sin((t - a) * 6)) * (t > a ? 1 : 0);
  [['beruang', 178, 320, 0], ['arnab', 540, 380, .3], ['kucing', 905, 325, .6]].forEach(([n, x, w, p], i) => { const j = Math.abs(Math.sin(t * 3.4 + p * 5)) * 22; s += g(at(x, 1790), bayang(w * .4)) + g(at(x, 1785 - j, 1, goyang(t, 3, 3, i)), spr(n, w)) + g(at(x + [70, 0, -70][i], 1785 - w * 1.08 - 40 - j + [0, 20, 0][i], back(P(t, Q.siapa - .9 + i * .16, .4), 2) * ty(Q.siapa), goyang(t, 9, 3, i)), neonT('?', 0, 40, 150, [EM, NEO, '#7fd8ff'][i], 'Fredoka')); });
  return s + cip(t, 270, 118, CIP, [['Baju sekecil ni', -1, 99]]) + cip(t, 455, 118, MAG, [['siapa yang pakai?', -1, 99]]);
}
// ---- B: jom tengok KaitOpah siapkan ----
function BB(t) {
  return malam(t, '#3c2a66', 'mB') + C(540, 1400, 760, 'url(#bp)', 'opacity=".4"') + ramai(t, 7, 560, 1500) + masuk(t, S.b + .15, 540, 1935, spr('opah', 1090), goyang(t, 1.2)) + g(at(540, 745, 1, goyang(t, .8)), jenama(t, Q.kait - .1, 900, .05)) + letus(t, Q.opah, 540, 735, 620, 14, i => i % 2 ? kilau(44) : hati(1, MAG)) + ramai(t + 9, 3, 900, 1300) +
    cip(t, 300, 130, CIP, [['Jom tengok', Q.jom - .15, 99]]) + cip(t, 492, 110, MAG, [['siapkan!', Q.siapkan - .08, 99]]);
}
// ---- C, D, E: gelang, lipat, badan dan renda atas kertas ----
const peniti = c => L('M-26 18C-34 -34 -8 -58 12 -50C34 -40 30 0 20 26', c, 15) + R(-38, 12, 66, 42, 18, c, `stroke="${gelap(c, .3)}" stroke-width="4"`) + C(-6, 32, 8, gelap(c, .3));
const nota = (t, it) => it.map(([n, s, a, b]) => { const k = P(t, a, .5), o = 1 - P(t, b, .2); return k > 0 && o > 0 ? g('', `<clipPath id="nt${n}"><rect x="90" y="520" width="${(840 * k).toFixed(0)}" height="130"/></clipPath><g clip-path="url(#nt${n})"><circle cx="160" cy="592" r="34" fill="none" stroke="${PS}" stroke-width="5"/><text x="160" y="609" font-family="Fredoka" font-weight="600" font-size="46" fill="${PS}" text-anchor="middle">${n}</text><text x="216" y="612" font-family="Paci" font-size="60" fill="${PS}">${s}</text></g>`, o) : ''; }).join('');
function CDE(t) {
  const gl = P(t, Q.satu - .2, 1.0) + 1.9 * io(P(t, Q.pusing - .1, 1.45)) + 2.1 * io(P(t, Q.lagi - .2, 1.15)), lp = io(P(t, Q.lipat - .05, .8)), bd = P(t, Q.sambung - .05, 1.15), rd = P(t, Q.renda - .25, .95), rb = back(P(t, Q.kembang + .1, .35), 2), mv = io(P(t, Q.sambung - .75, .7));
  const X = 540, Y = mix(mix(1110, 960, lp), 790, mv), Z = mix(mix(mix(2.6, 1.5, io(P(t, Q.pusing - .2, 2.2))), 1.62, lp), 1.06, mv), pu = t > Q.baju2 - .2 ? Math.sin(P(t, Q.baju2 - .2, .6) * Math.PI) * .09 : 0;
  let s = malam(t, '#4a2346', 'mC') + (t < Q.tanda ? gelembung(t) : '');
  s += g(at(540, 1085, 1, goyang(t, .5, 1.3)), bingkai(950, 1170, R(-475, -585, 950, 1170, 0, 'url(#kr)') + Array.from({ length: 13 }, (_, i) => R(-475, -470 + i * 84, 950, 3, 0, '#d8c9dd', 'opacity=".5"')).join(''), 'fC'));
  s += nota(t, [[1, 'gelang', Q.satu - .1, Q.pusing - .2], [2, 'pusing keliling', Q.pusing, Q.tanda - .2], [3, 'tandakan', Q.tanda, Q.lipat - .2], [4, 'lipat dua', Q.lipat, Q.sambung - .3], [5, 'badan dan renda', Q.sambung, 99]]);
  // bola benang di penjuru
  const bb = 1 - io(P(t, Q.tanda - .5, .5)), bn = io(P(t, Q.sambung - .4, .5)) * (1 - P(t, S.f - .1, .1)), bk_ = Math.max(bb, bn);
  const ri = Math.min(4, Math.floor(gl)), [hx, hy] = gl < 5 ? hujung(bul(RR[ri]), LBR, cl(gl - ri)) : [0, -238], tx = X + hx * Z, ty = Y + hy * Z;
  if (gl < 5) s += tali(`M935 1545C1010 1300 ${(tx + 230).toFixed(0)} ${(ty - 70).toFixed(0)} ${tx.toFixed(0)} ${ty.toFixed(0)}`, PK, 20);
  if (bk_ > 0) s += g(at(930 + (1 - bk_) * 320, 1590), C(0, 22, 124, '#000', 'opacity=".25"') + bola(122, PK, -t * 80, 'bC'));
  s += `<g transform="translate(${X} ${Y.toFixed(1)}) scale(${(Z * (1 + pu)).toFixed(4)}) rotate(${(goyang(t, 1.4, 2.2) * mv).toFixed(2)})"><g transform="translate(0 12)" opacity=".16">${gl >= 5 && !lp ? C(0, 0, 262, '#3a1a10') : ''}</g>${bajuMini({ gelang: gl, lipat: lp, badan: bd, renda: rd, reben: rb })}</g>`;
  if (gl < 5 && gl > 0) s += g(at(tx, ty, .95, -36 + Math.sin(t * 20) * 7), jarum());
  // donat
  const dn = P(t, Q.macam - .1, .5), dx = 1 - P(t, Q.tanda - .35, .25); if (dn > 0 && dx > 0) for (let i = 0; i < 34; i++) { const q = i * 2.4, r = (100 + rnd(i) * 118) * Z, k = back(cl(dn * 2 - i / 34), 2); s += g(at(X + Math.cos(q) * r, Y + Math.sin(q) * r - (1 - cl(k)) * 160, k, i * 53), R(-22, -8, 44, 16, 8, ['#ffd23f', '#5fd0ff', '#ff5f95', '#8be08a', '#ffffff'][i % 5], 'stroke="#00000022" stroke-width="2"'), dx); }
  // peniti dan label bahagian
  if (t > Q.tanda - .1 && lp < 1) { const o = 1 - P(t, Q.lipat - .15, .2);
    [['#3f8de0', -45], ['#ffb020', 45], ['#3fb56b', 135], ['#9a5fe0', 225]].forEach(([c, a], i) => { const k = back(P(t, Q.tanda - .05 + i * .09, .35), 2), q = (a - 90) * Math.PI / 180; if (k > 0) s += g(at(X + Math.cos(q) * 250 * Z, Y + Math.sin(q) * 250 * Z, 1.25 * k, a + goyang(t, 5, 4, i)), peniti(c), o); });
    [['Depan', 0, 158, Q.depan, MAG], ['Belakang', 0, -158, Q.belakang, '#3f7fd0'], ['Lengan', -172, 0, Q.lengan - .2, '#3a9d68'], ['Lengan', 172, 0, Q.lengan, '#3a9d68']].forEach(([n, x, y, a, c]) => { const k = back(P(t, a - .1, .35), 2), w = wid(n, 60, 'Fredoka') + 56; if (k > 0) s += g(at(X + x * Z, Y + y * Z, k), R(-w / 2, -44, w, 96, 48, '#000', 'opacity=".25"') + R(-w / 2, -50, w, 96, 48, c, 'stroke="#fff" stroke-width="6"') + `<text y="18" font-family="Fredoka" font-weight="600" font-size="60" fill="#fff" text-anchor="middle">${n}</text>`, o); }); }
  if (t > Q.eh) s += letus(t, Q.baju2 - .1, 540, 1050, 520, 16, i => kilau(50, i % 2 ? EM : '#ff9fc0'));
  s += kelopak(t, 20, Q.renda - .5);
  return s + cip(t, 270, 118, CIP, [['Mula dengan', Q.mula - .1, Q.pusing - .15], ['Pusing lagi', Q.pusing - .1, Q.jadi - .15], ['Jadi bulat', Q.jadi - .1, Q.tanda - .2], ['Tandakan', Q.tanda - .1, Q.lipat - .15], ['Lipat…', Q.lipat - .1, Q.eh - .1], ['Eh, dah jadi', Q.eh - .05, Q.sambung - .25], ['Sambung badan', Q.sambung - .1, Q.tambah - .15], ['Tambah renda', Q.tambah - .1, 99]]) +
    cip(t, 440, 104, MAG, [['satu gelang', Q.satu - .1, Q.pusing - .15], ['dan lagi', Q.lagi - .3, Q.jadi - .15], ['macam donat!', Q.macam - .1, Q.tanda - .2], ['baju!', Q.baju2 - .1, Q.sambung - .25], ['kembang', Q.kembang - .1, 99]]);
}
// ---- F, G: botol pewangi dalam kereta ----
document.getElementById('d').innerHTML += `<linearGradient id="ln" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2360"/><stop offset=".55" stop-color="#8a4a86"/><stop offset=".8" stop-color="#f08a7a"/><stop offset="1" stop-color="#ffc27a"/></linearGradient>`;
function kereta(t) {
  let s = R(0, 0, 1080, 1920, 0, 'url(#ln)'); const hz = 1150;
  for (let i = 0; i < 26; i++) s += g(at(rnd(i) * 1080, 120 + rnd(i + 8) * 620, .4 + .6 * Math.abs(Math.sin(t * 2 + i)), 0), kilau(7 + rnd(i + 2) * 8, '#fff'), .7);
  s += C(790, 960, 92, '#ffe2a6') + C(790, 960, 190, 'url(#bk)', 'opacity=".6"') + D(`M0 ${hz}V1010Q160 900 330 1000T640 980T900 1010T1080 960V${hz}Z`, '#5b3a72');
  for (let i = 0; i < 9; i++) { const w = 70 + rnd(i) * 60, h = 90 + rnd(i + 5) * 220, x = i * 125 - 20; s += R(x, hz - h, w, h, 6, '#3c2858'); for (let j = 0; j < 8; j++) if (rnd(i * 9 + j) > .35) s += R(x + 12 + (j % 2) * 34, hz - h + 16 + (j >> 1) * 44, 16, 20, 3, '#ffd98a', 'opacity=".85"'); }
  s += R(0, hz, 1080, 800, 0, '#3f5a4c') + D(`M500 ${hz}H580L1120 1900H-40Z`, '#45404f') + D(`M500 ${hz}L-40 1900H0L506 ${hz}ZM580 ${hz}L1120 1900H1080L574 ${hz}Z`, '#f2ead8');
  for (let i = 0; i < 7; i++) { const u = ((i / 7 + t * .55) % 1) ** 2.4, y = hz + u * 700, w = 3 + u * 34, h = 6 + u * 120; s += R(540 - w / 2, y, w, h, 4, '#fff3d0'); }
  for (let i = 0; i < 6; i++) { const u = ((i / 6 + t * .4) % 1) ** 2.6, d = i % 2 ? 1 : -1, x = 540 + d * (70 + u * 900), y = hz + u * 520, z = .12 + u * 1.9; s += g(at(x, y, z), R(-12, -40, 24, 90, 6, '#5a3a2a') + C(0, -120, 92, '#2f7a5a') + C(-56, -76, 62, '#3a8f69') + C(54, -80, 66, '#37896a'), Math.min(1, u * 8)); }
  // dalam kereta: cermin, tiang, papan pemuka, stereng
  s += D('M0 0H170L40 1560H0ZM1080 0H910L1040 1560H1080Z', '#1b1626') + D('M0 0H1080V86Q540 40 0 86Z', '#1b1626') + D('M0 1640Q200 1520 540 1530T1080 1640V1920H0Z', '#1f1a2c') + L('M0 1640Q200 1520 540 1530T1080 1640', '#4a3f63', 10) + R(360, 1640, 300, 190, 28, '#0f0c18', 'stroke="#4a3f63" stroke-width="6"') + `<text x="510" y="1755" font-family="Fredoka" font-weight="600" font-size="64" fill="#8fe3c0" text-anchor="middle">19:12</text>` + L('M150 1740H290M150 1776H290M150 1812H290', '#4a3f63', 10) + `<g transform="rotate(${goyang(t, 2.5, 1.7).toFixed(2)} 905 1900)"><circle cx="905" cy="1900" r="235" fill="none" stroke="#0e0b16" stroke-width="54"/><circle cx="905" cy="1900" r="235" fill="none" stroke="#3a3050" stroke-width="8"/>${D('M700 1870H1110V1920H700Z', '#0e0b16')}</g>`;
  return s + R(516, 30, 48, 70, 10, '#0e0b16') + R(300, 84, 480, 132, 50, '#0e0b16') + R(318, 100, 444, 100, 38, '#8b7fb8') + D('M360 200L460 100H540L440 200Z', '#fff', 'opacity=".3"');
}
function FG(t) {
  const kr = io(P(t, Q.kereta - .2, .6)), bt = P(t, Q.botol - .45, .55), dr = out(bt) ** 1.2, hit = t > Q.botol + .06 ? Math.sin(P(t, Q.botol + .06, .5) * Math.PI) * .09 : 0, kc = io(P(t, Q.kecil - .15, .6)) * (1 - io(P(t, Q.kaitan - .1, .8))), bs = io(P(t, Q.kaitan - .1, .9));
  let s = kr < 1 ? malam(t, '#57284f', 'mF') + C(540, 1030, 620, 'url(#bp)', 'opacity=".5"') : ''; if (kr > 0) s += g('', kereta(t), kr);
  const Z = mix(mix(.86, .52, kc), .93, bs), sw = (kr > 0 ? goyang(t, 5.5, 2.1) * kr : goyang(t, 1.5, 2)), oy = mix(mix(840, 700, kc), 800, bs), py = 190;
  if (bs > 0) { const n = io(P(t, Q.penuh - .25, 1.0)); s += R(0, 0, 1080, 1920, 0, '#1a0f2a', `opacity="${(.42 * bs).toFixed(2)}"`) + C(540, 1120, 620, 'url(#bp)', `opacity="${(.5 * bs).toFixed(2)}"`) + naik(t, Q.penuh, 18, 30, 1050, 1750, 1100, i => hati(1.15, [MAG, '#f0879a', '#fff0f2'][i % 3])); if (n > 0) s += g('', neonL('M540 1700C-90 1330 -40 620 290 620C440 620 540 740 540 800C540 740 640 620 790 620C1120 620 1170 1330 540 1700Z', NEO, 12, n), n >= 1 ? kelip(t, Q.penuh + .8) : 1); }
  const bb = bt > 0 ? g(`translate(0 ${((1 - dr) * -1250).toFixed(1)})`, talib(kr > 0 || bt > 0 ? (oy - py) / Z + 10 : 0) + botol()) : '';
  s += `<g transform="rotate(${sw.toFixed(2)} 540 ${py}) translate(540 ${oy.toFixed(1)}) scale(${Z.toFixed(4)})">${bb}<g transform="translate(0 340) scale(${(1 + hit).toFixed(3)} ${(1 - hit * .5).toFixed(3)}) translate(0 -340)">${baju('pk')}</g></g>`;
  const nb = P(t, Q.botol + .12, .3) * (1 - P(t, Q.kereta + .55, .3)); if (nb > 0) s += `<g opacity="${(nb * (.8 + .2 * Math.sin(t * 30))).toFixed(2)}" transform="rotate(${sw.toFixed(2)} 540 ${py}) translate(540 ${oy.toFixed(1)}) scale(${Z.toFixed(4)})">${neonL('M-44 100V40H44V100H94Q140 104 140 150V714Q140 760 94 760H-94Q-140 760 -140 714V150Q-140 104 -94 104Z', '#7fd8ff', 11, io(P(t, Q.botol + .12, .5)))}</g>`;
  if (bt <= 0) s += g(at(540, 1500, back(P(t, Q.dan, .4), 2), goyang(t, 8, 3)), neonT('???', 0, 50, 190, EM, 'Fredoka'));
  s += letus(t, Q.botol + .08, 540, 1050, 600, 18, i => kilau(52, i % 2 ? EM : '#ff9fc0'));
  if (kc > .3) { const x = 540 + 210; s += g('', L('M800 742V1096M776 742H824M776 1096H824', '#fff', 10) + `<text x="846" y="945" font-family="Paci" font-size="84" fill="#fff">comel!</text>`, cl((kc - .3) * 2)); }
  return s + cip(t, 290, 118, CIP, [['Dan yang pakai…', Q.dan - .12, Q.botol - .15], ['Botol pewangi', Q.botol - .1, Q.kecil - .25], ['Kecil saja', Q.kecil - .1, Q.tapi - .15], ['Tapi kaitannya', Q.tapi - .1, 99]]) + cip(t, 475, 112, MAG, [['kereta!', Q.kereta - .1, Q.kecil - .25], ['bajunya', Q.baju3 - .1, Q.tapi - .15], ['penuh kasih sayang', Q.penuh - .1, 99]]);
}
// ---- H: nak warna apa? ----
function H_(t) {
  let s = malam(t, '#3c2a66', 'mH') + ramai(t, 6, 620, 1750) + R(70, 604, 940, 26, 13, 'url(#ky)', 'stroke="#7a4f22" stroke-width="5"') + C(70, 617, 24, 'url(#ky)', 'stroke="#7a4f22" stroke-width="5"') + C(1010, 617, 24, 'url(#ky)', 'stroke="#7a4f22" stroke-width="5"');
  [['pk', 'Pink', 215, Q.warna, '#e0607f', '#ffb35c'], ['mn', 'Mint', 540, Q.untuk, '#3a9d76', '#8fe0c8'], ['ll', 'Ungu', 865, Q.kereta2, '#8460cc', '#c9a6ff']].forEach(([n, nm, x, a, c, w], i) => { const k = back(P(t, a - .15, .55), 1.5); if (k <= 0) return; const j = t > Q.komen ? Math.max(0, Math.sin((t - Q.komen) * 6 - i)) * 12 * (1 - P(t, Q.komen + 1, .8)) : 0, z = .43;
    s += `<g transform="rotate(${(goyang(t, 5, 2.3, i * 1.3) + (1 - cl(k)) * 40).toFixed(2)} ${x} 617) translate(0 ${((1 - k) * -700 - j).toFixed(1)})"><g transform="translate(${x} 760) scale(${z})">${talib(345)}${botol(w)}${baju(n)}</g></g>`;
    const lw = wid(nm, 62, 'Fredoka') + 64; s += g(at(x, 1172, back(P(t, a + .1, .35), 2)), R(-lw / 2, -48, lw, 96, 48, c, 'stroke="#fff" stroke-width="6"') + `<text y="21" font-family="Fredoka" font-weight="600" font-size="62" fill="#fff" text-anchor="middle">${nm}</text>`); });
  s += g(at(540, 1350, back(P(t, S.h + .25, .5), 1.3), goyang(t, .8)), jenama(t, S.h + .25, 620, .04));
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h), kl = kelip(t, Q.komen - .1);
  s += pop(t, Q.komen - .15, 540, 1580, g(`scale(${b.toFixed(3)})`, `<g opacity="${kl.toFixed(2)}">${neonL('M-330 -92H330A92 92 0 0 1 330 92H-330A92 92 0 0 1 -330 -92Z', NEO, 9)}</g>` + R(-418, -86, 836, 172, 86, MAG, 'opacity=".92"') + R(-418, -86, 836, 172, 86, 'url(#kk)', 'opacity=".45"') + T(t < Q.follow - .15 ? 'Komen warna anda!' : 'Follow @kaitopah', 0, 27, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .4)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1490 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${NEO}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  return s + cip(t, 270, 124, CIP, [['Nak warna apa', Q.nak - .1, 99]]) + cip(t, 455, 106, MAG, [['untuk kereta anda?', Q.untuk - .1, 99]]);
}
// peralihan: bingkai mengecil, malap dan bergeser ke kiri, babak baharu masuk dari kanan
const geser = (k, a, b) => { const e = io(P(k, 0, .55)), m = Math.sin(Math.PI * e), z = 1 - .1 * m, kl = (x, c, id, d) => `<clipPath id="${id}"><rect width="1080" height="1920" rx="${(50 * m).toFixed(1)}"/></clipPath><g transform="translate(${(540 + x).toFixed(1)} 960) scale(${z.toFixed(4)}) translate(-540 -960)"><g clip-path="url(#${id})">${c}${d > .01 ? R(0, 0, 1080, 1920, 0, '#000', `opacity="${d.toFixed(2)}"`) : ''}</g></g>`; return R(0, 0, 1080, 1920, 0, '#05040b') + kl(-e * 1060, a, 'g1', .6 * e) + kl((1 - e) * 1060, b, 'g2', .5 * (1 - e)); };
function frame(t) {
  const Z = [['b', BB], ['c', CDE], ['f', FG], ['h', H_]]; let f = A, pv = null, k = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  return !pv || k >= .55 ? f(t) : geser(k, pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
