import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';
import {Eucalyptus, Kind, KINDS} from './flowers';

export const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** Rona vintage: 0 = segar, 1 = kering */
export const dryStyle = (d: number): React.CSSProperties | undefined => d > 0.01 ? {filter: `saturate(${1 - 0.5 * d}) sepia(${0.5 * d}) brightness(${1 - 0.1 * d})`} : undefined;

const HEADS: {kind: Kind; x: number; y: number; r: number; rot: number}[] = [
  {kind: 'carnation', x: -76, y: -372, r: 64, rot: 10}, {kind: 'rose', x: 74, y: -366, r: 68, rot: 30},
  {kind: 'mum', x: 0, y: -430, r: 44, rot: 0}, {kind: 'mum', x: -150, y: -300, r: 42, rot: 20}, {kind: 'mum', x: 152, y: -286, r: 42, rot: 8},
  {kind: 'rose', x: -84, y: -236, r: 70, rot: -20}, {kind: 'carnation', x: 88, y: -226, r: 66, rot: 50}, {kind: 'gerbera', x: 0, y: -298, r: 84, rot: 0},
];
/** Ikatan kecil: (0,0) = titik ikatan, bunga ke atas, tangkai ke bawah. dry 0..1 */
export const Bundle: React.FC<{dry?: number; band?: number; sway?: number}> = ({dry = 0, band = 1, sway = 1}) => {
  const t = useCurrentFrame() / 30, k = 1 - 0.13 * dry;
  return (
    <g style={dryStyle(dry)}>
      {[-27, 27, 0].map((a, i) => <g key={a} transform={`rotate(${a * (1 - 0.18 * dry) + Math.sin(t * 1.4 + i) * 1.2 * sway})`}><path d="M0 0V170" stroke={C.sageDeep} strokeWidth={7} strokeLinecap="round" /><Eucalyptus len={i === 2 ? 470 : 400} /></g>)}
      {HEADS.map((h, i) => <path key={i} d={`M${h.x} ${h.y}Q${h.x * 0.25} ${h.y * 0.4} 0 0Q${-h.x * 0.1} 90 ${-h.x * 0.34} ${186 - (i % 3) * 10}`} fill="none" stroke={i % 2 ? C.sage : C.sageDeep} strokeWidth={9} strokeLinecap="round" />)}
      {HEADS.map((h, i) => { const K = KINDS[h.kind]; return <g key={i} transform={`translate(${h.x * k + Math.sin(t * 1.5 + i * 1.7) * 2.5 * sway} ${h.y * (1 - 0.04 * dry)}) rotate(${h.rot}) scale(${(h.r / 100) * k})`}><K /></g>; })}
      {band > 0.01 ? <Band p={band} /> : null}
    </g>
  );
};
/** Gelang getah menjerut di titik ikatan. p: 0 = longgar, 1 = ketat */
const Band: React.FC<{p: number}> = ({p}) => (
  <g opacity={Math.min(1, p * 3)}>{[-9, 3, 15].map((y, i) => <ellipse key={y} cy={y + (1 - p) * (i - 1) * 26} rx={lerp(150, 25, p)} ry={lerp(34, 7, p)} fill="none" stroke={['#C8463F', '#E0695F', '#C8463F'][i]} strokeWidth={9} />)}</g>
);

/** Penyangkut baju: (0,0) = tempat cangkuk pada palang; bar bawah di y = 190 */
export const Hanger: React.FC = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-26 6A27 27 0 1 1 6 32Q0 38 0 56V72" stroke="#7E8A86" strokeWidth={12} />
    <path d="M0 74C-26 74 -190 168 -206 178Q-222 192 -200 192H200Q222 192 206 178C190 168 26 74 0 74Z" stroke={C.ink} strokeWidth={30} /><path d="M0 74C-26 74 -190 168 -206 178Q-222 192 -200 192H200Q222 192 206 178C190 168 26 74 0 74Z" stroke={C.kraftDeep} strokeWidth={20} /><path d="M-6 74C-40 84 -150 150 -186 172" stroke="#E4CDA6" strokeWidth={5} />
  </g>
);
export const Bands: React.FC = () => (
  <g fill="none" strokeWidth={13}>{[[-46, 6, '#C8463F', -14], [44, -8, '#E9A94B', 16], [4, 30, C.sage, 4]].map(([x, y, c, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={66} ry={46} stroke={C.ink} strokeOpacity={0.15} transform="translate(3 7)" /><ellipse rx={66} ry={46} stroke={c as string} /></g>)}</g>
);
export const Spool: React.FC = () => (
  <g>
    <rect x={-74} y={-84} width={148} height={26} rx={10} fill={C.kraftDeep} stroke="#7E6243" strokeWidth={5} /><rect x={-74} y={58} width={148} height={26} rx={10} fill={C.kraftDeep} stroke="#7E6243" strokeWidth={5} />
    <rect x={-56} y={-58} width={112} height={116} fill="#D9BE95" stroke="#7E6243" strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-56 ${-48 + i * 20}Q0 ${-38 + i * 20} 56 ${-50 + i * 20}`} fill="none" stroke="#A98A67" strokeWidth={6} />)}
    <path d="M56 46C120 56 96 -20 134 8C152 24 132 60 150 70" fill="none" stroke="#7E6243" strokeWidth={10} strokeLinecap="round" /><path d="M56 46C120 56 96 -20 134 8C152 24 132 60 150 70" fill="none" stroke="#D9BE95" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** Tong sampah: (0,0) = tengah mulut tong. lid = darjah penutup terbuka */
export const BinBack: React.FC<{lid: number}> = ({lid}) => (
  <g>
    <g transform={`translate(142 -8) rotate(${lid}) translate(-142 0)`}><rect x={-156} y={-36} width={312} height={42} rx={18} fill={C.sageDeep} stroke={C.ink} strokeWidth={8} /><path d="M-40 -38V-58H40V-38" fill="none" stroke={C.ink} strokeWidth={12} strokeLinejoin="round" /></g>
    <ellipse rx={138} ry={20} fill="#33463A" stroke={C.ink} strokeWidth={8} />
  </g>
);
export const BinFront: React.FC = () => (
  <g>
    <ellipse cy={300} rx={140} ry={16} fill={C.ink} opacity={0.15} />
    <path d="M-138 2Q0 40 138 2L112 280Q110 298 92 298H-92Q-110 298 -112 280Z" fill={C.sage} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    {[-62, 0, 62].map((x) => <path key={x} d={`M${x} 70L${x * 0.86} 252`} stroke={C.sageDeep} strokeWidth={15} strokeLinecap="round" />)}
  </g>
);
/** Bingkai kayu 560x740, berpusat di (0,0) */
export const FrameBack: React.FC = () => (
  <g><rect x={-290} y={-372} width={580} height={760} rx={16} fill={C.ink} opacity={0.18} /><rect x={-280} y={-370} width={560} height={740} rx={10} fill="#8E6A45" /><rect x={-236} y={-326} width={472} height={652} fill="#FBF4E6" /><rect x={-206} y={-296} width={412} height={592} fill="#F3E6CF" stroke={C.kraft} strokeWidth={3} /></g>
);
export const FrameFront: React.FC = () => (
  <g fill="none"><rect x={-258} y={-348} width={516} height={696} stroke="#A98357" strokeWidth={44} /><rect x={-280} y={-370} width={560} height={740} rx={10} stroke="#5F4429" strokeWidth={6} /><rect x={-236} y={-326} width={472} height={652} stroke="#5F4429" strokeWidth={5} /><path d="M-280 -370L-236 -326M280 -370L236 -326M-280 370L-236 326M280 370L236 326" stroke="#5F4429" strokeWidth={5} /><path d="M-268 -358H268" stroke="#D9B98A" strokeWidth={6} opacity={0.8} /></g>
);
