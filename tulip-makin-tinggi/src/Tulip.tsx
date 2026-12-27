import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';

export type Warna = 'pink' | 'kuning' | 'merah' | 'ungu';
/** Warna tulip: gelap (pangkal), tengah, terang (hujung), garis, label */
export const WARNA: Record<Warna, [string, string, string, string, string]> = {
  pink: ['#C9577C', '#EE8FAC', '#FCD0DB', '#A8446A', '#B4446A'],
  kuning: ['#DB9A1C', '#F6C63C', '#FFE994', '#B97B0C', '#8A5A08'],
  merah: ['#8E1A2C', '#C8324A', '#EC7484', '#741322', '#A41C30'],
  ungu: ['#6B4591', '#A07BC4', '#D9C3EC', '#573677', '#6B4591'],
};
export const TulipDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {(Object.keys(WARNA) as Warna[]).map((w) => <linearGradient key={w} id={`t-${w}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0.02" stopColor={WARNA[w][0]} /><stop offset="0.5" stopColor={WARNA[w][1]} /><stop offset="1" stopColor={WARNA[w][2]} /></linearGradient>)}
    <linearGradient id="daunT" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#4C6853" /><stop offset="1" stopColor="#93AF97" /></linearGradient>
  </defs></svg>
);
/** Kepala tulip: pangkal di (0,0), tinggi 156, menghala ke atas */
export const Kepala: React.FC<{c: Warna}> = ({c}) => {
  const f = `url(#t-${c})`, s = WARNA[c][3];
  return (
    <g strokeLinejoin="round" stroke={s} strokeOpacity={0.55} strokeWidth={3}>
      <path d="M0 0C-66 -4 -80 -84 -50 -146C-20 -126 -2 -70 0 0Z" transform="translate(4 7)" fill={C.ink} stroke="none" opacity={0.12} />
      <path d="M-36 -20C-44 -92 -22 -142 0 -156C22 -142 44 -92 36 -20Z" fill={f} />
      <path d="M0 2C-68 0 -82 -84 -52 -146C-18 -124 6 -66 0 2Z" fill={f} /><path d="M0 2C68 0 82 -84 52 -146C18 -124 -6 -66 0 2Z" fill={f} />
      <path d="M0 6C-46 -2 -50 -78 0 -132C50 -78 46 -2 0 6Z" fill={f} />
      <path d="M0 -14V-104M-16 -26Q-24 -66 -9 -98M16 -26Q24 -66 9 -98" fill="none" strokeOpacity={0.28} strokeLinecap="round" />
    </g>
  );
};
/** Daun panjang; pangkal di (0,0) */
export const Daun: React.FC<{len: number; w?: number; bend?: number}> = ({len, w = 40, bend = 30}) => (
  <g><path d={`M0 0C${-w} ${-len * 0.3} ${-w * 0.9 + bend * 0.4} ${-len * 0.75} ${bend} ${-len}C${w * 0.8 + bend * 0.3} ${-len * 0.62} ${w * 0.7} ${-len * 0.25} 0 0Z`} fill="url(#daunT)" stroke={C.sageDeep} strokeOpacity={0.6} strokeWidth={3} strokeLinejoin="round" /><path d={`M0 -8Q${-w * 0.06} ${-len * 0.5} ${bend * 0.86} ${-len * 0.88}`} fill="none" stroke="#EAF1E8" strokeOpacity={0.5} strokeWidth={3} /></g>
);

type Item = {c: Warna; mx: number; dx: number; h: number; r: number};
/** Belakang ke depan. mx = kedudukan di mulut vas, dx = kembang ke sisi, h = nisbah tinggi */
const ITEMS: Item[] = [
  {c: 'pink', mx: -14, dx: -34, h: 1.12, r: 0.8}, {c: 'merah', mx: 40, dx: 84, h: 1.03, r: 0.8}, {c: 'kuning', mx: -46, dx: -126, h: 0.96, r: 0.82},
  {c: 'pink', mx: 66, dx: 176, h: 0.78, r: 0.84}, {c: 'merah', mx: -70, dx: -202, h: 0.7, r: 0.84}, {c: 'pink', mx: 8, dx: 22, h: 0.72, r: 0.92},
];
export type TulipState = {h: number; lean?: number; flop?: number; rot?: number; H: number; level?: number; gather?: number};
const kaca = (H: number, g: number) => { const b = lerp(132, 112, g), k = H / 372; return `M-100 0C-92 ${64 * k} ${-b} ${112 * k} ${-b} ${220 * k}C${-b} ${326 * k} -122 ${H - 12} -96 ${H}H96C122 ${H - 12} ${b} ${326 * k} ${b} ${220 * k}C${b} ${112 * k} 92 ${64 * k} 100 0Z`; };
/**
 * Vas tulip; (0,0) = tapak vas. h = tinggi tangkai di atas mulut vas, H = tinggi vas.
 * lean = condong ke kanan (cahaya), flop 0..1 = terkulai ke sisi, rot = pusingan vas (radian), gather 0..1 = tangkai dirapatkan
 */
export const VasTulip: React.FC<TulipState & {uid: string}> = ({uid, h, lean = 0, flop = 0, rot = 0, H, level = 0.72, gather = 0}) => {
  const t = useCurrentFrame() / 30, co = Math.cos(rot), D = kaca(H, gather), y = H - level * H;
  const parts = ITEMS.map((it, i) => {
    const mx = it.mx * co, hh = h * it.h * (1 - 0.42 * flop * (0.6 + Math.abs(it.dx) / 260)), s = it.dx < 0 ? -1 : 1;
    const tx = mx + it.dx * co * (1 - 0.42 * gather) + s * co * flop * (62 + Math.abs(it.dx) * 0.2) + lean * co * h * 0.62 + Math.sin(t * 1.5 + i * 1.8) * 5, ty = -hh * (1 - 0.1 * Math.abs(lean * co));
    const cx = mx + (tx - mx) * 0.16, cy = ty * (0.72 + flop * 0.62);
    const ang = Math.atan2(tx - cx, cy - ty) * 57.3 + flop * s * 22 * co;
    return {it, i, mx, tx, ty, cx, cy, ang, z: it.mx * Math.sin(rot)};
  });
  const wv = (k: number) => Math.sin(t * 3 + k) * 4;
  return (
    <g transform={`translate(0 ${-H})`}>
      <ellipse cx={8} cy={H + 4} rx={150} ry={15} fill={C.ink} opacity={0.13} /><path d={D} fill={C.paper} opacity={0.72} />
      <clipPath id={`${uid}k`}><path d={D} /></clipPath>
      <g>
        {[[-60, -30, 0.92, -36], [58, 26, 0.8, 34], [6, 6, 0.66, 18]].map(([m, a, l, b], i) => <g key={i} transform={`translate(${m * co} 24) rotate(${(a * (1 - 0.35 * gather) + flop * Math.sign(a) * 26) * co + lean * co * 22 + Math.sin(t * 1.3 + i) * 1.4})`}><Daun len={Math.max(110, h * l)} bend={b * co} /></g>)}
        {parts.map((p) => <g key={p.i} fill="none" strokeLinecap="round"><path d={`M${-p.mx * 0.7} ${H - 26}Q${p.mx * 0.3} ${H * 0.4} ${p.mx} 0Q${p.cx} ${p.cy} ${p.tx} ${p.ty}`} stroke={C.sageDeep} strokeWidth={17} /><path d={`M${-p.mx * 0.7} ${H - 26}Q${p.mx * 0.3} ${H * 0.4} ${p.mx} 0Q${p.cx} ${p.cy} ${p.tx} ${p.ty}`} stroke="#8DAA8C" strokeWidth={11} /></g>)}
      </g>
      <g clipPath={`url(#${uid}k)`}>
        <path d={`M-150 ${y + wv(0)}Q-75 ${y + wv(1) - 5} 0 ${y + wv(2)}T150 ${y + wv(3)}V${H + 20}H-150Z`} fill="#A9D3D6" opacity={0.5} /><path d={`M-150 ${y + wv(0)}Q-75 ${y + wv(1) - 5} 0 ${y + wv(2)}T150 ${y + wv(3)}`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 0.5 + i * 0.21) % 1; return <circle key={i} cx={-70 + i * 34} cy={lerp(H - 14, y + 14, u)} r={(3 + (i % 3) * 2) * Math.sin(u * Math.PI)} fill="#fff" opacity={0.75} />; })}
      </g>
      <path d={D} fill="none" stroke={C.sage} strokeWidth={6} strokeLinejoin="round" /><ellipse rx={100} ry={13} fill="none" stroke={C.sage} strokeWidth={6} />
      <path d={`M-94 ${H * 0.44}Q-104 ${H * 0.62} -96 ${H * 0.8}`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.9} />
      {[...parts].sort((a, b) => a.z - b.z || a.i - b.i).map((p) => <g key={p.i} transform={`translate(${p.tx} ${p.ty + 4}) rotate(${p.ang}) scale(${p.it.r})`}><Kepala c={p.it.c} /></g>)}
    </g>
  );
};
/** Setangkai tulip berdaun; (0,0) = hujung tangkai */
export const Setangkai: React.FC<{c: Warna; h: number; s?: number; w?: number}> = ({c, h, s = 1, w = 20}) => (
  <g>
    <path d={`M0 0Q${w * 0.5} ${-h * 0.5} 0 ${-h}`} fill="none" stroke={C.sageDeep} strokeWidth={w} /><path d={`M0 0Q${w * 0.5} ${-h * 0.5} 0 ${-h}`} fill="none" stroke="#8DAA8C" strokeWidth={w - 7} />
    <g transform={`translate(${w * 0.2} ${-h * 0.16}) rotate(-22)`}><Daun len={h * 0.66} w={h * 0.085} bend={-h * 0.08} /></g><g transform={`translate(${w * 0.25} ${-h * 0.1}) rotate(20)`}><Daun len={h * 0.56} w={h * 0.08} bend={h * 0.08} /></g>
    <g transform={`translate(0 ${-h + 4}) scale(${s})`}><Kepala c={c} /></g>
  </g>
);
/** Tingkap dengan cahaya ke kiri; (0,0) = tengah tingkap */
export const Tingkap: React.FC<{p: number; glow: number}> = ({p, glow}) => p <= 0.01 ? null : (
  <g transform={`scale(${p})`} strokeLinejoin="round">
    <path d="M-104 -150L-640 40V560L-104 170Z" fill="#F9DF9A" opacity={0.42 * glow} />
    <rect x={-116} y={-166} width={232} height={340} rx={18} fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} /><rect x={-94} y={-144} width={188} height={296} rx={6} fill="#D5ECF1" />
    <clipPath id="tkp"><rect x={-94} y={-144} width={188} height={296} rx={6} /></clipPath><g clipPath="url(#tkp)"><circle cx={26} cy={-62} r={62} fill="#FBE3A2" opacity={0.7} /><circle cx={26} cy={-62} r={40} fill="#F4C56B" /><path d="M-94 100Q-40 60 10 96T94 84V160H-94Z" fill="#A9C4A6" /></g>
    <path d="M0 -144V152M-94 6H94" stroke={C.kraft} strokeWidth={13} /><rect x={-134} y={166} width={268} height={26} rx={10} fill={C.kraftSoft} stroke={C.kraftDeep} strokeWidth={5} />
  </g>
);
/** Pembaris menegak; 0 di bawah, penanda pada y negatif */
export const Pembaris: React.FC<{tinggi: number; tanda: number}> = ({tinggi, tanda}) => (
  <g><rect x={-34} y={-tinggi} width={68} height={tinggi} rx={12} fill="#F6D98C" stroke="#C98F2E" strokeWidth={5} />
    {Array.from({length: Math.floor(tinggi / 26) - 1}, (_, i) => <path key={i} d={`M-31 ${-(i + 1) * 26}H${i % 4 === 3 ? 4 : -12}`} stroke="#8A5A08" strokeWidth={5} strokeLinecap="round" />)}
    <path d={`M-46 ${-tanda}L-92 ${-tanda - 26}V${-tanda + 26}Z`} fill={C.roseDeep} stroke={C.paper} strokeWidth={5} strokeLinejoin="round" /><path d={`M-46 ${-tanda}H34`} stroke={C.roseDeep} strokeWidth={7} /></g>
);
