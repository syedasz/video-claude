import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {KINDS} from './flowers';

type Pal = {a: [string, string, string]; b: [string, string, string]; line: string; core: string; swirl: string};
const PAL = {
  gelap: {a: ['#141626', '#2A2E49', '#3D4263'], b: ['#10121F', '#242840', '#363B59'], line: '#4B5174', core: '#1B1E31', swirl: '#454B6D'},
  merah: {a: ['#6E1020', '#B92438', '#DE5162'], b: ['#5C0C1A', '#A41C30', '#CF4053'], line: '#F0909B', core: '#7E1526', swirl: '#E57683'},
  kuning: {a: ['#C98712', '#F5C233', '#FFE27A'], b: ['#B97508', '#EBB01F', '#FBD65E'], line: '#FFF1B8', core: '#C98412', swirl: '#FFE79A'},
  putih: {a: ['#CFC5AE', '#F6F0E2', '#FFFFFF'], b: ['#C2B79E', '#EFE7D5', '#FFFEFA'], line: '#AFA288', core: '#DDD2B9', swirl: '#A0926F'},
  pink: {a: ['#C4577A', '#EE8FAC', '#FBC3D2'], b: ['#B24A6C', '#E47C9C', '#F6B0C3'], line: '#FFE3EA', core: '#C75F80', swirl: '#FFD3DE'},
  krim: {a: ['#C79E66', '#EED6AC', '#FBEBCD'], b: ['#BB905A', '#E6CB9C', '#F6E2BE'], line: '#FFF7E6', core: '#C9A26C', swirl: '#9C7643'},
  lilac: {a: ['#9C86BC', '#CFBFE4', '#ECE3F6'], b: ['#907AB1', '#C4B2DC', '#E3D7F1'], line: '#F8F3FC', core: '#A48FC3', swirl: '#7D67A0'},
  peach: {a: ['#DE9A85', '#F8CDBD', '#FDE9E1'], b: ['#D38D77', '#F3BFAD', '#FBE0D5'], line: '#FFF5F0', core: '#DFA08C', swirl: '#BE7660'},
} satisfies Record<string, Pal>;
type Rona = keyof typeof PAL;
/** Pilihan warna boke. Tambah set baharu di sini */
export const SET = {gelap: ['gelap'], merah: ['merah'], kuning: ['kuning'], putih: ['putih'], pink: ['pink'], krim: ['krim'], pastel: ['lilac', 'peach']} satisfies Record<string, Rona[]>;
export type Warna = keyof typeof SET;
export const TITIK: Record<Warna, string[]> = {gelap: ['#2A2E49'], merah: ['#B92438'], kuning: ['#F5C233'], putih: ['#FBF7EC'], pink: ['#EE8FAC'], krim: ['#EED6AC'], pastel: ['#CFBFE4', '#F8CDBD']};

const petal = (l: number, w: number) => `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
const RINGS = [[6, 100, 62], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const;
export const BokeDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {(Object.keys(PAL) as Rona[]).flatMap((n) => (['a', 'b'] as const).map((k) => <linearGradient key={n + k} id={`${n}-${k}`} x1="0" y1="1" x2="0" y2="0">{PAL[n][k].map((c, i) => <stop key={i} offset={[0.1, 0.55, 1][i]} stopColor={c} />)}</linearGradient>))}
  </defs></svg>
);
export const Ros = React.memo<{c: Rona}>(({c}) => {
  const P: Pal = PAL[c];
  return <g><circle cx={4} cy={9} r={96} fill={C.ink} opacity={0.14} />
    {RINGS.map(([n, l, w], k) => Array.from({length: n}, (_, i) => <path key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 37})`} d={petal(l, w)} fill={`url(#${c}-${k % 2 ? 'b' : 'a'})`} stroke={P.line} strokeOpacity={0.55} strokeWidth={1.6} />))}
    <circle r={17} fill={P.core} /><path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke={P.swirl} strokeWidth={2.8} strokeLinecap="round" /></g>;
});
/** Ros kain felt: kelopak bulat berlapis, jahitan putus-putus dan butang di tengah */
const FELT = 'M0 10C-52 4 -66 -62 -34 -88C-16 -102 16 -102 34 -88C66 -62 52 4 0 10Z';
export const RosKain = React.memo<{c: Rona}>(({c}) => {
  const P: Pal = PAL[c];
  return <g><circle cx={4} cy={9} r={92} fill={C.ink} opacity={0.14} />
    {([[6, 1, 1], [5, 0.74, 2], [5, 0.48, 1]] as const).map(([n, s, tn], k) => Array.from({length: n}, (_, i) => <g key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 31}) scale(${s})`}>
      <path d={FELT} fill={k === 1 ? P.a[2] : P.a[1]} stroke={P.a[0]} strokeWidth={3 / s} /><path d={FELT} transform="translate(0 -9) scale(.76)" fill="none" stroke={tn === 2 ? P.swirl : '#fff'} strokeWidth={4.2 / s} strokeDasharray={`${9 / s} ${7 / s}`} strokeLinecap="round" /></g>))}
    <circle r={25} fill="#F2C14E" stroke="#A9781B" strokeWidth={4} /><circle r={17} fill="none" stroke="#A9781B" strokeOpacity={0.5} strokeWidth={2.5} />{[[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.4} fill="#7A5512" />)}<path d="M-6 -6L6 6M6 -6L-6 6" stroke={C.paper} strokeWidth={2.6} /></g>;
});
const LEAF = 'M0 0C-46 -18 -54 -92 0 -124C54 -92 46 -18 0 0Z';
const KEPALA: [number, number, number][] = [[4, -478, 88], [-142, -412, 86], [148, -406, 86], [-222, -290, 78], [226, -284, 78], [4, -330, 100], [-116, -226, 92], [122, -222, 92], [2, -160, 84]];
const KECIL: [number, number, number][] = [[-76, -520, 38], [92, -516, 38], [-246, -378, 36], [252, -372, 36], [-66, -118, 34], [76, -116, 34]];
const BACK = 'M-50 14L-372 -352L-318 -520L-236 -500L-168 -606L-70 -566L6 -662L82 -570L176 -612L240 -498L326 -512L372 -346L50 14Z';
const FL = 'M-52 20L-372 -352L-262 -300L-170 -176L-40 -120L96 -62L52 22Z', FR = 'M52 22L374 -346L278 -286L172 -160L30 -106L-104 -40L-52 24Z', SKIRT = 'M-52 -6L-142 168L-88 150L-52 182L-6 156L42 184L84 152L146 164L52 -6Z';
const Kepala: React.FC<{w: Warna; t: number; kain?: boolean}> = ({w, t, kain}) => <g>{KEPALA.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + (kain ? 0 : Math.sin(t * 1.4 + i) * 2)}) scale(${r / 100})`}>{kain ? <RosKain c={(SET[w] as Rona[])[i % SET[w].length]} /> : <Ros c={(SET[w] as Rona[])[i % SET[w].length]} />}</g>)}</g>;
/** Boke satu warna; (0,0) = titik ikatan. Warna bertukar dari `a` ke `b` bila p 0→1. reben = warna reben */
export const Boke: React.FC<{uid: string; a: Warna; b?: Warna; p?: number; reben?: string; rs?: number; kain?: boolean}> = ({uid, a, b, p = 0, reben, rs = 1, kain}) => {
  const t = useCurrentFrame() / 30, g = (a === 'gelap' ? 1 : 0) * (b ? 1 - p : 1), mix = (x: string, y: string) => interpolateColors(g, [0, 1], [x, y]), hop = 1 + 0.05 * Math.sin(Math.min(1, Math.max(0, p)) * Math.PI), K = KINDS.mum;
  const luar = mix(C.paper, '#23263B'), depan = mix(C.kraftSoft, '#2F334E'), tepi = mix(C.kraftDeep, '#12141F'), daun = mix(C.sage, '#1F2A33'), daunG = mix(C.sageDeep, '#141C24');
  return (
    <g transform={`scale(${hop})`} strokeLinejoin="round">
      <path d={BACK} fill={luar} stroke={tepi} strokeWidth={4} /><path d="M-10 0L-318 -520M-4 0L-168 -606M0 0L6 -662M4 0L176 -612M10 0L326 -512" stroke={tepi} strokeOpacity={0.35} strokeWidth={4} />
      {[[-258, -420, -48], [262, -414, 48], [-86, -520, -14], [100, -520, 16], [6, -560, 0], [-280, -290, -72], [284, -286, 72]].map(([x, y, r], i) => <g key={i} transform={`translate(${x * 0.82} ${y * 0.86}) rotate(${r + (kain ? 0 : Math.sin(t * 1.5 + i) * 2)}) scale(1.05)`}><path d={LEAF} fill={kain ? '#A9BE9F' : daun} stroke={daunG} strokeWidth={4} />{kain ? <path d={LEAF} transform="translate(0 -13) scale(.76)" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="10 8" strokeLinecap="round" /> : null}</g>)}
      <g opacity={kain ? 0 : 1 - g * 0.72}>{KECIL.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(${r / 100})`}><K /></g>)}</g>
      <Kepala w={b && p >= 1 ? b : a} t={t} kain={kain} />
      {b && p > 0 && p < 1 ? <><clipPath id={`${uid}s`}><circle cx={0} cy={-310} r={400 * p} /></clipPath><g clipPath={`url(#${uid}s)`}><Kepala w={b} t={t} /></g></> : null}
      <path d={SKIRT} fill={depan} stroke={tepi} strokeWidth={4} /><path d={FL} fill={depan} stroke={tepi} strokeWidth={4} /><path d={FR} fill={luar} stroke={tepi} strokeWidth={4} />
      {reben ? <g transform={`translate(0 4) scale(${1.75 * rs})`} stroke={C.ink} strokeOpacity={0.4} strokeWidth={2.6} fill={reben}>
        <path d="M-7 4L-46 112L-22 100L-6 120L8 8Z M7 4L46 112L22 100L6 120L-8 8Z M0 4C-34 -46 -104 -44 -98 -2C-92 36 -36 30 0 4Z M0 4C34 -46 104 -44 98 -2C92 36 36 30 0 4Z" fill={C.paper} stroke={C.paper} strokeOpacity={1} strokeWidth={13} /><path d="M-7 4L-46 112L-22 100L-6 120L8 8Z M7 4L46 112L22 100L6 120L-8 8Z" /><path d="M0 4C-34 -46 -104 -44 -98 -2C-92 36 -36 30 0 4Z M0 4C34 -46 104 -44 98 -2C92 36 36 30 0 4Z" /><path d="M-18 0Q-50 -16 -76 -10M18 0Q50 -16 76 -10" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" /><rect x={-17} y={-15} width={34} height={36} rx={11} />
      </g> : <path d="M-60 -14Q0 8 60 -14V22Q0 44 -60 22Z" fill={mix(C.kraftDeep, '#12141F')} />}
    </g>
  );
};
