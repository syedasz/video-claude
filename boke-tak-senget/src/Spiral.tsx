import React from 'react';
import {C} from './theme';
import {Eucalyptus, Kind, KINDS} from './flowers';

/**
 * Boke lingkaran dalam ruang 3D ringkas.
 * Setiap tangkai ialah garis lurus yang menyentuh gelang kecil di titik ikatan (0,0) dan condong
 * ke arah pusingan yang sama, sama seperti teknik "spiral" florist sebenar.
 * h = tinggi dari titik ikatan (+ atas), k = kecondongan, phi = kedudukan keliling boke.
 */
type StemDef = {kind: Kind | 'leaf'; phi: number; k: number; h: number; r: number; rot: number};
export const HERO: StemDef = {kind: 'gerbera', phi: 0, k: 0, h: 452, r: 112, rot: 0};
/** Step 1: lima tangkai pertama */
export const INNER: StemDef[] = [
  {kind: 'rose', phi: 56, k: 0.37, h: 345, r: 82, rot: 0},
  {kind: 'carnation', phi: -16, k: 0.37, h: 345, r: 72, rot: 20},
  {kind: 'rose', phi: -88, k: 0.37, h: 345, r: 80, rot: 50},
  {kind: 'carnation', phi: -160, k: 0.37, h: 345, r: 72, rot: 0},
  {kind: 'mum', phi: -232, k: 0.36, h: 350, r: 54, rot: 10},
];
/** Step 2: lapan tangkai luar, satu bagi setiap pusingan 45 darjah */
const KIND8 = [['mum', 56], ['rose', 82], ['mum', 54], ['carnation', 76], ['mum', 56], ['rose', 80], ['mum', 54], ['carnation', 78]] as const;
export const OUTER: StemDef[] = KIND8.map(([kind, r], i) => ({kind, phi: 20 - i * 45, k: 0.74, h: 268, r, rot: i * 40}));
export const LEAVES: StemDef[] = KIND8.map((_, i) => ({kind: 'leaf', phi: 42 - i * 45, k: i % 2 ? 0.86 : 0.62, h: i % 2 ? 330 : 420, r: 0, rot: 0}));

const RING = 30, FOOT = -225, D = Math.PI / 180;

export const Spiral: React.FC<{
  yaw: number; pitch: number;
  hero: number; inner: (i: number) => number; outer: (i: number) => number; leaf: (i: number) => number;
  /** Lukisan pada titik ikatan (tali), di atas tangkai dan di bawah bunga */
  tie?: React.ReactNode;
  /** Separuh belakang dan depan anak panah arah */
  back?: React.ReactNode; front?: React.ReactNode;
}> = ({yaw, pitch, hero, inner, outer, leaf, tie, back, front}) => {
  const cp = Math.cos(pitch * D), snp = Math.sin(pitch * D);
  const at = (s: StemDef, h: number) => {
    const a = (s.phi + yaw) * D, ring = s === HERO ? 0 : RING;
    const x = ring * Math.cos(a) - h * s.k * Math.sin(a), z = ring * Math.sin(a) + h * s.k * Math.cos(a);
    return {x, y: -h * cp + z * snp, d: z * cp + h * snp};
  };
  const all = [{s: HERO, p: hero}, ...INNER.map((s, i) => ({s, p: inner(i)})), ...OUTER.map((s, i) => ({s, p: outer(i)})), ...LEAVES.map((s, i) => ({s, p: leaf(i)}))]
    .filter((o) => o.p > 0.001)
    .map((o, i) => {
      const lift = (1 - o.p) * 270;
      return {...o, i, head: at(o.s, o.s.h + lift), foot: at(o.s, FOOT + lift), mid: at(o.s, lift), base: at(o.s, 120 + lift), op: Math.min(1, o.p * 2.4)};
    });
  const shade = (d: number) => (d > 12 ? '#7F9E85' : d < -12 ? C.sageDeep : C.sage);
  return (
    <g>
      {back}
      {[...all].sort((a, b) => a.mid.d - b.mid.d).map((o) => (
        <path key={`s${o.i}`} d={`M${o.head.x} ${o.head.y}L${o.foot.x} ${o.foot.y}`} stroke={shade(o.mid.d)} strokeWidth={o.s.kind === 'leaf' ? 6 : 10} strokeLinecap="round" opacity={o.op} />
      ))}
      {tie}
      {front}
      {[...all].sort((a, b) => a.head.d - b.head.d + (b.s.kind === 'leaf' ? 190 : 0) - (a.s.kind === 'leaf' ? 190 : 0)).map((o) => {
        if (o.s.kind === 'leaf') {
          const dx = o.head.x - o.base.x, dy = o.head.y - o.base.y, len = Math.hypot(dx, dy);
          return <g key={o.i} opacity={o.op} transform={`translate(${o.base.x} ${o.base.y}) rotate(${Math.atan2(dx, -dy) / D}) scale(${0.95} ${len / 330})`}><Eucalyptus len={330} /></g>;
        }
        const K = KINDS[o.s.kind];
        return <g key={o.i} opacity={o.op} transform={`translate(${o.head.x} ${o.head.y}) rotate(${o.s.rot + yaw * 0.25 * Math.min(1, pitch / 80)}) scale(${(o.s.r / 100) * (1 + o.head.d / 4200)})`}><K /></g>;
      })}
    </g>
  );
};
