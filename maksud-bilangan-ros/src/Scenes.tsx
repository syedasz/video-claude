import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bunch, Head, heads, LAYOUT, RedRose, RoseDefs} from './Roses';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const lin = (u: number) => u, RED = '#A41C30';
const HEART = 'M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z';
const TAG = 'IKUT TRADISI';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
/** Angka besar di belakang bunga */
const Numeral: React.FC<{n: number; p: number; out?: number; y?: number; size?: number; o?: number}> = ({n, p, out = 0, y = 1120, size = 780, o = 0.75}) => p <= 0 || out >= 1 ? null : (
  <text x={540} y={y} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={size} letterSpacing={-size * 0.05} fill={C.paper} opacity={o * Math.min(1, p) * (1 - out)} style={{transformOrigin: `540px ${y - size * 0.35}px`, transform: `scale(${0.6 + 0.4 * p + out * 0.15})`}}>{n}</text>
);
/** Pita maksud di bawah bunga */
const Maksud: React.FC<{at: number; out: number; text: string}> = ({at, out, text}) => {
  const frame = useCurrentFrame(), p = sp(frame, at, 10, 150), q = ramp(frame, out, out + 0.22);
  return p <= 0 || q >= 1 ? null : (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1226, height: 112, display: 'flex', justifyContent: 'center', opacity: 1 - q}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, background: RED, color: '#fff', borderRadius: 60, padding: '0 44px 8px', border: `6px solid ${C.paper}`, boxSizing: 'border-box', fontFamily: DISPLAY, fontStyle: 'italic', fontWeight: 600, fontSize: 62, letterSpacing: '-0.01em', whiteSpace: 'nowrap', transform: `scale(${p}) rotate(${(1 - p) * -8 - 1.5}deg)`, boxShadow: '0 9px 0 rgba(43,33,30,.14)'}}>
        <svg width={46} height={46} viewBox="-40 -40 80 80" style={{marginTop: 8}}><path d={HEART} fill={C.blush} transform="translate(0 2) scale(1.1)" /></svg>{text}
      </div>
    </div>
  );
};
const Hearts: React.FC<{at: number; out: number; n?: number}> = ({at, out, n = 12}) => {
  const frame = useCurrentFrame(), t = frame / FPS, q = 1 - ramp(frame, out, out + 0.25);
  return t < at || q <= 0 ? null : <g>{Array.from({length: n}, (_, i) => { const r = (k: string) => random(`${k}${i}-${at}`), u = ((t - at) * (0.42 + r('v') * 0.25) - r('d') * 0.45); if (u <= 0 || u >= 1) return null; return <path key={i} d={HEART} transform={`translate(${130 + r('x') * 820 + Math.sin(t * 2 + i) * 18} ${1150 - u * 640}) scale(${(0.6 + r('s') * 0.9) * Math.min(1, u * 6)}) rotate(${(r('r') - 0.5) * 40})`} fill={[RED, C.rose, C.paper][i % 3]} opacity={Math.sin(u * Math.PI) * q} />; })}</g>;
};

/* ───────────── 1. Hook 00:00–00:05.3: kaunter berpusing, ros berganda ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.45)) return <RoseDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), S = 0.86;
  // Setiap ros: ada pada frame 0, mengecup, kemudian muncul semula ikut 1 → 3 → 6 → 12
  const back = (i: number) => (i < 1 ? CUE.shrink + 0.15 : i < 3 ? CUE.three : i < 6 ? CUE.six : CUE.twelve) + (i % 6) * 0.035;
  const list: Head[] = LAYOUT[12].map(([x, y], k) => {
    const i = [8, 4, 5, 1, 2, 9, 7, 0, 3, 6, 10, 11].indexOf(k), gone = i === 0 ? 0 : ramp(frame, CUE.shrink, CUE.shrink + 0.25);
    return {x, y, r: 86, p: i === 0 ? 1 : Math.max(1 - gone, sp(frame, back(i), 10, 150))};
  });
  const spin = t > CUE.shrink && t < CUE.tanya, land = sp(frame, CUE.tanya, 8, 160), now = t < CUE.shrink ? '12' : t < CUE.tanya ? String(1 + ((frame * 5) % 12)) : '?';
  return (
    <>
      <RoseDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${440 - q * 60} 1096) scale(${S * (1 - q * 0.4)}) rotate(${Math.sin(t * 1.6) * 1.2})`}><Bunch list={list} wrap={1} bow={1} seed="h" /></g>
        {/* Kaunter */}
        <g transform={`translate(850 960) scale(${sp(frame, -0.4, 11, 130) * (1 + 0.16 * Math.sin(Math.min(1, land) * Math.PI))}) rotate(${6 + Math.sin(t * 3) * 2})`}>
          <rect x={-134} y={-150} width={268} height={312} rx={46} fill={C.ink} opacity={0.14} transform="translate(5 12)" /><rect x={-134} y={-150} width={268} height={312} rx={46} fill={C.ink} />
          <clipPath id="dial"><rect x={-108} y={-124} width={216} height={186} rx={28} /></clipPath><rect x={-108} y={-124} width={216} height={186} rx={28} fill={C.paper} />
          <g clipPath="url(#dial)">{spin ? [-1, 0, 1].map((k) => <text key={k} x={-4} y={22 + k * 170 + ((frame * 61) % 170)} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={158} letterSpacing={-8} fill={RED} opacity={0.72}>{1 + ((frame * 5 + k * 3 + 12) % 12)}</text>)
            : <text x={-4} y={24} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={now === '?' ? 176 : 158} letterSpacing={-8} fill={RED} transform={`translate(0 ${now === '?' ? (1 - land) * -90 : 0})`}>{now}</text>}</g>
          <path d="M-108 -31H108" stroke={C.ink} strokeOpacity={0.13} strokeWidth={4} /><text y={124} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={42} letterSpacing={1} fill={C.blush}>KUNTUM</text>
        </g>
        <Hearts at={CUE.cerita - 0.7} out={out} n={14} />
      </Svg>
      <div style={{position: 'absolute', top: 188, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="BERAPA KUNTUM" at={-0.55} out={out} gap={0.08} style={{...big, fontSize: 100, color: C.ink}} />
        <div style={{...big, fontSize: 224, color: RED, marginTop: 0}}>
          {'ROS?'.split('').map((ch, i) => { const p = sp(frame, -0.45 + i * 0.05, 11, 170), o = ramp(frame, out + i * 0.03, out + 0.22 + i * 0.03), hop = Math.sin(Math.min(1, ramp(frame, CUE.tanya + i * 0.06, CUE.tanya + 0.4 + i * 0.06, lin)) * Math.PI) * 22; return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 90 - o * 60 - hop}px) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Satu kuntum 00:05.3–00:10.6 ───────────── */
export const Satu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.satu) || frame > f(10.75)) return null;
  const inn = sp(frame, CUE.satu + 0.1, 13, 90), out = ramp(frame, CUE.satuOut, CUE.satuOut + 0.3), open = ramp(frame, CUE.bloom, CUE.bloom + 2.4), glow = sp(frame, CUE.satuMaksud, 9, 120);
  return (
    <>
      <Header tag={TAG} title="1 kuntum" at={5.3} out={CUE.satuOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <Numeral n={1} p={sp(frame, CUE.satu + 0.15, 13, 80)} />
        {/* Cahaya berputar bila maksud disebut */}
        {glow > 0 ? <g transform={`translate(540 690) rotate(${t * 14}) scale(${glow})`} opacity={0.75}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M0 -222V${i % 2 ? -256 : -276}`} stroke={i % 2 ? C.kraft : C.rose} strokeWidth={9} strokeLinecap="round" />)}</g> : null}
        <g transform={`translate(540 ${1010 + (1 - inn) * 90}) scale(${0.7 + 0.3 * inn}) rotate(${Math.sin(t * 1.5) * 1.6})`} opacity={Math.min(1, inn * 1.6)}>
          <Bunch list={[{x: 0, y: -320, r: 176 * (1 + 0.05 * glow), open}]} g={0} seed="s" />
          <g transform="translate(0 46)"><g transform={`scale(${sp(frame, CUE.bloom + 0.7, 10, 130)})`}><path d="M-7 4L-46 112L-22 100L-6 120L8 8Z M7 4L46 112L22 100L6 120L-8 8Z" fill={RED} /><path d="M0 4C-34 -46 -104 -44 -98 -2C-92 36 -36 30 0 4Z M0 4C34 -46 104 -44 98 -2C92 36 36 30 0 4Z" fill={C.rose} stroke="#6E1020" strokeWidth={4} /><rect x={-17} y={-15} width={34} height={36} rx={11} fill="#C5495F" stroke="#6E1020" strokeWidth={4} /></g></g>
        </g>
        <Hearts at={CUE.satuMaksud} out={CUE.satuOut} />
      </Svg>
      <Maksud at={CUE.satuMaksud} out={CUE.satuOut} text="Awak satu-satunya" />
    </>
  );
};

/* ───────────── 3. Tiga, kemudian enam 00:10.6–00:18.7 ───────────── */
const APART: [number, number][] = [[-300, -300], [0, -360], [300, -300]];
const SAYA = ['Saya', 'sayang', 'awak'];
export const TigaEnam: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.tiga) || frame > f(18.8)) return null;
  const g = soft(frame, CUE.enam), out = ramp(frame, CUE.enamOut, CUE.enamOut + 0.3), sw = ramp(frame, CUE.tigaOut, CUE.tigaOut + 0.25);
  const to = [LAYOUT[6][1], LAYOUT[6][0], LAYOUT[6][2]];
  const list: Head[] = [
    ...APART.map(([x, y], i) => { const p = sp(frame, CUE.tiga + 0.12 + i * 0.12, 11, 110), v = Math.sin(Math.min(1, ramp(frame, CUE.kata[i], CUE.kata[i] + 0.45, lin)) * Math.PI); return {x: lerp(x, to[i][0], g), y: lerp(y, to[i][1], g) - v * 26, r: lerp(126, 92, g) * (1 + v * 0.1), p}; }),
    ...LAYOUT[6].slice(3).map(([x, y], i) => ({x, y, r: 92, p: sp(frame, CUE.enam + 0.25 + i * 0.12, 10, 140)})),
  ];
  return (
    <>
      <Header tag={TAG} title="3 kuntum" at={10.75} out={CUE.tigaOut} color={C.roseDeep} />
      <Header tag={TAG} title="6 kuntum" at={15.3} out={CUE.enamOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(540 ${lerp(1000, 1040, g)}) rotate(${Math.sin(t * 1.4) * 1 * g})`}><Bunch list={list} g={Math.min(1, g)} bow={sp(frame, CUE.enam + 0.55, 10, 130)} seed="t" /></g>
        {/* Satu perkataan untuk setiap kuntum */}
        {SAYA.map((w, i) => { const p = sp(frame, CUE.kata[i], 9, 160) * (1 - sw), x = 540 + APART[i][0], y = i === 1 ? 1170 : 1230; return p > 0 ? <g key={w} transform={`translate(${x} ${y - 10}) scale(${p}) rotate(${[-4, 2, 4][i]})`}><rect x={-140} y={-56} width={280} height={112} rx={56} fill={RED} stroke={C.paper} strokeWidth={6} /><text y={21} textAnchor="middle" fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={66} fill="#fff">{w}</text></g> : null; })}
        <Hearts at={CUE.rindu - 0.5} out={CUE.enamOut} n={16} />
      </Svg>
      <Maksud at={CUE.rindu} out={CUE.enamOut} text="Saya rindu" />
    </>
  );
};

/* ───────────── 4. Dua belas 00:18.7–00:24.2: bulatan menjadi boke ───────────── */
export const DuaBelas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.dozen) || frame > f(24.3)) return null;
  const out = ramp(frame, CUE.dozenOut, CUE.dozenOut + 0.3), S = 0.9, TY = 1040, g = soft(frame, CUE.gather), wrap = sp(frame, CUE.gather + 0.25, 14, 90), bow = sp(frame, CUE.gather + 0.75, 9, 130), wow = sp(frame, CUE.istimewa, 9, 120);
  const idx = [0, 2, 6, 9, 11, 10, 8, 7, 3, 1, 4, 5]; // jam 12, kemudian ikut arah jam
  return (
    <>
      <Header tag={TAG} title="12 kuntum" at={18.8} out={CUE.dozenOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <Numeral n={12} p={sp(frame, CUE.dozen + 0.1, 13, 80)} out={ramp(frame, CUE.gather, CUE.gather + 0.35)} y={1000} size={370} o={1} />
        <clipPath id="sinar"><rect x={0} y={428} width={1080} height={930} /></clipPath>
        {wow > 0 ? <g clipPath="url(#sinar)"><g transform={`translate(540 760) rotate(${t * 10}) scale(${wow})`} opacity={0.8}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 -392V${i % 2 ? -424 : -448}`} stroke={i % 2 ? C.kraft : RED} strokeWidth={10} strokeLinecap="round" />)}</g></g> : null}
        <g transform={`translate(540 ${TY}) scale(${S * (1 + 0.04 * Math.sin(Math.min(1, wow) * Math.PI))}) rotate(${Math.sin(t * 1.5) * 1.2 * g})`}>
          <g opacity={g > 0.02 ? 1 : 0}><Bunch list={g > 0.9 ? heads(12, 88) : []} wrap={wrap} bow={0} seed="d" /></g>
          {g <= 0.9 ? idx.map((k, i) => { const a = (i / 12) * 6.2832 - 1.5708 + (t - 19) * 0.16 * (1 - g), p = sp(frame, CUE.dozen + 0.32 + i * 0.1, 11, 130), [x, y] = LAYOUT[12][k], rr = 352 + (1 - Math.min(1, p)) * 260; return p > 0 ? <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(${lerp(Math.cos(a) * rr, x, g)} ${lerp(-150 + Math.sin(a) * rr, y, g)}) rotate(${(1 - g) * (i * 30) + (random(`d${k}`) * 70 - 35) * g}) scale(${lerp(0.84, 0.88, g) * Math.min(1.1, p)})`}><RedRose /></g> : null; }) : null}
          {bow > 0 ? <Bunch list={[]} bow={bow} /> : null}
        </g>
        <Hearts at={CUE.istimewa - 0.2} out={CUE.dozenOut} n={16} />
      </Svg>
      <Maksud at={CUE.istimewa} out={CUE.dozenOut} text="Paling istimewa" />
    </>
  );
};

/* ───────────── 5. Siap 00:24.2–00:30: pilih satu ───────────── */
const FOUR: {n: 1 | 3 | 6 | 12; x: number; y: number; s: number; r: number}[] = [{n: 1, x: 340, y: 744, s: 0.6, r: 124}, {n: 3, x: 772, y: 744, s: 0.56, r: 106}, {n: 6, x: 340, y: 1140, s: 0.52, r: 92}, {n: 12, x: 772, y: 1146, s: 0.5, r: 86}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.empat)) return null;
  const loop = t > CUE.cuba ? Math.floor((t - CUE.cuba) / 0.42) % 4 : -1, lu = t > CUE.cuba ? ((t - CUE.cuba) / 0.42) % 1 : 0;
  return (
    <>
      <Svg>
        <Sparkles />
        {FOUR.map((b, i) => {
          const p = sp(frame, CUE.empat + 0.05 + i * 0.09, 12, 120), v = sp(frame, CUE.votes[i], 9, 160), hop = Math.max(Math.sin(Math.min(1, v) * Math.PI), loop === i ? Math.sin(lu * Math.PI) * 0.8 : 0), on = (v > 0.3 && v < 0.99) || loop === i;
          return p > 0 ? <g key={b.n} transform={`translate(${b.x} ${b.y - hop * 20}) scale(${p * (1 + hop * 0.06)}) rotate(${Math.sin(t * 1.8 + i * 2) * 1.4})`}>
            <g transform={`scale(${b.s})`}><Bunch list={heads(b.n, b.r)} wrap={b.n === 12 ? 1 : 0} bow={1} seed={`z${i}`} /></g>
            <g transform={`translate(${b.n === 12 ? -176 : -150} ${b.n === 12 ? 20 : -10}) scale(${1 + hop * 0.3})`}><circle r={52} fill={on ? RED : C.ink} stroke={C.paper} strokeWidth={6} /><text y={22} x={-2} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={b.n === 12 ? 54 : 64} letterSpacing={-3} fill="#fff">{b.n}</text></g>
          </g> : null;
        })}
      </Svg>
      <div style={{position: 'absolute', top: 206, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Awak pilih berapa?" at={24.3} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 104, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
