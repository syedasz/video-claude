import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';

const petal = (l: number, w: number) => `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
const RINGS = [[6, 100, 62], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const;
export const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
const GL = 137, GW = 108;

export const RosDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="gd" x1="0" y1="1" x2="0" y2="0"><stop offset="0.2" stopColor="#CF7F92" /><stop offset="0.66" stopColor="#E9AEB6" /><stop offset="0.84" stopColor="#D9A394" /><stop offset="1" stopColor="#A9785A" /></linearGradient>
    <radialGradient id="lb"><stop offset="0" stopColor="#6B3B3E" stopOpacity="0.85" /><stop offset="0.55" stopColor="#7E4A48" stopOpacity="0.5" /><stop offset="1" stopColor="#8A5A50" stopOpacity="0" /></radialGradient>
    <clipPath id="gclip"><path d={petal(GL, GW)} /></clipPath>
    <linearGradient id="pA" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#CF6F87" /><stop offset="0.55" stopColor="#EFA3B4" /><stop offset="1" stopColor="#FBD3DA" /></linearGradient>
    <linearGradient id="pB" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#BF5C76" /><stop offset="0.55" stopColor="#E88EA2" /><stop offset="1" stopColor="#F8C3CD" /></linearGradient>
  </defs></svg>
);

/** Kelopak pelindung yang lebam. (0,0) = pangkal kelopak, hujung ke atas */
export const Guard: React.FC<{glow?: number}> = ({glow = 0}) => (
  <g>
    <path d={petal(GL, GW)} transform="translate(2 5)" fill={C.ink} opacity={0.13} />
    <path d={petal(GL, GW)} fill="url(#gd)" stroke="#A5646C" strokeWidth={1.6} />
    <g clipPath="url(#gclip)">
      <path d="M-120 -142Q-84 -108 -50 -124T4 -121T58 -122T120 -110V-170H-120Z" fill="#8A5A3E" opacity={0.42} /><ellipse cx={-46} cy={-106} rx={40} ry={21} transform="rotate(-20 -46 -106)" fill="url(#lb)" /><ellipse cx={42} cy={-112} rx={32} ry={17} transform="rotate(14 42 -112)" fill="url(#lb)" /><ellipse cx={2} cy={-98} rx={20} ry={10} fill="url(#lb)" opacity={0.7} />
      <path d="M0 -10V-104M-14 -20Q-40 -62 -52 -92M14 -20Q40 -62 54 -90M-6 -16Q-18 -60 -24 -98M6 -16Q18 -60 24 -98" fill="none" stroke="#8A5A3E" strokeOpacity={0.4} strokeWidth={1.8} />
    </g>
    {glow > 0 ? <path d={petal(GL, GW)} fill="none" stroke="#C8303C" strokeWidth={4.5 * glow} strokeDasharray="9 7" strokeLinecap="round" /> : null}
  </g>
);

export type G = {go: number; push?: number};
export const ANGLES = [42, -74, 152];
/** Ros pandangan atas, jejari bersih 100. guards: 0 = melekat, 1 = tertanggal. strip 0..1 = kelopak sihat terbuang */
export const Ros: React.FC<{guards?: G[]; strip?: number; glow?: number}> = ({guards = [], strip = 0, glow = 0}) => (
  <g>
    <circle cx={3} cy={9} r={98 * lerp(1, 0.6, strip)} fill={C.ink} opacity={0.13} />
    {guards.map(({go, push = 0}, i) => {
      if (go >= 1) return null;
      const a = ANGLES[i], d = i === 1 ? -1 : 1, r = (a * Math.PI) / 180;
      return <g key={i} opacity={1 - Math.max(0, go * 2.2 - 1.2)} transform={`translate(${Math.sin(r) * go * 170 + d * go * 40} ${-Math.cos(r) * go * 70 + go * go * 170}) rotate(${a + d * (push * 24 + go * 150)}) scale(${1 - go * 0.15})`}><Guard glow={glow} /></g>;
    })}
    {RINGS.map(([n, l, w], k) => Array.from({length: n}, (_, i) => {
      // Dua lapisan luar tercabut satu demi satu bila terlebih buang
      const order = k === 0 ? i : k === 1 ? 6 + i : 99, go = Math.max(0, Math.min(1, strip * 14 - order)), ang = (i * 360) / n + k * 37, r = (ang * Math.PI) / 180;
      return go >= 1 ? null : <g key={`${k}-${i}`} opacity={1 - go} transform={`translate(${Math.sin(r) * go * 90} ${-Math.cos(r) * go * 50 + go * go * 90}) rotate(${ang + go * 60})`}><path d={petal(l, w)} fill={`url(#${k % 2 ? 'pB' : 'pA'})`} stroke="#B4546F" strokeOpacity={0.45} strokeWidth={1.3} /></g>;
    }))}
    <circle r={17} fill="#D9748B" /><path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke="#9C3F58" strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

export const Shield: React.FC<{ok?: boolean}> = ({ok = true}) => (
  <g><path d="M0 -104C32 -78 66 -72 94 -72C98 24 70 82 0 116C-70 82 -98 24 -94 -72C-66 -72 -32 -78 0 -104Z" fill={C.sageDeep} stroke="#fff" strokeWidth={11} strokeLinejoin="round" /><path d="M0 -82V94C56 64 78 16 76 -56C52 -56 26 -64 0 -82Z" fill="#fff" opacity={0.13} />{ok ? <path d="M-38 2L-10 32L42 -32" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /> : null}</g>
);

/** Ibu jari dan jari telunjuk mencubit; hujungnya di (0,0), tangan ke bawah kanan */
export const Fingers: React.FC<{pinch: number}> = ({pinch}) => (
  <g stroke="#9A5F48" strokeWidth={6} strokeLinejoin="round">
    <path d="M-6 214Q66 160 140 214L132 312H4Z" fill="#EDB99A" /><rect x={-16} y={286} width={166} height={74} rx={20} fill={C.sage} stroke={C.sageDeep} />
    <g transform={`rotate(${-14 - (1 - pinch) * 16} 60 220)`}><path d="M-6 6C-34 6 -40 40 -34 74L-4 250H84L34 40C28 14 14 6 -6 6Z" fill="#EDB99A" /><path d="M-20 16C-32 22 -32 46 -26 60C-10 60 6 52 12 44C10 26 -4 12 -20 16Z" fill="#FBE3D8" strokeWidth={4} /></g>
    <g transform={`rotate(${16 + (1 - pinch) * 16} 60 220)`}><path d="M6 2C-14 6 -14 34 -4 62L50 250H140L64 40C52 8 28 -4 6 2Z" fill="#F4C7AA" /></g>
  </g>
);

/** Ladang: bukit dan barisan ros. Kedai: kedai bunga dengan awning. Kedua-duanya berpusat di (0,0), lebar ~300 */
export const Farm: React.FC = () => (
  <g>
    <circle cx={92} cy={-84} r={38} fill="#F4C56B" /><path d="M-160 78Q-110 -44 -20 -10Q60 -74 160 78Z" fill="#8FAE94" /><path d="M-160 80Q-60 4 40 40T160 80V96H-160Z" fill={C.sage} />
    {[-116, -62, -8, 46, 100].map((x, i) => <g key={x} transform={`translate(${x} ${52 + (i % 2) * 14})`}><path d="M0 0V34" stroke={C.sageDeep} strokeWidth={6} strokeLinecap="round" /><circle r={16} fill={C.rose} /><circle r={7} fill={C.blush} /></g>)}
    <path d="M-164 98H164" stroke={C.sageDeep} strokeWidth={8} strokeLinecap="round" />
  </g>
);
export const Shop: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <g>
      <rect x={-128} y={-40} width={256} height={140} fill={C.paper} stroke={C.ink} strokeWidth={6} /><rect x={-104} y={-6} width={118} height={76} fill="#DCECEE" stroke={C.ink} strokeWidth={5} /><rect x={38} y={-6} width={66} height={106} fill={C.kraft} stroke={C.ink} strokeWidth={5} />
      {[-82, -46, -10].map((x, i) => <g key={x} transform={`translate(${x} ${44 + Math.sin(t * 2 + i) * 2})`}><path d="M0 0V26" stroke={C.sageDeep} strokeWidth={5} /><circle r={14} fill={i % 2 ? C.roseDeep : C.rose} /></g>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-150 + i * 50} -96h50v46a25 25 0 0 1 -50 0Z`} fill={i % 2 ? '#fff' : C.rose} stroke={C.ink} strokeWidth={5} />)}
      <path d="M-160 102H160" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};
