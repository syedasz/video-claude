import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Eucalyptus, Kind, KINDS} from './flowers';
import {lerp} from './anim';

/** Titik (0,0) ialah tengah mulut vas; dasar vas di y = 372. */
export const GLASS = 'M-100 0C-90 64 -136 112 -136 220C-136 326 -122 360 -96 372H96C122 360 136 326 136 220C136 112 90 64 100 0Z';
export const VASE_BOTTOM = 372;
const WATER_FULL = 285;
export const waterTop = (level: number) => VASE_BOTTOM - level * WATER_FULL;

type Item = {kind: Kind; x: number; y: number; r: number; rot: number; d: number};
const ITEMS: Item[] = [
  {kind: 'carnation', x: 8, y: -352, r: 72, rot: 0, d: 0.1},
  {kind: 'mum', x: -92, y: -322, r: 44, rot: 10, d: 0.24},
  {kind: 'mum', x: 104, y: -318, r: 45, rot: 30, d: 0.05},
  {kind: 'rose', x: -136, y: -212, r: 84, rot: -10, d: 0},
  {kind: 'rose', x: 140, y: -206, r: 82, rot: 35, d: 0.16},
  {kind: 'mum', x: -196, y: -104, r: 42, rot: 0, d: 0.2},
  {kind: 'mum', x: 198, y: -100, r: 41, rot: 20, d: 0.12},
  {kind: 'gerbera', x: 0, y: -178, r: 112, rot: 0, d: 0.28},
];
export const HERO = ITEMS[7];

export const GlassBack: React.FC = () => (
  <g>
    <ellipse cx={8} cy={376} rx={150} ry={15} fill={C.ink} opacity={0.13} />
    <path d={GLASS} fill={C.paper} opacity={0.72} />
  </g>
);

/** Air + kilauan kaca. murk 0 = jernih, 1 = keruh */
export const GlassFront: React.FC<{uid: string; level: number; murk?: number}> = ({uid, level, murk = 0}) => {
  const t = useCurrentFrame() / 30, y = waterTop(level), w = (k: number) => Math.sin(t * 3 + k) * 4;
  return (
    <g>
      <clipPath id={`${uid}clip`}><path d={GLASS} /></clipPath>
      {level > 0.01 ? (
        <g clipPath={`url(#${uid}clip)`}>
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}V400H-150Z`} fill="#A9D3D6" opacity={0.5 * (1 - murk)} />
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}V400H-150Z`} fill="#A08A5B" opacity={0.62 * murk} />
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const u = (t * 0.55 + i * 0.17) % 1;
            return <circle key={i} cx={-80 + i * 32 + Math.sin(t * 2 + i) * 6} cy={lerp(360, y + 14, u)} r={(3 + (i % 3) * 2) * Math.sin(u * Math.PI)} fill={murk > 0.5 ? '#6E5D38' : '#fff'} opacity={0.75} />;
          })}
        </g>
      ) : null}
      <path d={GLASS} fill="none" stroke={C.sage} strokeWidth={6} strokeLinejoin="round" />
      <ellipse rx={100} ry={13} fill="none" stroke={C.sage} strokeWidth={6} />
      <path d="M-104 150C-116 190 -116 250 -106 300" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};

/** Vas dengan gubahan penuh. wilt 0 = segar, 1 = layu. grow(i) 0→1 untuk kemunculan setiap bunga */
export const Vase: React.FC<{uid: string; wilt: number; level: number; murk?: number; grow?: (i: number) => number; hideHero?: boolean; skip?: number}> = ({uid, wilt, level, murk, grow = () => 1, hideHero, skip}) => {
  const t = useCurrentFrame() / 30;
  const parts = ITEMS.map((it, i) => {
    const w = Math.max(0, Math.min(1.08, wilt * 1.28 - it.d)), s = it.x < 0 ? -1 : 1, g = grow(i);
    const sway = Math.sin(t * 1.5 + i * 1.7) * 3 * (1 - w);
    const x = (it.x + s * w * (62 + Math.abs(it.y) * 0.2)) * lerp(0.4, 1, g) + sway;
    const y = (it.y + w * (Math.abs(it.y) * 0.6 + 56)) * g;
    const mx = Math.max(-70, Math.min(70, it.x * 0.42));
    return {it, i, w, g, x, y, rot: it.rot + s * w * 85, stem: `M${-mx * 0.8} 352Q${mx * 0.4} 150 ${mx} 0Q${mx + (it.x - mx) * 0.25} ${it.y * g * (0.7 + w * 0.42)} ${x} ${y}`};
  }).filter((p) => p.g > 0.01 && !(hideHero && p.it === HERO) && p.i !== skip);
  const tone = wilt > 0.01 ? {filter: `saturate(${1 - 0.5 * wilt}) sepia(${0.42 * wilt}) brightness(${1 - 0.13 * wilt})`} : undefined;
  return (
    <g>
      <GlassBack />
      <g style={tone}>
        {[[-36, 330], [37, 335], [-4, 405]].map(([a, l], i) => {
          const g = grow(i);
          return g > 0.01 ? <g key={i} transform={`rotate(${a + (a < 0 ? -1 : 1) * wilt * (i === 2 ? 78 : 52) + Math.sin(t * 1.3 + i) * 1.2}) scale(${g})`}><Eucalyptus len={l} /></g> : null;
        })}
        {parts.map((p) => <path key={p.i} d={p.stem} fill="none" stroke={C.sage} strokeWidth={9} strokeLinecap="round" />)}
      </g>
      <GlassFront uid={uid} level={level} murk={murk} />
      <g style={tone}>
        {parts.map((p) => {
          const K = KINDS[p.it.kind];
          return <g key={p.i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${(p.it.r / 100) * p.g * (1 - p.w * 0.1)} ${(p.it.r / 100) * p.g * (1 - p.w * 0.3)})`}><K /></g>;
        })}
      </g>
    </g>
  );
};

/** Gunting: paksi di (0,0), mata ke kiri. open = darjah bukaan */
export const Scissors: React.FC<{open: number}> = ({open}) => (
  <g>
    {[1, -1].map((d) => (
      <g key={d} transform={`rotate(${d * open}) scale(1 ${d})`}>
        <path d="M22 -13C-60 -17 -150 -9 -222 3C-150 9 -60 11 22 9Z" fill={d > 0 ? '#DDE3E1' : '#C6CFCC'} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M10 -11C50 -14 70 6 92 16L80 34C54 24 30 12 10 9Z" fill={C.rose} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={136} cy={44} rx={62} ry={40} transform="rotate(16 136 44)" fill="none" stroke={C.ink} strokeWidth={30} />
        <ellipse cx={136} cy={44} rx={62} ry={40} transform="rotate(16 136 44)" fill="none" stroke={C.rose} strokeWidth={22} />
      </g>
    ))}
    <circle r={11} fill={C.paper} stroke={C.ink} strokeWidth={4} />
  </g>
);
export const Drop: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><path d="M0 -50C26 -14 38 4 38 24A38 38 0 0 1 -38 24C-38 4 -26 -14 0 -50Z" fill="#A9D3D6" stroke={C.sage} strokeWidth={5} /><path d="M-20 22A20 20 0 0 0 -4 42" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>
);
