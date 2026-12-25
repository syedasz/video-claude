import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Carnation, Eucalyptus, Gerbera, Rose} from './flowers';
import {Bouquet, HERO, LEAVES, UNWRAPPED, WRAPPED} from './Bouquet';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

/* ───────────── 1. Hook 00:00–00:05: bunga berpusing keliru, formula menyusunnya ───────────── */
const ORBIT = [
  <g transform="scale(1.05)"><Gerbera /></g>, <g transform="translate(0 90) scale(.62)"><Eucalyptus len={300} /></g>, <g transform="scale(.82)"><Rose /></g>,
  <g transform="scale(.76)"><Carnation /></g>, <g transform="translate(0 90) scale(.62)"><Eucalyptus len={300} /></g>, <g transform="scale(.76)"><Rose /></g>,
  <g transform="scale(.8)"><Carnation /></g>, <g transform="translate(0 90) scale(.62)"><Eucalyptus len={300} /></g>,
];
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.2)) return null;
  const t = frame / FPS, out = CUE.hookOut, q = ramp(frame, out, out + 0.32), merge = ramp(frame, CUE.merge, CUE.merge + 0.6);
  const pop = (d: number) => sp(frame, CUE.merge + 0.4 + d, 11, 130);
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        {merge < 1 ? ORBIT.map((n, i) => {
          const a = (i / 8) * 6.2832 + t * 0.75 + merge * 2.6, k = (1 - merge) * (1 + Math.sin(t * 2.2 + i * 2) * 0.05);
          return <g key={i} transform={`translate(${540 + Math.cos(a) * 318 * k} ${965 + Math.sin(a) * 268 * k}) scale(${1 - merge * 0.75}) rotate(${Math.sin(t * 2 + i) * 14})`} opacity={1 - ramp(frame, CUE.merge + 0.4, CUE.merge + 0.6)}>{n}</g>;
        }) : null}
        <text x={540} y={1040} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={210} fill={C.roseDeep} opacity={1 - ramp(frame, CUE.merge, CUE.merge + 0.25)} transform={`rotate(${Math.sin(t * 5) * 7} 540 970)`}>?</text>
        <g transform={`translate(540 ${1186 + q * 260}) scale(${0.8 * (1 - q)}) rotate(${q * 14})`}>
          <Bouquet uid="h" mode="bloom" wrap={{...WRAPPED, outer: pop(0), inner: pop(0.05), left: pop(0.1) > 0.02 ? 1 : 0, right: pop(0.1) > 0.02 ? 1 : 0, skirt: pop(0.1), wind: pop(0.1) > 0.02 ? 1 : 0, bow: ramp(frame, CUE.merge + 0.8, CUE.merge + 1.4)}}
            hero={pop(0.1)} middle={(i) => pop(0.16 + i * 0.06)} small={() => 0} leaf={(i) => pop(0.08 + i * 0.05)} />
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 196, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="FORMULA BOKE" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 106, color: C.ink}} />
        <div style={{...big, fontSize: 224, marginTop: 6, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, height: 236}}>
          {['1', '+', '2', '+', '3'].map((ch, i) => {
            const n = i / 2, isN = i % 2 === 0, at = isN ? CUE.numbers[n] : -1, p = isN ? sp(frame, at, 8, 170) : 1, o = ramp(frame, out + i * 0.025, out + 0.2 + i * 0.025);
            const s0 = sp(frame, -0.35 + i * 0.05, 11, 170);
            return isN ? (
              <span key={i} style={{position: 'relative', width: 150, height: 224, display: 'inline-block', opacity: 1 - o, transform: `translateY(${-o * 60}px) scale(${s0})`}}>
                <span style={{position: 'absolute', left: 0, right: 0, color: C.kraft, opacity: p > 0 ? 0 : 1, transform: `rotate(${Math.sin(t * 4 + i) * 6}deg)`}}>?</span>
                <span style={{position: 'absolute', left: -20, right: -20, color: C.rose, transform: `scale(${p}) rotate(${(1 - p) * -30}deg)`}}>{ch}</span>
              </span>
            ) : <span key={i} style={{fontSize: 150, color: C.ink, opacity: 1 - o, transform: `scale(${s0})`}}>+</span>;
          })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11: tiga kumpulan ───────────── */
const Stalk: React.FC<{h: number}> = ({h}) => (
  <g><path d={`M0 0Q8 ${h / 2} 0 ${h}`} stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" /><path transform={`translate(4 ${h * 0.8}) rotate(58) scale(.9)`} d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill="url(#leafB)" /></g>
);
const ROWS = [
  {name: 'Bunga utama', role: 'gerbera', items: [<g transform="translate(0 -32)"><Stalk h={134} /><g transform="scale(.86)"><Gerbera /></g></g>]},
  {name: 'Jenis sokongan', role: 'mawar + carnation', items: [<g transform="translate(-68 -26)"><Stalk h={124} /><g transform="scale(.68)"><Rose /></g></g>, <g transform="translate(70 -26)"><Stalk h={124} /><g transform="scale(.66)"><Carnation /></g></g>]},
  {name: 'Dahan filler', role: 'eucalyptus', items: [-88, 0, 88].map((x) => <g key={x} transform={`translate(${x} 104) rotate(${x * 0.06}) scale(.72)`}><Eucalyptus len={245} /></g>)},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="FORMULA" title="1 + 2 + 3" at={5.02} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {ROWS.map((c, i) => {
          const y = 585 + i * 296, slot = sp(frame, CUE.slots + 0.04 + i * 0.07, 15, 130), p = sp(frame, CUE.rows[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.05, CUE.bahanOut + 0.33 + i * 0.05);
          if (q >= 1) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(540 ${y + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.04 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.2 : -1.2)})`}>
              <rect x={-460} y={-123} width={920} height={270} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect x={-460} y={-135} width={920} height={270} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={-451} y={-126} width={902} height={252} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <circle cx={-346} r={84} fill={C.kraftSoft} opacity={slot * 0.6} />
              <circle cx={-346} r={84 * p} fill={[C.rose, C.roseDeep, C.sageDeep][i]} />
              <text x={-346} y={42} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={118} fill={p > 0.4 ? '#fff' : C.kraft} opacity={slot} transform={`translate(-346 0) scale(${1 + 0.25 * Math.sin(pc * Math.PI)}) translate(346 0)`}>{i + 1}</text>
              {p > 0 ? (
                <>
                  <g opacity={Math.min(1, p * 1.5)} transform={`translate(${-230 + (1 - p) * 40} 0)`}>
                    <text y={6} fontFamily={BODY} fontWeight={800} fontSize={48} fill={C.ink} letterSpacing={-1.5}>{c.name}</text>
                    <text y={56} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={36} fill={C.roseDeep}>{c.role}</text>
                  </g>
                  <g transform="translate(300 0)">{c.items.map((n, k) => { const z = sp(frame, CUE.rows[i] + 0.12 + k * 0.16, 10, 150); return z > 0 ? <g key={k} transform={`translate(0 ${(1 - z) * 60}) scale(${z})`}>{n}</g> : null; })}</g>
                </>
              ) : null}
            </g>
          );
        })}
        {[0, 1].map((i) => { const p = sp(frame, CUE.rows[i + 1] - 0.15, 10, 170) * (1 - ramp(frame, CUE.bahanOut, CUE.bahanOut + 0.2)); return p > 0 ? <g key={i} transform={`translate(540 ${733 + i * 296}) scale(${p})`}><circle r={36} fill={C.ink} /><path d="M0 -17V17M-17 0H17" stroke={C.blush} strokeWidth={9} strokeLinecap="round" /></g> : null; })}
      </Svg>
    </>
  );
};

/* ───────────── 3–5. Satu boke dibina ikut formula (00:11–00:30) ───────────── */
const Tag: React.FC<{p: number; x: number; y: number; w: number; n: number; text: string; line: string; dot: [number, number]}> = ({p, x, y, w, n, text, line, dot}) => p <= 0 ? null : (
  <g>
    <path d={line} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} opacity={Math.min(1, p * 2)} />
    <circle cx={dot[0]} cy={dot[1]} r={10 * p} fill={C.ink} stroke={C.paper} strokeWidth={3} />
    <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-39} width={w} height={78} rx={25} fill={C.paper} stroke={C.ink} strokeWidth={3} /><circle cx={-w / 2 + 40} r={24} fill={C.rose} /><text x={-w / 2 + 40} y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={32} fill="#fff">{n}</text><text x={-w / 2 + 76} y={12} fontFamily={BODY} fontWeight={800} fontSize={35} fill={C.ink}>{text}</text></g>
  </g>
);
export const Formula: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(11)) return null;
  const t = frame / FPS, fin = sp(frame, 24.85, 14, 90), hero = sp(frame, CUE.hero, 11, 110);
  const tie = {y: lerp(1108, 1012, fin), s: lerp(0.95, 0.88, fin)};
  const at = (x: number, y: number): [number, number] => [540 + x * 0.95, 1108 + y * 0.95];
  const lab = (a: number, off: number) => sp(frame, a, 13, 150) * (1 - ramp(frame, off, off + 0.25));
  const chipsIn = soft(frame, 11.2), chipsOut = ramp(frame, CUE.fillerOut, CUE.fillerOut + 0.25), done = [CUE.hero + 0.15, CUE.support[3] + 0.2, CUE.filler[2] + 0.25];
  const fold = (d: number) => ramp(frame, CUE.wrap + d, CUE.wrap + d + 0.45);
  const wrap = {...UNWRAPPED, outer: sp(frame, CUE.wrap, 14, 130), inner: sp(frame, CUE.wrap + 0.08, 14, 130), left: fold(0.12), right: fold(0.24), skirt: sp(frame, CUE.wrap + 0.4, 14, 130), wind: ramp(frame, CUE.wrap + 0.5, CUE.wrap + 0.85), bow: ramp(frame, CUE.wrap + 0.75, CUE.wrap + 1.35)};
  const wig = fin * Math.sin((t - 25) * 2.2) * 1.6, full = ramp(frame, CUE.full, CUE.full + 0.8) * (1 - ramp(frame, CUE.fillerOut - 0.2, CUE.fillerOut + 0.1));
  const [hx, hy] = at(HERO.x, HERO.y);
  return (
    <>
      <Header tag="STEP 1" title="Bunga utama" at={11.1} out={CUE.utamaOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Bunga sokongan" at={13.75} out={CUE.sokonganOut} color={C.roseDeep} />
      <Header tag="STEP 3" title="Selit filler" at={19.05} out={CUE.fillerOut} color={C.roseDeep} />
      <Svg>
        {/* Cincin tumpuan di belakang bunga utama */}
        {[0, 1, 2].map((i) => { const u = ramp(frame, CUE.focus + i * 0.24, CUE.focus + 0.95 + i * 0.24, (x) => 1 - (1 - x) ** 2); return u > 0 && u < 1 ? <circle key={i} cx={hx} cy={hy} r={130 + u * 170} fill="none" stroke={C.roseDeep} strokeWidth={9 * (1 - u) + 1} opacity={1 - u} /> : null; })}
        {hero < 0.6 && frame < f(CUE.hero + 0.4) ? <circle cx={hx} cy={hy} r={142} fill={C.paper} fillOpacity={0.5} stroke={C.roseDeep} strokeWidth={5} strokeDasharray="4 15" strokeLinecap="round" opacity={ramp(frame, 11.05, 11.3)} /> : null}
        {/* Bentuk penuh dilukis selepas filler masuk */}
        {full > 0 ? <path d="M150 990C96 700 280 540 540 540C800 540 984 700 930 990" fill="none" stroke={C.roseDeep} strokeWidth={6} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - full} strokeLinecap="round" opacity={Math.min(1, full * 3)} /> : null}
        <g transform={`translate(540 ${tie.y}) scale(${tie.s}) rotate(${wig})`}>
          <Bouquet uid="b" wrap={wrap} hero={hero} middle={(i) => sp(frame, CUE.support[i], 14, 105)} small={() => 0} leaf={(i) => sp(frame, CUE.filler[i], 14, 105)} />
        </g>
        {/* Ruang kosong yang menunggu filler */}
        {LEAVES.map(({a, l}, i) => {
          const r = (a * Math.PI) / 180, [x, y] = at(Math.sin(r) * l * 0.9, -Math.cos(r) * l * 0.9), p = sp(frame, CUE.gaps + i * 0.12, 11, 150) * (1 - ramp(frame, CUE.filler[i] + 0.1, CUE.filler[i] + 0.4));
          return p > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${t * 40}) scale(${p * (1 + Math.sin(t * 7 + i) * 0.05)})`}><circle r={58} fill={C.paper} fillOpacity={0.6} stroke={C.roseDeep} strokeWidth={6} strokeDasharray="14 13" strokeLinecap="round" /></g> : null;
        })}
        {/* Kad formula: menyala bila setiap bahagian siap */}
        {chipsIn > 0 && chipsOut < 1 ? <g opacity={1 - chipsOut} transform={`translate(540 ${466 + (1 - chipsIn) * -40}) scale(${chipsIn})`}>
          {[-68, 68].map((x) => <path key={x} d={`M${x} -13V13M${x - 13} 0H${x + 13}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />)}
          {[-136, 0, 136].map((x, i) => { const d = sp(frame, done[i], 9, 170); return <g key={x} transform={`translate(${x} 0) scale(${1 + 0.18 * Math.sin(Math.min(1, d) * Math.PI)})`}><circle r={39} fill={C.paper} stroke={C.kraft} strokeWidth={4} /><circle r={41 * d} fill={[C.rose, C.roseDeep, C.sageDeep][i]} /><text y={18} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={50} fill={d > 0.4 ? '#fff' : C.kraftDeep}>{i + 1}</text></g>; })}
        </g> : null}
        <Tag p={lab(12.0, CUE.utamaOut)} n={1} x={846} y={1010} w={226} text="Utama" line="M836 972C826 920 760 890 666 880" dot={[658, 879]} />
        <Tag p={lab(CUE.supportLabel, CUE.sokonganOut)} n={2} x={862} y={1090} w={270} text="Sokongan" line="M850 1052C850 990 820 930 762 882" dot={[756, 878]} />
        <Tag p={lab(22.0, CUE.fillerOut)} n={3} x={196} y={1090} w={214} text="Filler" line="M190 1052C180 900 190 800 262 722" dot={[266, 716]} />
        {frame >= f(25) ? <Sparkles /> : null}
      </Svg>
      {frame >= f(25) ? (
        <>
          <div style={{position: 'absolute', top: 206, left: 40, right: 40, textAlign: 'center'}}>
            <Rise text="1 + 2 + 3 = Siap!" at={25.15} out={40} gap={0.05} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 116, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
          </div>
          <Pills />
        </>
      ) : null}
    </>
  );
};
