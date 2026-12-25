import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Eucalyptus, Kind, KINDS} from './flowers';

/** Titik (0,0) ialah tengah mulut cawan; tapak di y = 228. */
const BODY_D = 'M-152 0C-150 92 -138 168 -100 214Q-88 228 -62 228H62Q88 228 100 214C138 168 150 92 152 0A152 27 0 0 1 -152 0Z';
export const CUP_BOTTOM = 228;

export const CupBack: React.FC<{saucer?: number}> = ({saucer = 0}) => (
  <g>
    {saucer > 0 ? <g transform={`translate(0 236) scale(${saucer})`}><ellipse cy={16} rx={212} ry={22} fill={C.ink} opacity={0.14} /><ellipse cy={2} rx={204} ry={26} fill={C.paper} stroke={C.roseDeep} strokeWidth={5} /><ellipse cy={-3} rx={128} ry={14} fill={C.blushSoft} /></g>
      : <ellipse cy={232} rx={120} ry={15} fill={C.ink} opacity={0.14} />}
    <path d="M136 46C224 24 246 150 116 164" fill="none" stroke={C.roseDeep} strokeWidth={37} strokeLinecap="round" />
    <path d="M136 46C224 24 246 150 116 164" fill="none" stroke={C.blush} strokeWidth={27} strokeLinecap="round" />
    <ellipse rx={152} ry={27} fill="#8E5A63" /><ellipse cy={5} rx={140} ry={20} fill="#6E434C" />
  </g>
);
export const CupFront: React.FC = () => (
  <g>
    <clipPath id="cupclip"><path d={BODY_D} /></clipPath>
    <path d={BODY_D} fill={C.blush} />
    <g clipPath="url(#cupclip)">
      <path d="M-160 92A160 28 0 0 0 160 92V150A160 28 0 0 1 -160 150Z" fill={C.paper} />
      {[-112, -56, 0, 56, 112].map((x) => {
        const y = 121 + 27 * Math.sqrt(1 - (x / 160) ** 2), s = 0.86 + 0.14 * Math.sqrt(1 - (x / 160) ** 2);
        return <g key={x} transform={`translate(${x} ${y}) scale(${s * 0.98} ${s})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-10} rx={6.5} ry={8.5} fill={C.rose} />)}<circle r={4.6} fill="#F2CF8D" /></g>;
      })}
      <path d="M60 0H170V240H20C70 200 92 110 60 0Z" fill={C.roseDeep} opacity={0.13} />
      <path d="M-120 34C-120 100 -108 150 -88 184" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />
    </g>
    <path d={BODY_D} fill="none" stroke={C.roseDeep} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-152 0A152 27 0 0 0 152 0" fill="none" stroke={C.paper} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** Span bunga. (0,0) = tengah permukaan atas. wet 0 = kering, 1 = basah */
const pores = Array.from({length: 46}, (_, i) => [random(`u${i}`), random(`v${i}`), 1.8 + (i % 3)] as const);
export const Foam: React.FC<{wet: number; round?: boolean}> = ({wet, round}) => {
  const h = round ? 178 : 168, front = round ? `M-126 0A126 22 0 0 0 126 0L96 ${h}Q0 ${h + 22} -96 ${h}Z` : `M-150 0H150V${h}H-150Z`;
  return (
    <g>
      <path d={front} fill="#8DB08B" /><path d={front} fill="#4F7A58" opacity={wet} />
      {pores.map(([u, v, r], i) => <circle key={i} cx={(u - 0.5) * (round ? 200 - v * 40 : 280)} cy={26 + v * (h - 42)} r={r} fill="#35563E" opacity={0.28} />)}
      {round ? <ellipse rx={126} ry={22} fill="#A9C7A3" /> : <path d="M-150 0L-112 -46H188L150 0Z" fill="#A9C7A3" />}
      {round ? <ellipse rx={126} ry={22} fill="#6C9670" opacity={wet} /> : <><path d="M-150 0L-112 -46H188L150 0Z" fill="#6C9670" opacity={wet} /><path d={`M150 0L188 -46V${h - 46}L150 ${h}Z`} fill="#5F8A66" /></>}
    </g>
  );
};

type Fl = {kind: Kind; x: number; y: number; r: number; rot: number};
/** Tinggi di tengah */
export const TALL: Fl[] = [
  {kind: 'rose', x: 0, y: -312, r: 84, rot: 0},
  {kind: 'rose', x: -104, y: -226, r: 74, rot: 40},
  {kind: 'rose', x: 106, y: -220, r: 74, rot: -30},
];
/** Rendah di tepi */
export const LOW: Fl[] = [
  {kind: 'mum', x: 0, y: -158, r: 60, rot: 0},
  {kind: 'mum', x: -92, y: -98, r: 56, rot: 20},
  {kind: 'mum', x: 94, y: -94, r: 56, rot: 8},
  {kind: 'mum', x: -178, y: -92, r: 50, rot: 0},
  {kind: 'mum', x: 180, y: -88, r: 50, rot: 30},
];
const LEAF = [[-60, 268], [60, 268], [-31, 372], [31, 368], [0, 418], [-82, 232], [82, 232]] as const;

const Stick: React.FC<{p: number; x: number; y: number; far?: number; children: React.ReactNode}> = ({p, x, y, far = 230, children}) => {
  if (p <= 0.001) return null;
  const d = Math.hypot(x, y), o = (1 - p) * far;
  return <g opacity={Math.min(1, p * 2.6)} transform={`translate(${(x / d) * o} ${(y / d) * o})`}>{children}</g>;
};
export const Blooms: React.FC<{tall: (i: number) => number; low: (i: number) => number; leaf: (i: number) => number; burst?: boolean}> = ({tall, low, leaf, burst}) => {
  const t = useCurrentFrame() / 30, sw = (i: number) => Math.sin(t * 1.5 + i * 1.7) * 0.9;
  const wrap = (p: number, x: number, y: number, k: string, i: number, n: React.ReactNode) => burst
    ? (p > 0.001 ? <g key={k} transform={`rotate(${sw(i)}) scale(${p})`}>{n}</g> : null)
    : <Stick key={k} p={p} x={x} y={y} far={k[0] === 'l' ? 90 : 230}><g transform={`rotate(${sw(i)})`}>{n}</g></Stick>;
  const fl = (b: Fl) => { const K = KINDS[b.kind]; return <><path d={`M${b.x} ${b.y}Q${b.x * 0.6} ${b.y * 0.4} ${b.x * 0.45} 10`} fill="none" stroke={C.sage} strokeWidth={9} strokeLinecap="round" /><g transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.r / 100})`}><K /></g></>; };
  return (
    <g>
      {LEAF.map(([a, l], i) => wrap(leaf(i), Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180), `l${i}`, i + 9, <g transform={`rotate(${a})`}><Eucalyptus len={l} /></g>))}
      {TALL.map((b, i) => wrap(tall(i), b.x, b.y, `t${i}`, i, fl(b)))}
      {LOW.map((b, i) => wrap(low(i), b.x, b.y, `w${i}`, i + 4, fl(b)))}
    </g>
  );
};
