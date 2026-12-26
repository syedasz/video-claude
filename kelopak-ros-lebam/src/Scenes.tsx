import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {ANGLES, Farm, Fingers, Guard, LEAF, Ros, RosDefs, Shield, Shop} from './Ros';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C', lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const ON = [{go: 0}, {go: 0}, {go: 0}];
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string; fg?: string}> = ({x, y, p, text, w, bg = C.ink, fg = '#fff'}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-42} width={w} height={84} rx={42} fill={bg} stroke={bg === C.paper ? C.ink : C.paper} strokeWidth={bg === C.paper ? 4 : 5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={41} letterSpacing={-1} fill={fg}>{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Leaves: React.FC<{p: number; r: number}> = ({p, r}) => <g>{[40, -44, 130, -128, 88, -90].map((a, i) => <g key={a} transform={`rotate(${a}) translate(0 ${-r * p})`}><g transform={`scale(${2.2 * p})`}><path d={LEAF} fill={`url(#${i % 2 ? 'leafA' : 'leafB'})`} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g></g>)}</g>;

/* ───────────── 1. Hook 00:00–00:05.2: LEBAM bertukar jadi PELINDUNG ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.35)) return <RosDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.32), zoom = ramp(frame, CUE.zoom, CUE.zoom + 1.1), b = sp(frame, CUE.bruise, 11, 140) * (1 - ramp(frame, CUE.tukar - 0.2, CUE.tukar)), sh = sp(frame, CUE.shield, 9, 140), sw = ramp(frame, CUE.tukar - 0.1, CUE.tukar + 0.15);
  const s = lerp(1.98, 2.36, zoom) * sp(frame, -0.7, 13, 100) * (1 - q * 0.35);
  return (
    <>
      <RosDefs />
      <Svg style={{opacity: 1 - q}}>
        {sh > 0 ? <g transform={`translate(540 966) rotate(${t * 12}) scale(${sh})`} opacity={0.8}>{Array.from({length: 20}, (_, i) => <path key={i} transform={`rotate(${i * 18})`} d={`M0 -366V${i % 2 ? -392 : -412}`} stroke={i % 2 ? C.kraft : C.sageDeep} strokeWidth={10} strokeLinecap="round" />)}</g> : null}
        <g transform={`translate(540 966) scale(${s}) rotate(${Math.sin(t * 1.2) * 2.5})`}><Ros guards={ON} glow={b} /></g>
        {/* Tanda soal pada bahagian lebam */}
        {b > 0 ? ANGLES.map((a, i) => { const r = ((a + Math.sin(t * 1.2) * 2.5) * Math.PI) / 180, p = sp(frame, CUE.bruise + i * 0.12, 9, 160) * Math.min(1, b), R = 352; return <g key={a} transform={`translate(${540 + Math.sin(r) * R} ${966 - Math.cos(r) * R}) scale(${p}) rotate(${Math.sin(t * 5 + i) * 7})`}><circle r={46} fill={RED} stroke="#fff" strokeWidth={7} /><text y={23} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={66} fill="#fff">?</text></g>; }) : null}
        <g transform={`translate(812 1186) scale(${sh * 1.28}) rotate(${(1 - sh) * -30 + Math.sin(t * 3) * 2})`}><Shield /></g>
      </Svg>
      <div style={{position: 'absolute', top: 190, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="KELOPAK LUAR ROS" at={-0.55} out={out} gap={0.07} style={{...big, fontSize: 90, color: C.ink}} />
        <div style={{position: 'relative', height: 200, marginTop: 6}}>
          <div style={{...big, position: 'absolute', left: 0, right: 0, fontSize: 190, color: '#7A4A5E', opacity: 1 - sw, filter: `blur(${sw * 8}px)`}}>
            {'LEBAM?'.split('').map((ch, i) => { const p = sp(frame, -0.45 + i * 0.04, 11, 170); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 90}px) rotate(${b * Math.sin(t * 9 + i) * 3}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
          </div>
          {sw > 0 ? <div style={{...big, position: 'absolute', left: 0, right: 0, top: 24, fontSize: 144, color: C.sageDeep}}>
            {'PELINDUNG'.split('').map((ch, i) => { const p = sp(frame, CUE.tukar + 0.05 + i * 0.03, 10, 180), o = ramp(frame, out + i * 0.012, out + 0.2 + i * 0.012); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 60 - o * 50}px) scale(${0.5 + 0.5 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
          </div> : null}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Pelindung 00:05.2–00:10.5: dari ladang ke kedai ───────────── */
const P = [[250, 700], [780, 640], [290, 1120], [800, 1080]] as const;
const bez = (u: number): [number, number] => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u ** 3 * P[3][k]) as [number, number]; };
const HITS: [number, number, number][] = [[7.05, 90, -84], [7.75, -96, 76], [8.4, 104, 70]];
export const Lindung: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.ladang - 0.15) || frame > f(10.6)) return null;
  const out = ramp(frame, CUE.lindungOut, CUE.lindungOut + 0.3), inn = sp(frame, CUE.ladang - 0.1, 14, 100), draw = ramp(frame, CUE.ladang + 0.15, CUE.gerak + 0.2), go = ramp(frame, CUE.gerak, 9.75), [x, y] = bez(lerp(0.2, 0.8, go));
  const shop = sp(frame, CUE.kedai, 9, 140), farm = sp(frame, CUE.ladang, 11, 130), jolt = HITS.reduce((n, [h]) => n + (t > h ? Math.sin((t - h) * 40) * 9 * Math.exp(-(t - h) * 9) : 0), 0);
  return (
    <>
      <Header tag="TUGAS SEBENAR DIA" title="Lindungi bunga" at={5.3} out={CUE.lindungOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(540 894) scale(${0.86 + 0.14 * inn}) translate(-540 -894)`} opacity={Math.min(1, inn * 1.6)}><rect x={60} y={458} width={960} height={896} rx={44} fill={C.ink} opacity={0.07} /><rect x={60} y={446} width={960} height={896} rx={44} fill={C.paper} /></g>
        <mask id="jalan" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}><path d={`M${P[0]}C${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke="#fff" strokeWidth={60} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - draw} /></mask>
        <path d={`M${P[0]}C${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke={C.kraftDeep} strokeWidth={13} strokeDasharray="4 30" strokeLinecap="round" mask="url(#jalan)" />
        <g transform={`translate(250 620) scale(${farm * 0.98})`}><Farm /></g><Chip x={250} y={778} p={farm} text="LADANG" w={236} bg={C.sageDeep} />
        <g transform={`translate(816 1082) scale(${lerp(0.9, 1, Math.min(1, shop)) * inn * (1 + 0.08 * Math.sin(Math.min(1, shop) * Math.PI))})`} opacity={0.45 + 0.55 * Math.min(1, shop)}><Shop /></g><Chip x={816} y={1252} p={inn * (0.9 + 0.1 * shop)} text="KEDAI" w={206} bg={C.roseDeep} />
        {/* Hentakan sepanjang jalan ditahan oleh kelopak luar */}
        {HITS.map(([h, dx, dy], i) => { const u = (t - h) / 0.45; return u > 0 && u < 1 ? <g key={h} transform={`translate(${x + dx * (1 + u * 0.35)} ${y + dy * (1 + u * 0.35)}) scale(${0.7 + u * 0.7}) rotate(${i * 25})`} opacity={1 - u}><path d="M0 -46L12 -14L44 -20L20 4L36 36L2 18L-28 40L-18 6L-46 -12L-12 -14Z" fill="#F4C56B" stroke="#C98F2E" strokeWidth={5} strokeLinejoin="round" /></g> : null; })}
        <g transform={`translate(${x + jolt} ${y + jolt * 0.5}) scale(${0.84 * sp(frame, CUE.ladang + 0.35, 11, 130)}) rotate(${go * 340 + jolt})`}><Ros guards={ON} /></g>
        {(() => { const p = sp(frame, CUE.jaga, 10, 140), k = 1 + 0.04 * Math.sin(t * 5); return p > 0 ? <g transform={`translate(${x + jolt} ${y + jolt * 0.5}) scale(${p * k})`}><circle r={154} fill="none" stroke={C.sageDeep} strokeWidth={8} strokeDasharray="26 14" strokeLinecap="round" transform={`rotate(${t * 40})`} /><g transform="translate(112 -108) scale(.42)"><Shield /></g></g> : null; })()}
        <Chip x={330} y={1262} p={sp(frame, CUE.jaga + 0.3, 11, 140)} text="Bunga dalam selamat" w={478} bg={C.ink} />
      </Svg>
    </>
  );
};

/* ───────────── 3–4. Tanggalkan, tetapi jangan terlebih (00:10.5–00:23.6) ───────────── */
export const Langkah: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.ros) || frame > f(23.7)) return null;
  const inn = sp(frame, CUE.ros, 13, 100), out = ramp(frame, CUE.out2, CUE.out2 + 0.3), up = soft(frame, CUE.out1);
  const Y = lerp(880, 772, up), S = lerp(2.3, 2.15, up) * (0.8 + 0.2 * inn), lab = (a: number, b: number) => sp(frame, a, 12, 150) * (1 - ramp(frame, b, b + 0.2));
  const push = ramp(frame, CUE.tolak, CUE.lepas[0]) * 1.1;
  const g = CUE.lepas.map((l, i) => ({go: ramp(frame, l, l + 1.0, (u) => 1 - (1 - u) ** 1.6), push: i ? ramp(frame, l - 0.45, l) : push}));
  const strip = ramp(frame, CUE.lebih, CUE.kecil, lin) * (1 - soft(frame, CUE.balik)), shrink = lerp(1, 0.84, strip);
  // Jari bergerak dari satu kelopak ke kelopak seterusnya
  const idx = t < CUE.lepas[0] + 0.15 ? 0 : t < CUE.lepas[1] + 0.15 ? 1 : 2, prev = Math.max(0, idx - 1), mv = idx ? soft(frame, CUE.lepas[idx - 1] + 0.15) : 1;
  const spot = (i: number, k: number) => { const d = i === 1 ? -1 : 1, r = ((ANGLES[i] + d * k * 24) * Math.PI) / 180; return [540 + Math.sin(r) * 108 * S, Y - Math.cos(r) * 108 * S] as const; };
  const A = spot(prev, 1.1), B = spot(idx, g[idx].push), hx = lerp(A[0], B[0], mv), hy = lerp(A[1], B[1], mv), hand = soft(frame, CUE.pegang - 0.55), bye = ramp(frame, CUE.lepas[2] + 0.25, CUE.lepas[2] + 0.7);
  const stop = sp(frame, CUE.stop, 8, 180), ghost = lab(CUE.lebih + 0.1, CUE.balik + 0.2), first = spot(0, 0);
  return (
    <>
      <Header tag="STEP 1" title="Tolak perlahan" at={10.6} out={CUE.out1} color={C.roseDeep} />
      <Header tag="STEP 2" title="Buang 2–3 sahaja" at={17.95} out={CUE.out2} color={C.roseDeep} />
      <Svg style={{opacity: (1 - out) * Math.min(1, inn * 2)}}>
        {ghost > 0 ? <circle cx={540} cy={Y} r={104 * S} fill="none" stroke={RED} strokeWidth={7} strokeDasharray="18 16" strokeLinecap="round" opacity={ghost} transform={`rotate(${t * 14} 540 ${Y})`} /> : null}
        <g transform={`translate(540 ${Y}) scale(${S * shrink}) rotate(${Math.sin(t * 1.3) * 1.2})`}><Ros guards={g} strip={strip} glow={ramp(frame, 10.9, 11.3) * (1 - ramp(frame, 12.7, 13))} /></g>
        {/* Titik pegangan di pangkal kelopak */}
        {(() => { const p = lab(CUE.pegang, CUE.tolak - 0.05); return p > 0 ? <><circle cx={first[0]} cy={first[1]} r={52 + Math.sin(t * 7) * 5} fill="none" stroke={C.ink} strokeWidth={7} strokeDasharray="14 11" opacity={p} /><Chip x={540} y={1290} p={p} text="Pegang di bahagian bawah" w={566} bg={C.ink} /></> : null; })()}
        {/* Anak panah arah tolak */}
        {(() => { const p = lab(CUE.tolak, CUE.lepas[0] + 0.1), r = 172 * S, a0 = ((ANGLES[0] - 6) * Math.PI) / 180, a1 = ((ANGLES[0] + 40) * Math.PI) / 180, ex = 540 + Math.sin(a1) * r, ey = Y - Math.cos(a1) * r; return p > 0 ? <g opacity={Math.min(1, p)}><path d={`M${540 + Math.sin(a0) * r} ${Y - Math.cos(a0) * r}A${r} ${r} 0 0 1 ${ex} ${ey}`} fill="none" stroke={C.roseDeep} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ramp(frame, CUE.tolak, CUE.tolak + 0.6)} />{frame > f(CUE.tolak + 0.5) ? <path transform={`translate(${ex} ${ey}) rotate(${ANGLES[0] + 40})`} d="M-14 -34L12 2L-26 26" fill="none" stroke={C.roseDeep} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /> : null}</g> : null; })()}
        {hand > 0 && bye < 1 ? <g opacity={Math.min(1, hand * 1.5) * (1 - bye)} transform={`translate(${hx + (1 - hand) * 260 + bye * 220} ${hy + (1 - hand) * 260 + bye * 160}) rotate(${idx === 1 ? lerp(-50, 55, mv) : idx === 2 ? lerp(55, -65, mv) : -50}) scale(.8)`}><Fingers pinch={sp(frame, CUE.pegang, 13, 140)} /></g> : null}
        <Chip x={540} y={1290} p={lab(CUE.tolak + 0.1, CUE.lepas[0])} text="Ke tepi, perlahan" w={392} bg={C.roseDeep} />
        {CUE.lepas.map((l, i) => <Chip key={l} x={540} y={1290} p={lab(l + 0.05, i < 2 ? CUE.lepas[i + 1] - 0.15 : CUE.out1)} text={['Satu', 'Dua', 'Tiga, siap!'][i]} w={[190, 180, 290][i]} bg={i < 2 ? C.roseDeep : C.sageDeep} />)}
        {/* Kaunter: tiga kelopak rosak, kemudian BERHENTI */}
        {CUE.kira.map((k, i) => { const p = lab(k, CUE.out2); return p > 0 ? <g key={k} transform={`translate(${212 + i * 190} 1226) scale(${p})`}><g transform="translate(0 42) scale(.78)"><Guard /></g><circle cx={0} cy={56} r={40} fill={C.ink} stroke={C.paper} strokeWidth={6} /><text y={74} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={52} fill="#fff">{i + 1}</text></g> : null; })}
        {stop > 0 ? <g transform={`translate(838 1206) scale(${stop * (1 - ramp(frame, CUE.out2, CUE.out2 + 0.2)) * (1 + (t > CUE.lebih && t < CUE.balik ? 0.05 * Math.sin(t * 11) : 0))})`}><path d="M-48 -116H48L116 -48V48L48 116H-48L-116 48V-48Z" fill={RED} stroke="#fff" strokeWidth={10} strokeLinejoin="round" /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={-1} fill="#fff">BERHENTI</text></g> : null}
        <Mark x={824} y={606} p={lab(CUE.kecil, CUE.balik)} r={62} /><Chip x={824} y={722} p={lab(CUE.kecil + 0.1, CUE.balik)} text="Jadi kecil!" w={270} bg={RED} />
        <Mark x={824} y={606} p={lab(CUE.balik + 0.15, CUE.out2)} ok r={62} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:23.6–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.05, 11, 90), leaf = sp(frame, CUE.siap + 0.3, 11, 100), b = sp(frame, CUE.banding, 11, 130), pulse = 1 + 0.018 * Math.sin(t * 3);
  return (
    <>
      <Svg>
        <g transform={`translate(560 800) rotate(${Math.sin(t * 0.9) * 2})`}><Leaves p={leaf} r={232} /></g>
        <Sparkles />
        <g transform={`translate(560 800) scale(${2.75 * p * pulse}) rotate(${(1 - p) * -70 + Math.sin(t * 1.1) * 2})`}><Ros /></g>
        {/* Banding: sebelum */}
        <g transform={`translate(226 1050) scale(${b})`}><circle r={146} fill={C.paper} stroke={C.ink} strokeWidth={7} /><g transform="scale(.86) rotate(8)"><Ros guards={ON} /></g><g transform="translate(0 146)"><rect x={-112} y={-34} width={224} height={68} rx={34} fill={C.ink} /><text y={13} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={36} fill="#fff">Sebelum</text></g></g>
        <g transform={`translate(812 1130) scale(${sp(frame, CUE.banding + 0.25, 11, 140)})`}><rect x={-124} y={-40} width={248} height={80} rx={40} fill={C.sageDeep} stroke={C.paper} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={41} fill="#fff">Selepas</text></g>
      </Svg>
      <div style={{position: 'absolute', top: 214, left: 30, right: 30, textAlign: 'center'}}>
        <Rise text="Cantik semula!" at={23.8} out={40} style={{...big, fontSize: 126, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
