import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Eucalyptus, Gerbera, MumSpray} from './flowers';
import {Simpul} from './Reben';
import {lerp} from './anim';

/** Muka comel pada tengah gerbera. mood -1 = sedih, 1 = gembira */
const Muka: React.FC<{mood: number}> = ({mood}) => {
  const t = useCurrentFrame() / 30, blink = t % 2.6 > 2.48 ? 0.15 : 1;
  return (
    <g><circle r={35} fill="#5A2B34" /><circle r={35} fill="none" stroke="#F2CF8D" strokeWidth={5} strokeDasharray="4 4" />
      {[-12, 12].map((x) => <g key={x} transform={`translate(${x} -6) scale(1 ${blink})`}><ellipse rx={7.5} ry={8.5} fill="#fff" /><circle cy={mood < 0 ? 3 : 0} r={4.4} fill={C.ink} /></g>)}
      <path d={`M-9 ${13 - mood * 3}Q0 ${13 + mood * 8} 9 ${13 - mood * 3}`} fill="none" stroke="#FBD9DF" strokeWidth={4} strokeLinecap="round" /></g>
  );
};
const DAUN = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** Setangkai gerbera; (0,0) = tengah kepala bunga, tangkai ke bawah sepanjang len. layu 0..1 */
export const Bunga: React.FC<{len: number; r?: number; mood?: number; layu?: number; daun?: boolean; bend?: number}> = ({len, r = 170, mood = 1, layu = 0, daun = true, bend = 0}) => (
  <g style={layu ? {filter: `saturate(${1 - 0.5 * layu}) sepia(${0.35 * layu}) brightness(${1 - 0.08 * layu})`} : undefined}>
    <path d={`M${bend} 0Q${bend * 0.2} ${len * 0.3} 0 ${len}`} fill="none" stroke={C.sageDeep} strokeWidth={22} strokeLinecap="round" /><path d={`M${bend - 3} 0Q${bend * 0.2 - 3} ${len * 0.3} -3 ${len - 4}`} fill="none" stroke="#8FAE94" strokeWidth={6} strokeLinecap="round" />
    {daun ? [-1, 1].map((d) => <g key={d} transform={`translate(0 ${len * (d < 0 ? 0.62 : 0.72)}) rotate(${d * (58 + layu * 60)}) scale(2.1)`}><path d={DAUN} fill={d < 0 ? C.sage : C.sageDeep} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>) : null}
    <g transform={`translate(${bend} 0) rotate(${bend * 0.25}) scale(${r / 100} ${(r / 100) * (1 - layu * 0.24)})`}><Gerbera /><Muka mood={mood} /></g>
  </g>
);
/** Daun dan filler di belakang bunga; (0,0) = tengah kepala bunga. d, m = kemunculan daun dan filler 0..1 */
export const Pengisi: React.FC<{d: number; m: number}> = ({d, m}) => {
  const t = useCurrentFrame() / 30;
  return <g>
    {[[-24, 650], [24, 640], [-8, 700]].map(([a, l], i) => d > 0.01 ? <g key={i} transform={`translate(0 ${430 + (1 - d) * 260}) rotate(${a * lerp(0.2, 1, d) + Math.sin(t * 1.4 + i) * 1.3})`} opacity={Math.min(1, d * 2)}><Eucalyptus len={l} /></g> : null)}
    {[[-46, 178, -128], [45, 186, -104], [13, 60, -226]].map(([a, x, y], i) => m > 0.01 ? <g key={i} transform={`translate(${(a < 0 ? -x : x)} ${y + (1 - m) * 260}) rotate(${a * 0.5 + Math.sin(t * 1.6 + i) * 2}) scale(${1.2 * Math.min(1.1, m)})`} opacity={Math.min(1, m * 2)}><MumSpray /></g> : null)}
  </g>;
};
/** Kon kertas; (0,0) = tengah kepala bunga. p 0 = kertas terbuka, 1 = kon siap */
export const KonBelakang: React.FC<{p: number}> = ({p}) => { const k = lerp(1.35, 1, p); return <g strokeLinejoin="round"><path d={`M${-34 * k} 520L${-300 * k} -40L${-176 * k} -196L${-20 * k} -262L${168 * k} -214L${304 * k} -52L${34 * k} 520Z`} fill={C.kraftSoft} stroke={C.kraftDeep} strokeWidth={5} /><path d={`M0 500L${-176 * k} -196M0 500L${-20 * k} -262M0 500L${168 * k} -214`} stroke={C.kraftDeep} strokeOpacity={0.25} strokeWidth={4} /></g>; };
export const KonDepan: React.FC<{p: number}> = ({p}) => {
  const l = Math.min(1, p * 2), r = Math.max(0, p * 2 - 1);
  return <g strokeLinejoin="round">
    {l > 0.02 ? <g transform={`translate(-34 520) rotate(${(1 - l) * -46}) scale(${lerp(0.5, 1, l)} 1) translate(34 -520)`} opacity={Math.min(1, l * 3)}><path d="M-34 520L-300 -40C-200 40 -40 128 142 186L34 520Z" fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} /><path d="M-300 -40C-200 40 -40 128 142 186" fill="none" stroke={C.paper} strokeOpacity={0.8} strokeWidth={7} /></g> : null}
    {r > 0.02 ? <g transform={`translate(34 520) rotate(${(1 - r) * 46}) scale(${lerp(0.5, 1, r)} 1) translate(-34 -520)`} opacity={Math.min(1, r * 3)}><path d="M34 520L304 -52C200 44 40 150 -120 236L-34 520Z" fill="#D8C4AB" stroke={C.kraftDeep} strokeWidth={5} /><path d="M304 -52C200 44 40 150 -120 236" fill="none" stroke={C.paper} strokeOpacity={0.8} strokeWidth={7} /></g> : null}
  </g>;
};
/** Setangkai siap berbalut */
export const Siapkan: React.FC<{reben?: number; mood?: number}> = ({reben = 1, mood = 1}) => (
  <g><KonBelakang p={1} /><Pengisi d={1} m={1} /><Bunga len={600} mood={mood} daun={false} /><KonDepan p={1} />{reben > 0.01 ? <Ikat p={1} s={reben} /> : null}</g>
);
/** Lilitan reben (p) dan simpulan (s) */
export const Ikat: React.FC<{p: number; s: number}> = ({p, s}) => <g transform="translate(0 352)"><path d="M-104 -16Q0 14 104 -16V22Q0 52 -104 22Z" fill="#C4587A" stroke="#7E2F47" strokeWidth={4} transform={`scale(${p} 1)`} />{s > 0.01 ? <g transform={`translate(0 14) scale(${0.56 * s})`}><Simpul potongL potongR /></g> : null}</g>;
