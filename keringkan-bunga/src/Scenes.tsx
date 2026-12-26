import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {Bands, BinBack, BinFront, Bundle, dryStyle, FrameBack, FrameFront, Hanger, LEAF, Spool} from './Props';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C', one = () => 1, lin = (u: number) => u;
const HEART = 'M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string; fg?: string; rot?: number}> = ({x, y, p, text, w, bg = C.ink, fg = '#fff', rot = 0}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}><rect x={-w / 2} y={-42} width={w} height={84} rx={42} fill={bg} stroke={bg === C.paper ? C.ink : C.paper} strokeWidth={bg === C.paper ? 4 : 5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={41} letterSpacing={-1} fill={fg}>{text}</text></g>
);

/* ───────────── 1. Hook 00:00–00:05: menuju tong, kemudian berpatah balik ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.15)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.32), go = ramp(frame, CUE.toBin, CUE.stop), back = sp(frame, CUE.back, 12, 75);
  const k = go * (1 - back), hit = Math.max(0, t - CUE.stop), shake = t > CUE.stop ? Math.sin(hit * 48) * 13 * Math.exp(-hit * 7) : 0;
  const x = lerp(400, 690, k) + (t > CUE.stop && t < CUE.back ? shake * 0.6 : 0), y = 1190 - Math.sin(go * Math.PI) * 40 * (1 - back) - k * 335, rot = -4 + k * 122 + Math.sin(t * 1.8) * 2 * back;
  const lid = lerp(68, 0, ramp(frame, CUE.back + 0.3, CUE.back + 0.6, (u) => u * u)) + (t < CUE.stop ? Math.sin(t * 14) * 3 : 0), away = soft(frame, CUE.kenangan - 0.5);
  const slam = t >= CUE.stop ? 1 + 0.1 * Math.exp(-hit * 7) : 1, heart = sp(frame, CUE.kenangan, 9, 150);
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${846 + away * 460} 1040) rotate(${shake * 0.3})`}><BinBack lid={lid} /></g>
        <g transform={`translate(${lerp(x, 540, away)} ${y}) rotate(${rot * (1 - away * 0.8)}) scale(${lerp(0.8, 0.6, k) * (1 - q * 0.4) * (1 + 0.05 * Math.sin(Math.min(1, heart) * Math.PI))})`} style={dryStyle(0.28 * (1 - away))}><Bouquet uid="h" mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} /></g>
        <g transform={`translate(${846 + away * 460} 1040) rotate(${shake * 0.3})`}><BinFront /></g>
        {/* Tanda larangan ketika hampir masuk tong */}
        {t > CUE.stop && back < 0.9 ? <g transform={`translate(850 846) scale(${sp(frame, CUE.stop, 9, 190) * (1 - Math.min(1, back))})`}><circle r={96} fill={RED} stroke="#fff" strokeWidth={12} /><path d="M-38 -38L38 38M38 -38L-38 38" stroke="#fff" strokeWidth={24} strokeLinecap="round" /></g> : null}
        {heart > 0 ? [[-352, -330, 1.9], [362, -300, 2.2], [-372, -40, 1.4], [366, 10, 1.6], [-250, -560, 1.2], [270, -556, 1.3]].map(([hx, hy, s], i) => { const p = sp(frame, CUE.kenangan + i * 0.07, 9, 150); return <path key={i} d={HEART} transform={`translate(${540 + hx} ${1130 + hy + Math.sin(t * 2.2 + i) * 9}) scale(${s * p}) rotate(${i % 2 ? 12 : -12})`} fill={i % 2 ? C.rose : C.roseDeep} />; }) : null}
      </Svg>
      <div style={{position: 'absolute', top: 188, left: 20, right: 20, textAlign: 'center'}}>
        {/* Cop JANGAN BUANG */}
        <div style={{display: 'inline-block', border: `10px solid ${RED}`, borderRadius: 26, padding: '4px 34px 16px', color: RED, background: 'rgba(255,253,248,.7)', opacity: 1 - q, transform: `rotate(${-3 + shake * 0.12}deg) scale(${slam * lerp(1.12, 1, Math.min(1, sp(frame, -0.6, 14, 150)))})`, boxShadow: `inset 0 0 0 5px rgba(255,253,248,.9), inset 0 0 0 9px ${RED}`}}>
          <span style={{...big, fontSize: 106}}>JANGAN BUANG</span>
        </div>
        <Rise text="BUNGA TU!" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 142, color: C.ink, marginTop: 14}} />
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const CARDS = [
  {x: 80, y: 450, name: 'Bunga', role: 'hadiah kesayangan', art: <g transform="translate(0 14) scale(.34)"><Bundle band={0} /></g>},
  {x: 560, y: 450, name: 'Gelang getah', role: 'untuk mengikat', art: <g transform="translate(0 -62) scale(1.08)"><Bands /></g>},
  {x: 80, y: 890, name: 'Tali', role: 'untuk menggantung', art: <g transform="translate(-28 -56) scale(1.08)"><Spool /></g>},
  {x: 560, y: 890, name: 'Penyangkut baju', role: 'tempat bergantung', art: <g transform="translate(0 -146) scale(.76)"><Hanger /></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 4 ni" at={5.0} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {CARDS.map((c, i) => {
          const slot = sp(frame, CUE.slots + 0.05 + i * 0.07, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.04, CUE.bahanOut + 0.33 + i * 0.04);
          if (q >= 1) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(${c.x + 220} ${c.y + 205 + (1 - slot) * 120 + q * 60}) scale(${(0.8 + 0.2 * slot) * (1 + 0.05 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.6 : -1.6)})`}>
              <rect x={-220} y={-193} width={440} height={410} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect x={-220} y={-205} width={440} height={410} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={-211} y={-196} width={422} height={392} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={100} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? <>
                <g transform={`translate(0 ${(1 - p) * 60}) scale(${p}) rotate(${(1 - p) * -30})`}>{c.art}</g>
                <g opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${(1 - p) * 30})`} textAnchor="middle">
                  <text y={136} fontFamily={BODY} fontWeight={800} fontSize={48} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                  <text y={174} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={34} fill={C.roseDeep}>{c.role}</text>
                </g>
              </> : null}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3–4. Ikat, gantung terbalik, kemudian keringkan (00:11–00:24.4) ───────────── */
const EXTRA: [number, number, number][] = [[-1, 60, 0], [1, 88, 1], [-1, 122, 2], [1, 150, 3], [-1, -70, 4], [1, -84, 5]];
const ICONS: Record<string, React.ReactNode> = {
  gelap: <path d="M10 -24A25 25 0 1 0 24 12A21 21 0 0 1 10 -24Z" fill="#F4C56B" />,
  kering: <g><path d="M0 -26C14 -8 20 2 20 11A20 20 0 0 1 -20 11C-20 2 -14 -8 0 -26Z" fill="#8CC3CF" /><path d="M-24 -20L24 28" stroke={RED} strokeWidth={8} strokeLinecap="round" /></g>,
  angin: <path d="M-28 -8H10A10 10 0 1 0 0 -20M-28 6H22A10 10 0 1 1 12 18M-28 20H0" fill="none" stroke={C.sageDeep} strokeWidth={6.5} strokeLinecap="round" />,
};
export const Langkah: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.bunga) || frame > f(24.5)) return null;
  const inn = sp(frame, CUE.bunga, 14, 100), out = ramp(frame, CUE.out2, CUE.out2 + 0.32);
  const band = ramp(frame, CUE.getah, CUE.snap, (u) => u * u), snap = Math.sin(ramp(frame, CUE.snap, CUE.snap + 0.35, lin) * Math.PI);
  const flip = soft(frame, CUE.gantung), hang = sp(frame, CUE.gantung - 0.1, 13, 90), age = Math.max(0, t - CUE.gantung - 0.7), wind = ramp(frame, CUE.angin, CUE.angin + 0.4);
  const swing = flip > 0.5 ? Math.sin(age * 3.6) * 7 * Math.exp(-age * 0.75) + Math.sin(t * 2.4) * (0.8 + 3.4 * wind) : 0;
  const dark = ramp(frame, CUE.gelap - 0.35, CUE.gelap + 0.3), dry = ramp(frame, CUE.dry, 23.9, lin), side = soft(frame, CUE.gelap - 0.4), X = lerp(540, 420, side);
  const lab = (a: number, b: number) => sp(frame, a, 12, 150) * (1 - ramp(frame, b, b + 0.2));
  const RY = 500, tie = lerp(1060, RY + 292, flip), cal = sp(frame, CUE.dry - 0.05, 12, 130), wk = CUE.minggu.filter((m) => t >= m).length;
  return (
    <>
      <Header tag="STEP 1" title="Ikat & gantung" at={11.05} out={CUE.out1} color={C.roseDeep} />
      <Header tag="STEP 2" title="Gelap & kering" at={18.35} out={CUE.out2} color={C.sageDeep} />
      <Svg style={{opacity: (1 - out) * Math.min(1, inn * 2)}}>
        {/* Sudut gelap */}
        {dark > 0 ? <g opacity={dark}>
          <rect x={60} y={446} width={960} height={896} rx={44} fill="#3B3039" stroke={C.paper} strokeWidth={8} /><clipPath id="bilik"><rect x={64} y={450} width={952} height={888} rx={40} /></clipPath>
          <g clipPath="url(#bilik)"><ellipse cx={X} cy={900} rx={390} ry={430} fill="#54444E" /><ellipse cx={X} cy={920} rx={270} ry={310} fill="#665260" />
            {wind > 0 ? [560, 700, 860, 1010, 1130].map((y, i) => { const u = (t * 0.62 + i * 0.23) % 1; return <path key={y} transform={`translate(${-260 + u * 1400} ${y})`} d="M0 0Q60 -26 120 0T240 0q34 -8 30 -30q-8 -20 -26 -10" fill="none" stroke="#DCE5DA" strokeWidth={7} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.5 * wind} />; }) : null}</g>
        </g> : null}
        {/* Palang dan penyangkut */}
        {hang > 0 ? <g transform={`translate(0 ${(1 - hang) * -90})`} opacity={Math.min(1, hang * 2)}>
          <rect x={lerp(200, 110, side)} y={RY - 9} width={lerp(680, 860, side)} height={18} rx={9} fill="#7E6243" stroke={C.ink} strokeWidth={5} />
          <g transform={`translate(${X} ${RY - 2}) rotate(${swing * 0.35})`}><Hanger /></g>
        </g> : null}
        {/* Ikatan bunga berpusing 180° di titik ikatan */}
        <g transform={`rotate(${swing} ${X} ${RY + 190}) translate(${X} ${tie + (1 - inn) * 90}) scale(${(0.8 + 0.2 * inn) * (1 + 0.03 * snap) * lerp(1, 0.93, flip)})`}>
          <g transform={`rotate(${flip * 180})`}>
            <Bundle dry={dry} band={band} sway={1 - 0.5 * flip} />
            {/* Daun berlebihan tertanggal */}
            {EXTRA.map(([d, y, i]) => { const s0 = CUE.daun + i * 0.13, go = ramp(frame, s0, s0 + 0.95), warn = ramp(frame, CUE.daun - 0.4, CUE.daun - 0.15) * (1 - go); return go >= 1 ? null : <g key={i} opacity={1 - Math.max(0, go * 2 - 1)} transform={`translate(${d * (14 + go * 330)} ${y - Math.sin(go * Math.PI) * 120 + go * 70}) rotate(${d * (74 + go * 240)}) scale(1.75)`}><path d={LEAF} fill={`url(#${i % 2 ? 'leafA' : 'leafB'})`} stroke={RED} strokeWidth={3.5 * warn} strokeDasharray="5 4" /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>; })}
          </g>
        </g>
        {/* Tali dari penyangkut ke ikatan */}
        {flip > 0.85 ? <g transform={`rotate(${swing} ${X} ${RY + 190})`} opacity={(flip - 0.85) / 0.15}><path d={`M${X - 5} ${RY + 180}V${tie + 6}M${X + 7} ${RY + 180}V${tie + 6}`} stroke="#7E6243" strokeWidth={9} strokeLinecap="round" /><path d={`M${X - 5} ${RY + 180}V${tie + 6}M${X + 7} ${RY + 180}V${tie + 6}`} stroke="#E4CDA6" strokeWidth={4} strokeLinecap="round" /><path d={`M${X - 22} ${RY + 184}h44M${X - 22} ${RY + 194}h44`} stroke="#E4CDA6" strokeWidth={8} strokeLinecap="round" /></g> : null}
        <Chip x={540} y={1300} p={lab(CUE.daun, CUE.getah - 0.15)} text="Buang daun lebih" w={394} bg={C.sageDeep} />
        <Chip x={540} y={1300} p={lab(CUE.snap - 0.1, CUE.gantung - 0.1)} text="Ikatan kecil sahaja" w={428} bg={RED} />
        <Chip x={540} y={1300} p={lab(CUE.terbalik, CUE.out1)} text="Terbalik!" w={250} bg={C.roseDeep} rot={ramp(frame, CUE.terbalik + 0.15, CUE.terbalik + 0.6) * 180 + ramp(frame, CUE.terbalik + 0.95, CUE.terbalik + 1.4) * 180} />
        {/* Tiga syarat tempat */}
        {([['gelap', 'Gelap', CUE.gelap, 220, 262], ['kering', 'Kering', CUE.kering, 520, 272], ['angin', 'Berangin', CUE.angin, 842, 318]] as const).map(([id, label, at, x, w]) => { const p = lab(at, CUE.out2); return p > 0 ? <g key={id} transform={`translate(${x} 1276) scale(${p})`}><rect x={-w / 2} y={-45} width={w} height={90} rx={45} fill={C.paper} stroke={C.ink} strokeWidth={4} /><g transform={`translate(${-w / 2 + 54} 0)`}>{ICONS[id]}</g><text x={-w / 2 + 96} y={15} fontFamily={BODY} fontWeight={800} fontSize={43} letterSpacing={-1} fill={C.ink}>{label}</text></g> : null; })}
        {/* Kalendar */}
        {cal > 0 ? <g transform={`translate(820 800) scale(${cal}) rotate(${3 + Math.sin(t * 2) * 1.5})`}>
          <rect x={-134} y={-150} width={268} height={312} rx={28} fill={C.ink} opacity={0.3} transform="translate(5 12)" /><rect x={-134} y={-150} width={268} height={312} rx={28} fill={C.paper} />
          <path d="M-134 -122Q-134 -150 -106 -150H106Q134 -150 134 -122V-70H-134Z" fill={C.rose} /><text y={-93} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={2} fill="#fff">MINGGU</text>
          <text y={106} x={-4} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={190} letterSpacing={-8} fill={C.ink}>{Math.max(1, wk)}</text>
          {CUE.minggu.slice(1).map((m, i) => { const u = ramp(frame, m - 0.05, m + 0.3, (v) => v * v); return u > 0 && u < 1 ? <g key={m} transform={`translate(0 -70) scale(1 ${1 - 1.6 * u})`} opacity={1 - u}><rect x={-134} y={0} width={268} height={232} rx={20} fill="#F6EDDD" stroke={C.kraft} strokeWidth={3} /><text y={176} x={-4} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={190} fill={C.ink}>{i + 1}</text></g> : null; })}
          {[-70, 70].map((x) => <rect key={x} x={x - 8} y={-172} width={16} height={44} rx={8} fill={C.kraftDeep} stroke={C.ink} strokeWidth={4} />)}
        </g> : null}
        <Chip x={820} y={1020} p={lab(CUE.minggu[2], CUE.out2)} text="2–3 minggu" w={290} bg={RED} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:24.4–00:30: bingkai kenangan ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const inn = sp(frame, CUE.siap, 13, 100), fr = sp(frame, CUE.bingkai - 0.12, 12, 120), knock = Math.sin(ramp(frame, CUE.bingkai, CUE.bingkai + 0.4, lin) * Math.PI);
  const tilt = Math.sin(t * 1.6) * 1.1 - 1.5, s = 0.98 + 0.03 * knock;
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(540 822) rotate(${tilt}) scale(${s})`}>
          {fr > 0 ? <g transform={`scale(${lerp(1.5, 1, fr)})`} opacity={Math.min(1, fr * 1.8)}><FrameBack /></g> : null}
          <g transform={`translate(0 ${lerp(150, 122, fr)}) scale(${inn * lerp(1.02, 0.86, fr)}) rotate(${(1 - inn) * 60})`}><Bundle dry={1} sway={0.2} /></g>
          {fr > 0 ? <g transform={`scale(${lerp(1.5, 1, fr)})`} opacity={Math.min(1, fr * 1.8)}><FrameFront /><g transform={`translate(0 348) scale(${sp(frame, CUE.bingkai + 0.35, 10, 140)})`}><rect x={-128} y={-32} width={256} height={64} rx={10} fill="#E9C983" stroke="#5F4429" strokeWidth={5} /><text y={15} textAnchor="middle" fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={43} fill={C.ink}>Kenangan</text></g><path d="M-180 -300L-60 -300L-200 40V-240Z" fill="#fff" opacity={0.16} /></g> : null}
        </g>
        {Array.from({length: 9}, (_, i) => { const r = (k: string) => random(`${k}${i}`), u = ((t - CUE.burst) * (0.34 + r('v') * 0.2) - r('d') * 0.5) % 1; return u > 0 ? <path key={i} d={HEART} transform={`translate(${(i % 2 ? 110 : 850) + r('x') * 130} ${1160 - u * 620}) scale(${0.7 + r('s') * 0.8}) rotate(${(r('r') - 0.5) * 40})`} fill={[C.roseDeep, C.paper, C.rose][i % 3]} opacity={Math.sin(u * Math.PI) * 0.9} /> : null; })}
      </Svg>
      <div style={{position: 'absolute', top: 214, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="Jadi kenangan!" at={24.6} out={40} style={{...big, fontSize: 126, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
