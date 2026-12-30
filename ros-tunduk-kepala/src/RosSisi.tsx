import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';

export const RosDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    {([['rs1', '#8E1A2E', '#C93A50'], ['rs2', '#A52238', '#E05A6C'], ['rs3', '#BC2E45', '#EE7E8C'], ['rs4', '#6E1020', '#9B1F34']] as const).map(([id, a, b]) => <linearGradient key={id} id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
  </defs></svg>
);

/** Kepala ros dari sisi; (0,0) = pangkal kelopak, tumbuh ke atas ~190. mood -1 sedih, 1 gembira. putar = darjah pusingan muka */
const Kepala: React.FC<{mood: number; putar: number; layu: number}> = ({mood, putar, layu}) => {
  const t = useCurrentFrame() / 30, kelip = t % 2.7 > 2.57 ? 0.15 : 1, k = 1 + layu * 0.05;
  return (
    <g strokeLinejoin="round" stroke="#F3A2AC" strokeOpacity={0.55} strokeWidth={2.5}>
      <path d="M-70 -108C-76 -196 76 -198 72 -106L36 -30H-36Z" fill="url(#rs1)" />
      <path d="M-48 -132C-46 -182 46 -186 50 -130C32 -100 -30 -98 -48 -132Z" fill="url(#rs2)" />
      <path d="M-29 -138C-26 -170 28 -172 30 -138C18 -116 -16 -116 -29 -138Z" fill="url(#rs4)" />
      <path d="M-10 -137C-10 -152 14 -152 14 -138C14 -126 -4 -126 -3 -136" fill="none" strokeWidth={3.5} strokeLinecap="round" />
      <path transform={`rotate(${-layu * 9}) scale(${k} 1)`} d="M0 0C-62 -4 -108 -64 -96 -140C-92 -162 -66 -156 -54 -140C-32 -108 10 -92 24 -60C28 -30 18 -6 0 0Z" fill="url(#rs2)" />
      <path transform={`rotate(${layu * 9}) scale(${k} 1)`} d="M0 0C62 -4 108 -64 96 -138C92 -162 64 -156 52 -138C34 -104 -16 -86 -28 -52C-28 -22 -14 -4 0 0Z" fill="url(#rs2)" />
      <path d="M-68 -66C-56 -96 -34 -112 0 -112C36 -112 58 -96 70 -66C62 -22 32 0 0 2C-32 0 -62 -22 -68 -66Z" fill="url(#rs3)" /><path d="M-60 -74C-44 -96 -26 -102 0 -102C28 -102 46 -96 62 -74" fill="none" stroke="#FFD5DA" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
      <g transform={`translate(0 -58) rotate(${putar})`} stroke="none">
        {[-20, 20].map((x) => <g key={x} transform={`translate(${x} -4) scale(1 ${kelip})`}><ellipse rx={7} ry={9} fill={C.ink} /><circle cx={2.4} cy={-3} r={2.6} fill="#fff" /></g>)}
        {[-36, 36].map((x) => <ellipse key={x} cx={x} cy={10} rx={8} ry={5} fill="#FFB9C2" opacity={0.8} />)}
        <path d={`M-10 ${14 - mood * 3}Q0 ${14 + mood * 10} 10 ${14 - mood * 3}`} fill="none" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
        {mood < -0.3 ? <path d="M-29 -18L-14 -23M29 -18L14 -23" stroke={C.ink} strokeWidth={4} strokeLinecap="round" /> : null}
      </g>
      <g fill={C.sage} stroke={C.sageDeep} strokeOpacity={1} strokeWidth={3}>
        <path d="M-6 2C-40 -4 -60 -22 -76 -52C-44 -44 -14 -34 -4 -8Z" /><path d="M6 2C40 -4 60 -22 76 -52C44 -44 14 -34 4 -8Z" /><path d="M-14 2C-18 -18 -8 -34 0 -46C8 -34 18 -18 14 2Z" /><ellipse cy={6} rx={21} ry={14} fill={C.sageDeep} />
      </g>
    </g>
  );
};

/** Laluan tangkai. Bahagian bawah `firm` kekal lurus, leher melentur `bend` darjah */
export const laluan = (len: number, bend: number, firm = 0.66) => {
  const N = 60, pts: [number, number][] = [[0, 0]];
  let x = 0, y = 0, a = 0;
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N, k = Math.max(0, Math.min(1, (u - firm) / (1 - firm)));
    a = bend * k * k * (3 - 2 * k) * (Math.PI / 180); x += (Math.sin(a) * len) / N; y -= (Math.cos(a) * len) / N; pts.push([x, y]);
  }
  return {pts, x, y, deg: (a * 180) / Math.PI, d: pts.map(([p, q], i) => `${i ? 'L' : 'M'}${p.toFixed(1)} ${q.toFixed(1)}`).join('')};
};
const DAUN = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
/** Ros bertangkai; (0,0) = hujung bawah. layu 1 = pudar. children dilukis di atas tangkai, di bawah kepala */
export const RosTangkai: React.FC<{len: number; bend: number; w?: number; s?: number; layu?: number; firm?: number; daun?: number[]; mood?: number; children?: React.ReactNode}> = ({len, bend, w = 22, s = 1.2, layu = 0, firm, daun = [0.42, 0.52], mood = layu > 0.5 ? -1 : 1, children}) => {
  const L = laluan(len, bend, firm), tona = layu > 0.01 ? {filter: `saturate(${1 - 0.32 * layu}) sepia(${0.16 * layu}) brightness(${1 - 0.03 * layu})`} : undefined;
  return (
    <g>
      <g style={tona}>
        {daun.map((u, i) => { const d = i % 2 ? 1 : -1, [px, py] = L.pts[Math.round(u * 60)]; return <g key={u} transform={`translate(${px} ${py}) rotate(${d * (62 + layu * 52)}) scale(${w / 9.5})`}><path d={DAUN} fill={d < 0 ? C.sage : C.sageDeep} /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>; })}
        <path d={L.d} fill="none" stroke={C.sageDeep} strokeWidth={w} strokeLinejoin="round" /><path d={L.d} transform={`translate(${-w * 0.16} 0)`} fill="none" stroke="#8FAE94" strokeWidth={w * 0.26} strokeLinejoin="round" />
      </g>
      {children}
      <g transform={`translate(${L.x} ${L.y}) rotate(${L.deg}) scale(${s})`} style={tona}><Kepala mood={mood} layu={layu} putar={-L.deg * 0.72} /></g>
    </g>
  );
};

const CETAK = (x0: number, x1: number, y0: number, y1: number) => Array.from({length: Math.floor((y1 - y0) / 24)}, (_, i) => `M${x0} ${y0 + i * 24}H${x1 - ((i * 37) % 5) * 9}`).join('');
/** Kertas pembalut di sekeliling ros setinggi `len`. p 0 = terbuka rata, 1 = berbalut. Lapisan belakang / depan dilukis berasingan */
export const KertasBelakang: React.FC<{len: number; p: number}> = ({len, p}) => {
  const a = 300 - 160 * p, b = 270 - 190 * p, y0 = -len - 120 + 10 * p, y1 = -len + 330;
  return <g strokeLinejoin="round"><path d={`M${-a} ${y0}H${a}L${b} ${y1}H${-b}Z`} fill="#EFE6D6" stroke={C.kraftDeep} strokeWidth={5} /><path d={CETAK(-a + 50, a - 50, y0 + 40, y1 - 20)} stroke={C.kraft} strokeWidth={5} opacity={0.6 * (1 - p)} /></g>;
};
export const KertasDepan: React.FC<{len: number; p: number}> = ({len, p}) => {
  const l = Math.min(1, p * 2), r = Math.max(0, p * 2 - 1), a = 300 - 160 * p, b = 270 - 190 * p, y0 = -len - 110, y1 = -len + 330;
  const sisi = (d: number, k: number, isi: string) => k <= 0.01 ? null : (
    <g transform={`translate(${d * a} 0) scale(${-d * k} 1)`} strokeLinejoin="round"><path d={`M0 ${y0}C30 ${y0 + 70} 120 ${y0 + 78} ${a + 40} ${y0 + 96}L${a + b * 0.45} ${y1}H${a - b}Z`} fill={isi} stroke={C.kraftDeep} strokeWidth={5} /><path d={CETAK(74, a + 4, y0 + 122, y1 - 16)} stroke={C.kraft} strokeWidth={5} opacity={0.75} /></g>
  );
  return <g>{sisi(-1, l, '#F3ECDF')}{sisi(1, r, '#FBF6EC')}</g>;
};
