import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {FPS} from './timeline';
import {Kind, KINDS} from './flowers';
import {lerp, ramp} from './anim';

export const TANGAN = 'Caveat, cursive';
let ctx: CanvasRenderingContext2D | null = null;
export const lebar = (text: string, size: number) => {
  ctx = ctx ?? document.createElement('canvas').getContext('2d');
  ctx!.font = `700 ${size}px Caveat`;
  return ctx!.measureText(text).width;
};
/** Pen; mata pen di (0,0) */
export const Pen: React.FC = () => (
  <g transform="rotate(34)" strokeLinejoin="round"><path d="M0 0L-15 -44H15Z" fill="#E9D3A8" stroke={C.ink} strokeWidth={4} /><path d="M0 0L-5 -15H5Z" fill={C.ink} /><rect x={-19} y={-232} width={38} height={190} rx={8} fill={C.rose} stroke={C.ink} strokeWidth={4} /><path d="M-6 -224V-52" stroke="#fff" strokeOpacity={0.5} strokeWidth={7} strokeLinecap="round" /><rect x={-19} y={-262} width={38} height={36} rx={8} fill={C.kraft} stroke={C.ink} strokeWidth={4} /><rect x={-17} y={-296} width={34} height={36} rx={12} fill={C.blush} stroke={C.ink} strokeWidth={4} /></g>
);
export type Baris = {text: string; y: number; size: number; a: number; b: number; color?: string};
export const KAD = {w: 860, h: 500};
/** Kertas kad 860x500 berpusat di (0,0). baris ditulis tangan dari a hingga b (saat) */
export const Kad: React.FC<{baris: Baris[]; aksen: string; pen?: boolean; penOut?: number; children?: React.ReactNode}> = ({baris, aksen, pen, penOut = 999, children}) => {
  const frame = useCurrentFrame(), t = frame / FPS, {w, h} = KAD;
  const siap = baris.map((l) => ({...l, size: l.size * Math.min(1, 700 / lebar(l.text, l.size))})).map((l) => ({...l, wd: lebar(l.text, l.size), p: l.b <= l.a ? 1 : ramp(frame, l.a, l.b, (u) => u)}));
  // Pen: mengikut hujung tulisan; bergerak ke permulaan baris seterusnya di antara baris
  let px = 330, py = 250, menulis = false;
  for (let i = 0; i < siap.length; i++) {
    const l = siap[i], x0 = -l.wd / 2;
    if (t < l.a) { const dari = i ? {x: siap[i - 1].wd / 2, y: siap[i - 1].y} : {x: 420, y: 330}, k = ramp(frame, l.a - 0.35, l.a); px = lerp(dari.x, x0, k); py = lerp(dari.y, l.y, k) - Math.sin(k * Math.PI) * 30; break; }
    px = x0 + l.wd * l.p; py = l.y; if (l.p < 1) { menulis = true; break; }
  }
  const rehat = ramp(frame, siap.length ? siap[siap.length - 1].b + 0.05 : 0, (siap.length ? siap[siap.length - 1].b : 0) + 0.32);
  return (
    <g>
      <rect x={-w / 2 + 8} y={-h / 2 + 18} width={w} height={h} rx={26} fill={C.ink} opacity={0.13} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={C.paper} stroke={C.kraft} strokeWidth={3} />
      <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={16} fill="none" stroke={aksen} strokeWidth={5} /><rect x={-w / 2 + 31} y={-h / 2 + 31} width={w - 62} height={h - 62} rx={10} fill="none" stroke={aksen} strokeOpacity={0.4} strokeWidth={2.5} />
      {children}
      {siap.map((l, i) => l.p > 0 ? <g key={i}>
        <clipPath id={`br${i}-${Math.round(l.a * 100)}`}><rect x={-l.wd / 2 - 12} y={l.y - l.size} width={(l.wd + 24) * l.p + 4} height={l.size * 1.5} /></clipPath>
        <text clipPath={`url(#br${i}-${Math.round(l.a * 100)})`} x={-l.wd / 2} y={l.y} fontFamily={TANGAN} fontWeight={700} fontSize={l.size} fill={l.color ?? C.ink}>{l.text}</text>
      </g> : null)}
      {pen ? <g opacity={1 - ramp(frame, penOut, penOut + 0.2)} transform={`translate(${lerp(px, 392, rehat)} ${lerp(py - 6, 330, rehat) + (menulis ? Math.sin(t * 34) * 9 : 0)}) rotate(${menulis ? Math.sin(t * 27) * 3 : rehat * 14}) scale(.74)`}><Pen /></g> : null}
    </g>
  );
};
export const Kuntum: React.FC<{kind: Kind; x: number; y: number; r: number; rot?: number; p?: number}> = ({kind, x, y, r, rot = 0, p = 1}) => {
  const K = KINDS[kind], t = useCurrentFrame() / FPS;
  return p <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(t * 1.4 + x) * 3}) scale(${(r / 100) * p})`}><K /></g>;
};
const LEAF = 'M0 0C-46 -18 -54 -92 0 -124C54 -92 46 -18 0 0Z';
export const Helai: React.FC<{x: number; y: number; rot: number; s?: number; p?: number}> = ({x, y, rot, s = 1, p = 1}) => p <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * p})`}><path d={LEAF} fill={C.sage} stroke={C.sageDeep} strokeWidth={4} /><path d="M0 -4V-104" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={4} /></g>;
/** Belon; pangkal tali di (0,0) */
export const Belon: React.FC<{c: string; len: number; i: number}> = ({c, len, i}) => {
  const t = useCurrentFrame() / FPS, s = Math.sin(t * 1.3 + i) * 14;
  return <g><path d={`M0 0Q${s * 0.2 + 12} ${-len * 0.5} ${s} ${-len}`} fill="none" stroke={C.kraftDeep} strokeWidth={4} /><g transform={`translate(${s} ${-len}) rotate(${s * 0.4})`}><path d="M0 0L-11 13H11Z" fill={c} stroke={C.ink} strokeOpacity={0.35} strokeWidth={3} /><path d="M0 2C-62 -26 -76 -84 -62 -122C-46 -166 46 -166 62 -122C76 -84 62 -26 0 2Z" fill={c} stroke={C.ink} strokeOpacity={0.35} strokeWidth={3} /><path d="M-38 -118Q-34 -138 -16 -143" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={9} strokeLinecap="round" /></g></g>;
};
export const HATI = 'M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z';
/** Terapung naik di sekitar kad */
export const Apung: React.FC<{at: number; out: number; jenis: 'hati' | 'konfeti'; colors: string[]}> = ({at, out, jenis, colors}) => {
  const frame = useCurrentFrame(), t = frame / FPS, q = 1 - ramp(frame, out, out + 0.25);
  return t < at || q <= 0 ? null : <g>{Array.from({length: 18}, (_, i) => {
    const r = (k: string) => random(`${k}${i}-${at}`), u = ((t - at) * (0.28 + r('v') * 0.16) + r('d')) % 1, mula = Math.min(1, (t - at) * 2);
    const x = (i % 2 ? 60 + r('x') * 200 : 820 + r('x') * 200) + Math.sin(t * 2 + i) * 18, y = jenis === 'hati' ? 1300 - u * 820 : 460 + u * 840;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${jenis === 'hati' ? (r('r') - 0.5) * 40 : t * 160 + i * 40}) scale(${jenis === 'hati' ? 0.7 + r('s') * 0.8 : 1})`} opacity={Math.sin(u * Math.PI) * q * mula}>{jenis === 'hati' ? <path d={HATI} fill={colors[i % colors.length]} /> : <rect x={-9} y={-5} width={18} height={11} rx={3} fill={colors[i % colors.length]} />}</g>;
  })}</g>;
};
/** Kek dua tingkat; (0,0) = tengah tapak. nyala(i) 0..1 = api lilin */
export const Kek: React.FC<{nyala: (i: number) => number}> = ({nyala}) => {
  const t = useCurrentFrame() / FPS;
  const titis = (w: number, y: number, n: number) => { const s = w / n; let d = `M${-w / 2} ${y}`; for (let i = 0; i < n; i++) d += `V${y + 26 + ((i * 37) % 24)}a${s / 2} ${s / 2} 0 0 0 ${s} 0V${y}`; return d + `V${y - 14}Q${w / 2} ${y - 30} ${w / 2 - 18} ${y - 30}H${-w / 2 + 18}Q${-w / 2} ${y - 30} ${-w / 2} ${y - 14}Z`; };
  return (
    <g strokeLinejoin="round">
      <ellipse cy={6} rx={300} ry={24} fill={C.ink} opacity={0.12} /><path d="M-290 -14H290Q276 14 240 14H-240Q-276 14 -290 -14Z" fill={C.paper} stroke={C.kraftDeep} strokeWidth={5} />
      <rect x={-232} y={-174} width={464} height={160} rx={16} fill="#F8E6CF" stroke={C.kraftDeep} strokeWidth={5} /><path d={titis(464, -156, 10)} fill={C.rose} stroke={C.roseDeep} strokeWidth={4} />
      <rect x={-156} y={-318} width={312} height={132} rx={16} fill="#F8E6CF" stroke={C.kraftDeep} strokeWidth={5} /><path d={titis(312, -300, 7)} fill={C.blush} stroke={C.roseDeep} strokeWidth={4} />
      <text y={-40} textAnchor="middle" fontFamily={TANGAN} fontWeight={700} fontSize={64} fill={C.roseDeep}>Happy Birthday!</text>
      {[-86, 0, 86].map((x, i) => { const n = nyala(i); return <g key={x} transform={`translate(${x} -326)`}><rect x={-10} y={-84} width={20} height={88} rx={5} fill={[C.sageSoft, C.paper, '#F6D98C'][i]} stroke={C.ink} strokeOpacity={0.4} strokeWidth={3} /><path d="M-10 -60L10 -72M-10 -36L10 -48M-10 -12L10 -24" stroke={C.rose} strokeWidth={5} /><path d="M0 -84V-96" stroke={C.ink} strokeWidth={4} />{n > 0 ? <g transform={`translate(0 -94) scale(${n * (1 + Math.sin(t * 17 + i * 2) * 0.06)} ${n * (1 + Math.sin(t * 13 + i) * 0.1)})`}><circle cy={-22} r={48} fill="#F9D873" opacity={0.3} /><path d="M0 0C-24 -12 -18 -36 0 -62C18 -36 24 -12 0 0Z" fill="#F3A33B" /><path d="M0 -3C-11 -10 -9 -22 0 -36C9 -22 11 -10 0 -3Z" fill="#FFE9A6" /></g> : null}</g>; })}
    </g>
  );
};
