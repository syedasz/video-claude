import React from 'react';
import {C} from './theme';
import {lerp} from './anim';

type P = [number, number];
export const TEPI = '#7E2F47';
export const RebenDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E58AA3" /><stop offset="0.45" stopColor="#C4587A" /><stop offset="1" stopColor="#A13F5F" /></linearGradient>
    <linearGradient id="satinB" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#A13F5F" /><stop offset="0.35" stopColor="#DB7894" /><stop offset="0.6" stopColor="#C4587A" /><stop offset="1" stopColor="#9A3A59" /></linearGradient>
    <linearGradient id="dalam" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#6B2239" /><stop offset="1" stopColor="#97405B" /></linearGradient>
  </defs></svg>
);

/* ───────────── Reben sebagai jalur: titik kawalan yang boleh bertukar bentuk ───────────── */
/** Reben terbentang mendatar */
export const LURUS: P[] = Array.from({length: 13}, (_, i) => [-420 + i * 70, 0]);
/** Dua gelung (telinga arnab), titik 6 = titik tengah reben */
const KIRI: P[] = [[-150, 330], [-105, 215], [-45, 110], [-215, -30], [-235, -230], [-85, -130]];
const cermin = (a: P[]): P[] => [...a].reverse().map(([x, y]) => [-x, y]);
export const TELINGA: P[] = [...KIRI, [0, 110], ...cermin(KIRI)];
/** Gelung bersilang */
const SILANG_KIRI: P[] = [[-150, 330], [-105, 215], [-40, 110], [-70, -70], [120, -250], [130, -60]];
export const SILANG: P[] = [...SILANG_KIRI, [0, 120], ...cermin(SILANG_KIRI)];
export const campur = (a: P[], b: P[], t: number): P[] => a.map(([x, y], i) => [lerp(x, b[i][0], t), lerp(y, b[i][1], t)]);

/** Catmull-Rom → Bezier untuk titik i..j */
const laluan = (p: P[], i: number, j: number) => {
  let d = `M${p[i][0]} ${p[i][1]}`;
  for (let k = i; k < j; k++) {
    const a = p[Math.max(0, k - 1)], b = p[k], c = p[k + 1], e = p[Math.min(p.length - 1, k + 2)];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
};
/** Dilukis sekerat demi sekerat supaya bahagian kemudian menindih bahagian awal */
export const Jalur: React.FC<{p: P[]; w?: number}> = ({p, w = 58}) => (
  <g fill="none" strokeLinejoin="round">
    {([[0, 2], [2, 6], [10, 12], [6, 10]] as const).map(([i, j]) => { const d = laluan(p, i, j); return <g key={i}>
      <path d={d} stroke={TEPI} strokeWidth={w + 8} strokeLinecap="butt" /><path d={d} stroke="#C4587A" strokeWidth={w} strokeLinecap="butt" />
      <path d={d} stroke="#F0B3C2" strokeWidth={w * 0.76} opacity={0.75} /><path d={d} stroke="#CB6382" strokeWidth={w * 0.66} />
    </g>; })}
    {[2, 6, 10].map((i) => <circle key={i} cx={p[i][0]} cy={p[i][1]} r={w * 0.33} fill="#CB6382" />)}
  </g>
);

/* ───────────── Simpulan siap ───────────── */
/** Tepi ekor pada u (0 = simpulan), sisi s = -1 atau 1 */
const EKOR = 62;
const tepi = (d: number, u: number, s: number): P => {
  const x = d * (18 + 150 * Math.pow(u, 0.85) + 16 * Math.sin(u * 5.5)), y = 330 * u, x2 = d * (18 + 150 * Math.pow(u + 0.02, 0.85) + 16 * Math.sin((u + 0.02) * 5.5)), dx = x2 - x, dy = 6.6, n = Math.hypot(dx, dy), w = lerp(22, EKOR, Math.min(1, u * 2.6)) / 2;
  return [x - (dy / n) * w * s, y + (dx / n) * w * s];
};
const jalurEkor = (d: number, a0: number, b0: number, a1: number, b1: number) => {
  const N = 16, A = Array.from({length: N + 1}, (_, i) => tepi(d, lerp(a0, a1, i / N), 1)), B = Array.from({length: N + 1}, (_, i) => tepi(d, lerp(b0, b1, i / N), -1)).reverse();
  return 'M' + [...A, ...B].map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
};
/** Garis potongan serong: tepi dalam lebih pendek */
export const POTONG = {luar: 1.0, dalam: 0.82};
const had = (d: number) => (d > 0 ? [POTONG.luar, POTONG.dalam] : [POTONG.dalam, POTONG.luar]);
export const garisPotong = (d: number): [P, P] => { const [a, b] = had(d); return [tepi(d, a, 1), tepi(d, b, -1)]; };
export const Ekor: React.FC<{d: number; panjang?: number; potong?: boolean}> = ({d, panjang = 1.2, potong}) => {
  const [a, b] = potong ? had(d) : [panjang, panjang];
  return <g><path d={jalurEkor(d, 0, 0, a, b)} transform="translate(5 9)" fill={C.ink} opacity={0.14} /><path d={jalurEkor(d, 0, 0, a, b)} fill="url(#satinB)" stroke={TEPI} strokeWidth={4} strokeLinejoin="round" /></g>;
};
export const Keratan: React.FC<{d: number; panjang?: number}> = ({d, panjang = 1.2}) => { const [a, b] = had(d); return <path d={jalurEkor(d, a, b, panjang, panjang)} fill="url(#satinB)" stroke={TEPI} strokeWidth={4} strokeLinejoin="round" />; };

const Gelung: React.FC<{d: number; s: number}> = ({d, s}) => (
  <g transform={`scale(${d * s} ${lerp(0.55, 1, Math.min(1, s))})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0C50 -120 190 -190 262 -132C318 -84 292 52 214 66C138 78 56 40 0 0Z" transform="translate(4 12)" fill={C.ink} opacity={0.13} />
    <path d="M0 0C50 -120 190 -190 262 -132C318 -84 292 52 214 66C138 78 56 40 0 0Z" fill="url(#satin)" stroke={TEPI} strokeWidth={4} />
    <path d="M262 -132C318 -84 292 52 214 66C172 40 168 -30 194 -78C212 -112 236 -138 262 -132Z" fill="url(#dalam)" stroke={TEPI} strokeWidth={4} />
    <path d="M262 -132C300 -88 282 34 214 66C262 24 280 -70 262 -132Z" fill="#DE819B" opacity={0.85} />
    <path d="M22 -14C70 -50 120 -80 168 -92M24 -2C70 -14 110 -22 150 -24M22 10C66 20 104 32 150 40" fill="none" stroke={TEPI} strokeOpacity={0.5} strokeWidth={4} />
    <path d="M40 -52C88 -112 160 -146 214 -140" fill="none" stroke="#FBD9E1" strokeWidth={7} opacity={0.75} />
  </g>
);
export type SimpulProps = {l?: number; r?: number; ekorL?: number; ekorR?: number; potongL?: boolean; potongR?: boolean; tilt?: number};
/** Simpulan satin; (0,0) = tengah simpul. l dan r = saiz gelung kiri dan kanan */
export const Simpul: React.FC<SimpulProps> = ({l = 1, r = 1, ekorL = 1.2, ekorR = 1.2, potongL, potongR, tilt = 0}) => (
  <g>
    <g transform={`rotate(${tilt * 0.4})`}><Ekor d={-1} panjang={ekorL} potong={potongL} /><Ekor d={1} panjang={ekorR} potong={potongR} /></g>
    <g transform={`rotate(${tilt})`}>
      <Gelung d={-1} s={l} /><Gelung d={1} s={r} />
      <path d="M-34 -32Q0 -46 34 -32Q44 0 34 36Q0 48 -34 36Q-44 0 -34 -32Z" fill="url(#satinB)" stroke={TEPI} strokeWidth={4} /><path d="M-12 -34Q-18 0 -11 38M12 -34Q18 0 11 38" fill="none" stroke={TEPI} strokeOpacity={0.5} strokeWidth={4} />
    </g>
  </g>
);
/** Gelendong reben */
export const Gelendong: React.FC<{p: number}> = ({p}) => (
  <g strokeLinejoin="round">
    <path d={`M30 60Q70 86 ${70 + 26 * Math.sin(p * 2)} 88L128 80L118 58Q80 66 52 34Z`} fill="url(#satinB)" stroke={TEPI} strokeWidth={4} />
    <circle r={76} fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} /><g transform={`rotate(${p * 26})`}><circle r={62} fill="url(#satin)" stroke={TEPI} strokeWidth={4} />{[50, 40].map((r) => <circle key={r} r={r} fill="none" stroke={TEPI} strokeOpacity={0.4} strokeWidth={3} />)}<circle r={26} fill={C.kraftSoft} stroke={C.kraftDeep} strokeWidth={5} /><path d="M0 -26V26M-26 0H26" stroke={C.kraftDeep} strokeWidth={5} /></g>
  </g>
);
