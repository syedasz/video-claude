import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Gerbera} from './flowers';

/** Muka comel pada tengah gerbera. mood -1 = sedih, 1 = gembira */
const Face: React.FC<{mood: number; look?: number}> = ({mood, look = 0}) => {
  const t = useCurrentFrame() / 30, blink = t % 2.6 > 2.48 ? 0.15 : 1;
  return (
    <g>
      <circle r={35} fill="#5A2B34" />
      <circle r={35} fill="none" stroke="#F2CF8D" strokeWidth={5} strokeDasharray="4 4" />
      {[-12, 12].map((x) => <g key={x} transform={`translate(${x} -6) scale(1 ${blink})`}><ellipse rx={7.5} ry={8.5} fill="#fff" /><circle cx={look * 2.5} cy={mood < 0 ? 3 : 0} r={4.4} fill={C.ink} /></g>)}
      <path d={`M-9 ${13 - mood * 3}Q0 ${13 + mood * 8} 9 ${13 - mood * 3}`} fill="none" stroke="#FBD9DF" strokeWidth={4} strokeLinecap="round" />
      {mood < -0.3 ? <path d="M-21 -15L-8 -20M21 -15L8 -20" stroke="#FBD9DF" strokeWidth={3} strokeLinecap="round" /> : null}
    </g>
  );
};

/**
 * Gerbera bertangkai yang boleh membongkok. (0,0) = hujung bawah tangkai, tumbuh ke atas.
 * bend = darjah lengkungan; bahagian bawah `firm` (0..1 panjang tangkai) kekal lurus kerana disokong straw.
 */
export const Stemmed: React.FC<{len: number; r: number; bend: number; firm?: number; mood?: number; hue?: number; children?: React.ReactNode; cut?: number}> = ({len, r, bend, firm = 0.4, mood = 0, hue = 0, children, cut = 0}) => {
  const N = 40, pts: [number, number][] = [[0, -cut]];
  let x = 0, y = 0, a = 0;
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N, k = Math.max(0, Math.min(1, (u - firm) / Math.max(0.12, (1 - firm) * 0.75)));
    a = bend * k * k * (3 - 2 * k) * (Math.PI / 180);
    x += (Math.sin(a) * len) / N; y -= (Math.cos(a) * len) / N;
    if (-y > cut) pts.push([x, y]);
  }
  const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(''), deg = (a * 180) / Math.PI;
  return (
    <g>
      <path d={d} fill="none" stroke={C.sageDeep} strokeWidth={r * 0.17} strokeLinejoin="round" /><path d={d} fill="none" stroke="#8FAE94" strokeWidth={r * 0.08} strokeLinejoin="round" />
      {children}
      <g transform={`translate(${x} ${y}) rotate(${deg * 0.55}) scale(${r / 100})`}>
        <g style={hue ? {filter: `hue-rotate(${hue}deg) saturate(1.25)`} : undefined}><Gerbera /></g>
        <g transform={`translate(${deg * 0.05} ${deg * 0.07}) rotate(${-deg * 0.3})`}><Face mood={mood} look={deg > 20 ? 1 : 0} /></g>
      </g>
    </g>
  );
};

/** Straw lut sinar. (0,0) = tengah bukaan atas, memanjang ke bawah */
export const Straw: React.FC<{len: number; w?: number; back?: boolean}> = ({len, w = 46, back}) => back ? (
  <g><path d={`M${-w / 2} 0V${len}H${w / 2}V0Z`} fill="#E4F2F4" opacity={0.65} /><ellipse rx={w / 2} ry={w * 0.17} fill="#CFE6EA" /></g>
) : (
  <g>
    <path d={`M${-w / 2} 0V${len}A${w / 2} ${w * 0.17} 0 0 0 ${w / 2} ${len}V0A${w / 2} ${w * 0.17} 0 0 1 ${-w / 2} 0Z`} fill="#CDE7EC" fillOpacity={0.36} stroke="#6FA5B3" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w / 2} 0A${w / 2} ${w * 0.17} 0 0 1 ${w / 2} 0`} fill="none" stroke="#6FA5B3" strokeWidth={5} />
    <path d={`M${-w * 0.27} ${w * 0.5}V${len - w * 0.4}`} stroke="#fff" strokeWidth={w * 0.15} strokeLinecap="round" opacity={0.95} />
  </g>
);
