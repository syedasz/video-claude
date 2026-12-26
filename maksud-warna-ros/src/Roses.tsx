import React from 'react';
import {C} from './theme';
import {lerp} from './anim';

export type Warna = 'merah' | 'pink' | 'putih' | 'kuning';
type Pal = {a: [string, string, string]; b: [string, string, string]; line: string; core: string; swirl: string; tag: string};
/** Tambah warna ros baharu di sini */
export const WARNA: Record<Warna, Pal> = {
  merah: {a: ['#6E1020', '#B92438', '#DE5162'], b: ['#5C0C1A', '#A41C30', '#CF4053'], line: '#F0909B', core: '#7E1526', swirl: '#E57683', tag: '#A41C30'},
  pink: {a: ['#C4577A', '#EE8FAC', '#FBC3D2'], b: ['#B24A6C', '#E47C9C', '#F6B0C3'], line: '#FFE3EA', core: '#C75F80', swirl: '#FFD3DE', tag: '#C04E74'},
  putih: {a: ['#CFC5AE', '#F6F0E2', '#FFFFFF'], b: ['#C2B79E', '#EFE7D5', '#FFFEFA'], line: '#AFA288', core: '#DDD2B9', swirl: '#A0926F', tag: '#4C6853'},
  kuning: {a: ['#C98712', '#F5C233', '#FFE27A'], b: ['#B97508', '#EBB01F', '#FBD65E'], line: '#FFF1B8', core: '#C98412', swirl: '#FFE79A', tag: '#8A5A08'},
};
export const NAMA = Object.keys(WARNA) as Warna[];

const petal = (l: number, w: number) => `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
const RINGS = [[6, 100, 62], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const;
export const RoseDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {NAMA.flatMap((n) => (['a', 'b'] as const).map((k) => (
      <linearGradient key={n + k} id={`${n}-${k}`} x1="0" y1="1" x2="0" y2="0">{WARNA[n][k].map((c, i) => <stop key={i} offset={[0.1, 0.55, 1][i]} stopColor={c} />)}</linearGradient>
    )))}
  </defs></svg>
);
/** Ros jejari 100. open: 0 = kuncup, 1 = kembang penuh */
export const Ros: React.FC<{c: Warna; open?: number}> = ({c, open = 1}) => {
  const P = WARNA[c];
  return (
    <g>
      <circle cx={4} cy={9} r={96 * lerp(0.56, 1, Math.max(0, Math.min(1, open * 1.7 - 0.68)))} fill={C.ink} opacity={0.14} />
      {RINGS.map(([n, l, w], k) => Array.from({length: n}, (_, i) => {
        const o = Math.max(0, Math.min(1.06, open * 1.7 - (4 - k) * 0.17)), s = lerp(k < 2 ? 0.58 : 0.74, 1, o);
        return <path key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 37 + (1 - o) * 30}) scale(${s})`} d={petal(l, w)} fill={`url(#${c}-${k % 2 ? 'b' : 'a'})`} stroke={P.line} strokeOpacity={0.55} strokeWidth={1.5} />;
      }))}
      <circle r={17} fill={P.core} /><path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke={P.swirl} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
};

const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** Tangkai berdaun: kepala ros di (0,0), hujung tangkai di (0,len) */
export const Tangkai: React.FC<{len: number; w?: number; leaf?: number; p?: number}> = ({len, w = 15, leaf = 2, p = 1}) => (
  <g>
    <path d={`M0 0Q${w * 0.8} ${len * 0.5} 0 ${len}`} fill="none" stroke={C.sageDeep} strokeWidth={w} strokeLinecap="round" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${w * 0.35} ${len * (d < 0 ? 0.56 : 0.72)}) rotate(${d * 62}) scale(${leaf * p})`}><path d={LEAF} fill={d < 0 ? C.sage : C.sageDeep} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>)}
  </g>
);
export const Reben: React.FC<{s: number; color: string}> = ({s, color}) => s <= 0.01 ? null : (
  <g transform={`scale(${s})`} stroke={C.ink} strokeOpacity={0.35} strokeWidth={3} strokeLinejoin="round" fill={color}>
    <path d="M-7 4L-46 112L-22 100L-6 120L8 8Z M7 4L46 112L22 100L6 120L-8 8Z" />
    <path d="M0 4C-34 -46 -104 -44 -98 -2C-92 36 -36 30 0 4Z M0 4C34 -46 104 -44 98 -2C92 36 36 30 0 4Z" /><rect x={-17} y={-15} width={34} height={36} rx={11} />
  </g>
);
