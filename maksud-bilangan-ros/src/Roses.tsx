import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';

const petal = (l: number, w: number) => `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
const RINGS = [[6, 100, 62], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const;
export const RoseDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="mA" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#6E1020" /><stop offset="0.55" stopColor="#B92438" /><stop offset="1" stopColor="#DE5162" /></linearGradient>
    <linearGradient id="mB" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#5C0C1A" /><stop offset="0.55" stopColor="#A41C30" /><stop offset="1" stopColor="#CF4053" /></linearGradient>
  </defs></svg>
);
/** Ros merah, jejari 100. open: 0 = kuncup, 1 = kembang penuh */
export const RedRose: React.FC<{open?: number}> = ({open = 1}) => (
  <g>
    <circle cx={4} cy={9} r={96 * lerp(0.62, 1, open)} fill={C.ink} opacity={0.14} />
    {RINGS.map(([n, l, w], k) => Array.from({length: n}, (_, i) => {
      const o = Math.max(0, Math.min(1.06, open * 1.7 - (4 - k) * 0.17)), s = lerp(k < 2 ? 0.58 : 0.74, 1, o);
      return <path key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 37 + (1 - o) * 30}) scale(${s})`} d={petal(l, w)} fill={`url(#${k % 2 ? 'mB' : 'mA'})`} stroke="#F0909B" strokeOpacity={0.45} strokeWidth={1.5} />;
    }))}
    <circle r={17} fill="#7E1526" /><path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke="#E57683" strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

export type Head = {x: number; y: number; r: number; p?: number; open?: number};
/** Susunan ikut bilangan. (0,0) = titik ikatan */
export const LAYOUT: Record<1 | 3 | 6 | 12, [number, number][]> = {
  1: [[0, -400]],
  3: [[0, -470], [-112, -350], [112, -350]],
  6: [[0, -505], [-150, -440], [150, -440], [0, -350], [-112, -290], [112, -290]],
  12: [[0, -555], [-136, -540], [136, -540], [-212, -424], [-72, -432], [72, -432], [212, -424], [-142, -312], [0, -318], [142, -312], [-72, -212], [72, -212]],
};
export const heads = (n: 1 | 3 | 6 | 12, r: number): Head[] => LAYOUT[n].map(([x, y]) => ({x, y, r}));

const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** g: 0 = tangkai berasingan dan lurus, 1 = berkumpul di titik ikatan. wrap 0..1 = kertas, bow 0..1 = reben */
export const Bunch: React.FC<{list: Head[]; g?: number; wrap?: number; bow?: number; seed?: string}> = ({list, g = 1, wrap = 0, bow = 0, seed = ''}) => {
  const t = useCurrentFrame() / 30, L = (a: number, b: number) => lerp(a, b, g);
  const w = Math.max(0, wrap);
  return (
    <g>
      {w > 0.01 ? <g transform={`scale(${0.4 + 0.6 * w} ${w})`}>
        <path d="M-40 20L-352 -470L-250 -640L-120 -600L0 -690L120 -600L250 -640L352 -470L40 20Z" fill={C.paper} stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-46 14L-318 -430L-236 -560L0 -610L236 -560L318 -430L46 14Z" fill={C.kraftSoft} />
      </g> : null}
      {list.map(({x, y, p = 1}, i) => p <= 0.01 ? null : (
        <g key={i} opacity={Math.min(1, p * 2)}>
          <path d={`M${x} ${y}Q${L(x, x * 0.22)} ${L(y + 115, y * 0.36)} ${L(x, 0)} ${L(y + 230, 0)}Q${L(x, -x * 0.08)} ${L(y + 330, 90)} ${L(x, -x * 0.26)} ${L(y + 430, 172)}`} fill="none" stroke={i % 2 ? C.sage : C.sageDeep} strokeWidth={13} strokeLinecap="round" />
          {[-1, 1].map((d) => <g key={d} transform={`translate(${L(x, x * 0.72)} ${L(y + (d < 0 ? 190 : 235), y * 0.72)}) rotate(${d * (62 - 14 * g) + (g ? x * 0.12 : 0)}) scale(${p * L(1.5, 1.35)})`}><path d={LEAF} fill={d < 0 ? C.sage : C.sageDeep} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>)}
        </g>))}
      {list.map(({x, y, r, p = 1, open = 1}, i) => p <= 0.01 ? null : <g key={i} transform={`translate(${x + Math.sin(t * 1.5 + i * 1.7) * 3} ${y}) rotate(${random(`${seed}${i}`) * 70 - 35}) scale(${(r / 100) * p})`}><RedRose open={open} /></g>)}
      {w > 0.01 ? <g transform={`scale(${w} ${0.5 + 0.5 * w})`}>
        <path d="M-44 18L-344 -452L-206 -330L-70 -190L64 -40L46 22Z" fill="#F3E7D6" stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
        <path d="M44 18L344 -452L206 -330L70 -190L-64 -40L-46 22Z" fill={C.paper} stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-48 -4L-118 172L-52 150L0 176L52 150L118 172L48 -4Z" fill="#F3E7D6" stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
      </g> : null}
      {bow > 0.01 ? <g transform={`scale(${bow})`} stroke="#6E1020" strokeWidth={4} strokeLinejoin="round">
        <path d="M-8 6L-64 142L-34 128L-14 152L10 12Z M8 6L64 142L34 128L14 152L-10 12Z" fill="#A41C30" />
        <path d="M0 4C-40 -56 -128 -54 -120 -2C-114 44 -44 36 0 4Z M0 4C40 -56 128 -54 120 -2C114 44 44 36 0 4Z" fill={C.rose} /><rect x={-20} y={-18} width={40} height={42} rx={13} fill="#C5495F" />
      </g> : null}
    </g>
  );
};
