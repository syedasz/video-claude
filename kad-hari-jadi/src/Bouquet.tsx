import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Eucalyptus, Kind, KINDS} from './flowers';

/** Titik ikatan boke ialah (0,0). Bunga di atas (y negatif), pemegang di bawah. */
type Bloom = {kind: Kind; x: number; y: number; r: number; rot: number};
export const LEAVES = [{a: -39, l: 500}, {a: 40, l: 495}, {a: -19, l: 575}, {a: 21, l: 565}, {a: 1, l: 590}];
/** Susunan belakang ke depan. Gerbera sentiasa paling depan. */
export const MIDDLE: Bloom[] = [
  {kind: 'rose', x: 6, y: -470, r: 82, rot: 10},
  {kind: 'carnation', x: -136, y: -396, r: 80, rot: -8},
  {kind: 'carnation', x: 142, y: -388, r: 78, rot: 40},
  {kind: 'rose', x: 2, y: -326, r: 94, rot: 0},
  {kind: 'rose', x: -186, y: -262, r: 80, rot: 60},
  {kind: 'rose', x: 190, y: -252, r: 78, rot: 0},
];
export const SMALL: Bloom[] = [
  {kind: 'mum', x: -80, y: -500, r: 42, rot: 0},
  {kind: 'mum', x: 96, y: -494, r: 44, rot: 20},
  {kind: 'mum', x: -240, y: -346, r: 42, rot: 10},
  {kind: 'mum', x: 246, y: -334, r: 43, rot: 30},
  {kind: 'mum', x: -120, y: -170, r: 44, rot: 15},
  {kind: 'mum', x: 124, y: -166, r: 42, rot: 5},
];
export const HERO: Bloom = {kind: 'gerbera', x: 0, y: -186, r: 104, rot: 0};

const Unit: React.FC<{p: number; mode: 'tuck' | 'bloom'; x: number; y: number; sway: number; children: React.ReactNode}> = ({p, mode, x, y, sway, children}) => {
  if (p <= 0.001) return null;
  const d = Math.hypot(x, y), off = mode === 'tuck' ? (1 - p) * 250 : 0;
  return (
    <g opacity={mode === 'tuck' ? Math.min(1, p * 2.4) : 1}
      transform={`translate(${(x / d) * off} ${(y / d) * off}) rotate(${sway + (mode === 'tuck' ? (1 - p) * (x < 0 ? -14 : 14) : 0)}) scale(${mode === 'bloom' ? p : 1})`}>
      {children}
    </g>
  );
};

const Stem: React.FC<{x: number; y: number}> = ({x, y}) => (
  <path d={`M${x} ${y}Q${x * 0.22} ${y * 0.36} 0 0Q${-x * 0.08} 90 ${-x * 0.24} ${232 - Math.abs(x) * 0.12}`} fill="none" stroke={C.sage} strokeWidth={9} strokeLinecap="round" />
);
const Head: React.FC<Bloom> = ({kind, x, y, r, rot}) => {
  const K = KINDS[kind];
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 100})`}><K /></g>;
};

/** Garisan tali jut yang "ditulis" dari 0→1 */
const Twine: React.FC<{d: string; p: number; id: string; w?: number}> = ({d, p, id, w = 11}) => p <= 0.002 ? null : (
  <g fill="none" strokeLinecap="round">
    <mask id={id} maskUnits="userSpaceOnUse" x={-300} y={-200} width={600} height={600}>
      <path d={d} stroke="#fff" strokeWidth={w + 6} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} fill="none" />
    </mask>
    <g mask={`url(#${id})`}>
      <path d={d} stroke="#7E6243" strokeWidth={w + 2} />
      <path d={d} stroke={C.kraftDeep} strokeWidth={w - 1} />
      <path d={d} stroke="#E4CDA6" strokeWidth={w - 3} strokeDasharray="4 7" strokeLinecap="butt" />
    </g>
  </g>
);

/** Lipat helaian pada engsel condong yang melalui titik ikatan. p: 0 = terbuka, 1 = tertutup */
const Fold: React.FC<{p: number; hinge: number; d: string; crease: string; tone?: string}> = ({p, hinge, d, crease, tone}) => {
  if (p <= 0.001) return null;
  const s = -Math.cos(Math.PI * p); // -1 terbuka → 1 tertutup
  return (
    <g transform={`rotate(${hinge}) scale(${s} 1) rotate(${-hinge})`} opacity={Math.min(1, p * 8)}>
      <path d={d} transform="translate(0 9)" fill={C.ink} opacity={0.13} />
      <path d={d} fill={s < 0 ? C.kraftSoft : 'url(#news)'} />
      {tone && s >= 0 ? <path d={d} fill={tone} opacity={0.3} /> : null}
      <path d={d} fill={C.ink} opacity={0.16 * (1 - Math.abs(s))} />
      <path d={crease} fill="none" stroke={C.ink} strokeOpacity={0.14} strokeWidth={3} />
      <path d={d} fill="none" stroke="#FFF6E6" strokeOpacity={0.75} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

const BACK_OUTER = 'M-50 14L-372 -352L-318 -520L-236 -500L-168 -606L-70 -566L6 -662L82 -570L176 -612L240 -498L326 -512L372 -346L50 14Z';
const BACK_INNER = 'M-48 14L-330 -386L-252 -560L-150 -522L-52 -624L44 -540L140 -588L236 -548L334 -380L48 14Z';
const FLAP_L = 'M-52 20L-372 -352L-262 -300L-170 -176L-40 -146L96 -70L52 22Z';
const FLAP_R = 'M52 22L374 -346L278 -286L172 -160L30 -118L-104 -46L-52 24Z';
const SKIRT = 'M-52 -6L-142 168L-88 150L-52 182L-6 156L42 184L84 152L146 164L52 -6Z';

export type WrapState = {outer: number; inner: number; left: number; right: number; skirt: number; wind: number; bow: number};
export const WRAPPED: WrapState = {outer: 1, inner: 1, left: 1, right: 1, skirt: 1, wind: 1, bow: 1};
export const UNWRAPPED: WrapState = {outer: 0, inner: 0, left: 0, right: 0, skirt: 0, wind: 0, bow: 0};

export const Bouquet: React.FC<{
  uid: string;
  mode?: 'tuck' | 'bloom';
  wrap: WrapState;
  hero: number;
  middle: (i: number) => number;
  small: (i: number) => number;
  leaf: (i: number) => number;
  /** Slot foto: behind = di belakang bunga (tepi), front = di depan bunga, belakang gerbera (tengah) */
  behind?: React.ReactNode; front?: React.ReactNode;
  /** Tukar jenis bunga tanpa ubah susunan, contohnya {rose: 'carnation'} */
  tukar?: Partial<Record<Kind, Kind>>;
}> = ({uid, mode = 'tuck', wrap, hero, middle, small, leaf, behind, front, tukar = {}}) => {
  const t = useCurrentFrame() / 30;
  const sway = (i: number) => Math.sin(t * 1.5 + i * 1.7) * 0.9;
  const fan = (p: number) => `scale(${0.35 + 0.65 * p} ${p})`;
  return (
    <g>
      {wrap.outer > 0.001 ? (
        <g transform={fan(wrap.outer)}>
          <path d={BACK_OUTER} transform="translate(6 12)" fill={C.ink} opacity={0.1} />
          <path d={BACK_OUTER} fill={C.paper} stroke={C.kraft} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M-10 0L-318 -520M-4 0L-168 -606M0 0L6 -662M4 0L176 -612M10 0L326 -512" stroke={C.kraft} strokeOpacity={0.4} strokeWidth={2.5} />
        </g>
      ) : null}
      {wrap.inner > 0.001 ? (
        <g transform={fan(wrap.inner)}>
          <path d={BACK_INNER} fill="url(#news)" stroke="#FFF6E6" strokeOpacity={0.8} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-8 0L-252 -560M-2 0L-52 -624M4 0L140 -588M10 0L236 -548" stroke={C.ink} strokeOpacity={0.12} strokeWidth={3} />
        </g>
      ) : null}
      {LEAVES.map(({a, l}, i) => {
        const r = (a * Math.PI) / 180;
        return (
          <Unit key={`l${i}`} p={leaf(i)} mode={mode} x={Math.sin(r) * l} y={-Math.cos(r) * l} sway={sway(i) * 1.4}>
            <path d={`M0 0L${-Math.sin(r) * 200} 215`} stroke={C.sageDeep} strokeWidth={6} strokeLinecap="round" />
            <g transform={`rotate(${a})`}><Eucalyptus len={l} /></g>
          </Unit>
        );
      })}
      {SMALL.map((b, i) => <Unit key={`ss${i}`} p={small(i)} mode={mode} x={b.x} y={b.y} sway={sway(i + 10) * 1.3}><Stem x={b.x} y={b.y} /></Unit>)}
      {behind}
      {MIDDLE.map((b, i) => <Unit key={`m${i}`} p={middle(i)} mode={mode} x={b.x} y={b.y} sway={sway(i + 5)}><Stem x={b.x} y={b.y} /><Head {...b} kind={tukar[b.kind] ?? b.kind} /></Unit>)}
      {SMALL.map((b, i) => <Unit key={`s${i}`} p={small(i)} mode={mode} x={b.x} y={b.y} sway={sway(i + 10) * 1.3}><Head {...b} kind={tukar[b.kind] ?? b.kind} /></Unit>)}
      {front}
      {hero > 0.001 ? <Unit p={hero} mode="bloom" x={0} y={-1} sway={sway(2) * 0.6}><Stem x={0} y={HERO.y} /><Head {...HERO} kind={tukar[HERO.kind] ?? HERO.kind} /></Unit> : null}
      {wrap.skirt > 0.001 ? (
        <g transform={`scale(${0.7 + 0.3 * wrap.skirt} ${wrap.skirt})`}>
          <path d={SKIRT} fill="url(#news)" stroke="#FFF6E6" strokeOpacity={0.8} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-22 0L-88 150M-8 0L-6 156M10 0L42 184M24 0L84 152" stroke={C.ink} strokeOpacity={0.2} strokeWidth={3} />
        </g>
      ) : null}
      <Fold p={wrap.left} hinge={-41} d={FLAP_L} crease="M-30 10L-262 -300M0 10L-170 -176M22 12L-40 -146" />
      <Fold p={wrap.right} hinge={41} d={FLAP_R} crease="M30 10L278 -286M4 12L172 -160M-20 14L30 -118" tone={C.paper} />
      <Twine id={`${uid}w`} p={wrap.wind} d="M-58 -12Q0 6 58 -10Q0 12 -58 2Q0 20 58 4Q0 26 -56 16Q0 34 58 18" />
      <Twine id={`${uid}t1`} p={wrap.bow * 1.6 - 0.6} w={9} d="M0 10C-24 60 -84 96 -66 172" />
      <Twine id={`${uid}t2`} p={wrap.bow * 1.6 - 0.6} w={9} d="M0 10C30 62 70 100 86 158" />
      <Twine id={`${uid}b1`} p={wrap.bow * 1.4} d="M0 6C-50 -62 -160 -70 -152 -8C-146 46 -52 34 0 8" />
      <Twine id={`${uid}b2`} p={wrap.bow * 1.4 - 0.2} d="M0 6C50 -66 164 -66 152 -2C142 50 52 36 0 8" />
      {wrap.bow > 0.5 ? <ellipse cx={0} cy={8} rx={17} ry={14} fill={C.kraftDeep} stroke="#7E6243" strokeWidth={3} /> : null}
    </g>
  );
};
