// KaitOpah video 3: Dari Simbol Jadi Beg (beg hobo shell). Motion 9:16, gaya gelap berkilau. Setiap frame dilukis daripada masa t (saat)
const DUR = 36;
const S = { b: 3.35, c: 5.95, d: 12.4, e: 17.85, f: 24.4, g: 30.45 };          // mula peralihan
// Masa sebutan dalam video. Mesti sepadan dengan VO dalam tools/build_audio.py
const Q = { kertas: .43, simbol: .98, boleh: 2.18, beg: 2.86, inilah: 3.64, bahasa: 4.28, kait: 4.64, opah: 4.92, bulat: 6.37, chain: 7.1, pangkah: 7.9, single: 8.78, te: 10.06, palang: 10.34, dbl: 11.26,
  lima: 12.89, tempat: 14.42, jadi: 15.38, kipas: 15.62, itulah: 16.58, shell: 17.06, mula: 18.22, tapak: 18.86, pusing: 19.74, naik: 20.86, pasang: 21.58, tali: 21.98, siap: 22.78, beg2: 23.42, hobo: 23.66,
  simbol2: 25.29, satu: 26.25, kaitan: 26.65, setiap: 27.69, penuh: 28.97, kasih: 29.45, sayang: 29.77, nak: 30.86, kait2: 31.3, apa: 31.66, lepas: 31.9, komen: 32.86, follow: 33.74, ko: 34.22 };
const NV = '#3f63b8', CIP = '#5fb896', NEO = '#ff5f95', EM = '#ffd27a';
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
// simbol carta (lukisan sendiri, simbol kait standard)
const PS = '#4b4a5c';
const sO = (c = PS, w = 6) => `<ellipse rx="17" ry="11" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const sX = (c = PS, w = 6) => `<path d="M-13 -13L13 13M13 -13L-13 13" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const sT = (c = PS, w = 6) => `<path d="M0 0V-74M-18 -74H18M-11 -28L11 -44" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const sS = (c = PS, w = 6) => [-52, -26, 0, 26, 52].map(a => `<g transform="rotate(${a})">${sT(c, w)}</g>`).join('');
const SIM = [sO, sX, sT, sS];
const carta = (w, h, hid = 0) => { let s = R(-w / 2, -h / 2, w, h, 14, 'url(#kr)'); const row = (n, y, f, c) => { for (let i = 0; i < n; i++) s += g(at(-w / 2 + 150 + (f == sS ? 46 : 0) + (w - 230 - (f == sS ? 70 : 0)) * (n > 1 ? i / (n - 1) : 0), y, 1, (rnd(i + y) - .5) * 5), f(mixc(PS, MAG, hid))); s += C(-w / 2 + 64, y - c, 24, 'none', `stroke="${PS}" stroke-width="5"`); };
  row(14, 232, sO, 0); row(14, 158, sX, 0); row(14, 92, sT, 36); row(5, -52, sS, 40); row(4, -196, sS, 40);
  [['1', 232], ['2', 158], ['3', 56], ['4', -92], ['5', -236]].forEach(([n, y]) => { s += `<text x="${-w / 2 + 64}" y="${y + 12}" font-family="Fredoka" font-weight="600" font-size="34" fill="${PS}" text-anchor="middle">${n}</text>`; }); return s; };
const bingkai = (w, h, isi, id, c = CRM) => R(-w / 2 - 6, -h / 2 + 22, w + 12, h, 24, '#000', 'opacity=".5"') + `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="20"/></clipPath><g clip-path="url(#${id})">${isi}</g>` + rantai(`M${-w / 2 + 30} ${-h / 2}H${w / 2 - 30}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30}V${h / 2 - 30}Q${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2}H${-w / 2 + 30}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30}V${-h / 2 + 30}Q${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2}Z`, c, 30);
// jahitan benang sebenar: tiang double crochet dari 0,0 ke atas
const tiang = (h, w, c = NV, k = 1, palang = 1) => k <= 0 ? '' : tali(`M0 0V${-h}`, c, w, k) + (k > .6 && palang ? `<g transform="translate(0 ${-h * .48}) rotate(-28)"><ellipse rx="${w * .78}" ry="${w * .3}" fill="${c}" stroke="${gelap(c, .5)}" stroke-width="${w * .12}"/><path d="M${-w * .45} ${-w * .08}H${w * .4}" stroke="${cerah(c, .4)}" stroke-width="${w * .1}" stroke-linecap="round" opacity=".7"/></g>` : '') + (k > .9 ? `<g transform="translate(0 ${-h})"><ellipse cx="${-w * .42}" rx="${w * .62}" ry="${w * .34}" transform="rotate(24)" fill="${c}" stroke="${gelap(c, .5)}" stroke-width="${w * .12}"/><ellipse cx="${w * .42}" rx="${w * .62}" ry="${w * .34}" transform="rotate(-24)" fill="${cerah(c, .1)}" stroke="${gelap(c, .5)}" stroke-width="${w * .12}"/></g>` : '');
// ---- beg hobo: baris shell ----
const YB = 1480, NR = 5;
const bp = (u, v) => [540 + u * (262 + 178 * Math.pow(Math.max(0, v), .6)), YB - v * 400 - u * u * (70 + 190 * v)];
const KPS = (() => { const p = [...Array(6)].map((_, i) => { const q = (-80 + i * 32 - 90) * Math.PI / 180; return [(Math.cos(q) * 122).toFixed(1), (Math.sin(q) * 122).toFixed(1)]; }); return 'M0 26L' + p[0].join(' ') + p.slice(1).map(c => `A36 36 0 0 1 ${c.join(' ')}`).join('') + 'Z'; })();
document.getElementById('d').innerHTML += [NV, cerah(NV, .22)].map((c, i) => `<g id="sh${i}">${D(KPS, gelap(c, .5), `stroke="${gelap(c, .78)}" stroke-width="9" stroke-linejoin="round"`)}${[-64, 64, -32, 32, 0].map(a => `<g transform="rotate(${a})"><path d="M0 8V-106" stroke="${gelap(c, .55)}" stroke-width="38" stroke-linecap="round"/><path d="M0 8V-106" stroke="${c}" stroke-width="30" stroke-linecap="round"/><path d="M-9 -22L9 -34M-9 -44L9 -56M-9 -66L9 -78M-9 -88L9 -100" stroke="${gelap(c, .3)}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -30V-108" stroke="${cerah(c, .4)}" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`).join('')}</g>`).join('');
const susun = [...Array(NR)].map((_, r) => { const v = r / (NR - .4), n = Math.round(2 * (262 + 178 * Math.pow(v, .6)) / 150) + (r % 2), o = []; for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, [x, y] = bp(u, v), [x2, y2] = bp(u + .02, v); o.push([x, y, Math.atan2(y2 - y, x2 - x) * 57.3]); } return o; });
const sempadan = k => { const a = []; for (let i = 0; i <= 20; i++) a.push(bp((i / 10 - 1) * .9, -.02)); for (let i = 20; i >= 0; i--) a.push(bp((i / 10 - 1) * .92, k + .06)); return 'M' + a.map(p => p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('L') + 'Z'; };
const TEPI = 'M' + [...Array(31)].map((_, i) => bp(i / 15 - 1, 1.12).map(n => n.toFixed(1)).join(' ')).join('L');
const [TLx, TLy] = bp(-1, 1.1), [TRx, TRy] = bp(1, 1.1);
const TALI = d => `M${TLx + d} ${TLy + 20}C${TLx + 20 + d * 1.5} ${TLy - 250 + d} ${TRx - 20 - d * 1.5} ${TRy - 250 + d} ${TRx - d} ${TRy + 20}`;
// k = baris siap (0..NR), h = tali 0..1, c = hati hiasan 0..1
const begHobo = (k, h = 1, c = 1, t = 0) => { let s = ''; if (h > 0) s += rantai(TALI(0), gelap(NV, .12), 50, h) + rantai(TALI(36), NV, 50, h); if (k > 0) s += D(sempadan(Math.min(1, k / NR)), gelap(NV, .62));
  if (k >= NR - .1) s += rantai(TEPI, cerah(NV, .15), 46, 1);
  for (let r = NR - 1; r >= 0; r--) susun[r].forEach(([x, y, a], i) => { const q = cl((k - r) * 1.6 - i / susun[r].length * .6); if (q > 0) s += `<use href="#sh${r % 2}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${back(q, 2).toFixed(3)})"/>`; });
  if (c > 0) { const [x, y] = bp(.0, 1.02); s += tali(`M${x} ${y}V${y + 120 * c}`, PTH, 13) + g(at(x + goyang(t, 5, 3), y + 120 * c + 46, 1.5 * c, goyang(t, 8, 3)), hati(1, MAG)); } return s; };
const [NLx, NLy] = bp(-.92, 1.06), [NRx, NRy] = bp(.92, 1.06), BEGN = sempadan(1) + `M${NLx} ${NLy}C${NLx - 20} ${NLy - 330} ${NRx + 20} ${NRy - 330} ${NRx} ${NRy}`;
// ---- A: kertas penuh simbol ----
function A(t) {
  const z = 1 + .05 * out(P(t, 0, 3.4)), n = io(P(t, Q.boleh - .1, .9));
  let s = malam(t, '#2b2350', 'mA') + g(at(540, 1060, z, -2.5 + goyang(t, .8, 1.3)), bingkai(930, 700, carta(930, 700, n * .5) + (n > 0 ? R(-465, -350, 930, 700, 0, '#1a1030', `opacity="${(.5 * n).toFixed(2)}"`) : ''), 'fA'));
  s += g(at(900 + goyang(t, 6, 2), 1390), C(0, 20, 180, '#000', 'opacity=".35"') + bola(178, NV, t * 30, 'bA')) + tali(`M-40 1560C200 1500 420 1640 ${740} 1470`, NV, 24);
  if (n > 0) s += g(at(0, 0), `<g transform="translate(500 ${(1060 + goyang(t, 6, 3)).toFixed(1)}) scale(.66) translate(-540 -1070)">${neonL(BEGN, NEO, 15, n)}</g>`, n >= 1 ? kelip(t, Q.boleh + .8) : 1);
  return s + cip(t, 290, 112, CIP, [['Kertas penuh simbol', -1, 99]]) + cip(t, 490, 124, MAG, [['boleh jadi beg?', -1, 99]]);
}
// ---- B: bahasa KaitOpah ----
function BB(t) {
  let s = malam(t, '#4a1c48', 'mB'); const n = io(P(t, S.b + .25, .8));
  for (let i = 0; i < 12; i++) { const q = i / 12 * 6.283 + t * .35, k = back(P(t, S.b + .3 + i * .05, .4), 2); s += g(at(540 + Math.cos(q) * 500, 940 + Math.sin(q) * 620, 1.35 * k, goyang(t, 12, 2, i)), g('', SIM[i % 4]([NEO, EM, '#7fd8ff', '#b79bff'][i % 4], 8))); }
  s += `<g transform="translate(540 940)">${neonL('M0 -462A462 462 0 1 1 -.1 -462Z', NEO, 9, n)}</g>`;
  s += g(at(540, 940, back(P(t, S.b + .15, .55), 1.3)), lencana(410, '#fae6c8', g(at(0, 189 + (1 - back(P(t, S.b + .3, .6), 1.5)) * 640, 1, goyang(t, 1.3)), spr('opah', 640)), io(P(t, S.b + .25, .8)), 'lB'));
  s += g(at(540, 1200, 1, goyang(t, .8)), jenama(t, Q.kait - .1, 820, .05)) + letus(t, Q.opah, 540, 1190, 620, 14, i => i % 2 ? kilau(44) : hati(1, MAG));
  return s + cip(t, 290, 124, CIP, [['Inilah bahasa', Q.inilah - .12, 99]]);
}
// ---- C: tiga simbol, tiga jahitan ----
const jalur = (n, k) => { const X0 = -250, X1 = 250, b = n == 0 ? 8 : n == 1 ? 46 : 74; let s = ''; if (n > 0) { const m = n == 1 ? 9 : 8; for (let i = 0; i < m; i++) { const q = cl(k * (m + 1.5) - i - 1); s += `<g transform="translate(${X0 + 30 + i * (X1 - X0 - 60) / (m - 1)} ${b - 12})">${tiang(n == 1 ? 40 : 122, n == 1 ? 27 : 25, NV, q, n == 2)}</g>`; } } return s + rantai(`M${X0} ${b}H${X1}`, NV, n ? 42 : 66, n ? cl(k * 4) : k); };
function CC(t) {
  let s = malam(t, '#1d3a5c', 'mC');
  [[Q.bulat, 'chain', Q.chain, 610], [Q.pangkah, 'single crochet', Q.single, 1000], [Q.te, 'double crochet', Q.dbl, 1390]].forEach(([a, nm, b, y], i) => {
    const e = P(t, a - .3, .5), nx = [Q.pangkah, Q.te, 99][i], on = t >= a - .3 && t < nx - .3; if (e <= 0) { s += g('', R(90, y - 155, 900, 310, 30, 'none', `stroke="#9fc3e8" stroke-width="6" stroke-dasharray="26 20" stroke-linecap="round"`) + `<text x="540" y="${y + 32}" font-family="Fredoka" font-weight="600" font-size="92" fill="#9fc3e8" text-anchor="middle">?</text>`, .32); return; }
    const k = io(P(t, i == 2 ? Q.palang : a + .25, 1.1)), tb = P(t, b - .12, .35), z = on ? 1 + .025 * Math.sin(Math.min(1, e) * Math.PI / 2) : .97;
    const isi = R(-460, -165, 920, 330, 0, 'url(#kr)') + R(-460, -165, 290, 330, 0, '#fff') + R(-172, -165, 5, 330, 0, '#d9ccb6') + g(at(-315, i == 2 ? 105 : 0, [4.6, 5.4, 2.7][i] * back(P(t, a - .05, .4), 2)), [sO, sX, sT][i](MAG, [3.4, 4, 6][i])) +
      `<g transform="translate(145 -38)">${jalur(i, k)}</g>` + (tb > 0 ? g(at(145, 126, back(tb, 1.8)), `<text font-family="Fredoka" font-weight="600" font-size="64" fill="${BR}" text-anchor="middle">${nm}</text>`, cl(tb * 2)) : '');
    s += (on ? C(540, y, 520, 'url(#bp)', 'opacity=".35"') : '') + g(at(540 + (1 - out(e)) * 1150, y, z, (1 - out(e)) * 8 + goyang(t, .5, 1.6, i)), bingkai(920, 330, isi, 'fC' + i, on ? '#ffd0dd' : CRM), on || t > Q.dbl + .9 ? 1 : .72);
  });
  return s + cip(t, 290, 118, CIP, [['Simbol jadi kaitan', S.c + .2, 99]]);
}
// ---- D: lima double crochet jadi shell ----
function DD(t) {
  const sk = Q.lima + .05, kb_ = back(P(t, Q.kipas - .1, .6), 2), sy = t > Q.kipas ? goyang(t, 2.2, 7) * (1 - P(t, Q.kipas, 1.4)) : 0;
  let isi = R(-470, -470, 940, 940, 0, 'url(#kr)') + C(0, 250, 560, '#fff', 'opacity=".5"') + rantai('M-500 330H500', NV, 78);
  [-54, 54, -27, 27, 0].forEach(a => { const o = [-54, -27, 0, 27, 54].indexOf(a), k = io(P(t, sk + o * .36, .42)), n = P(t, sk + o * .36 + .3, .3); isi += `<g transform="translate(0 305) rotate(${(a * (1 + .05 * Math.sin(kb_ * 3)) + sy * (a / 30)).toFixed(2)})">${tiang(390, 76, o % 2 ? cerah(NV, .08) : NV, k)}</g>`; });
  [-54, -27, 0, 27, 54].forEach((a, o) => { const n = back(P(t, sk + o * .36 + .3, .3), 2), q = (a - 90) * Math.PI / 180, h = 1 - P(t, Q.kipas - .2, .3); if (n > 0 && h > 0) isi += g(at(Math.cos(q) * 484, 305 + Math.sin(q) * 484, n), C(0, 0, 42, MAG) + `<text y="18" font-family="Fredoka" font-weight="600" font-size="52" fill="#fff" text-anchor="middle">${o + 1}</text>`, h); });
  const kp = io(P(t, Q.kipas - .15, .6)); if (kp > 0) { const p = Array.from({ length: 6 }, (_, i) => { const q = (-67.5 + i * 27 - 90) * Math.PI / 180; return [Math.cos(q) * 452, 305 + Math.sin(q) * 452]; }); isi += `<g opacity="${kelip(t, Q.kipas + .4).toFixed(2)}">` + neonL('M' + p.map((c, i) => i ? `A125 125 0 0 1 ${c[0].toFixed(0)} ${c[1].toFixed(0)}` : `${c[0].toFixed(0)} ${c[1].toFixed(0)}`).join(''), NEO, 11, kp) + '</g>'; }
  isi += g(at(-350, -290, back(P(t, S.d + .3, .4), 1.6)), R(-85, -140, 170, 170, 22, '#fff', `stroke="#d9ccb6" stroke-width="5"`) + g('translate(0 10)', sS(MAG, 7)));
  let s = malam(t, '#3a1f5e', 'mD') + g(at(540, 1060, 1, goyang(t, .6, 1.5)), bingkai(940, 940, isi, 'fD'));
  if (t > Q.shell - .15) s += g(at(540, 1610, back(P(t, Q.shell - .12, .4), 1.8), -4), neonT('Shell!', 0, 40, 210, NEO), kelip(t, Q.shell - .12)) + letus(t, Q.shell, 540, 1560, 520, 14, i => kilau(40, i % 2 ? EM : '#fff'));
  return s + cip(t, 280, 112, CIP, [['5 double crochet', Q.lima - .12, Q.jadi - .1], ['Jadi kipas', Q.jadi - .05, 99]]) + cip(t, 466, 100, MAG, [['dalam satu tempat', Q.tempat - .55, Q.jadi - .1], ['macam kulit kerang', Q.itulah - .1, 99]]);
}
// ---- E: tapak, pusing naik, tali, siap ----
const OVAL = [0, 1, 2, 3, 4].map(i => { const a = 60 + i * 48, b = 14 + i * 26; return `M${540 - a} ${1410 - b}H${540 + a}A${b} ${b} 0 0 1 ${540 + a} ${1410 + b}H${540 - a}A${b} ${b} 0 0 1 ${540 - a} ${1410 - b}Z`; });
function E(t) {
  const kt = P(t, Q.mula - .1, 1.6) * 5, k = NR * mix(0, 1, P(t, Q.pusing - .05, 1.75)), h = io(P(t, Q.pasang - .05, .95)), c = back(P(t, Q.siap - .1, .5), 2), z = mix(1, .97, c), pr = t > Q.siap - .1 ? Math.sin(P(t, Q.siap - .1, .7) * Math.PI) * .07 : 0;
  let s = malam(t, '#4a3314', 'mE') + C(540, 1130, 620, 'url(#bk)', 'opacity=".38"') + `<ellipse cx="540" cy="1560" rx="430" ry="52" fill="#000" opacity=".45"/>`, b = '';
  if (k < 3) { let o = ''; for (let i = 4; i >= 0; i--) o += rantai(OVAL[i], i % 2 ? cerah(NV, .12) : NV, 44, cl(kt - i)); b += g('', o, 1 - P(k, 1.4, 1.2)); const i = Math.min(4, Math.floor(kt)); if (kt < 5) { const [x, y] = hujung(OVAL[i], 44, cl(kt - i)); b += g(at(x, y, .95, -34 + Math.sin(t * 22) * 7), jarum()); } }
  b += begHobo(k, h, cl(c, 0, 1.2), t);
  if (k > 0 && k < NR) { const r = Math.min(NR - 1, Math.floor(k)), q = k - r, a = susun[r], [x, y] = a[Math.min(a.length - 1, Math.floor(cl(q * 1.1) * a.length))]; b += g(at(x, y - 90, .9, -34 + Math.sin(t * 24) * 7), jarum()); }
  s += `<g transform="translate(540 1200) scale(${(z + pr).toFixed(3)}) rotate(${(goyang(t, 1.6, 2.6) * P(t, Q.siap, .4)).toFixed(2)}) translate(-540 -1200)">${b}</g>`;
  s += letus(t, Q.siap + .05, 540, 1100, 620, 18, i => kilau(50, i % 2 ? EM : '#fff'));
  return s + cip(t, 270, 118, CIP, [['Mula dari tapak', Q.mula - .1, Q.pusing - .15], ['Pusing, dan naik', Q.pusing - .1, Q.pasang - .15], ['Pasang tali', Q.pasang - .1, Q.siap - .15], ['Siap!', Q.siap - .1, 99]]) + cip(t, 462, 118, MAG, [['Beg Hobo Shell', Q.beg2 - .1, 99]]);
}
// ---- F: setiap simbol, satu kaitan ----
const HN = 'M540 1720C-90 1330 -40 590 290 590C440 590 540 720 540 790C540 720 640 590 790 590C1120 590 1170 1330 540 1720Z';
function F(t) {
  const n = io(P(t, Q.setiap - .1, 1.4)), nd = t > Q.sayang ? Math.max(0, Math.sin((t - Q.sayang) * 8)) * .035 : 0;
  let s = malam(t, '#561a3c', 'mF') + naik(t, Q.kasih, 16, 40, 1040, 1700, 1000, i => hati(1.1, [MAG, '#f0879a', '#fff0f2'][i % 3]));
  if (n > 0) s += g('', neonL(HN, NEO, 12, n), n >= 1 ? kelip(t, Q.setiap + 1.3) : 1);
  s += `<ellipse cx="540" cy="1470" rx="300" ry="34" fill="#000" opacity=".4"/><g transform="translate(540 1180) scale(${(.74 + nd).toFixed(3)}) rotate(${goyang(t, 2, 2).toFixed(2)}) translate(-540 -1130)">${begHobo(NR, 1, 1, t)}</g>`;
  for (let i = 0; i < 22; i++) { const a = S.f + .25 + i * .085, k = P(t, a, .85); if (k > 0 && k < 1) { const q = i * 2.4, e = k * k, x = mix(540 + Math.cos(q) * 720, 540 + (rnd(i) - .5) * 360, e), y = mix(1100 + Math.sin(q) * 1000, 1180 + (rnd(i + 4) - .5) * 200, e); s += g(at(x, y, mix(2.1, .7, e), k * 160), SIM[i % 4]([EM, '#7fd8ff', NEO, '#b79bff'][i % 4], 8), Math.min(1, k * 4) * (1 - P(k, .9, .1))); } const u = P(t, a + .8, .35); if (u > 0 && u < 1) s += g(at(540 + (rnd(i) - .5) * 360, 1180 + (rnd(i + 4) - .5) * 200, 1.5 * (1 - u), u * 90), kilau(46)); }
  return s + cip(t, 280, 124, CIP, [['Setiap simbol', S.f + .35, Q.setiap - .15], ['Setiap kaitan', Q.setiap - .1, 99]]) + cip(t, 474, 108, MAG, [['satu kaitan', Q.satu - .1, Q.setiap - .15], ['penuh kasih sayang', Q.penuh - .1, 99]]);
}
// ---- G: nak Opah kait apa lepas ni? ----
const bungaApi = (t, a, x, y, c, r = 330) => { const u = P(t, a, 1.3); if (u <= 0 || u >= 1) return ''; const e = out(u); let s = C(x, y, 90 * (1 - u), c, `opacity="${(.5 * (1 - u)).toFixed(2)}"`); for (let i = 0; i < 26; i++) { const q = i / 26 * 6.283, d = e * r * (.65 + .35 * rnd(i)), d0 = Math.max(0, e - .28) * r * (.65 + .35 * rnd(i)), gy = u * u * 90; s += `<path d="M${(x + Math.cos(q) * d0).toFixed(1)} ${(y + Math.sin(q) * d0 + gy * .6).toFixed(1)}L${(x + Math.cos(q) * d).toFixed(1)} ${(y + Math.sin(q) * d + gy).toFixed(1)}" stroke="${c}" stroke-width="${7 * (1 - u) + 1}" stroke-linecap="round" opacity="${(1 - u * u).toFixed(2)}"/>` + C((x + Math.cos(q) * d).toFixed(1), (y + Math.sin(q) * d + gy).toFixed(1), 6 * (1 - u), '#fff'); } return s; };
function G_(t) {
  let s = malam(t, '#3a1f4e', 'mG'); [[30.9, 230, 620, EM], [31.5, 860, 560, NEO], [32.3, 520, 1560, '#7fd8ff'], [33.2, 180, 1200, NEO], [33.9, 900, 1180, EM], [34.5, 300, 560, '#b79bff'], [34.9, 800, 620, NEO], [35.2, 540, 1700, EM]].forEach(([a, x, y, c]) => { s += bungaApi(t, a, x, y, c); });
  [['tulip', 'Tulip', 205, Q.kait2, KUN, 250], ['arnab', 'Arnab', 540, Q.apa, HIJ, 285], ['kucing', 'Kucing', 875, Q.lepas, UNG, 250]].forEach(([n, nm, x, a, c, w], i) => { const e = P(t, a - .15, .5); if (e <= 0) return; const l = t > Q.komen ? Math.abs(Math.sin((t - Q.komen) * 5 - i * .7)) * 26 * (1 - P(t, Q.komen + 1, 1)) : 0;
    s += g(at(x + (1 - out(e)) * 1000, 890 - l, 1, [-4, 0, 4][i] + goyang(t, 1.2, 2, i) + (1 - out(e)) * 14), bingkai(290, 410, R(-145, -205, 290, 410, 0, c) + R(-145, -205, 290, 410, 0, 'url(#kk)', 'opacity=".6"') + C(0, -10, 150, 'url(#cw)') + `<g transform="translate(0 118) rotate(${goyang(t, 3, 4, i)})">${spr(n, w)}</g>` + R(-145, 122, 290, 90, 0, PTH) + `<text y="183" font-family="Fredoka" font-weight="600" font-size="56" fill="${BR}" text-anchor="middle">${nm}</text>`, 'fG' + i)); });
  s += g(at(540, 1295, back(P(t, S.g + .25, .5), 1.3), goyang(t, .8)), jenama(t, S.g + .25, 640, .04));
  const h = P(t, Q.follow + .15, .35), b = 1 - .08 * Math.sin(Math.PI * h), kl = kelip(t, Q.komen - .1);
  s += pop(t, Q.komen - .15, 540, 1540, g(`scale(${b.toFixed(3)})`, `<g opacity="${kl.toFixed(2)}">${neonL('M-330 -92H330A92 92 0 0 1 330 92H-330A92 92 0 0 1 -330 -92Z', NEO, 9)}</g>` + R(-418, -86, 836, 172, 86, MAG, 'opacity=".92"') + R(-418, -86, 836, 172, 86, 'url(#kk)', 'opacity=".45"') + T(t < Q.follow - .15 ? 'Komen pilihan anda!' : 'Follow @kaitopah', 0, 27, 76, 600, '#fff', `font-family="Fredoka" stroke="${gelap(MAG, .4)}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`)));
  if (h > 0 && h < 1) s += R(120 - h * 60, 1450 - h * 50, 840 + h * 120, 180 + h * 100, 90 + h * 50, 'none', `stroke="${NEO}" stroke-width="${14 * (1 - h)}" opacity="${1 - h}"`);
  return s + cip(t, 290, 124, CIP, [['Nak Opah kait', Q.nak - .1, 99]]) + cip(t, 486, 124, MAG, [['apa lepas ni?', Q.apa - .1, 99]]);
}
// peralihan: bingkai mengecil, malap dan bergeser ke kiri, babak baharu masuk dari kanan
const geser = (k, a, b) => { const e = io(P(k, 0, .55)), m = Math.sin(Math.PI * e), z = 1 - .1 * m, kl = (x, c, id, d) => `<clipPath id="${id}"><rect width="1080" height="1920" rx="${(50 * m).toFixed(1)}"/></clipPath><g transform="translate(${(540 + x).toFixed(1)} 960) scale(${z.toFixed(4)}) translate(-540 -960)"><g clip-path="url(#${id})">${c}${d > .01 ? R(0, 0, 1080, 1920, 0, '#000', `opacity="${d.toFixed(2)}"`) : ''}</g></g>`; return R(0, 0, 1080, 1920, 0, '#05040b') + kl(-e * 1060, a, 'g1', .6 * e) + kl((1 - e) * 1060, b, 'g2', .5 * (1 - e)); };
function frame(t) {
  const Z = [['b', BB], ['c', CC], ['d', DD], ['e', E], ['f', F], ['g', G_]]; let f = A, pv = null, k = 0;
  for (const [q, h] of Z) if (t >= S[q]) { pv = f; f = h; k = t - S[q]; }
  return !pv || k >= .55 ? f(t) : geser(k, pv(t), f(t));
}
const el = document.getElementById('s');
window.draw = t => { el.innerHTML = frame(t); };
window.ready = Promise.all([...FOTO, ...['40px Capra', '600 40px Fredoka', '40px Paci'].map(f => document.fonts.load(f))]).then(() => draw(0));
if (!location.search) ready.then(() => { const t0 = performance.now(); (function lp() { draw(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(lp); })(); });
