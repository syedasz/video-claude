import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C} from './theme';
import {lerp} from './anim';

export const LEAF = 'M0 0C-60 -34 -78 -128 0 -188C78 -128 60 -34 0 0Z';
const TINT = {
  biru: [['#6F86C9', '#A9BCEB'], ['#8496D6', '#C3D0F4'], ['#8E86CF', '#C9C2EF'], ['#7FA3D6', '#BFDCF3']],
  pink: [['#D97A93', '#F6C3CF'], ['#E08DA8', '#FAD5DE'], ['#C986B8', '#EBC4E2'], ['#E59A9A', '#FBDAD4']],
  ungu: [['#9A80C6', '#D3C4EE'], ['#AE92D2', '#E2D6F4'], ['#8C84CC', '#C9C5F0'], ['#C08FC4', '#EBCFEB']],
} as const;
export type Warna = keyof typeof TINT;
export const HydraDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {(Object.keys(TINT) as Warna[]).flatMap((k) => TINT[k].map(([a, b], i) => <linearGradient key={k + i} id={`h${k}${i}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0.05" stopColor={a} /><stop offset="0.85" stopColor={b} /></linearGradient>))}
    <linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#BFE3E8" stopOpacity="0.36" /><stop offset="1" stopColor="#7DBBC8" stopOpacity="0.46" /></linearGradient>
  </defs></svg>
);

const PETAL = 'M0 2C-13 -3 -21 -19 -15 -31C-10 -40 -4 -37 0 -34C4 -37 10 -40 15 -31C21 -19 13 -3 0 2Z';
const N = 58;
/** Kepala hydrangea, jejari 170. w 0 = kembang, 1 = mengecup */
export const Kepala: React.FC<{w: number; warna?: Warna}> = ({w, warna = 'biru'}) => (
  <g style={w > 0.01 ? {filter: `saturate(${1 - 0.3 * w}) sepia(${0.24 * w}) brightness(${1 - 0.1 * w})`} : undefined}>
    <ellipse cx={5} cy={10 + w * 12} rx={lerp(160, 118, w)} ry={lerp(148, 112, w)} fill={{biru: '#5B70B4', pink: '#B4546F', ungu: '#7A62AC'}[warna]} opacity={0.9} />
    {Array.from({length: N}, (_, k) => {
      const i = N - 1 - k, q = Math.sqrt((i + 0.4) / N), a = i * 2.39996, j = random(`hy${i}`), j2 = random(`hz${i}`);
      const x = Math.cos(a) * q * 146 * (1 - 0.27 * w), y = Math.sin(a) * q * 134 * (1 - 0.22 * w) + w * (10 + j * 16);
      const s = (1.02 - q * 0.16 + j * 0.1) * (1 - w * (0.24 + j * 0.16));
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${j * 90 + w * (j2 - 0.5) * 70}) scale(${s} ${s * (1 - w * 0.34 * j2)})`}>
          {[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d={PETAL} fill={`url(#h${warna}${Math.floor(j2 * 4)})`} stroke="#4F5F9E" strokeOpacity={0.32} strokeWidth={1.4} />)}
          <circle r={5} fill="#F7EFC9" stroke="#8E8B5A" strokeWidth={1.4} />
        </g>
      );
    })}
  </g>
);

/** Tangkai dari kepala (0,0) ke hujung y = foot. b 0 = tegak, 1 = kepala terkulai ke kanan */
export const Tangkai: React.FC<{b: number; foot: number; w: number; cut?: boolean; leaf?: number}> = ({b, foot, w, cut, leaf = 250}) => {
  const sx = -b * 190, ly = lerp(leaf, leaf - 90, b);
  return (
    <g>
      <path d={`M0 ${lerp(60, 0, b)}C${-b * 20} ${lerp(80, -205, b)} ${sx + b * 6} ${lerp(100, -215, b)} ${sx} ${lerp(140, 40, b)}V${foot}`} fill="none" stroke={C.sageDeep} strokeWidth={17} />
      <path d={`M0 ${lerp(60, 0, b)}C${-b * 20} ${lerp(80, -205, b)} ${sx + b * 6} ${lerp(100, -215, b)} ${sx} ${lerp(140, 40, b)}V${foot - 6}`} fill="none" stroke="#86A28B" strokeWidth={5} />
      {cut ? <path d={`M${sx - 10} ${foot - 4}V${foot - 18}L${sx + 10} ${foot - 4}V${foot + 8}Z`} fill="#D5E3C4" stroke={C.sageDeep} strokeWidth={3} strokeLinejoin="round" /> : null}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${sx} ${ly + (d > 0 ? 22 : 0)}) rotate(${d * lerp(62, 128, w)}) scale(${lerp(0.92, 0.78, w)} ${lerp(0.92, 0.84, w)})`} style={w > 0.01 ? {filter: `saturate(${1 - 0.4 * w}) sepia(${0.3 * w})`} : undefined}>
          <path d={LEAF} fill={`url(#${d > 0 ? 'leafA' : 'leafB'})`} stroke={C.sageDeep} strokeWidth={3} strokeLinejoin="round" />
          <path d="M0 -6V-168M0 -50L-32 -76M0 -50L32 -76M0 -92L-32 -118M0 -92L32 -118M0 -130L-18 -146M0 -130L18 -146" fill="none" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/** Besen lutsinar. (0,0) = tengah tapak; lebar 880, tinggi 480. Air di y = -410 bila penuh */
const BESEN = 'M-440 -480C-430 -240 -380 -70 -300 0H300C380 -70 430 -240 440 -480Z';
export const BesenBack: React.FC = () => <g><ellipse cy={6} rx={330} ry={18} fill={C.ink} opacity={0.14} /><path d={BESEN} fill={C.paper} opacity={0.8} /><ellipse cy={-480} rx={440} ry={36} fill="#EAF3F1" stroke={C.sage} strokeWidth={6} /></g>;
export const BesenFront: React.FC<{uid: string; level?: number; slosh?: number; bubble?: number}> = ({uid, level = 1, slosh = 0, bubble = 0}) => {
  const t = useCurrentFrame() / 30, y = lerp(0, -410, level), w = (k: number) => Math.sin(t * 3 + k) * 4 + Math.sin(t * 17 + k * 1.6) * slosh;
  return (
    <g>
      <clipPath id={`${uid}b`}><path d={BESEN} /></clipPath>
      {level > 0.02 ? <g clipPath={`url(#${uid}b)`}>
        <path d={`M-450 ${y + w(0)}Q-225 ${y + w(1) - 8} 0 ${y + w(2)}T450 ${y + w(3)}V10H-450Z`} fill="url(#air)" />
        <path d={`M-450 ${y + w(0)}Q-225 ${y + w(1) - 8} 0 ${y + w(2)}T450 ${y + w(3)}`} fill="none" stroke="#fff" strokeWidth={7} opacity={0.95} />
        {Array.from({length: 26}, (_, i) => { const u = (t * (0.4 + random(`bv${i}`) * 0.4) + random(`bo${i}`)) % 1; return <circle key={i} cx={-300 + random(`bx${i}`) * 560 + Math.sin(t * 3 + i) * 9} cy={lerp(-50, y + 14, u)} r={(5 + random(`br${i}`) * 11) * Math.sin(u * Math.PI) * bubble} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={3} />; })}
      </g> : null}
      <path d={BESEN} fill="none" stroke={C.sage} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-440 -480C-438 -462 -240 -444 0 -444S438 -462 440 -480" fill="none" stroke={C.sage} strokeWidth={6} />
      <path d="M-392 -380C-380 -240 -350 -130 -306 -62" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

const Ais: React.FC = () => <g><rect x={-30} y={-30} width={60} height={60} rx={12} fill="#EAF7FA" fillOpacity={0.85} stroke="#8FBFCB" strokeWidth={4} /><path d="M-16 -12V8M-16 -16H4" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>;
/** Jag air sejuk dengan ais; (0,0) = tengah */
export const Jag: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <g>
      <path d="M96 -70C176 -84 176 66 88 62" fill="none" stroke={C.sage} strokeWidth={18} strokeLinecap="round" />
      <path d="M-118 -130L-92 -104L-84 122Q-82 136 -68 136H68Q82 136 84 122L100 -130Z" fill={C.paper} fillOpacity={0.85} stroke={C.sage} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M-88 ${-60 + Math.sin(t * 3) * 3}Q0 ${-72 - Math.sin(t * 3) * 3} 92 -60L80 122Q78 132 68 132H-68Q-78 132 -80 122Z`} fill="url(#air)" />
      {[[-44, -46, 14], [28, -54, -16], [-6, 8, 34]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2.4 + i * 2) * 5}) rotate(${r + Math.sin(t * 1.7 + i) * 6})`}><Ais /></g>)}
      <path d="M-62 40V96" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};
export const Salji: React.FC = () => <g stroke="#6FA9BC" strokeWidth={9} strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0V-56M0 -34L-15 -49M0 -34L15 -49" />)}</g>;

/** Meja dengan alas berkerawang, n kerawang bermula dari x0 */
export const LEBAR = 86;
export const Meja: React.FC<{x0: number; n: number; y: number; h?: number}> = ({x0, n, y, h = 84}) => {
  const w = LEBAR, x1 = x0 + n * w;
  let d = `M${x0} ${y + 16}V${y + h - 22}`;
  for (let i = 0; i < n; i++) d += `a${w / 2} 24 0 0 0 ${w} 0`;
  return (
    <g>
      <path d={`${d}V${y + 16}Z`} fill={C.kraftSoft} stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x0 + 8} ${y + h * 0.52}H${x1 - 8}`} stroke={C.rose} strokeWidth={6} strokeDasharray="2 17" strokeLinecap="round" />
      <rect x={x0 - 12} y={y - 8} width={x1 - x0 + 24} height={28} rx={14} fill={C.paper} stroke={C.kraft} strokeWidth={4} />
    </g>
  );
};

/** Tong kecil; (0,0) = tapak. Bahagian belakang dan depan berasingan supaya bunga masuk di tengah */
export const TongBack: React.FC = () => <ellipse cy={-224} rx={122} ry={24} fill="#5B4632" />;
export const TongFront: React.FC = () => (
  <g>
    <path d="M-122 -224C-60 -194 60 -194 122 -224L96 -6Q94 4 82 4H-82Q-94 4 -96 -6Z" fill={C.kraft} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-122 -224C-60 -194 60 -194 122 -224L119 -196C60 -166 -60 -166 -119 -196Z" fill={C.kraftDeep} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-74} y={-122} width={148} height={64} rx={14} fill={C.paper} stroke={C.ink} strokeWidth={4} />
    <text y={-77} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={36} fill={C.ink}>BUANG</text>
  </g>
);
