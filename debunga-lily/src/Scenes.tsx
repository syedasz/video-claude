import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Anter, Baju, Batang, Gosok, Gulung, hujung, Kesan, Lily, LilyDefs, OREN, OREN2, Pita, STAMEN, Tangan, TITIK, Titis} from './Lily';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C', lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string}> = ({x, y, p, text, w, bg = C.ink}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={-1} fill="#fff">{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);

/** [x, y, skala, putaran] bagi lily dan baju pada setiap babak: hook, debunga, step 1, step 2, siap */
type P4 = [number, number, number, number];
const LILY: P4[] = [[318, 726, 0.98, -12], [540, 896, 2, 0], [500, 868, 1.76, 0], [-460, 868, 1.3, -30], [300, 806, 0.98, -10]];
const BAJU: P4[] = [[694, 1064, 1, 4], [1500, 1200, 1, 20], [1500, 900, 1.2, 20], [540, 868, 1.34, 0], [728, 884, 0.94, 4]];
const pose = (frame: number, P: P4[]) => { const k = [CUE.hookOut, CUE.debuOut, CUE.out1, CUE.out2].map((s) => soft(frame, s)); return P[0].map((v, j) => k.reduce((n, u, i) => lerp(n, P[i + 1][j], u), v)) as P4; };
const NODA: [number, number] = [14, -28];

/* ───────────── Pentas: lily dan baju yang sama sepanjang video ───────────── */
export const Pentas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, inn = sp(frame, -0.7, 13, 100);
  const [lx, ly, ls, lr] = pose(frame, LILY), [bx, by, bs, br] = pose(frame, BAJU);
  const stem = Math.max(1 - ramp(frame, CUE.hookOut, CUE.hookOut + 0.25), ramp(frame, CUE.out2 + 0.1, CUE.out2 + 0.6)), wave = (i: number) => Math.sin(t * 2.6 + i * 1.3) * (t > 5 && t < 10.6 ? 5 : 2);
  const o = lerp(1, lerp(0.42, 1, sp(frame, CUE.mekar + 0.1, 12, 70)), ramp(frame, CUE.debuOut - 0.05, CUE.debuOut + 0.25)), ada = CUE.tarik.map((s) => frame < f(s));
  const L = CUE.tekan.map((s) => ramp(frame, s + 0.2, s + 0.24, lin)), left = 1 - 0.62 * L[0] - 0.38 * L[1], clean = frame > f(CUE.out2);
  const noda = (i: number) => clean ? 0 : ramp(frame, CUE.gugur + 0.55 + i * 0.045, CUE.gugur + 0.7 + i * 0.045) * (i / TITIK.length < left ? 1 : 0);
  const sr = (br * Math.PI) / 180, nx = bx + (NODA[0] * Math.cos(sr) - NODA[1] * Math.sin(sr)) * bs, ny = by + (NODA[0] * Math.sin(sr) + NODA[1] * Math.cos(sr)) * bs;
  const shake = t > CUE.kotor ? Math.sin((t - CUE.kotor) * 20) * 5 * Math.exp(-(t - CUE.kotor) * 4) : 0;
  return (
    <>
      <LilyDefs />
      <Svg>
        {stem > 0 ? <g transform={`translate(${lx} ${ly}) rotate(${lerp(10, 6, ramp(frame, 20, 21))}) scale(${ls * (0.85 + 0.15 * inn)})`} opacity={stem}><Batang len={t > 20 ? 400 : 560} /></g> : null}
        {bx < 1400 ? <g transform={`translate(${bx} ${by}) rotate(${br + shake + Math.sin(t * 1.2) * 0.8}) scale(${bs * (0.85 + 0.15 * inn)})`}><Baju /><g transform={`translate(${NODA[0]} ${NODA[1]})`}><Kesan k={noda} smear={clean ? 0 : ramp(frame, CUE.kotor, CUE.kotor + 0.8) * left} /></g></g> : null}
        {lx > -350 ? <g transform={`translate(${lx} ${ly}) rotate(${lr + Math.sin(t * 1.3) * 1.6}) scale(${ls * (0.85 + 0.15 * inn)})`}><Lily o={o} ada={ada} sway={wave} /></g> : null}
        {/* Serbuk gugur dari lily ke baju */}
        {t < 4.9 ? TITIK.map((p, i) => { const s0 = CUE.gugur - 0.1 + i * 0.045, u = (t - s0) / 0.72; if (u <= 0 || u >= 1) return null; const [ax, ay] = hujung(i % 6); return <circle key={i} cx={lerp(lx + ax * ls, nx + p.x * bs, u) + Math.sin(u * 7 + i) * 10} cy={lerp(ly + ay * ls, ny + p.y * bs, u * u)} r={p.r * 0.95} fill={p.c} />; }) : null}
      </Svg>
    </>
  );
};

/* ───────────── 1. Hook 00:00–00:04.9 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.1)) return null;
  const out = CUE.hookOut, sh = ramp(frame, CUE.gugur, CUE.gugur + 0.15) * (1 - ramp(frame, 2.8, 3.1));
  return (
    <>
      <Svg style={{opacity: 1 - ramp(frame, out, out + 0.2)}}>
        {Array.from({length: 24}, (_, i) => { const u = (t * 0.55 + random(`hu${i}`)) % 1; return <circle key={i} cx={70 + random(`hx${i}`) * 600} cy={452 + u * u * 230} r={(4 + random(`hr${i}`) * 6) * (1 - u * 0.5)} fill={i % 2 ? OREN : '#F09A3A'} opacity={Math.sin(u * Math.PI) * 0.9} />; })}
        <Mark x={890} y={1290} p={sp(frame, CUE.kotor + 0.35, 9, 160)} r={64} />
      </Svg>
      <div style={{position: 'absolute', top: 190, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="BAJU KENA" at={-0.6} out={out} style={{...big, fontSize: 128, color: C.ink}} />
        <div style={{...big, fontSize: 118, marginTop: 6}}>
          {'DEBUNGA LILY?'.split('').map((ch, i) => { const p = sp(frame, -0.5 + i * 0.03, 11, 170), q = ramp(frame, out + i * 0.01, out + 0.2 + i * 0.01); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color: i < 7 ? OREN : C.roseDeep, opacity: Math.min(1, p * 3) * (1 - q), transform: `translateY(${(1 - p) * 80 - q * 50}px) rotate(${i < 7 ? sh * Math.sin(t * 34 + i * 2) * 4 : 0}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Debunga 00:04.9–00:10.9 ───────────── */
export const Debu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(4.9) || frame > f(11)) return null;
  const end = ramp(frame, CUE.debuOut, CUE.debuOut + 0.25), ring = sp(frame, CUE.serbuk, 11, 110) * (1 - end), line = ramp(frame, CUE.debunga - 0.15, CUE.debunga + 0.15), k = sp(frame, CUE.kain, 11, 120) * (1 - end), wipe = Math.sin((t - CUE.susah) * 9) * ramp(frame, CUE.susah, CUE.susah + 0.15);
  return (
    <>
      <Header tag="SERBUK OREN" title="Itulah debunga" at={5.0} out={CUE.debuOut} color={OREN2} />
      <Svg>
        <circle cx={540} cy={896} r={246 * ring} fill="none" stroke={C.ink} strokeWidth={8} strokeDasharray="22 17" strokeLinecap="round" transform={`rotate(${t * 16} 540 896)`} opacity={ring > 0 ? 1 : 0} />
        <g opacity={1 - end}><path d="M700 710L806 590" stroke={C.ink} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - line} opacity={line > 0 ? 1 : 0} /></g>
        <Chip x={840} y={556} p={sp(frame, CUE.debunga, 10, 150) * (1 - end)} text="Debunga" w={236} bg={OREN2} />
        {/* Kain dilihat dekat */}
        {k > 0 ? <g transform={`translate(816 1160) scale(${k})`}>
          <clipPath id="kc"><circle r={172} /></clipPath><circle r={178} fill={C.paper} stroke={C.ink} strokeWidth={9} />
          <g clipPath="url(#kc)">{Array.from({length: 19}, (_, i) => <g key={i} stroke="#E4D9C9" strokeWidth={6}><path d={`M${-180 + i * 20} -180V180`} /><path d={`M-180 ${-180 + i * 20}H180`} strokeOpacity={0.7} /></g>)}
            <g transform="scale(1.12)"><Kesan k={(i) => ramp(frame, CUE.kain + 0.15 + i * 0.012, CUE.kain + 0.3 + i * 0.012)} smear={ramp(frame, CUE.susah - 0.2, CUE.susah + 0.4)} /></g>
            {frame > f(CUE.susah - 0.25) ? <g transform={`translate(${60 + wipe * 74 + (1 - sp(frame, CUE.susah - 0.25, 13, 120)) * 260} 52) rotate(-14) scale(1.15)`}><Gosok /></g> : null}</g>
          <circle r={176} fill="none" stroke={C.ink} strokeWidth={9} />
        </g> : null}
        <Chip x={300} y={1290} p={sp(frame, CUE.susah + 0.1, 11, 140) * (1 - end)} text="Susah nak hilang!" w={394} bg={RED} />
      </Svg>
    </>
  );
};

/* ───────────── 3. STEP 1 00:10.9–00:18.7 ───────────── */
export const LangkahSatu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(10.8) || frame > f(18.95)) return null;
  const end = ramp(frame, CUE.out1, CUE.out1 + 0.25), [lx, ly, s] = LILY[2], T = CUE.tarik;
  const tip = (i: number) => { const [x, y] = hujung(i); return [lx + x * s, ly + y * s] as const; };
  // Tangan: tiba, kemudian berpindah dari satu anter ke anter seterusnya
  const go = soft(frame, CUE.jari), idx = T.filter((v) => t > v + 0.18).length, tgt = tip(Math.min(5, idx)), prev = tip(Math.max(0, Math.min(5, idx) - 1)), mv = idx ? ramp(frame, T[idx - 1] + 0.18, T[idx - 1] + 0.42) : 1;
  const pull = T.reduce((n, v) => n + ramp(frame, v - 0.02, v + 0.18) * (1 - ramp(frame, v + 0.18, v + 0.4)), 0), leave = ramp(frame, T[5] + 0.22, T[5] + 0.6), ready = t < T[0] - 0.4 ? (1 - ramp(frame, 14.2, T[0] - 0.15)) : 0;
  const hx = lerp(prev[0], tgt[0], mv) + pull * 46 + (1 - go) * 520 + ready * 170 + leave * 420, hy = lerp(prev[1], tgt[1], mv) + pull * 40 + (1 - go) * 420 + ready * 210 + leave * 380;
  const n = T.filter((v) => t > v).length;
  return (
    <>
      <Header tag="STEP 1" title="Tarik guna tisu" at={11.0} out={CUE.out1} color={C.roseDeep} />
      <Svg>
        <Chip x={540} y={1300} p={sp(frame, CUE.mekar + 0.25, 11, 140) * (1 - ramp(frame, CUE.jari, CUE.jari + 0.2))} text="Baru mekar" w={272} bg={C.sageDeep} />
        <Chip x={300} y={1300} p={sp(frame, CUE.tisu, 11, 140) * (1 - ramp(frame, 14.2, 14.4))} text="Balut dengan tisu" w={390} />
        {/* Anter yang ditarik jatuh ke atas tisu */}
        {(() => { const p = sp(frame, 14.3, 12, 120) * (1 - end); return p > 0 ? <g transform={`translate(196 1264) scale(${p})`}><path d="M-142 -40L-60 -62L20 -46L96 -64L150 -30L132 44L52 62L-30 48L-110 66L-154 26Z" fill="#fff" stroke="#BFB3A2" strokeWidth={5} strokeLinejoin="round" /><path d="M-100 -20L-50 20M60 -34L40 10M100 0L70 34" stroke="#DDD3C5" strokeWidth={5} strokeLinecap="round" /></g> : null; })()}
        {T.map((v, i) => { const u = ramp(frame, v + 0.12, v + 0.55, lin), [x, y] = tip(i), dx = 110 + (i % 3) * 84, dy = 1240 + Math.floor(i / 3) * 44; if (t < v) return null; return <g key={v} transform={`translate(${lerp(x + 40 * ramp(frame, v, v + 0.12), dx, u)} ${lerp(y + 34 * ramp(frame, v, v + 0.12), dy, u * u) - Math.sin(u * Math.PI) * 60}) rotate(${STAMEN[i] + u * 260}) scale(${lerp(s, 1.15, u)})`} opacity={1 - end}><Anter /></g>; })}
        {go > 0 && leave < 1 ? <g transform={`translate(${hx} ${hy}) rotate(-34) scale(.86)`}><Tangan pinch={t < T[0] - 0.25 ? 0.2 : 1} tisu={sp(frame, CUE.tisu, 10, 130)} /></g> : null}
        {/* Kaunter 1–6 */}
        {n > 0 ? <g transform={`translate(868 590) scale(${(1 + 0.18 * T.reduce((q, v) => q + (t > v && t < v + 0.25 ? Math.sin(((t - v) / 0.25) * Math.PI) : 0), 0)) * (1 - end)})`}><circle r={84} fill={n === 6 ? C.sageDeep : C.ink} stroke={C.paper} strokeWidth={7} /><text y={18} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={66} fill="#fff">{n}<tspan fontSize={40} fill={C.blush}>/6</tspan></text></g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 4. STEP 2 00:18.7–00:25.1 ───────────── */
export const LangkahDua: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(18.6) || frame > f(25.2)) return null;
  const end = ramp(frame, CUE.out2, CUE.out2 + 0.2), off = 1 - ramp(frame, CUE.pita - 0.25, CUE.pita), [bx, by, bs] = BAJU[3], nx = bx + NODA[0] * bs, ny = by + NODA[1] * bs;
  const [a, b] = CUE.tekan, inn = soft(frame, CUE.pita), press = (s: number) => ramp(frame, s - 0.2, s, (u) => u * u) * (1 - ramp(frame, s + 0.2, s + 0.42)), h = 1 - press(a) - press(b);
  const cards = [{at: CUE.gosok, x: 186, label: 'Gosok', w: 178, art: <g transform={`translate(${Math.sin(t * 11) * 16} 0)`}><Gosok /></g>}, {at: CUE.basah, x: 894, label: 'Basahkan', w: 248, art: <g transform={`translate(0 ${Math.sin(t * 4) * 6})`}><Titis /></g>}];
  return (
    <>
      <Header tag="STEP 2" title="Terkena baju?" at={18.85} out={CUE.pita - 0.35} color={C.roseDeep} />
      <Header tag="STEP 2" title="Guna pita" at={CUE.pita} out={CUE.out2} color={C.sageDeep} />
      <Svg>
        <circle cx={nx} cy={ny} r={182 * sp(frame, 19.5, 11, 120)} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="22 17" strokeLinecap="round" transform={`rotate(${t * 18} ${nx} ${ny})`} opacity={off} />
        {cards.map((c) => { const p = sp(frame, c.at, 10, 140) * off; return p > 0 ? <g key={c.label} transform={`translate(${c.x} 1130) scale(${p})`}><circle r={118} fill={C.paper} stroke={C.ink} strokeWidth={7} /><g transform="translate(0 -4) scale(1.12)">{c.art}</g><Mark x={82} y={-84} p={sp(frame, c.at + 0.22, 9, 170)} r={44} /><Chip x={0} y={134} p={1} text={c.label} w={c.w} bg={RED} /></g> : null; })}
        <g transform={`translate(888 1168) scale(${sp(frame, CUE.pita + 0.1, 11, 130) * (1 - end)})`}><Gulung /></g>
        {inn > 0 && end < 1 ? <g transform={`translate(${nx + (1 - inn) * 520 + h * 34} ${ny + (1 - inn) * 260 - h * 96}) rotate(${-7 + h * -9}) scale(${(1.02 + h * 0.13) * (1 - end)})`}><path d="M-160 -80H160V80H-160Z" transform={`translate(${h * 16} ${18 + h * 74})`} fill={C.ink} opacity={0.09} /><Pita debu={t > b + 0.2 ? 1 : t > a + 0.2 ? 0.7 : 0} /></g> : null}
        {[a, b].map((s) => { const u = (t - s) / 0.35; return u > 0 && u < 1 ? <g key={s} opacity={1 - u}>{Array.from({length: 10}, (_, i) => { const q = (i / 10) * 6.283; return <path key={i} d={`M${nx + Math.cos(q) * (190 + u * 40)} ${ny + Math.sin(q) * (120 + u * 40)}l${Math.cos(q) * 34} ${Math.sin(q) * 34}`} stroke={C.roseDeep} strokeWidth={9} strokeLinecap="round" />; })}</g> : null; })}
        <Mark x={196} y={1150} p={sp(frame, CUE.pita + 0.45, 10, 150) * (1 - end)} ok r={80} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:25.1–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.siap)) return null;
  return (
    <>
      <Svg>
        <Sparkles />
        <Chip x={300} y={1176} p={sp(frame, 25.4, 11, 140)} text="Tanpa debunga" w={344} bg={C.sageDeep} />
        <Chip x={738} y={1176} p={sp(frame, 26.4, 11, 140)} text="Bersih!" w={196} bg={C.sageDeep} />
      </Svg>
      <div style={{position: 'absolute', top: 226, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Baju selamat!" at={25.2} out={40} style={{...big, fontSize: 124, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
