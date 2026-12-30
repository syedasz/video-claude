import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';

export const RosDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {([['rm1', '#B94A6C', '#E98BA6'], ['rm2', '#C95C7D', '#F3A6BA'], ['rm3', '#DB7391', '#FAC4D0'], ['rm4', '#96325A', '#C45A80'], ['rm5', '#C05577', '#F8BACA']] as const).map(([id, a, b]) => <linearGradient key={id} id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
  </defs></svg>
);
const had = (v: number) => Math.max(0, Math.min(1, v));
const LUAR = 'M0 0C-58 -18 -82 -92 -52 -152C-34 -182 -10 -170 2 -176C22 -184 44 -174 56 -150C82 -92 58 -18 0 0Z';
/** Kepala ros dari sisi; (0,0) = pangkal. buka 0 = kuncup tidur, 1 = kembang penuh. Kelopak membuka lapis demi lapis */
export const Kepala: React.FC<{buka: number}> = ({buka}) => {
  const t = useCurrentFrame() / 30, a = had(buka / 0.45), b = had((buka - 0.25) / 0.45), c = had((buka - 0.55) / 0.45), jaga = buka > 0.3, kelip = t % 2.7 > 2.57 ? 0.15 : 1, sx = lerp(0.64, 1, a);
  return (
    <g strokeLinejoin="round" stroke="#FFE3EA" strokeOpacity={0.7} strokeWidth={2.5}>
      {[-1, 1].map((d) => <path key={`c${d}`} d={LUAR} transform={`rotate(${d * lerp(4, 74, c)}) scale(${lerp(0.55, 0.98, c)})`} fill="url(#rm5)" />)}
      {[-1, 1].map((d) => <path key={`b${d}`} d={LUAR} transform={`rotate(${d * lerp(3, 44, b)}) scale(${lerp(0.6, 1.06, b)})`} fill="url(#rm2)" />)}
      <g transform={`scale(${sx} ${lerp(1.08, 1, a)})`}>
        <path d="M-70 -108C-76 -196 76 -198 72 -106L36 -30H-36Z" fill="url(#rm1)" /><path d="M-48 -132C-46 -182 46 -186 50 -130C32 -100 -30 -98 -48 -132Z" fill="url(#rm2)" /><path d="M-29 -138C-26 -170 28 -172 30 -138C18 -116 -16 -116 -29 -138Z" fill="url(#rm4)" />
        <path d="M-10 -137C-10 -152 14 -152 14 -138C14 -126 -4 -126 -3 -136" fill="none" strokeWidth={3.5} strokeLinecap="round" />
        <path transform={`rotate(${lerp(9, -10, a)})`} d="M0 0C-62 -4 -108 -64 -96 -140C-92 -162 -66 -156 -54 -140C-32 -108 10 -92 24 -60C28 -30 18 -6 0 0Z" fill="url(#rm2)" />
        <path transform={`rotate(${lerp(-9, 10, a)})`} d="M0 0C62 -4 108 -64 96 -138C92 -162 64 -156 52 -138C34 -104 -16 -86 -28 -52C-28 -22 -14 -4 0 0Z" fill="url(#rm2)" />
        <path d="M-68 -66C-56 -96 -34 -112 0 -112C36 -112 58 -96 70 -66C62 -22 32 0 0 2C-32 0 -62 -22 -68 -66Z" fill="url(#rm3)" /><path d="M-60 -74C-44 -96 -26 -102 0 -102C28 -102 46 -96 62 -74" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
      </g>
      <g transform={`translate(0 ${lerp(-76, -58, a)})`} stroke="none">
        {[-19, 19].map((x) => jaga ? <g key={x} transform={`translate(${x} -4) scale(1 ${kelip})`}><ellipse rx={7} ry={9} fill={C.ink} /><circle cx={2.4} cy={-3} r={2.6} fill="#fff" /></g> : <path key={x} d={`M${x - 8} -4Q${x} 4 ${x + 8} -4`} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />)}
        {[-33, 33].map((x) => <ellipse key={x} cx={x} cy={10} rx={8} ry={5} fill="#EE7F9A" opacity={0.75} />)}
        {jaga ? <path d={`M-10 12Q0 ${lerp(16, 26, a)} 10 12Z`} fill="#8E2F4E" stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" /> : <ellipse cy={15} rx={5} ry={4 + Math.sin(t * 2.4) * 1.4} fill={C.ink} />}
      </g>
      <g fill={C.sage} stroke={C.sageDeep} strokeOpacity={1} strokeWidth={3}>
        {[-1, 1].map((d) => <path key={d} transform={`rotate(${d * lerp(-12, 40, b)}) scale(${d} ${lerp(0.5, 1, a)})`} d="M4 4C36 -4 50 -34 50 -76C30 -60 8 -40 -4 -8Z" />)}<path transform={`scale(1 ${lerp(0.6, 1, a)})`} d="M-14 2C-18 -18 -8 -34 0 -46C8 -34 18 -18 14 2Z" /><ellipse cy={6} rx={21} ry={14} fill={C.sageDeep} />
      </g>
    </g>
  );
};
const DAUN = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** Ros bertangkai; (0,0) = hujung bawah tangkai */
export const Ros: React.FC<{len: number; buka: number; w?: number; s?: number; daun?: number[]}> = ({len, buka, w = 22, s = 1.2, daun = [0.5, 0.6]}) => (
  <g>
    {daun.map((u, i) => { const d = i % 2 ? 1 : -1; return <g key={u} transform={`translate(0 ${-len * u}) rotate(${d * 60}) scale(${w / 9.5})`}><path d={DAUN} fill={d < 0 ? C.sage : C.sageDeep} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>; })}
    <path d={`M0 0V${-len}`} stroke={C.sageDeep} strokeWidth={w} /><path d={`M${-w * 0.16} 0V${-len}`} stroke="#8FAE94" strokeWidth={w * 0.26} />
    <g transform={`translate(0 ${-len}) scale(${s})`}><Kepala buka={buka} /></g>
  </g>
);
