import React from 'react';
import {interpolate, interpolateColors, random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS, SCENES} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, HERO, UNWRAPPED, WRAPPED} from './Bouquet';
import {Carnation, Eucalyptus, Gerbera, MumSpray, Rose} from './flowers';

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, ...style}}>{children}</svg>
);

/* ───────────── Elemen bersama ───────────── */

const scallop = (r: number, lobes: number) => {
  const pts: string[] = [];
  for (let i = 0; i < lobes; i++) {
    const b = ((i + 1) / lobes) * 6.28318, k = (r * 2 * Math.sin(Math.PI / lobes)) / 2;
    if (!i) pts.push(`M${r} 0`);
    pts.push(`A${k * 1.04} ${k * 1.04} 0 0 1 ${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r).toFixed(1)}`);
  }
  return pts.join('') + 'Z';
};
const DISC = scallop(420, 18);

/** Cakera berbentuk kelopak di belakang subjek; satu objek yang sama sepanjang video */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const at = [0, 4.7, 5.4, 10.7, 11.4, 18.8, 19.5, 24.8, 25.4].map((s) => s * FPS);
  const o = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const y = interpolate(frame, at, [930, 930, 880, 880, 850, 850, 850, 850, 800], o);
  const s = interpolate(frame, at, [1, 1, 1.42, 1.42, 1.06, 1.06, 1.06, 1.06, 1.02], o);
  // Lalu warna kertas di tengah peralihan supaya pink → hijau tidak jadi kelabu
  const [K, P, G] = ['#F6EBDD', C.blushSoft, C.sageSoft];
  const fill = interpolateColors(frame, [4.6, 4.95, 5.4, 10.7, 11, 11.4, 18.8, 19.1, 19.5, 24.7, 25, 25.35].map((s) => s * FPS), [P, K, G, G, K, P, P, K, G, G, K, C.blush]);
  return <Svg><g transform={`translate(540 ${y}) rotate(${frame * 0.12}) scale(${s})`}><path d={DISC} fill={fill} /><circle r={392} fill="none" stroke={C.paper} strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" /></g></Svg>;
};

export const DriftingPetals: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Svg>
      {Array.from({length: 11}, (_, i) => {
        const r = (k: string) => random(`${k}${i}`);
        const y = ((r('y') * 2100 + t * (46 + r('v') * 50)) % 2100) - 90;
        const x = (i % 2 ? 40 + r('x') * 150 : 890 + r('x') * 150) + Math.sin(t * 0.9 + i) * 26;
        return <path key={i} transform={`translate(${x} ${y}) rotate(${t * 34 * (i % 2 ? 1 : -1) + i * 50}) scale(${0.5 + r('s') * 0.5} ${(0.5 + r('s') * 0.5) * (0.55 + 0.45 * Math.sin(t * 1.4 + i))})`}
          d="M0 26C-26 10 -22 -24 0 -30C22 -24 26 10 0 26Z" fill={i % 3 ? C.blush : C.rose} opacity={0.6} />;
      })}
    </Svg>
  );
};

/** Bar langkah: 4 segmen (bahan, susun, balut, siap) */
export const Stepper: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, p = soft(frame, 5.05);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 172, left: 80, right: 80, display: 'flex', gap: 14, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
      {(['bahan', 'susun', 'balut', 'siap'] as const).map((id) => {
        const [a, b] = SCENES[id];
        return <div key={id} style={{flex: 1, height: 12, borderRadius: 6, background: C.kraftSoft, overflow: 'hidden'}}>
          <div style={{height: '100%', borderRadius: 6, background: C.rose, width: `${Math.max(0, Math.min(1, (t - a) / (b - a))) * 100}%`}} />
        </div>;
      })}
    </div>
  );
};

/** Teks yang naik dari sebalik garisan, perkataan demi perkataan */
const Rise: React.FC<{text: string; at: number; out: number; style: React.CSSProperties; gap?: number}> = ({text, at, out, style, gap = 0.07}) => {
  const frame = useCurrentFrame(), q = ramp(frame, out, out + 0.28);
  return (
    <div style={style}>
      {text.split(' ').map((w, i) => (
        <React.Fragment key={i}>
          <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', padding: '0.04em 0.05em 0.16em', margin: '-0.04em -0.05em -0.16em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - sp(frame, at + i * gap, 16, 130)) * 125 - q * 160}%)`}}>{w}</span>
          </span>{' '}
        </React.Fragment>
      ))}
    </div>
  );
};

const Header: React.FC<{tag: string; title: string; at: number; out: number; color: string}> = ({tag, title, at, out, color}) => {
  const frame = useCurrentFrame();
  if (frame < f(at) || frame > f(out + 0.35)) return null;
  const p = sp(frame, at, 14, 160), q = ramp(frame, out, out + 0.25);
  return (
    <div style={{position: 'absolute', top: 220, left: 80, right: 80, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: color, color: '#fff', fontFamily: BODY, fontWeight: 800, fontSize: 36, padding: '8px 28px 10px', borderRadius: 40, transform: `scale(${p * (1 - q)}) rotate(${(1 - p) * -8}deg)`}}>{tag}</div>
      <Rise text={title} at={at + 0.1} out={out} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 98, lineHeight: 1.08, color: C.ink, letterSpacing: '-0.03em', marginTop: 8}} />
    </div>
  );
};

/** Tanda harga kraft yang berayun pada tali */
const PriceTag: React.FC<{at: number; out: number; x: number; y: number; size?: number}> = ({at, out, x, y, size = 1}) => {
  const frame = useCurrentFrame(), p = sp(frame, at, 9, 130), q = ramp(frame, out, out + 0.25);
  if (p <= 0 || q >= 1) return null;
  const age = Math.max(0, frame / FPS - at), swing = 8 + Math.sin(age * 5.2) * 17 * Math.exp(-age * 1.1) + Math.sin(age * 1.8) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${p * (1 - q) * size})`}>
      <path d="M0 0C-34 -46 34 -46 0 0" fill="none" stroke={C.kraftDeep} strokeWidth={6} />
      <path d="M-34 -8L34 -8L132 62V236Q132 252 116 252H-116Q-132 252 -132 236V62Z" transform="translate(5 11)" fill={C.ink} opacity={0.15} />
      <path d="M-34 -8L34 -8L132 62V236Q132 252 116 252H-116Q-132 252 -132 236V62Z" fill={C.ink} />
      <path d="M-29 6L29 6L118 69V230Q118 238 110 238H-110Q-118 238 -118 230V69Z" fill="none" stroke={C.kraft} strokeWidth={2.5} strokeDasharray="7 7" />
      <circle cy={20} r={11} fill={C.cream} />
      <text y={98} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={31} fill={C.kraftSoft} letterSpacing={1}>MODAL BAWAH</text>
      <text y={190} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={82} fill={C.blush} letterSpacing={-3}>RM20</text>
    </g>
  );
};

/* ───────────── 1. Hook 00:00–00:05 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.2)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.35);
  // Bermula sebelum f0 supaya bingkai pertama sudah ada boke (penting untuk cover)
  const pop = (d: number) => sp(frame, d - 0.3, 11, 130);
  const breathe = 1 + Math.sin(frame / 22) * 0.008;
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 0.98, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        <g transform={`translate(500 ${1172 + q * 260}) scale(${0.83 * breathe * (1 - q)}) rotate(${-3 + q * 14})`}>
          <Bouquet uid="h" mode="bloom" wrap={{...WRAPPED, bow: sp(frame, 0.9, 18), wind: 1}} hero={pop(0)}
            middle={(i) => pop(0.12 + i * 0.08)} small={(i) => pop(0.5 + i * 0.07)} leaf={(i) => pop(0.05 + i * 0.05)} />
        </g>
        <PriceTag at={CUE.badge} out={out} x={850} y={700} />
      </Svg>
      <div style={{position: 'absolute', top: 188, left: 60, right: 60, textAlign: 'center'}}>
        <Rise text="DIY MINI" at={-0.3} out={out} gap={0.12} style={{...big, fontSize: 184, color: C.ink}} />
        <div style={{...big, fontSize: 178, color: C.rose, marginTop: 4}}>
          {'BOUQUET'.split('').map((ch, i) => {
            const p = sp(frame, -0.2 + i * 0.05, 10, 170), o = ramp(frame, out + i * 0.02, out + 0.2 + i * 0.02);
            return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 90 - o * 60}px) rotate(${(1 - p) * (i % 2 ? 24 : -24)}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>;
          })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
type Card = {x: number; y: number; w: number; h: number; name: string; role: string; art: React.ReactNode};
const HERO_CARD = {x: 300, y: 600, r: 118};
const LeafyStem: React.FC<{h: number}> = ({h}) => (
  <g><path d={`M0 0Q8 ${h / 2} 0 ${h}`} stroke={C.sage} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path transform={`translate(4 ${h * 0.82}) rotate(58) scale(1.05)`} d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill="url(#leafB)" /></g>
);
const CARDS: Card[] = [
  {x: 80, y: 450, w: 440, h: 436, name: 'Gerbera Pink', role: 'bunga utama', art: null},
  {x: 560, y: 450, w: 440, h: 436, name: 'Mawar', role: 'lapisan tengah', art: <g transform="translate(220 150)"><LeafyStem h={148} /><g transform="scale(1.12)"><Rose /></g></g>},
  {x: 80, y: 922, w: 286, h: 400, name: 'Kekwa Mini', role: 'bunga kecil', art: <g transform="translate(143 142) scale(1.12)"><MumSpray /></g>},
  {x: 397, y: 922, w: 286, h: 400, name: 'Carnation', role: 'lapisan tengah', art: <g transform="translate(143 128)"><LeafyStem h={136} /><g transform="scale(.92)"><Carnation /></g></g>},
  {x: 714, y: 922, w: 286, h: 400, name: 'Filler Hijau', role: 'isi ruang', art: <g transform="translate(143 274) scale(.9)"><g transform="rotate(-24) scale(.85)"><Eucalyptus len={235} /></g><g transform="rotate(22) scale(.85)"><Eucalyptus len={245} /></g><g transform="scale(.9)"><Eucalyptus len={280} /></g></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.4)) return null;
  return (
    <>
      <Header tag="BAHAN" title="5 bahan utama" at={4.98} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {CARDS.map((c, i) => {
          const slot = sp(frame, CUE.slots + 0.08 + i * 0.07, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150);
          const q = ramp(frame, CUE.bahanOut + i * 0.04, CUE.bahanOut + 0.35 + i * 0.04);
          if (q >= 1 && i > 0) return null;
          const cx = c.w / 2, cy = c.h / 2, big = i < 2;
          return (
            <g key={c.name}>
              <g opacity={1 - q} transform={`translate(${c.x + cx} ${c.y + cy + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.05 * Math.sin(Math.min(1, p) * Math.PI))}) rotate(${(1 - Math.min(1, p)) * (i % 2 ? 1.6 : -1.6)}) translate(${-cx} ${-cy})`}>
                <rect y={12} width={c.w} height={c.h} rx={34} fill={C.ink} opacity={0.08 * slot * Math.min(1, p)} />
                <rect width={c.w} height={c.h} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * Math.min(1, p))} />
                <rect x={9} y={9} width={c.w - 18} height={c.h - 18} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
                <g opacity={(1 - Math.min(1, p * 2)) * slot}><text x={cx} y={cy + 34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={100} fill={C.kraft}>{i + 1}</text></g>
                {p > 0 ? (
                  <>
                    <g transform={`translate(${cx} ${c.h - 130}) scale(${p}) rotate(${(1 - p) * -30}) translate(${-cx} ${130 - c.h})`}>{c.art}
                      {i === 0 ? <g transform="translate(220 150)"><LeafyStem h={150} />{q <= 0 && frame < f(CUE.gerberaLift) ? <g transform={`scale(${HERO_CARD.r / 100})`}><Gerbera /></g> : null}</g> : null}
                    </g>
                    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${cx} ${(1 - p) * 30})`} textAnchor="middle">
                      <text y={c.h - 66} fontFamily={BODY} fontWeight={800} fontSize={big ? 50 : 42} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                      <text y={c.h - 27} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={32} fill={C.roseDeep}>{c.role}</text>
                    </g>
                  </>
                ) : null}
              </g>
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3–5. Satu boke, dari susun hingga siap (00:10.7–00:30) ───────────── */
const S = 1.04;
const LAYERS = [
  {n: 1, name: 'DEPAN', sub: 'bunga utama', x: 80, y: 1030, w: 262, line: 'M250 1030C290 990 380 950 452 870', end: [452, 870]},
  {n: 2, name: 'TENGAH', sub: 'mawar + carnation', x: 80, y: 470, w: 352, line: 'M210 576C210 620 300 650 380 690', end: [380, 690]},
  {n: 3, name: 'BELAKANG', sub: 'filler hijau', x: 722, y: 470, w: 278, line: 'M860 576C860 600 830 620 772 640', end: [772, 640]},
];

export const Build: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.bahanOut)) return null;
  const lift = soft(frame, CUE.gerberaLift), place = sp(frame, CUE.gerberaPlace, 14, 110), out3 = ramp(frame, CUE.susunOut, CUE.susunOut + 0.3);
  const settle = soft(frame, 19.0), fin = sp(frame, 24.9, 13, 90);
  const tieY = lerp(lerp(1088, 1092, settle), 1026, fin), scale = lerp(S, 0.88, fin);
  // Gerbera terbang dari kad bahan → terapung → duduk di lapisan depan
  const hover = Math.sin(frame / 9) * 8 * lift * (1 - Math.min(1, place));
  const gx = lerp(HERO_CARD.x, 540, lift);
  const gy = lerp(lerp(HERO_CARD.y, 640, lift), tieY + HERO.y * scale, place) + hover;
  const gr = lerp(lerp(HERO_CARD.r, 168, lift), HERO.r * scale, place);
  const landed = frame >= f(CUE.gerberaPlace + 0.75);
  const ghosts = (i: number) => ramp(frame, CUE.ghosts + i * 0.18, CUE.ghosts + 0.7 + i * 0.18) * (1 - ramp(frame, 17.2, 17.8));
  const fold = (s: number, d = 0.75) => ramp(frame, s, s + d);
  const wind = ramp(frame, CUE.twine, CUE.twine + 0.75);
  const cinch = Math.sin(wind * Math.PI) * 0.018;
  const wrap = {
    ...UNWRAPPED,
    outer: sp(frame, CUE.sheetBack, 14, 100), inner: sp(frame, CUE.sheetInner, 14, 100),
    left: fold(CUE.foldLeft), right: fold(CUE.foldRight), skirt: sp(frame, CUE.foldRight + 0.35, 13, 120),
    wind, bow: ramp(frame, CUE.bow, CUE.bow + 0.85),
  };
  const wiggle = fin * Math.sin((frame / FPS - 25) * 2.1) * 1.6;
  return (
    <>
      <Header tag="STEP 1" title="Susun ikut layer" at={11.1} out={CUE.susunOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Balut & ikat" at={19.05} out={CUE.balutOut} color={C.roseDeep} />
      <Svg>
        <g transform={`translate(540 ${tieY}) scale(${scale * (1 - cinch)} ${scale * (1 + cinch)}) rotate(${wiggle})`}>
          {/* Peta lapisan: tiga zon bergaris putus */}
          {frame < f(17.9) ? (
            <g fill="none" stroke={C.roseDeep} strokeWidth={4} strokeDasharray="4 13" strokeLinecap="round">
              <ellipse cy={-305} rx={318} ry={292} opacity={ghosts(2)} transform={`rotate(${-frame * 0.1} 0 -305)`} />
              <ellipse cy={-300} rx={232} ry={212} opacity={ghosts(1)} />
              <circle cy={HERO.y} r={146} opacity={ghosts(0)} fill={C.paper} fillOpacity={0.6} />
            </g>
          ) : null}
          <Bouquet uid="b" wrap={wrap} hero={landed ? 1 : 0}
            middle={(i) => sp(frame, CUE.middle + [0.3, 0, 0.12, 0.5, 0.62][i], 15, 95)}
            small={(i) => sp(frame, CUE.small + 0.85 + i * 0.13, 14, 110)}
            leaf={(i) => sp(frame, CUE.small + i * 0.13, 16, 90)} />
        </g>
        {!landed ? (
          <g>
            <path d={`M${gx} ${gy}L540 ${tieY + 240}`} stroke={C.sage} strokeWidth={9} strokeLinecap="round" opacity={Math.min(1, place * 1.3)} />
            <g transform={`translate(${gx} ${gy}) scale(${gr / 100}) rotate(${lift * 40 - 40 * lift * place})`}><Gerbera /></g>
          </g>
        ) : null}
        {LAYERS.map((l, i) => {
          const p = sp(frame, CUE.labels[i], 13, 150) * (1 - out3);
          if (p <= 0) return null;
          return (
            <g key={l.n}>
              <path d={l.line} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} opacity={Math.min(1, p * 2)} />
              <circle cx={l.end[0]} cy={l.end[1]} r={10 * p} fill={C.ink} stroke={C.paper} strokeWidth={3} />
              <g transform={`translate(${l.x + l.w / 2} ${l.y + 53}) scale(${p})`}>
                <rect x={-l.w / 2} y={-46} width={l.w} height={104} rx={26} fill={C.ink} opacity={0.1} />
                <rect x={-l.w / 2} y={-53} width={l.w} height={104} rx={26} fill={C.paper} stroke={C.ink} strokeWidth={3} />
                <circle cx={-l.w / 2 + 42} cy={-1} r={25} fill={C.rose} /><text x={-l.w / 2 + 42} y={11} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={33} fill="#fff">{l.n}</text>
                <text x={-l.w / 2 + 80} y={-6} fontFamily={BODY} fontWeight={800} fontSize={33} fill={C.ink}>{l.name}</text>
                <text x={-l.w / 2 + 80} y={29} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={27} fill={C.roseDeep}>{l.sub}</text>
              </g>
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:25–00:30 ───────────── */
const star = 'M0 -30C3 -8 8 -3 30 0C8 3 3 8 0 30C-3 8 -8 3 -30 0C-8 -3 -3 -8 0 -30Z';
export const BurstBehind: React.FC = () => {
  const frame = useCurrentFrame(), p = ramp(frame, CUE.burst, CUE.burst + 0.9, (x) => 1 - (1 - x) ** 3);
  if (p <= 0) return null;
  return (
    <Svg><g transform="translate(540 760)">
      {Array.from({length: 24}, (_, i) => {
        const a = (i / 24) * 6.2832, r1 = 250 + p * 290, r0 = lerp(120, r1, p);
        return <path key={i} d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0}L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke={i % 2 ? C.rose : C.kraft} strokeWidth={9} strokeLinecap="round" opacity={p < 1 ? 1 : 0} />;
      })}
    </g></Svg>
  );
};
const ICON: Record<string, React.ReactNode> = {
  save: <path d="M-12 -17H12V17L0 7L-12 17Z" fill="currentColor" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />,
  cuba: <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-11} rx={7.5} ry={9} fill="currentColor" />)}<circle r={5} fill={C.paper} /></g>,
  follow: <path d="M0 -15V15M-15 0H15" stroke="currentColor" strokeWidth={7} strokeLinecap="round" />,
};
export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(25)) return null;
  const t = frame / FPS;
  return (
    <>
      <Svg>
        {Array.from({length: 30}, (_, i) => {
          const a = i * 2.39996, dist = 330 + random(`d${i}`) * 230, s0 = CUE.burst + random(`t${i}`) * 0.25;
          const p = ramp(frame, s0, s0 + 0.8, (x) => 1 - (1 - x) ** 3);
          const tw = i < 12 ? 0.55 + 0.45 * Math.sin(t * 5 + i * 2) : 1 - ramp(frame, s0 + 0.7, s0 + 1.4);
          const x = 540 + Math.cos(a) * dist * p, y = 760 + Math.sin(a) * dist * p * 0.8;
          if (p <= 0 || (i < 12 && y < 420) || (i < 12 && y > 1180)) return null;
          return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 20 * p}) scale(${(0.5 + random(`z${i}`) * 0.75) * Math.max(0, tw)})`} d={star} fill={[C.rose, C.paper, C.kraftDeep][i % 3]} stroke={i % 3 === 1 ? C.rose : 'none'} strokeWidth={3} />;
        })}
        <PriceTag at={25.75} out={40} x={858} y={820} size={0.82} />
      </Svg>
      <div style={{position: 'absolute', top: 204, left: 0, right: 0, textAlign: 'center'}}>
        <Rise text="Siap!" at={25.15} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 172, lineHeight: 1, letterSpacing: '-0.04em', color: C.ink}} />
      </div>
      <div style={{position: 'absolute', top: 1250, left: 60, right: 60, display: 'flex', justifyContent: 'center', gap: 20}}>
        {([['save', 'SAVE', CUE.save, C.ink, '#fff'], ['cuba', 'CUBA BUAT', CUE.cuba, C.roseDeep, '#fff'], ['follow', 'FOLLOW', CUE.follow, C.paper, C.ink]] as const).map(([id, label, hit, bg, fg], i) => {
          const p = sp(frame, CUE.pills + i * 0.12, 11, 150), h = Math.max(0, t - hit), pulse = h > 0 && h < 0.5 ? Math.sin((h / 0.5) * Math.PI) * 0.08 : 0;
          return (
            <div key={id} style={{display: 'flex', alignItems: 'center', gap: 8, height: 92, padding: '0 28px 0 20px', borderRadius: 50, background: bg, color: fg, border: `4px solid ${id === 'follow' ? C.ink : bg}`, fontFamily: BODY, fontWeight: 800, fontSize: 37, whiteSpace: 'nowrap', transform: `translateY(${(1 - p) * 80}px) scale(${p * (1 + pulse)})`, zIndex: pulse ? 2 : 1}}>
              <svg width={40} height={40} viewBox="-24 -24 48 48">{ICON[id]}</svg>{label}
            </div>
          );
        })}
      </div>
    </>
  );
};
