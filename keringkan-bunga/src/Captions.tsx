import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C} from './theme';
import {CAPTIONS, f, FPS} from './timeline';
import {sp} from './anim';

type Word = {text: string; at: number; end: number};
/** Pecahkan setiap potongan kepada perkataan, masa ikut panjang perkataan */
const PAGES = CAPTIONS.map((chunks) =>
  chunks.flatMap(([text, a, b]): Word[] => {
    const ws = text.split(' '), total = ws.reduce((n, w) => n + w.length + 1, 0);
    let t = a;
    return ws.map((w) => { const at = t; t += ((b - a) * (w.length + 1)) / total; return {text: w, at, end: t}; });
  }));

export const Captions: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  let page = -1;
  PAGES.forEach((p, i) => { if (frame >= f(p[0].at - 0.1)) page = i; });
  if (page < 0) return null;
  const words = PAGES[page], start = words[0].at - 0.1, p = sp(frame, start, 18, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 110, right: 110, top: 1392, height: 176, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{
        background: C.paper, borderRadius: 30, padding: '18px 30px 22px', maxWidth: 830, textAlign: 'center', textWrap: 'balance',
        boxShadow: '0 10px 0 rgba(201,178,153,.45)', border: `3px solid ${C.kraft}`,
        fontFamily: BODY, fontWeight: 800, fontSize: 52, lineHeight: 1.24, color: C.ink, letterSpacing: '-0.015em',
        transform: `translateY(${(1 - p) * 26}px) scale(${0.95 + 0.05 * p})`, opacity: Math.min(1, p * 2),
      } as React.CSSProperties}>
        {words.map((w, i) => {
          const on = t >= w.at && t < w.end;
          return (
            <React.Fragment key={i}>
              <span style={{borderRadius: 12, padding: '0 7px', margin: '0 -7px', background: on ? C.blush : 'transparent', opacity: t >= w.at ? 1 : 0.5}}>{w.text}</span>{' '}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
