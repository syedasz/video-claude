import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {lerp} from './anim';

/** Titik (0,0) ialah tengah mulut vas; dasar vas di y = 372. */
export const GLASS = 'M-100 0C-90 64 -136 112 -136 220C-136 326 -122 360 -96 372H96C122 360 136 326 136 220C136 112 90 64 100 0Z';
export const VASE_BOTTOM = 372;
const WATER_FULL = 285;
export const waterTop = (level: number) => VASE_BOTTOM - level * WATER_FULL;

export const GlassBack: React.FC = () => (
  <g>
    <ellipse cx={8} cy={376} rx={150} ry={15} fill={C.ink} opacity={0.13} />
    <path d={GLASS} fill={C.paper} opacity={0.72} />
  </g>
);

/** Air + kilauan kaca. murk 0 = jernih, 1 = keruh */
export const GlassFront: React.FC<{uid: string; level: number; murk?: number; racun?: number}> = ({uid, level, murk = 0, racun = 0}) => {
  const t = useCurrentFrame() / 30, y = waterTop(level), w = (k: number) => Math.sin(t * 3 + k) * 4;
  return (
    <g>
      <clipPath id={`${uid}clip`}><path d={GLASS} /></clipPath>
      {level > 0.01 ? (
        <g clipPath={`url(#${uid}clip)`}>
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}V400H-150Z`} fill="#A9D3D6" opacity={0.5 * (1 - murk)} />
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}V400H-150Z`} fill="#A08A5B" opacity={0.62 * murk} />
          <path d={`M-150 ${y + w(0)}Q-75 ${y + w(1) - 5} 0 ${y + w(2)}T150 ${y + w(3)}V400H-150Z`} fill="#D8434E" opacity={0.6 * racun} />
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

