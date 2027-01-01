import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Ros} from './Boke';

const line = {stroke: C.ink, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const Titis: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M0 -50C26 -14 38 4 38 24A38 38 0 0 1 -38 24C-38 4 -26 -14 0 -50Z" fill="#8CC7DC" stroke="#3F7F97" strokeWidth={6} /><path d="M-20 22A20 20 0 0 0 -4 42" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>;

/** Kanta pembesar: kelopak ros dengan urat dan embun */
export const Kanta: React.FC = () => (
  <g>
    <path d="M112 112L214 214" stroke={C.ink} strokeWidth={50} strokeLinecap="round" /><path d="M118 118L212 212" stroke={C.kraftDeep} strokeWidth={36} strokeLinecap="round" />
    <clipPath id="kanta"><circle r={146} /></clipPath><circle r={150} fill={C.blushSoft} />
    <g clipPath="url(#kanta)"><g transform="translate(-60 84) scale(2.7)"><Ros c="pink" /></g>
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M-60 84Q${-90 + i * 24} ${-40 - (i % 2) * 12} ${-170 + i * 36} -170`} fill="none" stroke="#B24A6C" strokeOpacity={0.3} strokeWidth={3} />)}
      {[[-54, -62, 20], [40, -88, 14], [72, 6, 23], [-2, -12, 11], [-96, 18, 13]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={r} fill="#DFF3F8" fillOpacity={0.72} stroke="#7FB4C6" strokeWidth={3} /><circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.26} fill="#fff" /></g>)}
    </g>
    <circle r={150} fill="none" stroke={C.ink} strokeWidth={28} /><circle r={150} fill="none" stroke={C.kraft} strokeWidth={17} /><path d="M-104 -50A116 116 0 0 1 -50 -104" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={13} strokeLinecap="round" />
  </g>
);
/** Bekas siram menghala ke kiri; muncung di (-196,-62) */
export const Siram: React.FC = () => (
  <g><path d="M84 -54C176 -84 176 72 82 56" fill="none" stroke={C.ink} strokeWidth={32} /><path d="M84 -54C176 -84 176 72 82 56" fill="none" stroke={C.sageDeep} strokeWidth={20} />
    <path d="M-76 40L-176 -74L-154 -92L-70 -20Z" fill={C.sage} {...line} /><path d="M-212 -66L-148 -118L-134 -98L-196 -46Z" fill={C.sageDeep} {...line} />
    <path d="M-84 -78H84L96 92Q0 112 -96 92Z" fill={C.sage} {...line} /><ellipse cy={-78} rx={84} ry={15} fill={C.sageDeep} {...line} /><path d="M-58 -42L-64 58" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} strokeLinecap="round" /></g>
);
export const Gunting: React.FC<{open: number}> = ({open}) => <g>{[1, -1].map((d) => <g key={d} transform={`rotate(${d * open}) scale(1 ${d})`}><path d="M22 -13C-60 -17 -120 -9 -170 3C-120 9 -60 11 22 9Z" fill={d > 0 ? '#DDE3E1' : '#C6CFCC'} {...line} strokeWidth={4} /><ellipse cx={96} cy={34} rx={58} ry={36} transform="rotate(16 96 34)" fill="none" stroke={C.ink} strokeWidth={28} /><ellipse cx={96} cy={34} rx={58} ry={36} transform="rotate(16 96 34)" fill="none" stroke={C.rose} strokeWidth={20} /></g>)}<circle r={11} fill={C.paper} stroke={C.ink} strokeWidth={4} /></g>;
/** Berus habuk, bulu ke bawah */
export const Berus: React.FC = () => (
  <g><path d="M-14 -250Q0 -268 14 -250L20 -70H-20Z" fill={C.kraft} {...line} /><circle cy={-226} r={7} fill={C.ink} /><rect x={-66} y={-78} width={132} height={44} rx={14} fill={C.roseDeep} {...line} />
    <path d="M-62 -34C-70 20 -88 46 -96 66L-62 56L-38 74L-12 58L12 76L36 58L62 72L94 62C82 40 70 16 62 -34Z" fill="#F3E3C8" {...line} />{[-36, -10, 14, 38].map((x) => <path key={x} d={`M${x} -20L${x * 1.3} 44`} stroke={C.kraftDeep} strokeWidth={4} strokeLinecap="round" />)}</g>
);
export const Pasu: React.FC = () => <g><path d="M-132 -20H132L104 196Q0 214 -104 196Z" fill={C.paper} {...line} /><path d="M-118 64Q-88 40 -59 64T0 64T59 64T118 64" fill="none" stroke="#9C86BC" strokeWidth={9} strokeLinecap="round" /><path d="M-144 -42H144V4H-144Z" fill={C.paper} {...line} /><path d="M60 24L46 184Q84 188 100 180L120 24Z" fill={C.ink} opacity={0.07} /></g>;
/** Kalendar dinding; n = bilangan helaian yang sudah diselak (pecahan = sedang diselak) */
const BULAN = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL'];
export const Kalendar: React.FC<{n: number}> = ({n}) => {
  const i = Math.min(BULAN.length - 1, Math.floor(n)), u = n - Math.floor(n);
  const muka = (b: string) => <><rect x={-96} y={-70} width={192} height={176} rx={14} fill={C.paper} {...line} /><text y={-4} textAnchor="middle" fontFamily='"DM Sans"' fontWeight={800} fontSize={58} fill={C.ink}>{b}</text>{Array.from({length: 10}, (_, k) => <circle key={k} cx={-64 + (k % 5) * 32} cy={32 + Math.floor(k / 5) * 36} r={9} fill={k === 3 ? C.rose : C.kraftSoft} />)}</>;
  return <g><path d="M-50 -110L0 -160L50 -110" fill="none" stroke={C.ink} strokeWidth={6} /><circle cy={-162} r={9} fill={C.ink} />{muka(BULAN[Math.min(BULAN.length - 1, i + 1)])}{u > 0.01 ? <g transform={`translate(0 -70) scale(1 ${1 - u}) translate(0 70)`} opacity={1 - u * 0.6}>{muka(BULAN[i])}</g> : i === 0 ? muka(BULAN[0]) : null}<path d="M-100 -74V-98Q-100 -112 -86 -112H86Q100 -112 100 -98V-74Z" fill={C.roseDeep} {...line} />{[-50, 50].map((x) => <rect key={x} x={x - 7} y={-126} width={14} height={36} rx={7} fill={C.kraft} stroke={C.ink} strokeWidth={4} />)}</g>;
};
/** Ikon bulat bawah piring neraca */
export const IkonHari: React.FC = () => <g><circle r={74} fill={C.paper} stroke={C.roseDeep} strokeWidth={7} /><path d="M0 40C-64 -4 -42 -52 0 -22C42 -52 64 -4 0 40Z" fill={C.roseDeep} /></g>;
export const IkonHias: React.FC = () => <g><circle r={74} fill={C.paper} stroke="#7D67A0" strokeWidth={7} /><rect x={-44} y={-36} width={88} height={70} rx={6} fill={C.kraftSoft} stroke="#7D67A0" strokeWidth={9} /><path d="M-36 26L-12 -4L6 14L18 4L36 26Z" fill={C.sage} /><circle cx={18} cy={-14} r={8} fill="#F2C14E" /></g>;
export const Denyut = (at: number) => { const t = useCurrentFrame() / 30 - at; return t > 0 && t < 0.5 ? Math.sin((t / 0.5) * Math.PI) : 0; };
