import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {BesenBack, BesenFront, HydraDefs, Jag, Kepala, LEBAR, Meja, Salji, Tangkai, TongBack, TongFront, Warna} from './Hydra';
import {Drop, GlassBack, GlassFront, Scissors} from './Vase';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C', BIRU = '#4F67AE', lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string}> = ({x, y, p, text, w, bg = C.ink}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={-1} fill="#fff">{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);
/** Titisan air memercik dari satu titik */
const Percik: React.FC<{x: number; y: number; at: number; n?: number; pow?: number}> = ({x, y, at, n = 16, pow = 1}) => {
  const u = useCurrentFrame() / FPS - at;
  return u <= 0 || u > 0.9 ? null : <g>{Array.from({length: n}, (_, i) => { const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 2.3, v = (480 + random(`p${i}`) * 420) * pow; return <g key={i} transform={`translate(${x + Math.cos(a) * v * u + (i / (n - 1) - 0.5) * 200} ${y + Math.sin(a) * v * u + 1150 * u * u}) scale(${0.3 + random(`q${i}`) * 0.35})`} opacity={1 - Math.max(0, u - 0.55) / 0.35}><Drop /></g>; })}</g>;
};
const Bloom: React.FC<{x: number; y: number; r?: number; s: number; b: number; w: number; foot: number; cut?: boolean; part: 'stem' | 'head'; warna?: Warna; leaf?: number}> = ({x, y, r = 0, s, b, w, foot, cut, part, warna, leaf}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{part === 'stem' ? <Tangkai b={b} foot={foot} w={w} cut={cut} leaf={leaf} /> : <g transform={`rotate(${b * 58})`}><Kepala w={w} warna={warna} /></g>}</g>
);

/* ───────────── Pentas: satu hydrangea yang sama dari mula sampai akhir ───────────── */
const TY = 1290;
export const Pentas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  const inn = sp(frame, -0.7, 13, 100), sway = Math.sin(t * 1.4) * 1.4;
  const cloth = Math.min(1, 1 - ramp(frame, CUE.hookOut, 4.75) + ramp(frame, 9.45, 9.85)), up = soft(frame, CUE.out3 + 0.1), ty = lerp(TY, 1158, up);
  const table = cloth > 0 ? <g transform={`translate(0 ${(1 - cloth) * 90})`} opacity={cloth}><Meja x0={540 - 7 * LEBAR} n={14} y={ty} h={lerp(88, 78, up)} /></g> : null;
  // Hook: bunga terkulai dalam vas
  if (frame < f(4.8)) {
    const q = ramp(frame, CUE.hookOut, 4.7), l = ramp(frame, CUE.layu, CUE.layu + 1.35), b = lerp(0.22, 0.95, l) + 0.05 * Math.sin(Math.min(1.5, Math.max(0, t - 1.8)) * 7) * Math.exp(-Math.max(0, t - 1.8) * 2), w = lerp(0.35, 1, l);
    const lift = 0.12 * sp(frame, CUE.tukar, 9, 120), B = b - lift, vs = 0.94, vy = TY - 372 * vs, s = 1.1, x = 500 + 190 * B * s, y = 722 + 128 * B, foot = (TY - 38 - y) / s, tong = sp(frame, CUE.tong, 10, 140) * (1 - ramp(frame, CUE.tongOut, CUE.tongOut + 0.25));
    const P = {x, y, s, b: B, w, foot, leaf: 245};
    return <><HydraDefs /><Svg style={{opacity: 1 - q}}>
      {table}
      {tong > 0 ? <g transform={`translate(888 ${TY - 6}) scale(${tong * 0.92})`}><TongBack /><TongFront /></g> : null}
      <g transform={`translate(500 ${TY}) scale(${0.86 + 0.14 * inn}) translate(-500 ${-TY + q * 60})`}>
        <g transform={`translate(500 ${vy - 6}) scale(${vs})`}><GlassBack /></g><Bloom {...P} part="stem" /><g transform={`translate(500 ${vy - 6}) scale(${vs})`}><GlassFront uid="h" level={0.72} /></g><Bloom {...P} part="head" />
      </g>
      <Mark x={888} y={1086} p={sp(frame, CUE.tong + 0.35, 9, 170) * (1 - ramp(frame, CUE.tongOut - 0.05, CUE.tongOut + 0.15))} r={66} />
      {[[250, 820], [172, 1000], [836, 700], [900, 1010]].map(([x0, y0], i) => { const p = sp(frame, CUE.tukar + 0.1 + i * 0.08, 10, 150); return p > 0 ? <g key={i} transform={`translate(${x0} ${y0 + Math.sin(t * 3 + i) * 8}) scale(${p * (0.8 + (i % 2) * 0.35)})`}><Drop /></g> : null; })}
    </Svg></>;
  }
  if (frame < f(9.45)) return <HydraDefs />;
  // Potong → rendam → pulih → vas
  const go = soft(frame, CUE.angkat), rise = ramp(frame, CUE.naik, CUE.jatuh - 0.1), fall = ramp(frame, CUE.jatuh, CUE.celup + 0.2, (u) => u * u * (3 - 2 * u)), lift = ramp(frame, CUE.keluar, CUE.keluar + 0.75), drop = ramp(frame, CUE.vas - 0.2, CUE.vas + 0.25, (u) => u * u);
  const cutDone = frame >= f(CUE.snip), heal = ramp(frame, CUE.pulih, CUE.minit, lin), w = 1 - heal, b = lerp(lerp(0.5, 0.4, rise), 0, ramp(frame, CUE.pulih, 18.6));
  const mix = (a: number, r: number, s: number, h: number, v: number, z: number) => lerp(lerp(lerp(lerp(lerp(a, r, rise), s, fall), h, lift), v, drop), z, up);
  const vs = lerp(0.94, 0.86, up), vy = ty - 372 * vs;
  const x = mix(lerp(1300, 596, go), 520, 430, 540, 540, 540), y = mix(712, 636, TY - 214, 570, 772, 664) + (fall > 0.95 && lift < 0.05 ? Math.sin(t * 1.8) * 7 : 0), r = mix(0, -62, -134, 0, 0, 0) + (drop > 0.9 ? sway : 0), s = mix(1.08, 1, 0.98, 1.05, 1.12, 1.08);
  const FULL = (TY - 28 - 712) / 1.08, CUT = 360, basin = soft(frame, CUE.naik + 0.05) * (1 - ramp(frame, CUE.keluar + 0.35, CUE.keluar + 0.85)), vase = soft(frame, CUE.keluar + 0.45), wet = frame > f(CUE.celup) && drop < 1;
  const P = {x, y, r, s, b, w, foot: cutDone ? CUT : FULL, cut: cutDone, leaf: lerp(245, 225, up)};
  const slosh = 13 * (Math.exp(-Math.max(0, t - CUE.celup) * 2.2) * (t > CUE.celup ? 1 : 0) + Math.exp(-Math.max(0, t - CUE.keluar - 0.15) * 3) * (t > CUE.keluar + 0.1 ? 1 : 0));
  const by = TY - 4, bx = 540 - (1 - basin) * 1060, under = fall > 0.45 && lift < 0.45, sx = x - 190 * b * s, cy = 712 + CUT * 1.08, sd = (t - CUE.snip) / 0.55;
  const open = t < CUE.snip - 0.35 ? 17 + Math.sin(t * 5) * 3 : lerp(20, 2, ramp(frame, CUE.snip - 0.14, CUE.snip)) + 14 * ramp(frame, CUE.snip + 0.25, CUE.snip + 0.6);
  const sci = soft(frame, 10.0) * (1 - ramp(frame, CUE.out1 - 0.05, CUE.out1 + 0.3)), side = [[-196, 96, 0.68, 'pink'], [204, 108, 0.66, 'ungu']] as const;
  return (
    <>
      <HydraDefs />
      <Svg>
        {basin > 0 ? null : table}
        {basin > 0 ? <>{table}<g transform={`translate(${bx} ${by})`}><BesenBack /></g></> : null}
        {vase > 0 ? <g transform={`translate(${lerp(1360, 540, vase)} ${vy - 6}) scale(${vs})`}><GlassBack /></g> : null}
        {side.map(([dx, dy, k, warna], i) => { const p = sp(frame, CUE.siap + 0.15 + i * 0.14, 11, 110); return p > 0 ? <g key={warna}><path d={`M540 ${vy + 300 * vs}Q${540 - dx * 0.2} ${vy + 40} ${540 + dx * 0.32} ${vy}T${540 + dx * p} ${y + dy}`} fill="none" stroke={C.sageDeep} strokeWidth={13} opacity={Math.min(1, p)} /></g> : null; })}
        {vase > 0 || under || fall < 0.45 ? <Bloom {...P} part="stem" /> : null}
        {under ? <Bloom {...P} part="head" /> : null}
        {basin > 0 ? <g transform={`translate(${bx} ${by})`}><BesenFront uid="s" slosh={slosh} bubble={ramp(frame, CUE.celup, CUE.celup + 0.4) * lerp(1, 0.45, ramp(frame, 15.5, 17)) * (1 - lift)} /></g> : null}
        {vase > 0 ? <g transform={`translate(${lerp(1360, 540, vase)} ${vy - 6}) scale(${vs})`}><GlassFront uid="v" level={0.78} /></g> : null}
        {side.map(([dx, dy, k, warna], i) => { const p = sp(frame, CUE.siap + 0.15 + i * 0.14, 11, 110); return p > 0 ? <g key={warna} transform={`translate(${540 + dx * p} ${y + dy}) rotate(${sway * (i ? -2 : 2)}) scale(${k * p})`}><Kepala w={0} warna={warna} /></g> : null; })}
        {under ? null : <Bloom {...P} part="head" />}
        {/* Titisan ketika bunga diangkat */}
        {wet && t > CUE.keluar + 0.55 ? Array.from({length: 9}, (_, i) => { const u = ((t - CUE.keluar) * 1.5 + i * 0.13) % 1; return <g key={i} transform={`translate(${x - 130 + i * 33} ${y + 110 + u * u * 420}) scale(${0.32 + (i % 3) * 0.08})`} opacity={(1 - u) * (1 - drop)}><Drop /></g>; }) : null}
        <Percik x={430} y={TY - 420} at={CUE.celup - 0.05} />
        <Percik x={540} y={vy + 40} at={CUE.vas + 0.18} n={9} pow={0.6} />
        {/* Hujung tangkai jatuh */}
        {sd > 0 && sd < 2 ? <g opacity={1 - Math.max(0, sd - 1.3) / 0.7} transform={`translate(${sx - 30 * Math.min(1, sd)} ${cy + 74 + Math.min(1, sd * sd) * 40}) rotate(${Math.min(1, sd) * 80})`}><path d="M-9 -58L9 -40V56H-9Z" fill={C.sage} stroke={C.sageDeep} strokeWidth={4} /></g> : null}
        {/* Garis serong dan gunting */}
        {(() => { const p = ramp(frame, 10.35, 10.8), e = 1 - ramp(frame, CUE.out1, CUE.out1 + 0.2); return p > 0 && e > 0 ? <path d={`M${sx - 120} ${cy - 105}L${sx + 120} ${cy + 105}`} stroke={C.roseDeep} strokeWidth={8} strokeDasharray="16 13" strokeLinecap="round" opacity={p * e} /> : null; })()}
        {sci > 0 ? <g transform={`translate(${sx + lerp(460, 104, sci)} ${cy + lerp(320, 88, sci)}) rotate(41) scale(.88)`} opacity={Math.min(1, sci * 1.4)}><Scissors open={open} /></g> : null}
        <Chip x={218} y={cy - 150} p={sp(frame, CUE.serong, 10, 150) * (1 - ramp(frame, CUE.out1, CUE.out1 + 0.2))} text="Serong" w={200} bg={C.roseDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 1. Hook 00:00–00:04.7: LAYU? jadi CUBA RENDAM ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(4.9)) return null;
  const out = CUE.hookOut, sw = ramp(frame, CUE.tukar - 0.12, CUE.tukar + 0.12), d = ramp(frame, CUE.layu + 0.2, CUE.layu + 1.3);
  return (
    <div style={{position: 'absolute', top: 186, left: 20, right: 20, textAlign: 'center'}}>
      <Rise text="HYDRANGEA" at={-0.6} out={out} style={{...big, fontSize: 142, color: BIRU}} />
      <div style={{position: 'relative', height: 160, marginTop: 4}}>
        <div style={{...big, position: 'absolute', left: 0, right: 0, fontSize: 150, color: C.ink, opacity: 1 - sw, filter: sw ? `blur(${sw * 8}px)` : undefined}}>
          {'LAYU?'.split('').map((ch, i) => { const p = sp(frame, -0.45 + i * 0.04, 11, 170), k = i < 4 ? ramp(frame, CUE.layu + 0.2 + i * 0.1, CUE.layu + 0.9 + i * 0.1) : 0; return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 90}px) rotate(${k * [-9, 8, -6, 13][i % 4] + d * Math.sin(t * 3 + i) * 1.5}deg) scale(${0.4 + 0.6 * p}, ${(0.4 + 0.6 * p) * (1 - k * 0.13)})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
        {sw > 0 ? <div style={{...big, position: 'absolute', left: 0, right: 0, top: 14, fontSize: 126, color: C.roseDeep}}>
          {'CUBA RENDAM'.split('').map((ch, i) => { const p = sp(frame, CUE.tukar + i * 0.025, 10, 180), o = ramp(frame, out + i * 0.01, out + 0.2 + i * 0.01); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 60 - o * 50}px) scale(${0.5 + 0.5 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div> : null}
      </div>
    </div>
  );
};

/* ───────────── 2. Bahan 00:04.7–00:09.6 ───────────── */
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(4.7) || frame > f(9.8)) return null;
  const out = ramp(frame, CUE.bahanOut, CUE.bahanOut + 0.3);
  const cards = [
    {at: CUE.gunting, x: 294, y: 652, w: 444, h: 396, label: 'Gunting tajam', lw: 316, art: <g transform="translate(8 -36) scale(.82) rotate(-24)"><Scissors open={9 + Math.max(0, Math.sin(t * 5)) * 13} /></g>},
    {at: CUE.besen, x: 786, y: 652, w: 444, h: 396, label: 'Besen besar', lw: 280, art: <g transform="translate(0 78) scale(.4)"><BesenBack /><BesenFront uid="k" level={0} /></g>},
    {at: CUE.air, x: 540, y: 1102, w: 936, h: 420, label: 'Air sejuk', lw: 228, art: <g transform="translate(0 -36)"><Jag /><g transform={`translate(-300 -20) rotate(${t * 22}) scale(1.35)`}><Salji /></g><g transform={`translate(312 24) rotate(${-t * 26}) scale(1.05)`}><Salji /></g><g transform={`translate(262 -92) rotate(${t * 30}) scale(.6)`}><Salji /></g><g transform={`translate(-222 84) rotate(${-t * 30}) scale(.55)`}><Salji /></g></g>},
  ];
  return (
    <>
      <Header tag="SEDIAKAN" title="3 benda mudah" at={4.8} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - out}}>
        {cards.map((c, i) => {
          const g = sp(frame, 4.95 + i * 0.09, 15, 130), p = sp(frame, c.at, 10, 140);
          return <g key={c.label} transform={`translate(${c.x} ${c.y - out * 40}) scale(${g * (1 + 0.05 * Math.sin(Math.min(1, p) * Math.PI))})`}>
            <rect x={-c.w / 2} y={-c.h / 2 + 10} width={c.w} height={c.h} rx={42} fill={C.ink} opacity={0.08} />
            <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} rx={42} fill={C.paper} fillOpacity={0.55 + 0.45 * Math.min(1, p)} stroke={p > 0.5 ? C.rose : C.kraft} strokeWidth={5} strokeDasharray={p > 0.5 ? undefined : '16 13'} />
            {p > 0 ? <g transform={`scale(${p})`}>{c.art}</g> : <text y={36} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={120} fill={C.kraft}>{i + 1}</text>}
            <Chip x={0} y={c.h / 2 - 58} p={sp(frame, c.at + 0.12, 12, 150)} text={c.label} w={c.lw} />
          </g>;
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3–4. Tajuk langkah dan jam 00:09.6–00:22.9 ───────────── */
export const Langkah: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(9.6) || frame > f(23)) return null;
  const jam = sp(frame, CUE.jam + 0.1, 11, 130) * (1 - ramp(frame, CUE.keluar - 0.15, CUE.keluar + 0.12)), m = 45 * ramp(frame, CUE.jam + 0.4, CUE.minit, lin), a = (m / 60) * Math.PI * 2, R = 128;
  const arc = (from: number, to: number, r: number) => `M0 0L${Math.sin(from) * r} ${-Math.cos(from) * r}A${r} ${r} 0 ${to - from > Math.PI ? 1 : 0} 1 ${Math.sin(to) * r} ${-Math.cos(to) * r}Z`;
  return (
    <>
      <Header tag="STEP 1" title="Potong serong" at={9.7} out={CUE.out1} color={C.roseDeep} />
      <Header tag="STEP 2" title="Rendam" at={12.6} out={CUE.out2} color={BIRU} />
      <Header tag="STEP 3: TUNGGU" title="30–45 minit" at={16.6} out={CUE.keluar - 0.2} color={C.roseDeep} />
      <Header tag="STEP 3" title="Masuk vas semula" at={CUE.keluar + 0.1} out={CUE.out3} color={C.sageDeep} />
      <Svg>
        <Chip x={540} y={694} p={sp(frame, 14.7, 11, 140) * (1 - ramp(frame, CUE.out2, CUE.out2 + 0.2))} text="Seluruh kepala bunga" w={470} bg={BIRU} />
        {jam > 0 ? <g transform={`translate(540 606) scale(${jam * 0.92})`}>
          <circle r={154} fill={C.paper} stroke={C.ink} strokeWidth={10} />
          <path d={arc(Math.PI, Math.PI * 1.5, R)} fill={C.sageSoft} stroke={C.sage} strokeWidth={4} strokeDasharray="9 8" />
          {m > 0.3 ? <path d={arc(0, a, R)} fill={C.blush} opacity={0.85} /> : null}
          {m > 30 ? <path d={arc(Math.PI, a, R)} fill={C.rose} /> : null}
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -138V-122" stroke={C.ink} strokeWidth={i % 3 ? 5 : 11} strokeLinecap="round" />)}
          <path transform={`rotate(${m * 6})`} d="M0 14V-112" stroke={C.ink} strokeWidth={12} strokeLinecap="round" /><circle r={14} fill={C.ink} />
          <g transform="translate(282 0)"><text textAnchor="middle" y={22} fontFamily={DISPLAY} fontWeight={900} fontSize={118} letterSpacing={-4} fill={m >= 30 ? C.roseDeep : C.ink}>{Math.round(m)}</text><text textAnchor="middle" y={72} fontFamily={BODY} fontWeight={800} fontSize={42} fill={C.ink}>minit</text></g>
          <g transform="translate(-282 0)" opacity={Math.min(1, jam)}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 56} ${Math.sin(t * 5 + i) * 12 + (i === 1 ? -22 : 8)}) scale(${i === 1 ? 0.62 : 0.44})`}><Drop /></g>)}</g>
        </g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:22.9–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.siap)) return null;
  const b = sp(frame, CUE.siap + 0.75, 11, 130), n = sp(frame, CUE.nota, 12, 140) * (1 - ramp(frame, CUE.notaOut, CUE.notaOut + 0.2));
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(206 984) scale(${b})`}><circle r={124} fill={C.paper} stroke={C.ink} strokeWidth={7} /><clipPath id="sblm"><circle r={118} /></clipPath><g clipPath="url(#sblm)"><g transform="translate(34 6) scale(.56)"><Tangkai b={0.9} foot={300} w={1} leaf={400} /><g transform="rotate(52)"><Kepala w={1} /></g></g></g><g transform="translate(0 122)"><rect x={-104} y={-32} width={208} height={64} rx={32} fill={C.ink} /><text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={35} fill="#fff">Sebelum</text></g></g>
        <Chip x={852} y={1062} p={sp(frame, CUE.siap + 1.0, 11, 140)} text="Selepas" w={226} bg={C.sageDeep} />
        <Chip x={540} y={1300} p={n} text="Terlalu tua? Mungkin tak pulih" w={654} bg={C.ink} />
      </Svg>
      <div style={{position: 'absolute', top: 226, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Kembang semula!" at={23.05} out={40} style={{...big, fontSize: 108, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
