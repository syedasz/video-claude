import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, TEBAL} from './theme';
import {CAPTIONS, f, FPS} from './timeline';
import {sp} from './anim';

/** Satu perkataan pada satu masa, ikut suara */
const KATA = CAPTIONS.flat().flatMap(([text, a, b]) => {
  const ws = text.split(' '), n = ws.reduce((k, w) => k + w.length + 1, 0); let t = a;
  return ws.map((w) => { const at = t; t += ((b - a) * (w.length + 1)) / n; return {w, at, end: t}; });
}).map((k, i, all) => ({...k, end: Math.min(k.end + 0.45, all[i + 1]?.at ?? 99)}));

export const Kapsyen: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, k = KATA.find((x) => t >= x.at - 0.03 && t < x.end - 0.03);
  if (!k) return null;
  const p = frame <= f(k.at) ? 0.6 : sp(frame, k.at - 0.05, 12, 320, 0.5), teks = k.w.toUpperCase();
  return (
    <div style={{position: 'absolute', top: 1436, left: 0, right: 0, textAlign: 'center', transform: `scale(${0.8 + 0.2 * p})`, fontFamily: TEBAL, fontSize: 88, lineHeight: '110px', letterSpacing: '0.01em', color: C.kuning,
      WebkitTextStroke: '16px #0B0A08', paintOrder: 'stroke fill', textShadow: '0 0 22px rgba(0,0,0,.7), 0 6px 16px rgba(0,0,0,.6)'} as React.CSSProperties}>{teks}</div>
  );
};
