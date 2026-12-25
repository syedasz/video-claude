import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Gerbera} from './flowers';
import {Header, Pills, PriceTag, Rise, Sparkles, Svg} from './Shared';
import {Drop, GlassBack, GlassFront, HERO, Scissors, Vase} from './Vase';

/* ───────────── 1. Hook 00:00–00:05: layu, kemudian segar semula ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.1)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.35);
  const wilt = ramp(frame, CUE.wilt, CUE.wilt + 1.35) * (1 - sp(frame, CUE.revive, 12, 70));
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        <g transform={`translate(${lerp(540, 480, soft(frame, CUE.badge - 0.2))} ${1000 + q * 260}) scale(${0.92 * (1 - q)})`}>
          <Vase uid="h" wilt={wilt} level={0.85} murk={Math.min(1, Math.max(0, wilt)) * 0.7} />
          {/* Kelopak gugur ketika layu */}
          {[-150, 60, 170, -60, 120].map((x, i) => {
            const p = ramp(frame, 0.9 + i * 0.16, 1.9 + i * 0.16, (u) => u);
            return p > 0 && p < 1 ? <path key={i} transform={`translate(${x + Math.sin(p * 7 + i) * 26} ${-90 + p * 440}) rotate(${p * 260 + i * 60})`} d="M0 20C-20 8 -17 -18 0 -23C17 -18 20 8 0 20Z" fill={i % 2 ? C.rose : C.blush} opacity={Math.min(1, (1 - p) * 4)} /> : null;
          })}
        </g>
        <PriceTag at={CUE.badge} out={out} x={866} y={700} top="" main="3" below="LANGKAH" />
      </Svg>
      <div style={{position: 'absolute', top: 196, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="BUNGA CEPAT" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 122, color: C.ink}} />
        <div style={{...big, fontSize: 212, color: C.rose, marginTop: 6}}>
          {'LAYU?'.split('').map((ch, i) => {
            const p = sp(frame, -0.35 + i * 0.05, 11, 170), o = ramp(frame, out + i * 0.03, out + 0.22 + i * 0.03);
            const w = ramp(frame, CUE.wilt + 0.1 + i * 0.12, CUE.wilt + 1.1 + i * 0.12) * (1 - sp(frame, CUE.revive + i * 0.06, 9, 120));
            return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 90 + w * 20 - o * 60}px) rotate(${w * [-10, 11, -9, 14, 30][i]}deg) scale(${0.4 + 0.6 * p}, ${(0.4 + 0.6 * p) * (1 - w * 0.12)})`, transformOrigin: '50% 100%'}}>{ch}</span>;
          })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const TOOLS = [
  {name: 'Gunting tajam', role: 'potong tanpa menghimpit', art: (p: number) => <g transform="translate(14 -8) scale(.5) rotate(-24)"><Scissors open={4 + 9 * Math.abs(Math.sin(p * 7))} /></g>},
  {name: 'Vas bersih', role: 'basuh dulu sebelum guna', art: () => <g transform="translate(0 -92) scale(.5)"><GlassBack /><GlassFront uid="t" level={0} /></g>},
  {name: 'Air bersih', role: 'tukar selalu', art: (p: number) => <g transform={`translate(0 ${Math.sin(p * 4) * 5})`}><g transform="translate(-14 4)"><Drop s={1.45} /></g><g transform="translate(62 -44)"><Drop s={0.6} /></g></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.2)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 3 ni" at={4.98} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {TOOLS.map((c, i) => {
          const y = 450 + i * 295, slot = sp(frame, CUE.slots + 0.08 + i * 0.08, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.05, CUE.bahanOut + 0.35 + i * 0.05);
          if (q >= 1) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(540 ${y + 135 + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.04 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.2 : -1.2)}) translate(-460 -135)`}>
              <rect y={12} width={920} height={270} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect width={920} height={270} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={9} y={9} width={902} height={252} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text x={460} y={170} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={110} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? (
                <>
                  <g transform={`translate(180 135) scale(${p}) rotate(${(1 - p) * -40})`}><circle r={108} fill={i === 1 ? C.blushSoft : C.sageSoft} />{c.art(Math.max(0, frame / FPS - CUE.ingredients[i]))}</g>
                  <g opacity={Math.min(1, p * 1.5)} transform={`translate(${350 + (1 - p) * 50} 0)`}>
                    <text y={132} fontFamily={BODY} fontWeight={800} fontSize={66} fill={C.ink} letterSpacing={-2}>{c.name}</text>
                    <text y={184} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={38} fill={C.roseDeep}>{c.role}</text>
                  </g>
                </>
              ) : null}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3–4. Potong serong, kemudian buang daun (00:11–00:19) ───────────── */
const CUT = 1236, END = 1322;
const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';
const V4 = {y: 958, s: 0.94}; // kedudukan vas pada babak air
export const Tangkai: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.stem) || frame >= f(19.6)) return null;
  const t = frame / FPS, inn = sp(frame, CUE.stem, 14, 100), snip = sp(frame, CUE.snip, 16, 200), cutDone = frame >= f(CUE.snip + 0.1);
  const morph = soft(frame, CUE.others - 0.1);
  const fall = Math.max(0, t - CUE.snip - 0.1), away = ramp(frame, CUE.snip + 0.5, CUE.snip + 1.0);
  const sIn = soft(frame, CUE.scissorsIn), vase = sp(frame, CUE.vase, 15, 100), water = ramp(frame, CUE.vase + 0.25, CUE.vase + 0.95);
  const meas = sp(frame, CUE.measure, 14, 140) * (1 - ramp(frame, CUE.potongOut, CUE.potongOut + 0.25));
  const open = 15 - 15 * Math.min(1, snip) + 9 * away;
  const vy = lerp(925, V4.y, morph), vs = lerp(1, V4.s, morph);
  const hy = lerp(620, V4.y + HERO.y * V4.s, morph), hr = lerp(128, HERO.r * V4.s, morph), w = lerp(24, 9 * V4.s, morph);
  const endY = lerp(CUT, V4.y + 352 * V4.s, morph), drop = (1 - inn) * 900;
  return (
    <>
      <Header tag="STEP 1" title="Potong serong" at={11.1} out={CUE.potongOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Buang daun bawah" at={15.5} out={CUE.daunOut} color={C.roseDeep} />
      <Svg>
        {vase > 0 && frame < f(CUE.others) ? <g transform={`translate(540 ${vy + (1 - vase) * 420}) scale(${vs})`} opacity={Math.min(1, vase * 2)}><GlassBack /></g> : null}
        <g transform={`translate(0 ${drop})`}>
          {/* Hujung yang dipotong jatuh */}
          <g transform={cutDone ? `translate(${fall * 60} ${fall * fall * 900}) rotate(${fall * 90} 540 ${END})` : undefined} opacity={1 - ramp(frame, CUE.snip + 0.35, CUE.snip + 0.65)}>
            <path d={`M528 ${CUT + 10}L552 ${CUT - 14}V${END}H528Z`} fill={C.sageDeep} />
          </g>
          <path d={`M${540 - w / 2} ${hy}V${endY + w * 0.4}L${540 + w / 2} ${endY - w * 0.6}V${hy}Z`} fill={C.sage} />
          <path d={`M${540 - w * 0.2} ${hy}V${endY - 12}`} stroke="#9DB6A0" strokeWidth={w * 0.2} opacity={0.8} />
          {cutDone ? <path d={`M${540 - w / 2} ${endY + w * 0.4}L${540 + w / 2} ${endY - w * 0.6}`} stroke="#DCE8C8" strokeWidth={7} strokeLinecap="round" opacity={1 - morph} /> : null}
          {/* Daun atas kekal, daun bawah tertanggal bila tenggelam */}
          {([[1, 812, 0], [-1, 884, 0], [-1, 1082, 1], [1, 1158, 2]] as const).map(([d, y, low], i) => {
            const go = low ? ramp(frame, CUE.leafOff + 0.35 + low * 0.35, CUE.leafOff + 1.35 + low * 0.35) : 0;
            const warn = low ? ramp(frame, CUE.leafOff - 0.15, CUE.leafOff + 0.15) * (1 - go) : 0;
            if (go >= 1 || morph >= 1) return null;
            return (
              <g key={i} opacity={(1 - Math.max(0, go * 2 - 1)) * (1 - morph)} transform={`translate(${540 + d * (10 + go * 330)} ${y - Math.sin(go * Math.PI) * 190 + go * 120}) rotate(${d * (58 + go * 230)}) scale(${low ? 1.55 : 1.9})`}>
                <path d={LEAF} fill={`url(#${i % 2 ? 'leafA' : 'leafB'})`} stroke={C.roseDeep} strokeWidth={3 * warn} strokeDasharray="5 4" /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} />
              </g>
            );
          })}
          <g transform={`translate(540 ${hy}) scale(${hr / 100}) rotate(${Math.sin(t * 1.5) * 2})`}><Gerbera /></g>
        </g>
        {vase > 0 && frame < f(CUE.others) ? <g transform={`translate(540 ${vy + (1 - vase) * 420}) scale(${vs})`} opacity={Math.min(1, vase * 2)}><GlassFront uid="s" level={water * 0.85} /></g> : null}
        {/* Label paras air */}
        {(() => { const p = sp(frame, CUE.leafOff, 14, 150) * (1 - ramp(frame, CUE.daunOut, CUE.daunOut + 0.25)), y = 925 + 372 - 285 * 0.85; return p > 0 ? (
          <g><path d={`M664 ${y}H716`} stroke={C.ink} strokeWidth={4} strokeDasharray="8 8" opacity={Math.min(1, p)} /><g transform={`translate(832 ${y}) scale(${p})`}><rect x={-116} y={-36} width={232} height={72} rx={24} fill={C.paper} stroke={C.ink} strokeWidth={3} /><text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={35} fill={C.ink}>Paras air</text></g></g>) : null; })()}
        {sIn > 0 && away < 1 ? (
          <g transform={`translate(${lerp(1300, 632, sIn) + away * 560} ${lerp(1120, CUT - 49, sIn) - away * 90}) rotate(${(1 - sIn) * 20})`}><g transform="rotate(-28) scale(.98)"><Scissors open={open + (snip > 0 ? 0 : Math.sin(t * 9) * 3)} /></g></g>
        ) : null}
        {meas > 0 ? (
          <g opacity={Math.min(1, meas * 2)}>
            <path d={`M478 ${CUT}H512M478 ${END}H512M495 ${CUT}V${CUT + (END - CUT) * Math.min(1, meas)}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
            <path d={`M528 ${CUT + 14}L552 ${CUT - 10}V${END}H528Z`} fill="none" stroke={C.sageDeep} strokeWidth={3} strokeDasharray="7 7" />
            <g transform={`translate(352 ${(CUT + END) / 2}) scale(${meas})`}><rect x={-108} y={-46} width={216} height={92} rx={28} fill={C.ink} /><text y={20} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={60} fill={C.blush}>2 cm</text></g>
          </g>
        ) : null}
      </Svg>
    </>
  );
};

/* ───────────── 5–6. Tukar air, kemudian hasil akhir (00:19–00:30) ───────────── */
const DAYS = ['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'];
export const Air: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.others)) return null;
  const t = frame / FPS, fin = sp(frame, 24.9, 13, 90), out = ramp(frame, CUE.airOut, CUE.airOut + 0.3);
  const murk = ramp(frame, CUE.murk, CUE.murk + 0.5) * (frame < f(CUE.refill) ? 1 : 0);
  const level = 0.85 * (1 - ramp(frame, CUE.drain, CUE.drain + 0.6) + ramp(frame, CUE.refill, CUE.refill + 0.9));
  const sun = sp(frame, CUE.sun, 12, 110) * (1 - out), ban = sp(frame, CUE.ban, 10, 170);
  const heat = ramp(frame, CUE.sun + 0.3, CUE.sun + 1.0) * (1 - sp(frame, CUE.ban + 0.15, 13, 90)) * 0.42;
  const morph = soft(frame, CUE.others - 0.1);
  const vy = lerp(lerp(925, V4.y, morph), 884, fin), vs = lerp(lerp(1, V4.s, morph), 0.92, fin), own = frame >= f(19.6);
  const swap = sp(frame, CUE.drain, 14, 120) * (1 - ramp(frame, CUE.refill + 1.0, CUE.refill + 1.3));
  return (
    <>
      <Header tag="STEP 3" title="Tukar air" at={19.05} out={CUE.airOut} color={C.roseDeep} />
      <Svg>
        {sun > 0 ? (
          <g transform={`translate(${870 + ban * 20} ${680 - ban * 10}) scale(${sun * (1 - 0.12 * ban)})`}>
            <g transform={`rotate(${t * 24})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -82V-108" stroke="#E9A94B" strokeWidth={11} strokeLinecap="round" />)}</g>
            <circle r={66} fill="#F4C56B" stroke="#E9A94B" strokeWidth={6} />
            {ban > 0 ? <g transform={`scale(${1.6 - 0.6 * ban})`} opacity={Math.min(1, ban * 2)}><circle r={116} fill="none" stroke={C.roseDeep} strokeWidth={17} /><path d="M-82 -82L82 82" stroke={C.roseDeep} strokeWidth={17} /></g> : null}
          </g>
        ) : null}
        <g transform={`translate(${540 - 50 * Math.min(1, sun)} ${vy}) scale(${vs})`}>
          {own ? <Vase uid="v" wilt={heat} level={level} murk={murk} grow={(i) => sp(frame, CUE.others + i * 0.06, 13, 110)} /> : <Vase uid="v" wilt={0} level={0.85} murk={murk} hideHero grow={(i) => sp(frame, CUE.others + i * 0.06, 13, 110)} />}
        </g>
        {/* Anak panah tukar air */}
        {swap > 0 ? <g transform={`translate(800 1130) rotate(${(t - CUE.drain) * 200}) scale(${swap})`} fill="none" stroke={C.sageDeep} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"><path d="M-58 -10A59 59 0 0 1 44 -39M46 -72L46 -36L10 -34" /><path d="M58 10A59 59 0 0 1 -44 39M-46 72L-46 36L-10 34" /></g> : null}
        {/* Jadual: tukar setiap dua hari */}
        {out < 1 ? DAYS.map((d, i) => {
          const p = sp(frame, CUE.murk + 0.1 + i * 0.05, 14, 150) * (1 - out), on = i % 2 === 0 ? sp(frame, CUE.days + i * 0.09, 9, 170) : 0;
          return p > 0 ? (
            <g key={d} transform={`translate(${216 + i * 108} 484) scale(${p * (1 + 0.1 * Math.sin(Math.min(1, on) * Math.PI))})`}>
              <circle r={45} fill={on > 0.3 ? C.sageDeep : C.paper} stroke={on > 0.3 ? C.sageDeep : C.kraft} strokeWidth={4} />
              <text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={34} fill={on > 0.3 ? '#fff' : C.ink}>{d}</text>
              {on > 0 ? <g transform={`translate(30 -34) scale(${on * 0.44})`}><Drop /></g> : null}
            </g>
          ) : null;
        }) : null}
        {frame >= f(25) ? <><Sparkles /><PriceTag at={25.6} out={40} x={868} y={790} size={0.82} top="" main="3" below="LANGKAH" /></> : null}
      </Svg>
      {frame >= f(25) ? (
        <>
          <div style={{position: 'absolute', top: 218, left: 40, right: 40, textAlign: 'center'}}>
            <Rise text="Segar lebih lama!" at={25.1} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 112, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
          </div>
          <Pills />
        </>
      ) : null}
    </>
  );
};
