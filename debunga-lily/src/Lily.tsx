import React from 'react';
import {random} from 'remotion';
import {C} from './theme';

export const OREN = '#E07B1F', OREN2 = '#A94C0E';
const LEAF = 'M0 0C-44 -40 -52 -150 0 -230C52 -150 44 -40 0 0Z';
export const LilyDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="tepal" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#D5DDA6" /><stop offset="0.2" stopColor="#F08FAC" /><stop offset="0.55" stopColor="#F9C6D3" /><stop offset="1" stopColor="#FFF6F6" /></linearGradient>
    <linearGradient id="tepal2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#C3CF92" /><stop offset="0.25" stopColor="#E27C9C" /><stop offset="0.65" stopColor="#F3B2C3" /><stop offset="1" stopColor="#FBE3E7" /></linearGradient>
    <linearGradient id="kain" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#EFE8DE" /></linearGradient>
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
/** Tangkai lily dengan daun panjang dan sekuntum kudup, dari (0,0) ke bawah */
export const Batang: React.FC<{len: number}> = ({len}) => (
  <g>
    <path d={`M0 0Q-20 ${len * 0.5} 0 ${len}`} fill="none" stroke={C.sageDeep} strokeWidth={15} strokeLinecap="round" />
    {[[0.42, -64, 0.72], [0.5, 58, 0.78], [0.72, -52, 0.8], [0.8, 60, 0.7]].map(([u, a, s], i) => <g key={i} transform={`translate(${-36 * u * (1 - u)} ${len * u}) rotate(${a}) scale(${s})`}><path d={LEAF} fill={`url(#${i % 2 ? 'leafA' : 'leafB'})`} stroke={C.sageDeep} strokeWidth={2.5} /><path d="M0 -8V-206" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={3} /></g>)}
  </g>
);

const BAJU = 'M-98 -262L-190 -232L-286 -104L-204 -42L-168 -88C-160 20 -166 160 -172 262H172C166 160 160 20 168 -88L204 -42L286 -104L190 -232L98 -262C62 -206 -62 -206 -98 -262Z';
/** Baju-T putih, (0,0) = tengah; lebar 572, tinggi 524 */
export const Baju: React.FC = React.memo(() => (
  <g>
    <path d={BAJU} transform="translate(7 14)" fill={C.ink} opacity={0.1} />
    <path d={BAJU} fill="url(#kain)" stroke={C.kraftDeep} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-98 -262C-62 -206 62 -206 98 -262L82 -267C50 -228 -50 -228 -82 -267Z" fill="#E9DFD1" stroke={C.kraftDeep} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-106 -248C-68 -184 68 -184 106 -248" fill="none" stroke={C.kraft} strokeWidth={4} strokeDasharray="9 7" />
    <path d="M-268 -100L-206 -56M268 -100L206 -56M-166 240H166" fill="none" stroke={C.kraft} strokeWidth={4} strokeDasharray="9 7" />
    <path d="M-168 -88C-150 -120 -148 -150 -152 -178M168 -88C150 -120 148 -150 152 -178M-128 214C-118 150 -132 110 -120 60M118 206C104 140 124 96 112 40M-60 230C-54 196 -64 176 -58 150" fill="none" stroke="#D9CCBA" strokeWidth={7} strokeLinecap="round" />
  </g>
));
/** Kesan debunga pada kain, 0→1; pusat (0,0), kira-kira 200 x 150 */
export const TITIK = Array.from({length: 46}, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / 46); return {x: Math.cos(a) * q * 104 + (random(`tx${i}`) - 0.5) * 16, y: Math.sin(a) * q * 74 + (random(`ty${i}`) - 0.5) * 14, r: 5 + random(`tr${i}`) * 9 * (1.2 - q * 0.5), c: ['#E07B1F', '#F09A3A', '#C9630F'][i % 3]}; });
export const Kesan: React.FC<{k: (i: number) => number; smear: number}> = ({k, smear}) => (
  <g>
    <g opacity={smear}><path d="M-88 -8C-92 -50 -36 -62 6 -56C58 -64 96 -34 90 6C88 48 34 58 -8 52C-54 60 -86 34 -88 -8Z" fill="#F0A24A" opacity={0.42} /><path d="M-54 -4C-54 -30 -20 -38 8 -34C38 -36 60 -18 56 6C50 30 18 34 -8 30C-36 32 -54 20 -54 -4Z" fill="#E07B1F" opacity={0.5} /></g>
    {TITIK.map((p, i) => { const v = k(i); return v > 0 ? <circle key={i} cx={p.x} cy={p.y} r={p.r * v} fill={p.c} /> : null; })}
  </g>
);

/** Tangan memegang; (0,0) = hujung jari. tisu 0→1 membalut jari */
export const Tangan: React.FC<{pinch: number; tisu: number}> = ({pinch, tisu}) => (
  <g stroke="#9A5F48" strokeWidth={6} strokeLinejoin="round">
    <path d="M-6 214Q66 160 140 214L132 312H4Z" fill="#EDB99A" /><rect x={-16} y={286} width={166} height={74} rx={20} fill={C.sage} stroke={C.sageDeep} />
    <g transform={`rotate(${-14 - (1 - pinch) * 16} 60 220)`}><path d="M-6 6C-34 6 -40 40 -34 74L-4 250H84L34 40C28 14 14 6 -6 6Z" fill="#EDB99A" /></g>
    <g transform={`rotate(${16 + (1 - pinch) * 16} 60 220)`}><path d="M6 2C-14 6 -14 34 -4 62L50 250H140L64 40C52 8 28 -4 6 2Z" fill="#F4C7AA" /></g>
    {tisu > 0 ? <g transform={`translate(14 30) scale(${tisu})`} stroke="#BFB3A2" strokeWidth={5}>
      <path d="M-62 -34L-30 -50L-2 -38L26 -54L58 -36L78 6L66 46L92 92L52 108L30 142L-2 118L-40 134L-52 92L-84 74L-62 34L-78 0Z" fill="#FFFFFF" />
      <path d="M-34 -30L-18 20L-40 66M18 -30L8 26L34 78M52 -10L34 26M-10 60L-4 104" fill="none" stroke="#DDD3C5" strokeWidth={5} strokeLinecap="round" />
    </g> : null}
  </g>
);
/** Tapak tangan menggosok */
export const Gosok: React.FC = () => (
  <g stroke="#9A5F48" strokeWidth={5} strokeLinejoin="round" fill="#F4C7AA">
    <path d="M-46 58C-58 20 -54 -4 -48 -30C-44 -42 -30 -40 -30 -28V-50C-30 -64 -12 -64 -12 -50V-58C-12 -72 8 -72 8 -58V-50C10 -62 28 -60 28 -46V-22C34 -34 52 -30 48 -14L36 30C32 46 28 52 26 58Z" />
    <path d="M-30 -28V-2M-12 -50V-4M8 -50V-4M28 -40V-2" fill="none" />
  </g>
);

const PITA = (w: number, h: number) => { let d = `M${-w / 2} ${-h / 2}H${w / 2}`; const n = 6, s = h / n; for (let i = 0; i < n; i++) d += `l${i % 2 ? 12 : -12} ${s}`; d += `H${-w / 2}`; for (let i = 0; i < n; i++) d += `l${i % 2 ? -12 : 12} ${-s}`; return d + 'Z'; };
/** Sekeping pita; debu 0→1 = serbuk yang melekat */
export const Pita: React.FC<{debu: number}> = ({debu}) => (
  <g>
    <path d={PITA(330, 176)} fill="#F6E3A8" fillOpacity={0.62} stroke="#C9A648" strokeWidth={5} strokeLinejoin="round" />
    {debu > 0 ? <g opacity={debu * 0.9}>{TITIK.map((p, i) => <circle key={i} cx={p.x} cy={p.y * 0.95} r={p.r * 0.85} fill={p.c} />)}</g> : null}
    <path d="M-140 -62H96M-140 -40H20" stroke="#fff" strokeOpacity={0.75} strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const Gulung: React.FC = () => (
  <g>
    <ellipse cx={6} cy={106} rx={104} ry={12} fill={C.ink} opacity={0.12} />
    <path d="M0 -100H-126V-62H-92" fill="#F6E3A8" stroke="#C9A648" strokeWidth={5} strokeLinejoin="round" />
    <circle r={101} fill="#F3D886" stroke="#C9A648" strokeWidth={6} /><circle r={82} fill="none" stroke="#DDBB5E" strokeWidth={4} /><circle r={62} fill={C.kraft} stroke={C.kraftDeep} strokeWidth={6} /><circle r={48} fill={C.blushSoft} stroke={C.kraftDeep} strokeWidth={5} />
    <path d="M-74 -44A86 86 0 0 1 -22 -83" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={10} strokeLinecap="round" />
  </g>
);
export const Titis: React.FC = () => <g><path d="M0 -58C30 -16 44 4 44 28A44 44 0 0 1 -44 28C-44 4 -30 -16 0 -58Z" fill="#A9D3D6" stroke={C.sage} strokeWidth={5} /><path d="M-22 26A22 22 0 0 0 -4 48" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
