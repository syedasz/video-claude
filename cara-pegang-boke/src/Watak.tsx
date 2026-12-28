import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bouquet, WRAPPED} from './Bouquet';
import {Kind, KINDS} from './flowers';
import {C} from './theme';
import {lerp} from './anim';

const KULIT = '#E6B48E', GARIS = '#A06A47', BAJU = '#7E9C84', BAJU_G = '#4C6853', TUDUNG = '#F1E4D0', TUDUNG_G = '#C3A988';
const PENUH = {hero: 1, middle: () => 1, small: () => 1, leaf: () => 1};
export type WatakProps = {
  /** y titik pegangan boke: -105 = tutup muka, 0 = dada, 140 = pinggang */
  gy: number;
  /** 0 = santai, 1 = bahu terangkat */ bahu?: number;
  /** 0 = siku rapat, 1 = siku terbuka */ siku?: number;
  senyum?: number; intai?: number; uid: string;
};
/** Watak bertudung memegang boke; dada di (0,-60), kepala di y -330 */
export const Watak: React.FC<WatakProps> = ({gy, bahu = 0, siku = 0, senyum = 0.5, intai = 0, uid}) => {
  const t = useCurrentFrame() / 30, nafas = Math.sin(t * 2) * 2.5, by = -34 * bahu + nafas, blink = t % 3.1 < 0.13 ? 0.12 : 1;
  const lengan = (d: number) => {
    const sx = d * 112, sy = -146 + by, hx = d * 34, hy = gy + 28, ex = d * (150 + 104 * siku), ey = Math.max((sy + hy) / 2 + 52 - siku * 26, 34 - siku * 20);
    return {p: `M${sx} ${sy}Q${(sx + ex) / 2 + d * 22} ${(sy + ey) / 2 - 12} ${ex} ${ey}L${lerp(ex, hx, 0.72)} ${lerp(ey, hy, 0.72)}`, k: `M${lerp(ex, hx, 0.68)} ${lerp(ey, hy, 0.68)}L${hx} ${hy}`, hx, hy};
  };
  const arms = [-1, 1].map(lengan);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Baju kurung */}
      <path d={`M-92 ${-186 + by}C-150 ${-172 + by} -158 -60 -142 60C-150 200 -196 420 -204 560H204C196 420 150 200 142 60C158 -60 150 ${-172 + by} 92 ${-186 + by}Z`} fill={BAJU} stroke={BAJU_G} strokeWidth={5} />
      <path d="M-60 180Q-80 380 -84 560M60 180Q80 380 84 560M0 220V560" fill="none" stroke={BAJU_G} strokeOpacity={0.4} strokeWidth={5} />
      {/* Kepala dan tudung */}
      <g transform={`translate(${intai * 118} ${by * 0.4 + intai * 14}) rotate(${intai * 15} 0 -200)`}>
        <path d="M0 -456C-92 -456 -128 -386 -122 -306C-118 -250 -134 -214 -158 -178C-120 -120 -52 -84 0 -84C52 -84 120 -120 158 -178C134 -214 118 -250 122 -306C128 -386 92 -456 0 -456Z" fill={TUDUNG} stroke={TUDUNG_G} strokeWidth={5} />
        <path d="M-76 -236C-60 -180 0 -160 74 -118M-92 -212C-84 -160 -36 -128 6 -104M78 -238C70 -200 40 -178 4 -164" fill="none" stroke={TUDUNG_G} strokeOpacity={0.75} strokeWidth={5} />
        <path d="M0 -424C-66 -424 -84 -372 -80 -322C-76 -262 -40 -226 0 -226C40 -226 76 -262 80 -322C84 -372 66 -424 0 -424Z" fill={KULIT} stroke={GARIS} strokeWidth={4} />
        <path d="M-80 -350C-60 -404 60 -404 80 -350C82 -402 58 -428 0 -428C-58 -428 -82 -402 -80 -350Z" fill="#DCC7A8" />
        <path d="M-50 -358Q-34 -370 -18 -360M50 -358Q34 -370 18 -360" fill="none" stroke="#6B452C" strokeWidth={6} />
        {senyum > 0.85 && blink === 1 ? <path d="M-46 -326Q-33 -342 -20 -326M46 -326Q33 -342 20 -326" fill="none" stroke={C.ink} strokeWidth={7} /> : <g fill={C.ink}><ellipse cx={-33} cy={-330} rx={8.5} ry={11 * blink} /><ellipse cx={33} cy={-330} rx={8.5} ry={11 * blink} /></g>}
        <circle cx={-52} cy={-298} r={14} fill={C.rose} opacity={0.4} /><circle cx={52} cy={-298} r={14} fill={C.rose} opacity={0.4} /><path d="M-4 -312Q0 -304 6 -308" fill="none" stroke={GARIS} strokeWidth={5} />
        {senyum > 0.85 ? <path d="M-27 -286Q0 -278 27 -286Q20 -250 0 -250Q-20 -250 -27 -286Z" fill="#fff" stroke="#A5404F" strokeWidth={6} /> : <path d={`M${-16 - senyum * 8} ${-274 - senyum * 6}Q0 ${-274 + senyum * 30} ${16 + senyum * 8} ${-274 - senyum * 6}`} fill="none" stroke="#A5404F" strokeWidth={7} />}
      </g>
      {arms.map((a, i) => <g key={i} fill="none"><path d={a.k} stroke={GARIS} strokeWidth={44} /><path d={a.k} stroke={KULIT} strokeWidth={36} /><path d={a.p} stroke={BAJU_G} strokeWidth={74} /><path d={a.p} stroke={BAJU} strokeWidth={64} /></g>)}
      <g transform={`translate(0 ${gy}) rotate(${Math.sin(t * 1.4) * 1.4}) scale(.5)`}><Bouquet uid={uid} wrap={{...WRAPPED, bow: 0}} {...PENUH} /></g>
      {arms.map((a, i) => { const d = i ? 1 : -1; return <g key={i} transform={`translate(${a.hx * 0.62} ${a.hy}) scale(${d} 1)`}><path d="M34 -22C10 -34 -22 -28 -26 -14C-30 -4 -28 10 -24 18C-18 32 14 34 34 22Z" fill={KULIT} stroke={GARIS} strokeWidth={4} /><path d="M-26 -8H2M-26 6H2M-22 19H2" stroke={GARIS} strokeOpacity={0.7} strokeWidth={3.5} /></g>; })}
    </g>
  );
};

export const FR = {x: 116, y: 444, w: 848, h: 890};
/** Latar gambar: taman lembut */
export const Taman: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g transform={`translate(${x} ${y})`}><rect width={w} height={h} fill="#E9F1EC" /><circle cx={w * 0.8} cy={h * 0.2} r={w * 0.11} fill="#FBE3A2" opacity={0.9} />
    {[[0.02, 0.76, 0.2], [0.22, 0.86, 0.2], [0.8, 0.84, 0.22], [1, 0.74, 0.21]].map(([a, b, r], i) => <circle key={i} cx={w * a} cy={h * b} r={w * r} fill={i % 2 ? '#BFD3BF' : '#CFDFCD'} />)}
    <rect y={h * 0.88} width={w} height={h * 0.12} fill="#C9DBC6" />
    {[[0.06, 0.7], [0.16, 0.8], [0.9, 0.7], [0.96, 0.82], [0.84, 0.86], [0.1, 0.92]].map(([a, b], i) => <g key={i} transform={`translate(${w * a} ${h * b})`}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={Math.cos((r * Math.PI) / 180) * 11} cy={Math.sin((r * Math.PI) / 180) * 11} r={9} fill={i % 2 ? C.paper : C.blush} />)}<circle r={7} fill="#F4C56B" /></g>)}
  </g>
);
/** Paparan kamera telefon; children dilukis dalam bingkai */
export const Kamera: React.FC<{id: string; children: React.ReactNode; over?: React.ReactNode}> = ({id, children, over}) => {
  const {x, y, w, h} = FR, t = useCurrentFrame() / 30, m = 34, l = 62;
  return (
    <g><rect x={x + 6} y={y + 16} width={w} height={h} rx={46} fill={C.ink} opacity={0.13} /><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={46} /></clipPath>
      <g clipPath={`url(#${id})`}><Taman x={x} y={y} w={w} h={h} />{children}</g>
      <rect x={x} y={y} width={w} height={h} rx={46} fill="none" stroke={C.ink} strokeWidth={13} />
      <path d={`M${x + m} ${y + m + l}V${y + m}H${x + m + l}M${x + w - m - l} ${y + m}H${x + w - m}V${y + m + l}M${x + w - m} ${y + h - m - l}V${y + h - m}H${x + w - m - l}M${x + m + l} ${y + h - m}H${x + m}V${y + h - m - l}`} fill="none" stroke={C.paper} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x + m + 40} cy={y + m + 40} r={13} fill="#C8324A" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2.4))} />{over}
    </g>
  );
};
/** Kotak fokus muka */
export const Fokus: React.FC<{x: number; y: number; r: number; ok: boolean; p?: number}> = ({x, y, r, ok, p = 1}) => {
  const c = ok ? '#3F8F5B' : '#C8324A', k = r * 0.36;
  return p <= 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d={`M${-r} ${-r + k}V${-r}H${-r + k}M${r - k} ${-r}H${r}V${-r + k}M${r} ${r - k}V${r}H${r - k}M${-r + k} ${r}H${-r}V${r - k}`} /><g transform={`translate(${r} ${-r})`}><circle r={31} fill={c} stroke={C.paper} strokeWidth={6} /><path d={ok ? 'M-13 1L-4 11L14 -10' : 'M-10 -10L10 10M10 -10L-10 10'} stroke="#fff" strokeWidth={8} /></g></g>;
};

/* ───────────── Boke dekat: tegak (nampak kertas) → condong (nampak kelopak) ───────────── */
const DOME: [Kind, number, number, number][] = [['mum', -236, -60, 52], ['mum', 238, -48, 54], ['mum', -150, -196, 50], ['mum', 160, -194, 52], ['mum', -30, 226, 50], ['mum', 190, 150, 50], ['carnation', -196, 74, 88], ['rose', 178, 52, 92], ['rose', -92, -118, 94], ['carnation', 84, -140, 90], ['rose', -92, 158, 88], ['carnation', 88, 172, 84], ['gerbera', 0, 10, 122]];
export const BokeDekat: React.FC<{c: number}> = ({c}) => {
  const t = useCurrentFrame() / 30;
  return (
    <g strokeLinejoin="round">
      {/* Kertas belakang */}
      <path d={`M-90 210L-310 ${lerp(-190, -150, c)}L-240 ${lerp(-300, -290, c)}L-130 ${lerp(-250, -270, c)}L0 ${lerp(-330, -340, c)}L130 ${lerp(-250, -270, c)}L240 ${lerp(-300, -290, c)}L310 ${lerp(-190, -150, c)}L90 210Z`} fill={C.kraftSoft} stroke={C.kraftDeep} strokeWidth={5} />
      {/* Bunga: mendatar bila tegak, bulat bila condong */}
      <g transform={`translate(0 ${lerp(-170, 6, c)}) scale(${lerp(0.92, 1.08, c)} ${lerp(0.42, 1.06, c)})`}>
        {DOME.map(([k, x, y, r], i) => { const K = KINDS[k]; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31 + Math.sin(t * 1.3 + i) * 2.5}) scale(${r / 100})`}><K /></g>; })}
      </g>
      {/* Kertas depan: tinggi bila tegak, jatuh ke bawah bila condong */}
      <path d={`M-330 ${lerp(-150, 170, c)}L-190 ${lerp(-96, 236, c)}L-40 ${lerp(-130, 262, c)}L120 ${lerp(-84, 240, c)}L330 ${lerp(-150, 170, c)}L78 ${lerp(300, 372, c)}H-78Z`} fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} />
      <path d={`M-20 ${lerp(290, 366, c)}L-190 ${lerp(-96, 236, c)}M0 ${lerp(290, 366, c)}L-40 ${lerp(-130, 262, c)}M20 ${lerp(290, 366, c)}L120 ${lerp(-84, 240, c)}`} stroke={C.kraftDeep} strokeOpacity={0.6} strokeWidth={5} />
      <g transform={`translate(0 ${lerp(300, 372, c)})`}><path d="M-74 10L-104 120H104L74 10Z" fill={C.kraftSoft} stroke={C.kraftDeep} strokeWidth={5} /><path d="M-82 -10Q0 14 82 -10V26Q0 48 -82 26Z" fill={C.rose} stroke={C.roseDeep} strokeWidth={5} /></g>
    </g>
  );
};
/** Pandangan sisi: boke condong ke arah kamera di kanan; a = sudut darjah */
export const Sisi: React.FC<{a: number}> = ({a}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-52 -96A104 104 0 0 1 20 -74" fill="none" stroke={C.roseDeep} strokeWidth={9} strokeDasharray="4 15" />
    <g transform={`translate(-52 62) rotate(${a})`}><path d="M-14 30L-46 -62H46L14 30Z" fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} />{[[-34, -72, 21], [34, -72, 21], [0, -90, 27]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i === 2 ? C.rose : C.blush} stroke={C.roseDeep} strokeWidth={4} />)}<path d="M-14 34H14" stroke={C.roseDeep} strokeWidth={12} /></g>
    <g transform="translate(86 -12)"><rect x={-30} y={-26} width={66} height={54} rx={11} fill={C.ink} /><path d="M-30 -16L-52 -26V28L-30 18Z" fill={C.ink} /><circle cx={6} cy={1} r={14} fill={C.paper} /><circle cx={6} cy={1} r={7} fill={C.rose} /></g>
  </g>
);
