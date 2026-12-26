import React from 'react';
import {random} from 'remotion';
import {C} from './theme';

export const OREN = '#E07B1F', OREN2 = '#A94C0E';
export const DAUN = 'M0 0C-44 -40 -52 -150 0 -230C52 -150 44 -40 0 0Z';
export const LilyDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="tepal" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#D5DDA6" /><stop offset="0.2" stopColor="#F08FAC" /><stop offset="0.55" stopColor="#F9C6D3" /><stop offset="1" stopColor="#FFF6F6" /></linearGradient>
    <linearGradient id="tepal2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#C3CF92" /><stop offset="0.25" stopColor="#E27C9C" /><stop offset="0.65" stopColor="#F3B2C3" /><stop offset="1" stopColor="#FBE3E7" /></linearGradient>
  </defs></svg>
);
const TEPAL = 'M0 8C-34 -14 -84 -84 -64 -146C-52 -182 -20 -200 0 -216C20 -200 52 -182 64 -146C84 -84 34 -14 0 8Z';
const Tepal: React.FC<{a: number; back?: boolean; o: number; k: number}> = ({a, back, o, k}) => (
  <g transform={`rotate(${a}) scale(${(back ? 0.8 : 1) * (0.35 + 0.65 * o)} ${0.72 + 0.28 * o})`}>
    <path d={TEPAL} fill={`url(#${back ? 'tepal2' : 'tepal'})`} stroke="#C86582" strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M-5 -30C-9 -90 -5 -150 0 -196C5 -150 9 -90 5 -30Z" fill="#E0708F" opacity={0.55} />
    {Array.from({length: 13}, (_, i) => { const r = (n: string) => random(`${n}${k}-${i}`), y = -42 - r('y') * 84; return <ellipse key={i} cx={(r('x') - 0.5) * 78 * Math.min(1, -y / 90)} cy={y} rx={2.6 + r('s') * 2} ry={3.6 + r('s') * 2} fill="#A83A5C" opacity={0.75} />; })}
  </g>
);
/** Sudut enam stamen dan kedudukan hujungnya (anter) */
export const STAMEN = [18, 78, 138, 198, 258, 318];
export const hujung = (i: number, sway = 0): [number, number] => { const a = ((STAMEN[i] + sway) * Math.PI) / 180; return [Math.sin(a) * 92, -Math.cos(a) * 92]; };
export const Anter: React.FC = () => (
  <g><rect x={-27} y={-10} width={54} height={20} rx={10} fill={OREN2} /><rect x={-25} y={-10} width={50} height={14} rx={7} fill={OREN} />
    {Array.from({length: 11}, (_, i) => <circle key={i} cx={-24 + i * 4.8} cy={(i % 3) * 6 - 8} r={3} fill={i % 2 ? '#F5A64A' : '#C9630F'} />)}</g>
);
/** Lily mekar, jejari 216. ada[i] = anter masih ada; o = bukaan kelopak; sway = goyangan stamen */
export const Lily: React.FC<{ada?: boolean[]; o?: number; sway?: (i: number) => number}> = ({ada, o = 1, sway = () => 0}) => (
  <g>
    <circle cx={6} cy={14} r={150 * o} fill={C.ink} opacity={0.1} />
    {[60, 180, 300].map((a, k) => <Tepal key={a} a={a} back o={o} k={k} />)}
    {[0, 120, 240].map((a, k) => <Tepal key={a} a={a} o={o} k={k + 3} />)}
    <circle r={20} fill="#BFCB86" /><circle r={11} fill="#98A95F" />
    {STAMEN.map((a, i) => { const [x, y] = hujung(i, sway(i)); return <path key={a} d={`M0 0Q${x * 0.55 + y * 0.12} ${y * 0.55 - x * 0.12} ${x} ${y}`} fill="none" stroke="#DDE6B8" strokeWidth={7} strokeLinecap="round" />; })}
    <path d="M0 0Q14 -30 6 -66" fill="none" stroke="#B6C880" strokeWidth={11} strokeLinecap="round" /><circle cx={6} cy={-70} r={12} fill="#8E5A78" />
    {STAMEN.map((a, i) => { if (ada && !ada[i]) return null; const [x, y] = hujung(i, sway(i)); return <g key={a} transform={`translate(${x} ${y}) rotate(${a + sway(i) * 2})`}><Anter /></g>; })}
  </g>
);
