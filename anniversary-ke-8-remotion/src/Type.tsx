import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { evolvePath } from '@remotion/paths';

export const SERIF = 'Cormorant';
export const SCRIPT = 'Pinyon';
const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const FILL = {
  gold: 'linear-gradient(180deg,#fff8e6 18%,#f6dfae 46%,#d9ad68 70%,#f3d79f 88%)',
  rose: 'linear-gradient(180deg,#fff3ec 18%,#f9cdb9 46%,#dc937b 70%,#f7c9b5 88%)',
};
export type Tone = keyof typeof FILL;

const glyph = (tone: Tone): React.CSSProperties => ({
  display: 'inline-block',
  whiteSpace: 'pre',
  backgroundImage: FILL[tone],
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  // Room for overhanging strokes, which background-clip would otherwise cut.
  padding: '0.25em 0.3em',
  margin: '-0.25em -0.3em',
});

const Row: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
  <div style={{ position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1, filter: 'drop-shadow(0 3px 10px rgba(0,0,0,.75)) drop-shadow(0 0 20px rgba(240,180,110,.32))', ...style }}>{children}</div>
);

/** Letters spring up one by one, blurred in proportion to their speed. */
export const Letters: React.FC<{ text: string; y: number; size: number; at: number; tone?: Tone; italic?: boolean; step?: number; from?: number }> = ({ text, y, size, at, tone = 'gold', italic, step = 1.1, from = 1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const S = (t: number) => spring({ frame: t, fps, config: { damping: 15, stiffness: 130, mass: 0.7 } });
  return (
    <Row y={y} style={{ fontFamily: SERIF, fontWeight: 600, fontStyle: italic ? 'italic' : 'normal', fontSize: size }}>
      {[...text].map((c, i) => {
        const t = f - at - i * step;
        const k = S(t), vel = Math.abs(k - S(t - 1));
        const glint = Math.exp(-Math.pow((f - at - 20 - i * 1.3) / 3.5, 2));
        return (
          <span key={i} style={{ ...glyph(tone), opacity: interpolate(t, [0, 5], [0, 1], CL), transform: `translateY(${(1 - k) * size * 0.75 * from}px) rotate(${(1 - k) * 9 * from}deg) scale(${0.7 + 0.3 * k})`, filter: `blur(${(vel * 24).toFixed(2)}px) brightness(${1 + glint * 0.35})` }}>{c}</span>
        );
      })}
    </Row>
  );
};

/** Words rise from behind an invisible edge. */
export const Masked: React.FC<{ text: string; y: number; size: number; at: number; tone?: Tone; italic?: boolean; step?: number }> = ({ text, y, size, at, tone = 'gold', italic, step = 4 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  return (
    <Row y={y} style={{ fontFamily: SERIF, fontWeight: 600, fontStyle: italic ? 'italic' : 'normal', fontSize: size }}>
      {words.map((w, i) => {
        const k = spring({ frame: f - at - i * step, fps, config: { damping: 20, stiffness: 85, mass: 0.8 } });
        const glint = Math.exp(-Math.pow((f - at - 26 - i * 5) / 5, 2));
        return (
          <span key={i} style={{ display: 'inline-block', padding: '0.12em 0.14em 0.3em', margin: `-0.12em ${i < words.length - 1 ? 0.1 : -0.14}em -0.3em -0.14em`, WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 8%,#000 84%,transparent 100%)', maskImage: 'linear-gradient(180deg,transparent 0,#000 8%,#000 84%,transparent 100%)' }}>
            <span style={{ ...glyph(tone), transform: `translateY(${(1 - k) * 135}%)`, filter: `brightness(${1 + glint * 0.35})` }}>{w}</span>
          </span>
        );
      })}
    </Row>
  );
};

/** Script line written on by a soft travelling edge, so joined letters stay joined. */
export const Written: React.FC<{ text: string; y: number; size: number; at: number; dur?: number; tone?: Tone; after?: React.ReactNode }> = ({ text, y, size, at, dur = 24, tone = 'gold', after }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const p = k * 125 - 12;
  const sheen = interpolate(f, [at + dur - 6, at + dur + 26], [-30, 130], CL);
  const mask = `linear-gradient(100deg,#000 ${p}%,transparent ${p + 12}%)`;
  return (
    <Row y={y} style={{ fontFamily: SCRIPT, fontSize: size, WebkitTextStroke: `1.4px rgba(255,226,180,.6)` }}>
      <span style={{ display: 'inline-flex', alignItems: 'center' }}>
        <span style={{ display: 'inline-block', padding: '0.3em 0.35em', margin: '-0.3em -0.35em', WebkitMaskImage: mask, maskImage: mask }}>
          <span style={{ ...glyph(tone), backgroundImage: `linear-gradient(100deg,transparent ${sheen - 9}%,#fff ${sheen}%,transparent ${sheen + 9}%),${FILL[tone]}` }}>{text}</span>
        </span>
        {after}
      </span>
    </Row>
  );
};

export const HEART = 'M50 90 C18 64 4 46 4 28 C4 13 15 4 27 4 C37 4 46 10 50 20 C54 10 63 4 73 4 C85 4 96 13 96 28 C96 46 82 64 50 90 Z';
export const SmallHeart: React.FC<{ at: number; size: number }> = ({ at, size }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = spring({ frame: f - at, fps, config: { damping: 8, stiffness: 140, mass: 0.6 } });
  const line = evolvePath(interpolate(f, [at - 8, at + 6], [0, 1], CL), HEART);
  const beat = f > at + 14 ? 1 + 0.09 * Math.max(0, Math.sin(((f - at - 14) / 42) * Math.PI * 4)) : 1;
  return (
    <svg viewBox="-6 -6 112 106" width={size} height={size} style={{ marginLeft: size * 0.24, overflow: 'visible', transform: `scale(${beat})` }}>
      <defs><radialGradient id="hg" cx=".34" cy=".26" r=".85"><stop offset="0" stopColor="#ffd9cc" /><stop offset=".35" stopColor="#ee7f78" /><stop offset="1" stopColor="#a52a38" /></radialGradient></defs>
      <path d={HEART} fill="url(#hg)" style={{ transform: `scale(${k})`, transformOrigin: '50px 46px' }} />
      <path d={HEART} fill="none" stroke="#ffe0cf" strokeWidth={2.5} strokeLinecap="round" {...line} />
    </svg>
  );
};

/** Mirrored hairline flourish that draws itself from the centre outwards. */
const SWIRL = 'M0 0 C40 -26 92 -30 134 -10 C166 6 190 14 206 0 C218 -11 204 -27 191 -18 C180 -9 193 8 216 6 C262 2 300 -4 352 0';
export const Flourish: React.FC<{ y: number; at: number; out?: number; scale?: number }> = ({ y, at, out = 9999, scale = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 26], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const o = interpolate(f, [out, out + 10], [1, 0], CL);
  const e = evolvePath(k, SWIRL);
  const d = spring({ frame: f - at, fps: 30, config: { damping: 10 } });
  return (
    <svg width={1080} height={120} viewBox="-540 -60 1080 120" style={{ position: 'absolute', left: 0, top: y - 60, opacity: o * Math.min(1, k * 20), filter: 'drop-shadow(0 0 8px rgba(245,190,120,.6))' }}>
      <defs><linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="352" y2="0"><stop offset="0" stopColor="#fff0cf" /><stop offset=".6" stopColor="#dda968" /><stop offset="1" stopColor="#c57f68" stopOpacity=".3" /></linearGradient></defs>
      <g transform={`scale(${scale})`}>
        {[1, -1].map((s) => <path key={s} transform={`translate(${s * 20} 0) scale(${s} 1)`} d={SWIRL} fill="none" stroke="url(#fl)" strokeWidth={2.6} strokeLinecap="round" {...e} />)}
        <path d="M0 -9 L9 0 L0 9 L-9 0 Z" fill="#ffe7bd" transform={`scale(${d}) rotate(${(1 - d) * 180})`} />
      </g>
    </svg>
  );
};
