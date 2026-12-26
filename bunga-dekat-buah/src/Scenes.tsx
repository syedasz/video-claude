import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {BuahDefs, Epal, GasTitik, Mangga, LEBAR, Mangkuk, Meja, Pisang, RosLayu, TongBack, TongFront} from './Buah';
import {Vase} from './Vase';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string}> = ({x, y, p, text, w, bg = C.ink}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={-1} fill="#fff">{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);

/** Kedudukan pentas bagi setiap babak: vas, mangkuk dan dua meja. Semuanya bergerak tanpa potongan. */
type Pose = {vx: number; vs: number; bx: number; bs: number; ty: number; l: number; r: number};
const HOOK: Pose = {vx: 344, vs: 0.84, bx: 816, bs: 1.06, ty: 1262, l: 540, r: 540};
const GAS: Pose = {vx: 326, vs: 0.77, bx: 816, bs: 1.04, ty: 1262, l: 540, r: 540};
const JAUH: Pose = {vx: 262, vs: 0.65, bx: 866, bs: 0.76, ty: 1262, l: 462, r: 690};
const DUA: Pose = {vx: 400, vs: 0.93, bx: 1560, bs: 0.9, ty: 1262, l: 1180, r: 1300};
const SIAP: Pose = {vx: 318, vs: 0.84, bx: 846, bs: 0.72, ty: 1136, l: 580, r: 670};
const pose = (frame: number): Pose => {
  const k = [soft(frame, 4.25), soft(frame, CUE.asing), soft(frame, CUE.out1), soft(frame, CUE.out2 + 0.05)], P = [HOOK, GAS, JAUH, DUA, SIAP];
  return (Object.keys(HOOK) as (keyof Pose)[]).reduce((o, key) => ({...o, [key]: k.reduce((v, u, i) => lerp(v, P[i + 1][key], u), P[0][key])}), {} as Pose);
};
const layu = (frame: number) => {
  const a = 0.1 + 0.75 * ramp(frame, CUE.layu, CUE.layu + 1.3);
  const v = lerp(a, 0, ramp(frame, 4.25, 4.9)), w = lerp(v, 0.42, ramp(frame, CUE.terasa + 0.2, CUE.terasa + 1.2)), x = lerp(w, 0.85, ramp(frame, 11.2, 13));
  return lerp(x, 0, ramp(frame, CUE.asing + 0.5, CUE.asing + 2));
};

/* ───────────── Pentas: vas, buah, meja dan gas (sepanjang video) ───────────── */
export const Pentas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, P = pose(frame), vy = P.ty - 372 * P.vs, cloth = lerp(88, 78, (1262 - P.ty) / 126);
  const inn = sp(frame, -0.7, 13, 100), wob = (at: number) => t > at ? Math.sin((t - at) * 22) * 7 * Math.exp(-(t - at) * 3.5) : 0;
  const mouth: [number, number] = [P.bx, P.ty - 250 * P.bs], bloom: [number, number] = [P.vx, vy - 190 * P.vs];
  const split = soft(frame, CUE.asing), g1 = ramp(frame, 0.1, 0.8) * (1 - ramp(frame, 3.9, 4.4)), g2 = ramp(frame, CUE.etilena - 0.1, CUE.etilena + 0.7) * (1 - ramp(frame, CUE.out1 - 0.2, CUE.out1 + 0.2));
  const veil = 1 - 0.72 * ramp(frame, CUE.halimun, CUE.halimun + 0.4) * (1 - ramp(frame, CUE.terasa, CUE.terasa + 0.4));
  // Ros layu dalam babak dua
  const bad = ramp(frame, CUE.out1, CUE.out1 + 0.4), pull = ramp(frame, CUE.buang, CUE.buang + 0.42), drop = ramp(frame, CUE.buang + 0.36, CUE.bin + 0.12, (u) => u * u), bye = ramp(frame, CUE.out2, CUE.out2 + 0.25);
  const rx0 = P.vx + 262 * P.vs, ry0 = vy - 48 * P.vs, binX = 878, rx = lerp(lerp(rx0, rx0 + 30, pull), binX - 16, soft(frame, CUE.buang + 0.3)), ry = lerp(lerp(ry0, ry0 - 285, pull), P.ty - 112, drop);
  const badNode = bad > 0 && bye < 1 ? <g transform={`translate(${rx} ${ry}) rotate(${drop * 92}) scale(${P.vs * bad * (1 - bye)})`}><RosLayu /></g> : null;
  const inBin = drop > 0.1 || pull > 0.5, tong = sp(frame, CUE.sama + 0.9, 12, 120) * (1 - bye);
  const perk = 1 + 0.05 * Math.sin(ramp(frame, CUE.segar, CUE.segar + 0.7, (u) => u) * Math.PI);
  return (
    <>
      <BuahDefs />
      <Svg>
        {P.r - P.l < 3 ? <Meja x0={540 - 7 * LEBAR} n={14} y={P.ty} h={cloth} /> : <><Meja x0={P.l - 15 * LEBAR} n={15} y={P.ty} h={cloth} /><Meja x0={P.r} n={8} y={P.ty} h={cloth} /></>}
        <g transform={`translate(${P.bx} ${P.ty - 6}) scale(${P.bs * (0.86 + 0.14 * inn)}) rotate(${wob(CUE.goyang)})`}><Mangkuk bob={Math.max(0, Math.sin(t * 4)) * 3 + 26 * Math.sin(ramp(frame, 4.75, 5.35, (u) => u) * Math.PI)} /></g>
        {inBin ? null : badNode}
        <g transform={`translate(${P.vx} ${vy - 6}) scale(${P.vs * (0.86 + 0.14 * inn)} ${P.vs * (0.86 + 0.14 * inn) * perk})`}><Vase uid="v" wilt={layu(frame)} level={0.8} skip={frame >= f(CUE.out1) && frame < f(CUE.out2 + 0.2) ? 4 : undefined} /></g>
        {tong > 0 ? <g transform={`translate(${binX} ${P.ty - 6}) scale(${tong})`}><TongBack /></g> : null}
        {inBin ? badNode : null}
        {tong > 0 ? <g transform={`translate(${binX} ${P.ty - 6}) scale(${tong * (1 + 0.06 * Math.sin(ramp(frame, CUE.bin, CUE.bin + 0.35, (u) => u) * Math.PI))} ${tong})`}><TongFront /></g> : null}
        <GasTitik t={t} a={mouth} b={bloom} amt={g1} n={18} lift={90} />
        <GasTitik t={t} a={mouth} b={bloom} amt={g2 * veil} reach={lerp(1, 0.26, split)} n={30} lift={lerp(150, 60, split)} />
        <GasTitik t={t} a={[rx0, ry0]} b={[P.vx - 60 * P.vs, vy - 260 * P.vs]} amt={ramp(frame, CUE.sama - 0.3, CUE.sama + 0.4) * (1 - ramp(frame, CUE.buang, CUE.buang + 0.4))} n={20} lift={80} seed="h" />
      </Svg>
    </>
  );
};

/* ───────────── 1. Hook 00:00–00:04.5 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(4.7)) return null;
  const out = CUE.hookOut, w = ramp(frame, CUE.goyang, CUE.goyang + 0.1) * (1 - ramp(frame, CUE.pangkah - 0.3, CUE.pangkah)), x = sp(frame, CUE.pangkah, 9, 170) * (1 - ramp(frame, out, out + 0.2));
  return (
    <>
      <Svg><Mark x={572} y={1040} p={x} r={70} /></Svg>
      <div style={{position: 'absolute', top: 196, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="JANGAN LETAK BUNGA" at={-0.6} out={out} gap={0.07} style={{...big, fontSize: 80, color: C.ink}} />
        <div style={{...big, fontSize: 136, marginTop: 10}}>
          {['DEKAT', 'BUAH!'].map((word, k) => (
            <span key={word} style={{display: 'inline-block', marginLeft: k ? 34 : 0, color: k ? RED : C.ink}}>
              {word.split('').map((ch, i) => { const p = sp(frame, -0.5 + (k * 5 + i) * 0.035, 11, 170), o = ramp(frame, out + i * 0.015, out + 0.22 + i * 0.015); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 80 - o * 50}px) rotate(${k * w * Math.sin(t * 15 + i * 1.1) * 9}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Gas etilena 00:04.5–00:10.7 ───────────── */
export const Gas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(4.5) || frame > f(10.9)) return null;
  const hide = ramp(frame, CUE.halimun, CUE.halimun + 0.4), end = ramp(frame, CUE.gasOut, CUE.gasOut + 0.25), {vx} = GAS;
  return (
    <>
      <Header tag="DARI BUAH MASAK" title="Gas etilena" at={4.6} out={CUE.gasOut} color={C.sageDeep} />
      <Svg>
        {/* Huruf ETILENA terapung seperti buih, kemudian jatuh ke atas bunga */}
        {'ETILENA'.split('').map((ch, i) => {
          const at = CUE.etilena + 0.1 + i * 0.09, p = sp(frame, at, 12, 90), fall = ramp(frame, CUE.terasa + i * 0.07, CUE.terasa + 0.75 + i * 0.07, (u) => u * u);
          if (p <= 0 || fall >= 1) return null;
          const hx = 206 + i * 111, hy = 524 + Math.abs(i - 3) * 9 + Math.sin(t * 2.6 + i * 0.8) * 13;
          const x = lerp(lerp(800, hx, p), vx + (i - 3) * 44, fall), y = lerp(lerp(960, hy, p), 760, fall);
          return <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, p) * (1 - fall * 0.55)}) rotate(${Math.sin(t * 2 + i) * 6})`} opacity={1 - fall * 0.3}>
            <circle r={51} fill="url(#gasbola)" stroke="#8E8B33" strokeWidth={4} strokeDasharray={hide > 0.5 ? '10 9' : undefined} fillOpacity={1 - hide * 0.85} />
            <path d="M-32 -12C-28 -26 -18 -34 -6 -36" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={1 - hide * 0.5} />
            <text y={21} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={60} fill={C.ink} opacity={1 - hide * 0.55}>{ch}</text>
          </g>;
        })}
        <Chip x={800} y={820} p={sp(frame, CUE.halimun, 11, 140) * (1 - ramp(frame, CUE.terasa - 0.05, CUE.terasa + 0.15))} text="Tak nampak..." w={312} />
        <Chip x={800} y={820} p={sp(frame, CUE.terasa + 0.1, 11, 140) * (1 - end)} text="...tapi ada!" w={264} bg={C.roseDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 3. STEP 1: Asingkan bunga 00:10.7–00:18.5 ───────────── */
export const LangkahSatu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(10.6) || frame > f(18.7)) return null;
  const end = ramp(frame, CUE.out1, CUE.out1 + 0.25), clock = sp(frame, 11.0, 11, 130) * (1 - ramp(frame, CUE.asing - 0.1, CUE.asing + 0.2)), spin = ramp(frame, 11.2, 13.4, (u) => u);
  const arr = soft(frame, CUE.asing + 0.25), half = lerp(20, 118, arr);
  return (
    <>
      <Header tag="STEP 1" title="Asingkan bunga" at={10.8} out={CUE.out1} color={C.roseDeep} />
      <Svg>
        {/* Jam laju: bunga cepat tua */}
        {clock > 0 ? <g transform={`translate(800 660) scale(${clock})`}>
          <circle r={118} fill={C.paper} stroke={C.ink} strokeWidth={9} />
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -98V-84" stroke={C.ink} strokeWidth={i % 3 ? 5 : 10} strokeLinecap="round" />)}
          <path transform={`rotate(${spin * 120})`} d="M0 8V-50" stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
          <path transform={`rotate(${spin * 1440})`} d="M0 12V-76" stroke={C.rose} strokeWidth={9} strokeLinecap="round" /><circle r={11} fill={C.ink} />
          <g transform="translate(0 150)"><rect x={-138} y={-38} width={276} height={76} rx={38} fill={C.roseDeep} stroke={C.paper} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={39} fill="#fff">Cepat tua!</text></g>
        </g> : null}
        {/* Buah yang perlu dijauhkan */}
        {([[CUE.pisang, 'Pisang', <Pisang key="p" />, 0.62, 0], [CUE.epal, 'Epal', <Epal key="e" />, 0.86, 8], [CUE.lain, 'Buah masak', <Mangga key="m" />, 0.86, 4]] as const).map(([at, label, art, s, dy], i) => {
          const p = sp(frame, at, 11, 140) * (1 - end);
          return p > 0 ? <g key={label} transform={`translate(${222 + i * 318} ${572 + Math.sin(t * 2 + i) * 5}) scale(${p})`}>
            <circle r={104} fill={C.paper} stroke={C.kraft} strokeWidth={5} /><g transform={`translate(0 ${dy}) scale(${s})`}>{art}</g>
            <g transform="translate(74 -74)"><circle r={33} fill={RED} stroke="#fff" strokeWidth={5} /><path d="M-11 -11L11 11M11 -11L-11 11" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
            <g transform="translate(0 116)"><rect x={-[88, 66, 134][i]} y={-34} width={[176, 132, 268][i]} height={68} rx={34} fill={C.ink} stroke={C.paper} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={36} fill="#fff">{label}</text></g>
          </g> : null;
        })}
        {/* Anak panah jarak memanjang antara dua meja */}
        {arr > 0.02 ? <g transform="translate(576 1122)" opacity={Math.min(1, arr * 2) * (1 - end)}>
          <path d={`M${-half} 0H${half}M${-half + 26} -26L${-half} 0L${-half + 26} 26M${half - 26} -26L${half} 0L${half - 26} 26`} fill="none" stroke={C.roseDeep} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        </g> : null}
        <Chip x={576} y={1040} p={sp(frame, CUE.asing + 0.55, 11, 140) * (1 - end)} text="JAUH" w={170} bg={C.sageDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 4. STEP 2: Buang yang layu 00:18.5–00:24.7 ───────────── */
export const LangkahDua: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(18.4) || frame > f(24.9)) return null;
  const end = ramp(frame, CUE.out2, CUE.out2 + 0.2);
  return (
    <>
      <Header tag="STEP 2" title="Buang yang layu" at={18.6} out={CUE.out2} color={C.roseDeep} />
      <Svg>
        <Chip x={824} y={700} p={sp(frame, CUE.sama, 11, 140) * (1 - ramp(frame, CUE.buang - 0.15, CUE.buang + 0.05))} text="Gas yang sama" w={336} bg={C.ink} />
        <Mark x={824} y={640} p={sp(frame, CUE.segar, 10, 150) * (1 - end)} ok r={66} />
        <Chip x={824} y={760} p={sp(frame, CUE.segar + 0.12, 11, 140) * (1 - end)} text="Kekal segar" w={280} bg={C.sageDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:24.7–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const b = sp(frame, CUE.meja, 11, 130), q = sp(frame, 27.6, 9, 150);
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(806 640) scale(${b}) rotate(${Math.sin(t * 2.2) * 1.5})`}>
          <path d="M-176 -106H176Q212 -106 212 -70V60Q212 96 176 96H60L36 146L-4 96H-176Q-212 96 -212 60V-70Q-212 -106 -176 -106Z" fill={C.paper} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          <text y={-20} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={50} letterSpacing={-1.5} fill={C.ink}>Meja awak</text>
          <text y={46} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={50} letterSpacing={-1.5} fill={C.roseDeep}>macam mana?</text>
          <g transform={`translate(196 -104) scale(${q}) rotate(${Math.sin(t * 6) * 8})`}><circle r={46} fill={C.rose} stroke="#fff" strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={64} fill="#fff">?</text></g>
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 226, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Segar lebih lama!" at={24.85} out={40} style={{...big, fontSize: 116, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
