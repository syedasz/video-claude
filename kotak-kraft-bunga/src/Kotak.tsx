import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Eucalyptus, Kind, KINDS} from './flowers';

/**
 * Kotak kraft berpemegang dalam 3D sebenar (unjuran ortografik).
 * (0,0) = tengah tapak. Petak x < 0 untuk bunga, petak x > 0 untuk kopi.
 * yaw: darjah pusingan. 30 = petak bunga di depan, 210 = petak kopi di depan.
 * buka: 0 = leper, 1 = terbuka penuh. pitch: darjah pandangan dari atas.
 */
const W = 190, D = 98, H = 180, T = 430;
type P3 = readonly [number, number, number];
type Pt = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const arc = (cx: number, cy: number, r: number, a: number, b: number, n = 7): Pt[] => Array.from({length: n}, (_, i) => { const t = rad(a + ((b - a) * i) / (n - 1)); return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; });
/** Sayap pemegang untuk arah +1; didarab -1 untuk panel belakang */
const TAB: Pt[] = [[0, T], [38, T], ...arc(38, T - 34, 34, 82, 16), [128, H], [0, H]];
const FILET: Pt[] = [[0, H], [0, H + 40], ...arc(-40, H + 40, 40, 0, -90), [-40, H]];
const HOLE: Pt[] = [...arc(0, T - 82, 40, 180, 0, 12), [30, T - 178], [-30, T - 178]];

type Fl = {kind: Kind; u: number; v: number; h: number; r: number; rot: number};
export const BUNGA: Fl[] = [
  {kind: 'gerbera', u: 0.2, v: -0.45, h: 178, r: 66, rot: 0},
  {kind: 'mum', u: -0.72, v: -0.55, h: 150, r: 50, rot: 20},
  {kind: 'rose', u: -0.8, v: 0.25, h: 84, r: 60, rot: 40},
  {kind: 'mum', u: 0.72, v: 0.1, h: 100, r: 46, rot: 8},
  {kind: 'rose', u: 0.1, v: 0.7, h: 56, r: 68, rot: 0},
  {kind: 'carnation', u: -0.9, v: 0.95, h: 14, r: 48, rot: 0},
  {kind: 'mum', u: 0.8, v: 1, h: 10, r: 42, rot: 30},
];
const DAUN = [[-0.8, -0.5, -34, 250], [-0.2, -0.8, -12, 330], [0.6, -0.6, 14, 290], [-0.9, 0.3, -58, 190]] as const;

export type KotakProps = {yaw?: number; pitch?: number; buka?: number; plastik?: number; span?: number; bunga?: (i: number) => number; kopi?: number; slot?: number; bayang?: number};
const nol = () => 0;

export const Cawan: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <g strokeLinejoin="round">
      {[-22, 14].map((x, i) => <path key={x} d={`M${x} -322q${16 + Math.sin(t * 3 + i) * 8} -22 0 -44t0 -44`} fill="none" stroke={C.kraftDeep} strokeOpacity={0.4 + 0.25 * Math.sin(t * 2.6 + i * 2)} strokeWidth={9} strokeLinecap="round" />)}
      <path d="M-76 -262L-56 -8Q0 12 56 -8L76 -262Z" fill={C.paper} stroke={C.ink} strokeWidth={5} />
      <path d="M-72 -216L-63 -98Q0 -80 63 -98L72 -216Q0 -198 -72 -216Z" fill={C.blush} stroke={C.ink} strokeWidth={4} />
      <path d="M0 -122C-44 -148 -28 -184 0 -164C28 -184 44 -148 0 -122Z" fill={C.roseDeep} />
      <path d="M38 -258L30 -4Q50 -6 56 -10L76 -262Z" fill={C.ink} opacity={0.1} />
      <path d="M-84 -262Q0 -240 84 -262L80 -284Q0 -266 -80 -284Z" fill="#3A2D29" stroke={C.ink} strokeWidth={4} />
      <path d="M-74 -284L-64 -306Q0 -322 64 -306L74 -284Q0 -266 -74 -284Z" fill="#4A3A35" stroke={C.ink} strokeWidth={4} />
      <path d="M-50 -300Q0 -310 34 -304" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

export const Kotak: React.FC<KotakProps> = ({yaw = 30, pitch = 22, buka = 1, plastik = 0, span = 0, bunga = nol, kopi = 0, slot = 0, bayang = 1}) => {
  const t = useCurrentFrame() / 30, uid = 'k' + React.useId().replace(/\W/g, '');
  const a = rad(buka * 90), th = rad(yaw), cs = Math.cos(th), sn = Math.sin(th), cp = Math.cos(rad(pitch)), sp = Math.sin(rad(pitch));
  const depth = (x: number, z: number) => -(x + z * Math.cos(a)) * sn + z * Math.sin(a) * cs;
  const pr = ([x, y, z]: P3): Pt => [(x + z * Math.cos(a)) * cs + z * Math.sin(a) * sn, -y * cp + depth(x, z) * sp];
  const path = (pts: P3[]) => 'M' + pts.map((p) => pr(p).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const line = (pts: P3[]) => path(pts).slice(0, -1);
  // Muka yang menghadap penonton
  const zs = cs >= 0 ? 1 : -1, xs = -Math.sin(a) * sn - Math.cos(a) * cs >= 0 ? 1 : -1;
  const xn = Math.abs(Math.sin(a) * sn + Math.cos(a) * cs);
  const shade = (v: number) => interpolateColors(v, [0, 1], ['#A57A4C', '#D3A877']);
  const cz = shade(0.25 + 0.75 * Math.abs(cs)), cx = shade(0.05 + 0.75 * xn), EDGE = '#80592F';
  const st = {stroke: EDGE, strokeWidth: 3, strokeLinejoin: 'round' as const};
  const inn = '#93693E', innX = '#845C34';
  const zw = (z: number, pts: Pt[]) => pts.map(([x, y]): P3 => [x * z, y, z * D]);
  const quadX = (x: number): P3[] => [[x, 0, -D], [x, 0, D], [x, H, D], [x, H, -D]];
  const body = (z: number): P3[] => [[-W, 0, z * D], [W, 0, z * D], [W, H, z * D], [-W, H, z * D]];
  const tab = (z: number, fill: string) => <g><path d={path(zw(z, TAB))} fill={fill} {...st} /><path d={path(zw(z, FILET))} fill={fill} /><path d={line(zw(z, FILET.slice(1, -1)))} fill="none" {...st} /><path d={line(zw(z, [[-36, H - 1], [126, H - 1]]))} stroke={fill} strokeWidth={5} /></g>;

  const lapik = (c: number) => {
    if (c > 0 || plastik <= 0) return null;
    const x0 = -W + 4, x1 = -5, zz = D - 4, top = H + 24, n = 12, up = (1 - plastik) * 260;
    const sisi = (p: (u: number) => [number, number], k: number): P3[] => {
      const atas = Array.from({length: n + 1}, (_, i): P3 => { const [x, z] = p(i / n); return [x, top + (i % 2 ? 9 : -5) + Math.sin(i * 2 + k) * 4 + up, z]; });
      const bawah = [p(1), p(0)].map(([x, z]): P3 => [x, 6 + up, z]);
      return [...atas, ...bawah];
    };
    const S = [sisi((u) => [x0 + (x1 - x0) * u, -zz * zs], 0), sisi((u) => [xs < 0 ? x1 : x0, -zz + 2 * zz * u], 1), sisi((u) => [xs < 0 ? x0 : x1, -zz + 2 * zz * u], 2), sisi((u) => [x0 + (x1 - x0) * u, zz * zs], 3)];
    return <g opacity={Math.min(1, plastik * 1.8)}>{S.map((p, i) => <path key={i} d={path(p)} fill="#DDEFF4" fillOpacity={i < 2 ? 0.6 : 0.42} stroke="#fff" strokeOpacity={0.95} strokeWidth={4} strokeLinejoin="round" />)}</g>;
  };
  const busa = (c: number) => {
    if (c > 0 || span <= 0) return null;
    const x0 = -W + 16, x1 = -16, zz = D - 16, up = (1 - span) * 420, y0 = 10 + up, y1 = H - 26 + up, xx = xs < 0 ? x0 : x1;
    return (
      <g opacity={Math.min(1, span * 3)}>
        <path d={path([[x0, y0, zz * zs], [x1, y0, zz * zs], [x1, y1, zz * zs], [x0, y1, zz * zs]])} fill="#4F7A58" /><path d={path([[xx, y0, -zz], [xx, y0, zz], [xx, y1, zz], [xx, y1, -zz]])} fill="#436A4B" />
        <path d={path([[x0, y1, -zz], [x1, y1, -zz], [x1, y1, zz], [x0, y1, zz]])} fill="#6C9670" stroke="#83AC86" strokeWidth={3} />
        {Array.from({length: 26}, (_, i) => { const p = pr([x0 + 12 + ((i * 0.618) % 1) * (x1 - x0 - 24), y1, -zz + 10 + ((i * 0.414) % 1) * (2 * zz - 20)]); return <circle key={i} cx={p[0]} cy={p[1]} r={2 + (i % 3) * 0.8} fill="#35563E" opacity={0.4} />; })}
      </g>
    );
  };
  const kuntum = (c: number) => {
    if (c > 0) return null;
    const at = (u: number, v: number, h: number) => pr([-W / 2 + u * (W / 2 - 14), H - 20 + h, v * (D - 14)]);
    return (
      <g>
        {DAUN.map(([u, v, r, l], i) => { const p = bunga(i * 0.8), q = at(u, v, -10); return p > 0.01 ? <g key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${r + Math.sin(t * 1.5 + i) * 1.5}) scale(${p})`}><Eucalyptus len={l} /></g> : null; })}
        {BUNGA.map((b, i) => [b, i] as const).sort(([a], [b]) => (depth(a.u * 80, a.v * 84) - a.h * 0.8) - (depth(b.u * 80, b.v * 84) - b.h * 0.8)).map(([b, i]) => { const K = KINDS[b.kind], p = bunga(i + 0.6), q = at(b.u, b.v, b.h), r = at(b.u * 0.6, b.v * 0.6, -14); return p > 0.01 ? (
          <g key={i} opacity={Math.min(1, p * 2.4)} transform={`translate(0 ${-(1 - p) * 260})`}><path d={`M${q[0]} ${q[1]}L${r[0]} ${r[1]}`} stroke={C.sage} strokeWidth={9} strokeLinecap="round" /><g transform={`translate(${q[0]} ${q[1]}) rotate(${b.rot + Math.sin(t * 1.4 + i * 1.7) * 2}) scale(${b.r / 100})`}><K /></g></g>
        ) : null; })}
      </g>
    );
  };
  const minum = (c: number) => { if (c < 0 || kopi <= 0) return null; const q = pr([W / 2, 6, 0]); return <g opacity={Math.min(1, kopi * 3)} transform={`translate(${q[0]} ${q[1] - (1 - kopi) * 230}) scale(${0.94})`}><Cawan /></g>; };
  const isi = (c: number) => <g>{lapik(c)}{busa(c)}{minum(c)}</g>;

  // Isi petak jauh tidak boleh terkeluar melepasi pembahagi
  const near = xs, far = -xs, tepi = pr([0, 0, -zs * D])[0], klip = Math.abs(cs) > 0.4;
  return (
    <g>
      {bayang > 0 ? <path d={path([[-W - 14, 0, -D - 10], [W + 14, 0, -D - 10], [W + 20, 0, D + 26], [-W - 20, 0, D + 26]])} fill={C.ink} stroke={C.ink} strokeWidth={26} strokeLinejoin="round" opacity={0.13 * bayang} /> : null}
      <path d={path([[-W, 0, -D], [W, 0, -D], [W, 0, D], [-W, 0, D]])} fill="#7A5530" />
      {/* Dinding jauh, nampak bahagian dalam */}
      <path d={path(body(-zs))} fill={inn} {...st} />{tab(-zs, '#A97D4F')}
      <path d={path(quadX(far * W))} fill={innX} {...st} />
      <clipPath id={uid}><rect x={!klip || far * cs > 0 ? (klip ? tepi : -1200) : -1200} y={-1500} width={klip ? (far * cs > 0 ? 1400 : 1200 + tepi) : 2400} height={2200} /></clipPath>
      <g clipPath={`url(#${uid})`}>{isi(far)}{kuntum(far)}</g>
      {/* Pembahagi dengan lubang pemegang */}
      <path fillRule="evenodd" d={path([[0, 0, -D], [0, 0, D], [0, T, D], [0, T, -D]]) + path(HOLE.map(([z, y]): P3 => [0, y, z]))} fill={shade(0.45 + 0.4 * xn)} {...st} />
      {isi(near)}
      {/* Dinding dekat */}
      <path d={path(quadX(near * W))} fill={cx} {...st} />
      <path d={path(body(zs))} fill={cz} {...st} />
      {[0.64, 0.36].map((k) => <g key={k} fill="none" strokeLinecap="round" stroke={EDGE}>
        <path d={line([[near * W, H * k, -D * 0.2 * zs], [near * W, H * (k - 0.07), D * 0.82 * zs]])} strokeWidth={3} opacity={0.75} />
        <path d={line([[far * W * 0.98, H * k, D * zs], [far * W * 0.22, H * k, D * zs]])} strokeWidth={3} opacity={0.75} />
        {slot > 0 ? <path d={line([[far * W * 0.98, H * k, D * zs], [far * W * 0.22, H * k, D * zs]])} stroke={C.rose} strokeWidth={10} opacity={slot} /> : null}
      </g>)}
      {kuntum(near)}
      {tab(zs, cz)}
    </g>
  );
};
