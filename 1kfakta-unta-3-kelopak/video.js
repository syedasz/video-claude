// 1000 Fakta: Unta ada 3 kelopak mata (30s)
const shake = (t, a, z = 16, d = .4) => t < a || t > a + d ? 0 : Math.sin((t - a) * 75) * z * (1 - (t - a) / d);
const chip = (s, w, z = 54, f = 'url(#gold)', c = K) => R(-w / 2, -48, w, 96, 48, f) + M(s, 0, z * .36, z, 900, c);
const DF2 = `<defs><linearGradient id="fur" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f3cf93"/><stop offset=".5" stop-color="#cf9550"/><stop offset="1" stop-color="#7d4a1e"/></linearGradient>
<linearGradient id="dune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a35"/><stop offset=".25" stop-color="#7a4d18"/><stop offset="1" stop-color="#150d05"/></linearGradient>
<linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#050608"/><stop offset="1" stop-color="#050608" stop-opacity="0"/></linearGradient><radialGradient id="irC"><stop offset="0" stop-color="#1a0c04"/><stop offset=".45" stop-color="#7a4413"/><stop offset=".85" stop-color="#c67a22"/><stop offset="1" stop-color="#3a1c08"/></radialGradient>
<radialGradient id="irH"><stop offset="0" stop-color="#2b1608"/><stop offset=".6" stop-color="#7b4a22"/><stop offset="1" stop-color="#2d1709"/></radialGradient>
<radialGradient id="irK"><stop offset="0" stop-color="#d9e85a"/><stop offset="1" stop-color="#5f8f2a"/></radialGradient>
<radialGradient id="skC" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#eec283"/><stop offset=".6" stop-color="#bf8340"/><stop offset="1" stop-color="#6e401a"/></radialGradient>
<radialGradient id="skH" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#f0bd92"/><stop offset=".7" stop-color="#d0905f"/><stop offset="1" stop-color="#8f5a36"/></radialGradient></defs>`;
const mem = '#fff0dc';
// gurun: bulan emas dan tiga lapis bukit pasir
const dunes = (y, dx = 0) => { let s = ''; [[-150, '#3a2610', .3, 90], [-60, '#5c3b14', .6, 70], [20, 'url(#dune)', 1, 40]].forEach(([o, f, v, h], i) => { let d = `M-20 1940V${y + o}`; for (let x = -20; x <= 1120; x += 60) d += `L${x} ${(y + o + Math.sin((x + dx * v) / 170 + i * 2) * h * .5 + Math.sin((x + dx * v) / 390 + i) * h * .6).toFixed(1)}`; s += D(d + 'V1940Z', f); }); return s; };
const desert = (t, y, dx = 0) => bg(t) + C(840, 720, 92, 'url(#gold)', 'opacity=".9"') + C(840, 720, 150, GD, 'opacity=".12"') + dunes(y, dx);
const sand = (t, k, sp = 1500) => { let s = ''; for (let i = 0; i < 110; i++) { const v = sp * (.6 + rnd(i) * .8), x = ((rnd(i + 7) * 1400 - t * v) % 1400 + 1400) % 1400 - 160, y = 620 + rnd(i + 31) * 850 + Math.sin(t * 3 + i) * 24, l = 30 + rnd(i + 12) * 130; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}h${l.toFixed(0)}" stroke="${i % 3 ? '#e2a84e' : '#ffe2a6'}" stroke-width="${(3 + rnd(i + 3) * 6).toFixed(1)}" stroke-linecap="round" opacity="${(k * (.25 + rnd(i + 4) * .5)).toFixed(2)}"/>`; } return s; };
// kepala dan leher unta, menghadap kanan. Mata di 0,0. o: lid 0-1 tutup, n kelopak ketiga, nose 0 buka - 1 rapat, chew
const camelHead = (t, o = {}) => { const { lid = 0, n = 0, nose = 0, neck = 1 } = o, ch = Math.sin(t * 7) * 7;
  let s = neck ? D('M-215 40Q-300 230 -330 960H-20Q-60 420 -40 190Z', 'url(#fur)') + D('M-55 200Q-40 330 -50 470Q-10 560 -20 960H-70Q-130 420 -110 220Z', '#8a5524', 'opacity=".55"') : '';
  s += D('M-190 -120Q-262 -190 -212 -214Q-150 -200 -128 -132Z', '#a86c30') + D('M-186 -134Q-230 -180 -205 -194Q-168 -178 -150 -136Z', '#5f3714');
  s += D(`M40 ${150 + ch * .3}Q170 ${190 + ch} 262 ${182 + ch}Q318 ${190 + ch} 300 ${226 + ch}Q250 ${262 + ch} 150 ${236 + ch}Q20 ${226 + ch * .5} -60 186Z`, '#a86c30');
  s += D('M-232 60Q-250 -90 -150 -142Q-60 -180 40 -132Q110 -104 190 -46Q260 -16 322 14Q372 44 372 96Q374 158 336 184Q318 196 300 180Q240 176 160 172Q60 176 -20 206Q-140 240 -232 60Z', 'url(#fur)');
  s += D('M322 14Q372 44 372 96Q374 158 336 184Q318 196 300 180Q330 120 296 60Z', '#8a5524', 'opacity=".45"') + L('M300 180Q230 158 160 172Q120 176 96 160', '#4a2a10', 8) + L('M330 186Q334 158 326 138', '#6e401a', 6, 'opacity=".7"');
  const ny = mix(17, 1.5, nose); s += g('translate(322 66) rotate(38)', E(0, 0, 34, ny + 7, '#7d4a1e') + E(0, 0, 30, ny, '#1d0f05') + (nose > .8 ? L('M-32 0H32', '#3b1f0b', 6) : ''));
  for (let i = 0; i < 9; i++) s += L(`M${-170 + i * 22} ${-134 - Math.sin(i / 8 * Math.PI) * 22}q${-10 + i * 2} -34 ${-22 + i * 5} -${40 + (i % 3) * 12}`, i % 2 ? '#a86c30' : '#8a5524', 11);
  const id = 'ch' + (++uid); s += E(0, 0, 70, 56, '#8a5524', 'opacity=".6"') + `<clipPath id="${id}"><path d="M-56 4Q0 -58 56 6Q2 46 -56 4Z"/></clipPath><g clip-path="url(#${id})">${R(-60, -60, 120, 120, 0, '#2a1407')}${C(4, -4, 34, 'url(#irC)')}${E(4, -4, 18, 11, '#0a0402')}${C(16, -18, 9, W)}${n > 0 ? D(`M70 -70H${mix(70, -70, n)}Q${mix(70, -70, n) - 14} 0 ${mix(70, -70, n)} 70H70Z`, mem, 'opacity=".55"') : ''}${R(-60, -64, 120, 104 * lid + 8, 0, '#a86c30')}</g>`;
  const ly = mix(-28, 28, lid); s += L(`M-58 4Q0 ${mix(-60, 40, lid)} 58 6`, '#4a2a10', 13); for (let i = 0; i < 8; i++) { const u = i / 7, x = mix(-46, 62, u), y = 4 + (ly - 4) * Math.sin(u * Math.PI * .92 + .12); s += L(`M${x} ${y}q${10 + u * 16} ${-6 - 14 * (1 - lid) + lid * 26} ${22 + u * 26} ${-12 - 14 * (1 - lid) + lid * 44}`, '#2a1407', 6); }
  s += L('M-50 -62Q10 -96 74 -48', '#8a5524', 16, 'opacity=".8"'); return s; };
let uid = 0;
// unta penuh, kaki di y=0
const camel = (t, ph, o = {}) => { const lg = (x, d, c, k) => { const s = Math.sin(ph + d) * 46, u = Math.max(0, Math.cos(ph + d)) * 30; return L(`M${x} -250Q${x + s * .3 + k * 14} -130 ${x + s} ${-14 - u}`, c, 38) + E(x + s + 10, -8 - u, 34, 13, c); };
  return lg(-150, 1.6, '#8a5524', -1) + lg(140, 4.7, '#8a5524', 1) + D('M-262 -330Q-300 -300 -292 -200', 'none', 'stroke="#8a5524" stroke-width="14" stroke-linecap="round"') + E(-292, -196, 12, 24, '#4a2a10')
    + g(at(330, -560, .46, Math.sin(ph * 2) * 1.5), camelHead(t, { ...o, neck: 0 })) + D('M130 -330Q230 -260 262 -400Q256 -480 236 -548L330 -500Q360 -330 270 -230Q200 -170 120 -210Z', 'url(#fur)') + D('M-270 -280Q-280 -400 -140 -420Q-90 -560 -10 -566Q70 -560 110 -420Q210 -400 220 -300Q210 -190 0 -186Q-250 -180 -270 -280Z', 'url(#fur)') + g(at(330, -560, .46, Math.sin(ph * 2) * 1.5), camelHead(t, { ...o, neck: 0 }))
    + D('M-250 -240Q-100 -180 80 -200Q170 -210 205 -250Q180 -180 0 -178Q-210 -176 -250 -240Z', '#5f3714', 'opacity=".5"') + lg(-190, 4.7, '#b87d3c', -1) + lg(110, 1.6, '#b87d3c', 1); };
// mata dekat dalam bingkai emas. Sudut dalam di kiri. o: open, n kelopak ketiga, lash, kind C unta / H manusia, fold sisa kelopak
const eye = (t, o = {}) => { const { open = 1, n = 0, lash = 1, kind = 'C', fold = 0, grit = null } = o, id = 'e' + (++uid), hu = kind == 'H', T1 = -250 * open + 20, B1 = 205 * open + 10, A = `M-310 30Q-60 ${T1 - 60} 310 0Q40 ${B1 + 60} -310 30Z`;
  let s = `<clipPath id="${id}f"><circle r="400"/></clipPath><clipPath id="${id}"><path d="${A}"/></clipPath>` + C(0, 0, 400, hu ? 'url(#skH)' : 'url(#skC)') + `<g clip-path="url(#${id}f)">`;
  if (!hu) for (let i = 0; i < 120; i++) { const a = rnd(i) * 6.28, r = 300 + rnd(i + 40) * 110; s += L(`M${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}l${(Math.cos(a) * 34).toFixed(0)} ${(Math.sin(a) * 34 + 8).toFixed(0)}`, i % 2 ? '#8a5524' : '#f3cf93', 5, 'opacity=".5"'); }
  s += D(`M-345 34Q-60 ${T1 - 150} 350 -8Q40 ${B1 + 130} -345 34Z`, hu ? '#b97a4e' : '#7d4a1e', 'opacity=".75"') + L(`M-320 -60Q-40 ${T1 - 150} 330 -90`, hu ? '#8f5a36' : '#5f3714', 12, 'opacity=".6"');
  s += `<g clip-path="url(#${id})">${R(-420, -420, 840, 840, 0, hu ? '#fbf3ea' : '#2a1407')}${C(20, -10, hu ? 122 : 178, hu ? 'url(#irH)' : 'url(#irC)')}${hu ? C(20, -10, 52, '#080402') : E(20, -10, 104, 58, '#080402')}${C(74, -72, 30, W)}${C(-30, 44, 13, W, 'opacity=".7"')}`;
  if (hu) s += E(-292, 28, 42, 40, '#e58f86') + D('M-268 -50Q-205 25 -262 100L-330 60V-20Z', '#f2aaa0') + L('M-262 -50Q-202 25 -256 100', '#c9695f', 6);
  if (grit) s += grit;
  if (n > 0) { const x = mix(-340, 350, n); s += D(`M-420 -400H${x - 30}Q${x + 70} 20 ${x - 30} 400H-420Z`, mem, 'opacity=".46"') + L(`M${x - 30} -400Q${x + 70} 20 ${x - 30} 400`, '#fff', 12, 'opacity=".9"') + L(`M${x - 90} -400Q${x + 10} 20 ${x - 90} 400`, '#fff', 5, 'opacity=".35"'); }
  s += D(`M-310 30Q-60 ${T1 - 60} 310 0Q-40 ${T1 + 10} -310 30Z`, '#000', 'opacity=".35"') + '</g>' + L(A, hu ? '#5b3218' : '#2a1407', 14) + '</g>';
  // bulu mata: dua baris atas, satu baris bawah
  const q = (u, a, b, c) => (1 - u) ** 2 * a + 2 * u * (1 - u) * b + u * u * c, nl = hu ? 13 : 17;
  [[1, 1, hu ? 62 : 175], [1, .7, hu ? 0 : 120], [-1, 1, hu ? 26 : 78]].forEach(([d, m, len], r) => { if (!len) return; for (let i = 0; i < nl; i++) { const u = (i + 1 + (r == 1 ? .5 : 0)) / (nl + 1), k = back(cl(lash * 1.7 - u * .7), 1.1), x = q(u, -310, d > 0 ? -60 : 40, 310), y = q(u, 30, d > 0 ? T1 - 60 : B1 + 60, 0), l = len * (.6 + .5 * Math.sin(u * 3)) * k, dx = (u - .42) * 1.5 * l, w = Math.sin(t * 6 + i) * 5; if (k > 0) s += L(`M${x.toFixed(1)} ${y.toFixed(1)}q${(dx * .2).toFixed(1)} ${(-d * l * .7).toFixed(1)} ${(dx + w).toFixed(1)} ${(-d * l).toFixed(1)}`, r == 1 ? '#4a2a10' : '#1a0c04', hu ? 7 : 10); } });
  return s + C(0, 0, 400, 'none', 'stroke="url(#gold)" stroke-width="22"'); };
const cat = (t, n) => { let s = ''; [-1, 1].forEach(d => s += D(`M${d * 60} -190L${d * 215} -330Q${d * 262} -180 ${d * 232} -60Z`, '#e08a35') + D(`M${d * 110} -205L${d * 200} -285Q${d * 226} -190 ${d * 208} -120Z`, '#f3b9a0'));
  s += E(0, 0, 270, 232, '#f0a04b') + D('M-26 -228L0 -120L26 -228ZM-92 -214L-52 -128L-44 -224ZM92 -214L52 -128L44 -224Z', '#b8601c') + [-1, 1].map(d => D(`M${d * 266} -20L${d * 180} 2L${d * 264} 26ZM${d * 258} 56L${d * 180} 60L${d * 236} 104Z`, '#b8601c')).join('') + E(0, 112, 112, 84, '#fff1de');
  [-1, 1].forEach(d => { const id = 'k' + (++uid); s += `<clipPath id="${id}"><ellipse cx="${d * 108}" cy="-18" rx="70" ry="62"/></clipPath><g clip-path="url(#${id})">${E(d * 108, -18, 72, 64, 'url(#irK)')}${E(d * 108, -18, 17, 54, '#0a0402')}${C(d * 108 + 22, -44, 14, W)}${n > 0 ? D(`M${d * 20} -100H${d * mix(30, 135, n)}Q${d * mix(60, 165, n)} -18 ${d * mix(30, 135, n)} 80H${d * 20}Z`, '#fff4f0', 'opacity=".72"') + L(`M${d * mix(30, 135, n)} -100Q${d * mix(60, 165, n)} -18 ${d * mix(30, 135, n)} 80`, '#fff', 7) : ''}</g>` + E(d * 108, -18, 70, 62, 'none', 'stroke="#4a2408" stroke-width="10"') + [0, 1, 2].map(i => L(`M${d * 90} ${100 + i * 20}Q${d * 210} ${80 + i * 26} ${d * 310} ${62 + i * 44}`, '#fff', 5, 'opacity=".8"')).join(''); });
  return s + D('M-26 62H26L0 90Z', '#d9605a') + L('M0 90V112M0 112Q-32 140 -58 116M0 112Q32 140 58 116', '#4a2408', 8); };
const blink = (t, a) => Math.sin(Math.PI * P(t, a, .28));
// A: hook. Bukan 2, tapi 3
function A(t) {
  const no = w0(5), hit = w0(8), st = P(t, hit, .1), z = 1.12 + .1 * out(P(t, hit, .5)), eb = Math.max(blink(t, .9), blink(t, 2.3)), n = t > hit ? Math.sin(Math.PI * P(t, hit, 1)) : 0;
  let s = DF2 + desert(t, 1370, t * 40) + rays(500, 960, t, .04 + .06 * st) + g(at(420 + shake(t, hit, 10), 960 + Math.sin(t * 2.4) * 8, z, Math.sin(t * 1.8) * 1.2), camelHead(t, { lid: eb, n }));
  s += T('UNTA ADA', 540, 420, 128) + g(at(540, 520, 1 + .1 * Math.sin(Math.PI * P(t, hit, .35))), T('3 KELOPAK MATA', 0, 50, 144, 'url(#gold)'));
  const big = (v, f, c) => C(0, 0, 122, f, `stroke="${W}" stroke-width="10"`) + T(v, 0, 68, 190, c);
  if (t >= no && t < hit) { const k = P(t, w0(6), .18); s += pop(t, no, 850, 1230, big('2', '#4b4a4d', W)); if (k > 0) s += L(`M745 1335L${mix(745, 955, k)} ${mix(1335, 1125, k)}`, RED, 32); }
  if (t >= hit) s += pop(t, hit, 850 + shake(t, hit, 10), 1230, big('3', 'url(#gold)', K), 0, 1.2) + C(850, 1230, 150 + 180 * out(P(t, hit, .5)), 'none', `stroke="${GD}" stroke-width="${14 * (1 - P(t, hit, .5))}"`);
  return s;
}
// B: dua kelopak luar dan bulu mata panjang menapis pasir
function B(t) {
  const l1 = w0(10), l2 = w0(11), lk = P(t, w0(13) - .1, .7), sd = P(t, w0(16) - .1, .3), op = mix(.12, 1, out(P(t, SCENES[1] + .15, .5))) * (1 - .85 * blink(t, w0(9) + .55));
  let s = DF2 + bg(t) + g(at(540, 1010, .98), eye(t, { open: op, lash: lk }));
  if (sd > 0) for (let i = 0; i < 46; i++) { const T0 = .75, u = ((t * 1.3 + rnd(i)) % T0) / T0, a = -Math.PI * (.12 + .76 * rnd(i + 20)), r = u < .6 ? mix(620, 300, u / .6) : mix(300, 470, (u - .6) / .4), a2 = a + (u > .6 ? (u - .6) * (rnd(i + 5) - .5) * 3 : 0); if (990 + Math.sin(a2) * r * .92 > 625) s += C(540 + Math.cos(a2) * r, 990 + Math.sin(a2) * r * .92, 5 + rnd(i + 2) * 8, i % 2 ? '#ffd98a' : '#d99a3c', `opacity="${(sd * (u > .6 ? 1 - (u - .6) * 1.6 : .95)).toFixed(2)}"`); }
  s += pop(t, l1, 160, 830, C(0, 0, 66, 'url(#gold)') + T('1', 0, 36, 100, K)) + pop(t, l2, 160, 1230, C(0, 0, 66, 'url(#gold)') + T('2', 0, 36, 100, K));
  if (t > l1) s += L('M228 846L330 890', W, 9) + (t > l2 ? L('M228 1214L330 1130', W, 9) : '');
  s += stamp(t, w0(9), T('2 KELOPAK LUAR', 540, 420, 132), 380) + (t < w0(17) ? stamp(t, w0(13), T('BULU MATA PANJANG', 540, 555, 116, 'url(#gold)'), 520) : stamp(t, w0(17), T('TAPIS PASIR GURUN', 540, 555, 116, 'url(#gold)'), 520));
  return s;
}
// C: kelopak ketiga menyapu, kemudian cermin kereta dengan wiper
const sweep = (t, a, b) => { if (t < a) return 0; const u = (t - a) / (b - a); return .5 - .5 * Math.cos(u * Math.PI); };
const screen = (t, k) => { const an = mix(-62, 40, k); let s = D('M-400 170L-300 -150Q0 -200 300 -150L400 170Z', '#b8322a') + D('M-352 140L-268 -122Q0 -166 268 -122L352 140Z', '#22324a') + D('M-352 140L-268 -122Q-140 -146 -60 -148L-180 140Z', '#fff', 'opacity=".13"');
  for (let i = 0; i < 60; i++) { const x = (rnd(i + 80) - .5) * 600, y = -110 + rnd(i + 120) * 225; if (Math.abs(x) < 290 + y * .3 && !(t > w0(33) && Math.hypot(x + 30, y - 150) < 285 && Math.hypot(x + 30, y - 150) > 40)) s += C(x, y, 5 + rnd(i) * 7, '#e2a84e'); }
  [-170, 110].forEach(x => s += g(`translate(${x} 150) rotate(${an})`, L('M0 0V-205', '#0b0b0c', 14) + L('M0 -90V-235', '#e9e4d8', 7)) + C(x, 150, 16, '#0b0b0c'));
  return s + R(-430, 160, 860, 46, 20, '#8f211a'); };
function CC(t) {
  const a = w0(26) - .1, m = w0(32) - .15, q = io(P(t, m, .4)), per = .62, n = t < w0(20) + .2 ? 0 : t < a ? .5 * io(P(t, w0(21) - .1, .6)) : t < w0(29) ? mix(.5, 1, io(P(t, a, w0(29) - a))) : sweep(t, w0(29) - per, w0(29));
  const gone = P(t, a, w0(29) - a); let gr = ''; for (let i = 0; i < 34; i++) { const x = -250 + rnd(i + 60) * 500, y = -110 + rnd(i + 90) * 220, ex = mix(-340, 350, n); const mv = t > a && x < ex + 10 ? (t < w0(29) ? ex + 12 : 999) : x; if (!(t >= w0(29)) && mv < 330) gr += C(mv, y * (mv > x ? .75 : 1), 7 + rnd(i) * 7, '#ffd98a', 'stroke="#8a5a1c" stroke-width="3"'); }
  let s = DF2 + bg(t) + g(at(540, mix(1010, 815, q), mix(.98, .48, q)), eye(t, { n, lash: 1, grit: gr }));
  if (q > 0) { s += g(at(540, 1275 + (1 - out(q)) * 500, .92), screen(t, n), q) + (t > w0(33) ? pop(t, w0(33), 540, 1062, M('=', 0, 30, 100, 900, GD)) : ''); }
  if (t < a) s += pop(t, w0(21), 160, 1010, C(0, 0, 76, 'url(#gold)') + T('3', 0, 42, 116, K));
  s += t < a ? stamp(t, w0(20), T('KELOPAK KETIGA', 540, 420, 132, 'url(#gold)'), 380) + stamp(t, w0(23), T('SANGAT NIPIS', 540, 560, 124), 520)
    : t < m ? stamp(t, a, T('MENYAPU MATA', 540, 420, 134), 380) + stamp(t, w0(29), T('DARI SISI KE SISI', 540, 555, 122, 'url(#gold)'), 520) : stamp(t, m, T('MACAM WIPER', 540, 420, 134, 'url(#gold)'), 380) + stamp(t, w0(34), T('KERETA!', 540, 555, 124), 520);
  return s;
}
// D: ribut pasir, kemudian hidung ditutup
function DD(t) {
  const m = w0(42) - .15, q = io(P(t, m, .35)), k = P(t, w0(39) - .2, .5); let s = DF2 + desert(t, 1370, t * 220);
  if (q < 1) s += g(at(500 + q * 200, 1400, mix(1.12, 1.9, q)), camel(t, t * 6, { n: .92 }), 1 - q);
  if (q > 0) { const cn = io(P(t, w0(45) - .05, .35)); s += g(at(mix(300, 400, q), 1010, mix(.9, 1.3, q)), camelHead(t, { n: .92, nose: cn }), q); const X = 400 + 322 * 1.3, Y = 1010 + 66 * 1.3; s += pop(t, w0(42) + .15, X, Y, C(0, 0, 92, 'none', `stroke="${W}" stroke-width="10"`)); if (cn > .9) s += C(X, Y, 92 + 120 * out(P(t, w0(45) + .3, .45)), 'none', `stroke="${GD}" stroke-width="${12 * (1 - P(t, w0(45) + .3, .45))}"`); }
  s += sand(t, .35 + .65 * k) + R(0, 0, 1080, 1920, 0, '#a86a1c', `opacity="${(.16 * k).toFixed(3)}"`) + `<rect width="1080" height="700" fill="url(#top)"/>`;
  s += t < m ? stamp(t, w0(37), T('MASIH NAMPAK', 540, 420, 136, 'url(#gold)'), 380) + stamp(t, w0(39), T('DALAM RIBUT PASIR', 540, 555, 116), 520) : stamp(t, m + .1, T('LUBANG HIDUNG', 540, 420, 130), 380) + stamp(t, w0(45), T('TUTUP RAPAT!', 540, 560, 134, 'url(#gold)'), 520);
  return s;
}
// E: kucing pun ada, manusia tinggal sisa
function EE(t) {
  const m = w0(52) - .15, q = io(P(t, m, .35)), n = io(P(t, w0(49), .5)) * (.75 + .25 * Math.sin((t - w0(49)) * 5)); let s = DF2 + bg(t) + rays(540, 1000, t, .05);
  if (q < 1) s += g(at(540 - q * 900, 1085 + Math.sin(t * 3) * 6, 1.35, Math.sin(t * 2) * 2), cat(t, n));
  if (q > 0) { const f = P(t, w0(54) - .1, .3), z = mix(.94, 1, io(P(t, w0(55), .5))); s += g(at(540 + (1 - q) * 900, 1035, z), eye(t, { kind: 'H', open: 1 - .9 * blink(t, w0(52) + .5) })); const X = 540 - 272 * z, Y = 1035 + 28 * z;
    if (f > 0) { const u = (t * 1.4) % 1; s += g(at(X, Y, back(f)), C(0, 0, 88, 'none', `stroke="${GD}" stroke-width="14"`)) + C(X, Y, 88 + u * 70, 'none', `stroke="${GD}" stroke-width="8" opacity="${(1 - u).toFixed(2)}"`) + L(`M${X + 30} 1370L${X + 8} ${Y + 108}`, W, 12, `opacity="${f}"`) + pop(t, w0(56) - .1, X + 170, 1405, chip('SUDUT MATA', 440, 56)); } }
  s += t < m ? stamp(t, w0(47), T('KUCING PUN ADA', 540, 420, 130, 'url(#gold)'), 380) + stamp(t, w0(50), T('KELOPAK KETIGA', 540, 555, 118), 520) : stamp(t, w0(52), T('MANUSIA?', 540, 420, 140), 380) + stamp(t, w0(53), T('TINGGAL SISANYA', 540, 560, 124, 'url(#gold)'), 520);
  return s;
}
// F: logo dan CTA
function F(t, a) {
  const k = P(t, a + .15, .8), c = w0(63), tap = Math.sin(Math.PI * P(t, w0(64), .3));
  return R(0, 0, 1080, 1920, 0, BG) + E(540, 760, 950, 950, 'url(#halo)', 'opacity=".5"') + rays(540, 640, t, .07) + dust(t)
    + g(at(540, 790, .96 + .04 * out(k) + .012 * Math.sin(t * 3)), logo(0, 0, 1040, k, t))
    + (t > c ? pop(t, c, 540, 1400, g(`scale(${1 - .06 * tap})`, R(-400, -70, 800, 140, 70, 'url(#gold)') + M('IKUTI 1000 FAKTA', 0, 24, 68, 900, K))) : '');
}
play([A, B, CC, DD, EE, F]);
