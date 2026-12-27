import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Kind, KINDS} from './flowers';
import {lerp} from './anim';

const LEAF = 'M0 0C-46 -18 -54 -92 0 -124C54 -92 46 -18 0 0Z';
/** Daun; pangkal di (0,0). reput 0 = hijau segar, 1 = coklat berlubang */
export const Daun: React.FC<{reput?: number}> = ({reput = 0}) => {
  const isi = interpolateColors(reput, [0, 0.5, 1], ['#7D9C82', '#A39A55', '#7B5B31']), tepi = interpolateColors(reput, [0, 1], ['#4C6853', '#523A1C']);
  return (
    <g transform={`scale(${1 - 0.12 * reput} ${1 - 0.18 * reput}) rotate(${reput * 9})`}>
      <path d={LEAF} fill={isi} stroke={tepi} strokeWidth={5} strokeLinejoin="round" /><path d="M0 -4V-104M0 -36L-22 -54M0 -36L22 -54M0 -66L-19 -84M0 -66L19 -84" fill="none" stroke={tepi} strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" />
      {[[-20, -40, 9], [18, -74, 11], [-10, -96, 7], [22, -34, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * Math.max(0, Math.min(1, reput * 2.4 - 0.7 - i * 0.2))} fill="#8E7D50" stroke={tepi} strokeWidth={3} />)}
    </g>
  );
};
export const Kuman: React.FC<{i?: number}> = ({i = 0}) => {
  const t = useCurrentFrame() / 30, [a, b] = [['#A9BF5B', '#70832F'], ['#C9A7D8', '#7C5594'], ['#EBA98F', '#A85A3C']][i % 3], blink = (t + i * 0.37) % 2.1 < 0.12 ? 0.12 : 1;
  return <g transform={`rotate(${Math.sin(t * 4 + i) * 9})`}>{Array.from({length: 9}, (_, k) => <g key={k} transform={`rotate(${k * 40})`}><path d="M0 -38V-54" stroke={b} strokeWidth={7} /><circle cy={-57} r={7} fill={b} /></g>)}<circle r={42} fill={a} stroke={b} strokeWidth={5} /><ellipse cx={-14} cy={-7} rx={7} ry={8 * blink} fill={C.ink} /><ellipse cx={14} cy={-7} rx={7} ry={8 * blink} fill={C.ink} /><path d="M-15 12Q0 26 15 12" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /></g>;
};
/** Wap bau; (0,0) = tempat bau keluar */
export const Bau: React.FC<{p: number; n?: number}> = ({p}) => {
  const t = useCurrentFrame() / 30;
  return <g fill="none" stroke="#93A04E" strokeLinecap="round">{[-226, -176, 176, 226].map((x, i) => { const u = (t * 0.42 + i * 0.29) % 1, y = lerp(60, -210, u); return <path key={x} d={`M${x + Math.sin(t * 2 + i) * 6} ${y + 62}q-26 -26 0 -52t0 -52t0 -52`} strokeWidth={13} opacity={Math.sin(u * Math.PI) * 0.75 * p} />; })}</g>;
};
export const Lalat: React.FC<{i: number}> = ({i}) => {
  const t = useCurrentFrame() / 30;
  return <g transform={`translate(${Math.sin(t * 1.9 + i * 2) * 70} ${Math.cos(t * 2.7 + i) * 44}) rotate(${Math.sin(t * 2 + i) * 24})`}><ellipse cx={-11} cy={-13} rx={15} ry={9} transform={`rotate(${30 + Math.sin(t * 60) * 22} -11 -13)`} fill="#fff" stroke={C.sage} strokeWidth={2.5} opacity={0.85} /><ellipse cx={11} cy={-13} rx={15} ry={9} transform={`rotate(${-30 - Math.sin(t * 60) * 22} 11 -13)`} fill="#fff" stroke={C.sage} strokeWidth={2.5} opacity={0.85} /><ellipse rx={12} ry={10} fill={C.ink} /><circle cx={0} cy={-10} r={6} fill={C.ink} /></g>;
};
/** Setangkai bunga; (0,0) = hujung tangkai */
export const Setangkai: React.FC<{kind: Kind; h: number; r: number}> = ({kind, h, r}) => {
  const K = KINDS[kind];
  return <g><path d={`M0 0Q8 ${-h / 2} 0 ${-h}`} fill="none" stroke={C.sageDeep} strokeWidth={21} /><path d={`M0 0Q8 ${-h / 2} 0 ${-h}`} fill="none" stroke="#8DAA8C" strokeWidth={14} />
    <g transform={`translate(4 ${-h * 0.5}) rotate(-52) scale(.95)`}><Daun /></g><g transform={`translate(4 ${-h * 0.62}) rotate(50) scale(.85)`}><Daun /></g><g transform={`translate(0 ${-h}) scale(${r / 100})`}><K /></g></g>;
};
export const Span: React.FC = () => <g><rect x={-66} y={-40} width={132} height={80} rx={20} fill="#F4C56B" stroke="#C98F2E" strokeWidth={5} /><path d="M-66 14H66V20Q66 40 46 40H-46Q-66 40 -66 20Z" fill={C.sage} stroke={C.sageDeep} strokeWidth={5} />{[-40, -12, 18, 44].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? -18 : -6} r={7} fill="#C98F2E" opacity={0.55} />)}</g>;
/** Botol sabun; muncung di (0,0) bila tidak dipusing */
export const Sabun: React.FC = () => <g strokeLinejoin="round"><path d="M-10 0H10V30H-10Z" fill={C.paper} stroke={C.roseDeep} strokeWidth={5} /><rect x={-30} y={28} width={60} height={30} rx={8} fill={C.roseDeep} /><path d="M-30 58Q-72 78 -72 126V268Q-72 292 -48 292H48Q72 292 72 268V126Q72 78 30 58Z" fill={C.blush} stroke={C.roseDeep} strokeWidth={5} /><rect x={-54} y={146} width={108} height={84} rx={14} fill={C.paper} /><text y={201} textAnchor="middle" fontFamily="DM Sans" fontWeight={800} fontSize={32} fill={C.roseDeep}>SABUN</text></g>;
/** Jag kecil; bibir tuang di (0,0), badan ke kanan */
export const JagTuang: React.FC = () => <g strokeLinejoin="round" strokeLinecap="round"><path d="M214 40C300 30 300 210 204 214" fill="none" stroke={C.sage} strokeWidth={28} /><path d="M214 40C300 30 300 210 204 214" fill="none" stroke={C.paper} strokeWidth={15} /><path d="M0 0Q44 14 40 50L22 230Q22 262 56 262H176Q208 262 208 230L222 0Z" fill="#E3F1F2" stroke={C.sage} strokeWidth={7} /><path d="M35 90L22 230Q22 262 56 262H176Q208 262 208 230L216 90Z" fill="#A9D3D6" opacity={0.6} /><path d="M184 60L176 210" stroke="#fff" strokeWidth={12} opacity={0.85} /></g>;
