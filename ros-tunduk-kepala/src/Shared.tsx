import React from 'react';
import {interpolate, interpolateColors, random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS, SCENES} from './timeline';
import {lerp, ramp, soft, sp} from './anim';

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, ...style}}>{children}</svg>
);

/* ───────────── Elemen bersama ───────────── */

const scallop = (r: number, lobes: number) => {
  const pts: string[] = [];
  for (let i = 0; i < lobes; i++) {
    const b = ((i + 1) / lobes) * 6.28318, k = (r * 2 * Math.sin(Math.PI / lobes)) / 2;
    if (!i) pts.push(`M${r} 0`);
    pts.push(`A${k * 1.04} ${k * 1.04} 0 0 1 ${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r).toFixed(1)}`);
  }
  return pts.join('') + 'Z';
};
const DISC = scallop(420, 18);

/** Cakera berbentuk kelopak di belakang subjek; satu objek yang sama sepanjang video */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const B = Object.values(SCENES).slice(1).map((v) => v[0]);
  const at = [0, ...B.flatMap((b) => [b - 0.3, b + 0.4])].map((v) => v * FPS);
  const o = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const y = interpolate(frame, at, [930, 930, 880, 880, 850, 850, 850, 850, 800], o);
  const s = interpolate(frame, at, [1, 1, 1.06, 1.06, 1.06, 1.06, 1.06, 1.06, 1.02], o);
  // Lalu warna kertas di tengah peralihan supaya pink → hijau tidak jadi kelabu
  const [K, P, G] = ['#F6EBDD', C.blushSoft, C.sageSoft];
  const fill = interpolateColors(frame, B.flatMap((b) => [b - 0.35, b, b + 0.4]).map((v) => v * FPS), [P, K, G, G, K, P, P, K, G, G, K, C.blush]);
  return <Svg><g transform={`translate(540 ${y}) rotate(${frame * 0.12}) scale(${s})`}><path d={DISC} fill={fill} /><circle r={392} fill="none" stroke={C.paper} strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" /></g></Svg>;
};

export const DriftingPetals: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Svg>
      {Array.from({length: 11}, (_, i) => {
        const r = (k: string) => random(`${k}${i}`);
        const y = ((r('y') * 2100 + t * (46 + r('v') * 50)) % 2100) - 90;
        const x = (i % 2 ? 40 + r('x') * 150 : 890 + r('x') * 150) + Math.sin(t * 0.9 + i) * 26;
        return <path key={i} transform={`translate(${x} ${y}) rotate(${t * 34 * (i % 2 ? 1 : -1) + i * 50}) scale(${0.5 + r('s') * 0.5} ${(0.5 + r('s') * 0.5) * (0.55 + 0.45 * Math.sin(t * 1.4 + i))})`}
          d="M0 26C-26 10 -22 -24 0 -30C22 -24 26 10 0 26Z" fill={i % 3 ? C.blush : C.rose} opacity={0.6} />;
      })}
    </Svg>
  );
};

/** Bar langkah: satu segmen bagi setiap babak selepas hook */
export const Stepper: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, p = soft(frame, Object.values(SCENES)[1][0] + 0.05);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 172, left: 80, right: 80, display: 'flex', gap: 14, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
      {(Object.keys(SCENES).slice(1) as (keyof typeof SCENES)[]).map((id) => {
        const [a, b] = SCENES[id];
        return <div key={id} style={{flex: 1, height: 12, borderRadius: 6, background: C.kraftSoft, overflow: 'hidden'}}>
          <div style={{height: '100%', borderRadius: 6, background: C.rose, width: `${Math.max(0, Math.min(1, (t - a) / (b - a))) * 100}%`}} />
        </div>;
      })}
    </div>
  );
};

/** Teks yang naik dari sebalik garisan, perkataan demi perkataan */
export const Rise: React.FC<{text: string; at: number; out: number; style: React.CSSProperties; gap?: number}> = ({text, at, out, style, gap = 0.07}) => {
  const frame = useCurrentFrame(), q = ramp(frame, out, out + 0.28);
  return (
    <div style={style}>
      {text.split(' ').map((w, i) => (
        <React.Fragment key={i}>
          <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', padding: '0.04em 0.05em 0.16em', margin: '-0.04em -0.05em -0.16em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - sp(frame, at + i * gap, 16, 130)) * 125 - q * 160}%)`}}>{w}</span>
          </span>{' '}
        </React.Fragment>
      ))}
    </div>
  );
};

export const Header: React.FC<{tag: string; title: string; at: number; out: number; color: string}> = ({tag, title, at, out, color}) => {
  const frame = useCurrentFrame();
  if (frame < f(at) || frame > f(out + 0.35)) return null;
  const p = sp(frame, at, 14, 160), q = ramp(frame, out, out + 0.25);
  return (
    <div style={{position: 'absolute', top: 220, left: 80, right: 80, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: color, color: '#fff', fontFamily: BODY, fontWeight: 800, fontSize: 36, padding: '8px 28px 10px', borderRadius: 40, transform: `scale(${p * (1 - q)}) rotate(${(1 - p) * -8}deg)`}}>{tag}</div>
      <Rise text={title} at={at + 0.1} out={out} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 98, lineHeight: 1.08, color: C.ink, letterSpacing: '-0.03em', marginTop: 8}} />
    </div>
  );
};

/** Tanda harga kraft yang berayun pada tali */
export const PriceTag: React.FC<{at: number; out: number; x: number; y: number; size?: number; top: string; main: string; below?: string}> = ({at, out, x, y, size = 1, top, main, below}) => {
  const frame = useCurrentFrame(), p = sp(frame, at, 9, 130), q = ramp(frame, out, out + 0.25);
  if (p <= 0 || q >= 1) return null;
  const age = Math.max(0, frame / FPS - at), swing = 8 + Math.sin(age * 5.2) * 17 * Math.exp(-age * 1.1) + Math.sin(age * 1.8) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${p * (1 - q) * size})`}>
      <path d="M0 0C-34 -46 34 -46 0 0" fill="none" stroke={C.kraftDeep} strokeWidth={6} />
      <path d="M-34 -8L34 -8L132 62V236Q132 252 116 252H-116Q-132 252 -132 236V62Z" transform="translate(5 11)" fill={C.ink} opacity={0.15} />
      <path d="M-34 -8L34 -8L132 62V236Q132 252 116 252H-116Q-132 252 -132 236V62Z" fill={C.ink} />
      <path d="M-29 6L29 6L118 69V230Q118 238 110 238H-110Q-118 238 -118 230V69Z" fill="none" stroke={C.kraft} strokeWidth={2.5} strokeDasharray="7 7" />
      <circle cy={20} r={11} fill={C.cream} />
      <text y={98} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={31} fill={C.kraftSoft} letterSpacing={1}>{top}</text>
      {below ? <text y={214} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={38} fill={C.kraftSoft} letterSpacing={1}>{below}</text> : null}
      <text y={below ? 158 : 190} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={main.length > 3 ? 82 : 110} fill={C.blush} letterSpacing={-3}>{main}</text>
    </g>
  );
};

/* ───────────── Sparkle dan butang CTA ───────────── */
const star = 'M0 -30C3 -8 8 -3 30 0C8 3 3 8 0 30C-3 8 -8 3 -30 0C-8 -3 -3 -8 0 -30Z';
export const BurstBehind: React.FC = () => {
  const frame = useCurrentFrame(), p = ramp(frame, CUE.burst, CUE.burst + 0.9, (x) => 1 - (1 - x) ** 3);
  if (p <= 0) return null;
  return (
    <Svg><g transform="translate(540 760)">
      {Array.from({length: 24}, (_, i) => {
        const a = (i / 24) * 6.2832, r1 = 250 + p * 290, r0 = lerp(120, r1, p);
        return <path key={i} d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0}L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke={i % 2 ? C.rose : C.kraft} strokeWidth={9} strokeLinecap="round" opacity={p < 1 ? 1 : 0} />;
      })}
    </g></Svg>
  );
};
export const Sparkles: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  return (
      <g>
        {Array.from({length: 30}, (_, i) => {
          const a = i * 2.39996, dist = 330 + random(`d${i}`) * 230, s0 = CUE.burst + random(`t${i}`) * 0.25;
          const p = ramp(frame, s0, s0 + 0.8, (x) => 1 - (1 - x) ** 3);
          const tw = i < 12 ? 0.55 + 0.45 * Math.sin(t * 5 + i * 2) : 1 - ramp(frame, s0 + 0.7, s0 + 1.4);
          const x = 540 + Math.cos(a) * dist * p, y = 760 + Math.sin(a) * dist * p * 0.8;
          if (p <= 0 || (i < 12 && y < 420) || (i < 12 && y > 1180)) return null;
          return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 20 * p}) scale(${(0.5 + random(`z${i}`) * 0.75) * Math.max(0, tw)})`} d={star} fill={[C.rose, C.paper, C.kraftDeep][i % 3]} stroke={i % 3 === 1 ? C.rose : 'none'} strokeWidth={3} />;
        })}
      </g>
  );
};
const ICON: Record<string, React.ReactNode> = {
  save: <path d="M-12 -17H12V17L0 7L-12 17Z" fill="currentColor" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />,
  cuba: <path d="M-18 -15H18V9H-2L-12 18V9H-18Z" fill="currentColor" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />,
  follow: <path d="M0 -15V15M-15 0H15" stroke="currentColor" strokeWidth={7} strokeLinecap="round" />,
};
export const Pills: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  return (
      <div style={{position: 'absolute', top: 1250, left: 60, right: 60, display: 'flex', justifyContent: 'center', gap: 20}}>
        {([['save', 'SAVE', CUE.save, C.ink, '#fff'], ['cuba', 'CUBA BUAT', CUE.cuba, C.roseDeep, '#fff'], ['follow', 'FOLLOW', CUE.follow, C.paper, C.ink]] as const).map(([id, label, hit, bg, fg], i) => {
          const p = sp(frame, CUE.pills + i * 0.12, 11, 150), h = Math.max(0, t - hit), pulse = h > 0 && h < 0.5 ? Math.sin((h / 0.5) * Math.PI) * 0.08 : 0;
          return (
            <div key={id} style={{display: 'flex', alignItems: 'center', gap: 8, height: 92, padding: '0 28px 0 20px', borderRadius: 50, background: bg, color: fg, border: `4px solid ${id === 'follow' ? C.ink : bg}`, fontFamily: BODY, fontWeight: 800, fontSize: 37, whiteSpace: 'nowrap', transform: `translateY(${(1 - p) * 80}px) scale(${p * (1 + pulse)})`, zIndex: pulse ? 2 : 1}}>
              <svg width={40} height={40} viewBox="-24 -24 48 48">{ICON[id]}</svg>{label}
            </div>
          );
        })}
      </div>
  );
};

/** Label berbentuk pil dalam SVG */
export const Tag: React.FC<{x: number; y: number; p: number; text: string; bg?: string; fg?: string; size?: number; rot?: number; serif?: boolean}> = ({x, y, p, text, bg = C.ink, fg = '#fff', size = 44, rot = 0, serif}) => {
  if (p <= 0.01) return null;
  const w = text.length * size * (serif ? 0.5 : 0.57) + size * 1.5, h = size * 1.75;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={C.paper} strokeWidth={6} />
      <text y={size * 0.34} textAnchor="middle" fontFamily={serif ? DISPLAY : BODY} fontStyle={serif ? 'italic' : undefined} fontWeight={serif ? 600 : 800} fontSize={size} fill={fg}>{text}</text>
    </g>
  );
};
/** Cop getah: jatuh besar kemudian melekat */
export const Cop: React.FC<{x: number; y: number; at: number; out: number; text: string; color: string; size?: number; rot?: number}> = ({x, y, at, out, text, color, size = 96, rot = -8}) => {
  const frame = useCurrentFrame(), p = sp(frame, at, 14, 220), q = ramp(frame, out, out + 0.25);
  if (p <= 0 || q >= 1) return null;
  const w = text.length * size * 0.7 + size * 0.9, h = size * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2 - p})`} opacity={Math.min(1, p * 1.6) * (1 - q)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={C.paper} stroke={color} strokeWidth={11} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={12} fill="none" stroke={color} strokeWidth={3} />
      <text y={size * 0.35} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};
