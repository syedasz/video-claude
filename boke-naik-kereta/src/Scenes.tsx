import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {BoxBack, BoxFront, Car, PlasticBag, Thermo, Tissue, TowelFold, TowelRoll} from './Props';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';
import {Drop} from './Vase';

const one = () => 1, lin = (u: number) => u;
const Boke: React.FC<{uid: string; skirt?: number}> = ({uid, skirt = 1}) => <Bouquet uid={uid} mode="bloom" wrap={{...WRAPPED, skirt}} hero={1} middle={one} small={one} leaf={one} />;
const PETAL = 'M0 20C-20 8 -17 -18 0 -23C17 -18 20 8 0 20Z';
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string; fg?: string; line?: string}> = ({x, y, p, text, w, bg = C.ink, fg = '#fff', line}) => p <= 0 ? null : (
  <g>{line ? <path d={line} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} /> : null}
    <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-42} width={w} height={84} rx={42} fill={bg} stroke={bg === C.paper ? C.ink : C.paper} strokeWidth={bg === C.paper ? 4 : 5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={41} letterSpacing={-1} fill={fg}>{text}</text></g></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : '#C8303C'} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);

/* ───────────── 1. Hook 00:00–00:05: jalan berlubang ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.1)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.35, (u) => u * u);
  // Setiap lubang: kereta terangkat, kemudian mendarat dan bergegar
  let up = 0, tilt = 0, jolt = 0;
  CUE.bumps.forEach((b, i) => { const a = t - b; if (a > 0 && a < 0.24) up += Math.sin((a / 0.24) * Math.PI) * 62; if (a > 0 && a < 0.7) { tilt += Math.sin(a * 19) * 5 * Math.exp(-a * 5) * (i % 2 ? 1 : -1); } if (a > 0.12 && a < 0.75) jolt += Math.sin((a - 0.12) * 44) * Math.exp(-(a - 0.12) * 6.5); });
  const fall = sp(frame, CUE.fall - 1.2, 9, 60), roll = lerp(-26, 78, fall) + jolt * 14;
  const x = 540 + Math.sin(t * 2.1) * 10 + q * 1100, y = 1080 - up + Math.sin(t * 23) * 2;
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        {/* Jalan */}
        <g opacity={1 - q}>
          <rect x={0} y={1294} width={1080} height={12} rx={6} fill={C.kraftDeep} />
          {Array.from({length: 7}, (_, i) => <rect key={i} x={((i * 210 - t * 620) % 1470 + 1470) % 1470 - 200} y={1326} width={110} height={12} rx={6} fill={C.kraft} />)}
          {CUE.bumps.map((b, i) => <ellipse key={i} cx={800 - (t - b) * 620} cy={1301} rx={62} ry={13} fill={C.ink} opacity={0.75} />)}
        </g>
        {/* Garis laju */}
        {[640, 760, 1010, 1130].map((yy, i) => { const u = (t * 1.7 + i * 0.27) % 1; return <path key={i} d={`M${230 - u * 260} ${yy}h${90 + i * 12}`} stroke={C.kraftDeep} strokeWidth={9} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.7 * (1 - q)} />; })}
        <g transform={`translate(${x} ${y}) scale(1.06)`}><Car uid="h" spin={t * 420} tilt={tilt} inside={<g transform={`translate(${lerp(-10, -96, fall) + jolt * 8} ${lerp(62, 26, fall)}) rotate(${roll}) scale(.3)`}><Boke uid="hb" /></g>} /></g>
        {/* Kelopak gugur keluar setiap kali terlanggar */}
        {CUE.bumps.slice(1).flatMap((b, k) => Array.from({length: 6}, (_, i) => { const a = (t - b - 0.1) / 1.25; if (a <= 0 || a >= 1) return null; const r = (s: string) => random(`${s}${k}-${i}`); return <path key={`${k}${i}`} transform={`translate(${380 - a * (190 + r('x') * 260)} ${770 - Math.sin(a * 2.4) * (90 + r('y') * 130) + a * a * 420}) rotate(${a * 520 + i * 60}) scale(${0.9 + r('s') * 0.7})`} d={PETAL} fill={i % 2 ? C.rose : C.blush} stroke={C.roseDeep} strokeWidth={1.5} opacity={Math.min(1, (1 - a) * 3)} />; }))}
      </Svg>
      <div style={{position: 'absolute', top: 196, left: 20, right: 20, textAlign: 'center', transform: `translateY(${jolt * 11}px) rotate(${jolt * 1.5}deg)`}}>
        <div style={{...big, fontSize: 134, color: C.ink}}>
          {'BOKE ROSAK'.split('').map((ch, i) => { const p = sp(frame, -0.5 + i * 0.03, 11, 170), o = ramp(frame, out + i * 0.015, out + 0.2 + i * 0.015), d = ramp(frame, CUE.fall, CUE.fall + 0.5) * (i > 4 ? 1 : 0); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color: i > 4 ? C.rose : C.ink, opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 80 - jolt * (i % 2 ? 9 : -7) - o * 60}px) rotate(${d * [0, 0, 0, 0, 0, -6, 4, -5, 5, -6][i]}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
        <Rise text="DALAM KERETA?" at={-0.4} out={out} gap={0.08} style={{...big, fontSize: 104, color: C.ink, marginTop: 10}} />
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const CARDS = [
  {x: 80, y: 450, name: 'Kotak', role: 'supaya boke berdiri', art: <g transform="translate(0 -84) scale(.42)"><BoxBack /><BoxFront /></g>},
  {x: 560, y: 450, name: 'Tuala kecil', role: 'untuk sendal', art: <g transform="translate(0 -72) scale(1.12)"><TowelFold /></g>},
  {x: 80, y: 890, name: 'Tisu basah', role: 'untuk hujung tangkai', art: <g transform="translate(0 -50)"><g transform="translate(-22 0) rotate(-6) scale(1.05)"><Tissue /></g><g transform="translate(112 34) scale(.72)"><Drop /></g></g>},
  {x: 560, y: 890, name: 'Plastik', role: 'tahan air menitik', art: <g transform="translate(0 -52) rotate(4) scale(1.06)"><PlasticBag /></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 4 ni" at={4.98} out={CUE.bahanOut} color={C.sageDeep} />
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
                  <text y={132} fontFamily={BODY} fontWeight={800} fontSize={50} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                  <text y={172} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={34} fill={C.roseDeep}>{c.role}</text>
                </g>
              </> : null}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Step 1: lembapkan hujung 00:11–00:18.6 ───────────── */
const TISU = 'M-118 84Q-60 72 0 86T118 82L150 232Q80 256 0 246T-150 236Z';
const BEG = 'M-128 66Q-60 78 0 66T128 66L186 262Q176 312 90 316H-90Q-176 312 -186 262Z';
export const LangkahSatu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.stems) || frame > f(18.65)) return null;
  const inn = sp(frame, CUE.stems, 14, 100), out = ramp(frame, CUE.out1, CUE.out1 + 0.35);
  const S = 1.72, TX = 540, TY = 700, wrap = ramp(frame, CUE.tisu, CUE.tisu + 1.0), wet = ramp(frame, CUE.basah - 0.4, CUE.basah + 0.3);
  const bag = sp(frame, CUE.plastik, 14, 70), tie = sp(frame, CUE.ikat, 10, 140), dry = sp(frame, CUE.kering, 10, 150) * (1 - out);
  const lab = (a: number) => sp(frame, a, 12, 150) * (1 - out);
  return (
    <>
      <Header tag="STEP 1" title="Balut hujung" at={11.05} out={CUE.out1} color={C.roseDeep} />
      <Svg style={{opacity: (1 - out) * Math.min(1, inn * 1.6)}}>
        <clipPath id="kad"><rect x={60} y={446} width={960} height={896} rx={44} /></clipPath>
        <g transform={`translate(540 894) scale(${0.86 + 0.14 * inn}) translate(-540 -894)`}>
          <rect x={60} y={458} width={960} height={896} rx={44} fill={C.ink} opacity={0.07} /><rect x={60} y={446} width={960} height={896} rx={44} fill={C.paper} /><circle cx={540} cy={960} r={390} fill={C.sageSoft} clipPath="url(#kad)" />
          <g clipPath="url(#kad)">
            <g transform={`translate(${TX} ${TY}) rotate(${Math.sin(t * 1.3) * 1.2}) scale(${S})`}>
              {bag > 0 ? <path d={BEG} transform={`translate(0 ${(1 - bag) * 330})`} fill="#CDE7EE" opacity={0.8} /> : null}
              <Boke uid="s1" skirt={0} />
              {/* Tisu melilit dari kiri ke kanan */}
              {wrap > 0 ? <g>
                <clipPath id="lilit"><rect x={-170} y={40} width={340 * wrap} height={240} /></clipPath>
                <g clipPath="url(#lilit)"><path d={TISU} fill="#fff" stroke="#9DBFC4" strokeWidth={3} strokeLinejoin="round" /><path d={TISU} fill="#BFE3E9" opacity={0.6 * wet} />
                  <path d="M-128 120Q-40 96 128 112M-138 166Q0 140 140 160M-146 206Q-20 186 146 204" fill="none" stroke="#A9CBD0" strokeWidth={3.5} strokeLinecap="round" /></g>
                {wrap < 1 ? <g transform={`translate(${-170 + 340 * wrap} 160) rotate(${Math.sin(t * 16) * 5})`}><rect x={-13} y={-86} width={30} height={172} rx={15} fill="#fff" stroke="#9DBFC4" strokeWidth={3} /><path d="M2 -70V70" stroke="#CDE2E5" strokeWidth={3} /></g> : null}
              </g> : null}
              {/* Air menitik, kemudian tertahan dalam plastik */}
              {wet > 0 ? [0, 1, 2, 3].map((i) => { const u = ((t - CUE.basah + i * 0.21) / 0.84) % 1, held = bag > 0.75; if (t < CUE.basah - 0.1 + i * 0.1) return null; const y0 = 246, y1 = held ? 292 : 400; return <g key={i} transform={`translate(${[-88, 60, -14, 112][i]} ${lerp(y0, y1, u * u)}) scale(${0.26 * (held ? 0.8 : 1)})`} opacity={held ? (t > CUE.kering ? 0 : 1 - u) : 1}><Drop /></g>; }) : null}
              {bag > 0 ? <g transform={`translate(0 ${(1 - bag) * 330})`}>
                {bag > 0.8 ? <path d="M-172 282Q-90 274 0 282T172 282Q160 306 90 309H-90Q-160 306 -172 282Z" fill="#8CC3CF" opacity={0.75} /> : null}
                <path d={BEG} fill="#E4F3F7" fillOpacity={0.34} stroke="#6FA5B3" strokeWidth={5} strokeLinejoin="round" /><path d="M-130 110L-156 250M-104 104L-116 180M126 120Q118 200 148 262" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
              </g> : null}
              {tie > 0 ? <g transform={`translate(0 74) scale(${lerp(1.5, 1, tie)} 1)`} opacity={Math.min(1, tie * 2)}><path d="M-132 0Q0 20 132 0" fill="none" stroke={C.roseDeep} strokeWidth={15} strokeLinecap="round" /><path d="M0 9C-26 -22 -70 -20 -62 8C-56 30 -18 24 0 9C18 24 56 30 62 8C70 -20 26 -22 0 9Z" fill={C.rose} stroke={C.roseDeep} strokeWidth={4} /></g> : null}
            </g>
          </g>
        </g>
        <Chip x={226} y={820} p={lab(CUE.basah - 0.15)} text="Tisu basah" w={262} bg={C.paper} fg={C.ink} line="M250 864Q270 930 340 960" />
        <Chip x={866} y={820} p={lab(CUE.plastik + 0.65)} text="Plastik" w={204} bg={C.paper} fg={C.ink} line="M856 864Q848 960 806 1010" />
        <Chip x={540} y={1290} p={dry} text="Air tak menitik!" w={366} bg={C.sageDeep} /><Mark x={826} y={1200} p={dry} ok />
      </Svg>
    </>
  );
};

/* ───────────── 4. Step 2: berdiri dan sejuk 00:18.6–00:24.8 ───────────── */
export const LangkahDua: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.kotak - 0.1) || frame > f(24.85)) return null;
  const inn = sp(frame, CUE.kotak, 13, 110), out = ramp(frame, CUE.out2, CUE.out2 + 0.35);
  const drop = sp(frame, CUE.masuk, 13, 85), side = soft(frame, CUE.suhu - 0.25), heat = ramp(frame, CUE.suhu, CUE.panas, lin), ban = sp(frame, CUE.panas, 9, 170);
  const firm = Math.min(1, sp(frame, CUE.tuala[1] + 0.1, 16, 120)), wob = Math.sin(t * 5) * 5 * (1 - firm) * Math.min(1, drop) + Math.sin(t * 1.5) * 0.5;
  const X = lerp(540, 396, side), Y = 1030, k = lerp(1, 0.92, side), shake = ban > 0 ? Math.sin((t - CUE.panas) * 50) * 10 * Math.exp(-(t - CUE.panas) * 8) : 0;
  return (
    <>
      <Header tag="STEP 2" title="Berdiri & sejuk" at={18.7} out={CUE.out2} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(${X} ${Y + (1 - inn) * 90}) scale(${k * (0.7 + 0.3 * inn)})`} opacity={Math.min(1, inn * 2)}>
          <BoxBack />
          {drop > 0 ? <g transform={`translate(0 ${66 - (1 - drop) * 190}) rotate(${wob})`} opacity={Math.min(1, drop * 2.5)}><g transform="scale(.86)"><Boke uid="s2" /></g></g> : null}
          {[-1, 1].map((d, i) => { const p = sp(frame, CUE.tuala[i], 12, 120); return p > 0 ? <g key={d} opacity={Math.min(1, p * 2.5)} transform={`translate(${d * (166 + (1 - p) * 150)} ${28 - (1 - p) * 150}) rotate(${d * (1 - p) * 40 + d * 4})`}><TowelRoll /></g> : null; })}
          <BoxFront />
        </g>
        <Chip x={X} y={1270} p={sp(frame, CUE.tuala[1] + 0.35, 12, 150)} text="Sendal kiri dan kanan" w={478} bg={C.sageDeep} />
        {/* Kereta panas */}
        {side > 0 ? <g transform={`translate(${lerp(1220, 866, side) + shake} 850)`}>
          <g transform={`translate(-8 -226) rotate(${t * 26}) scale(${0.55 + 0.45 * heat})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -92V-124" stroke="#E9A94B" strokeWidth={13} strokeLinecap="round" />)}<circle r={76} fill="#F4C56B" stroke="#E9A94B" strokeWidth={6} /></g>
          <g transform="translate(0 60) scale(.92)"><Thermo level={0.12 + 0.86 * heat} /></g>
          {ban > 0 ? <g transform={`translate(0 40) scale(${1.6 - 0.6 * ban})`} opacity={Math.min(1, ban * 2)}><circle r={176} fill="none" stroke="#C8303C" strokeWidth={24} /><path d="M-124 -124L124 124" stroke="#C8303C" strokeWidth={24} /></g> : null}
        </g> : null}
        <Chip x={860} y={1270} p={sp(frame, CUE.panas + 0.1, 12, 150)} text="Kereta panas" w={310} bg="#C8303C" />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:24.8–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.car)) return null;
  const go = ramp(frame, CUE.car, CUE.stop, (u) => 1 - (1 - u) ** 3), a = t - CUE.stop, dip = a > 0 ? Math.sin(a * 13) * 2.2 * Math.exp(-a * 5) : 0;
  const p = sp(frame, CUE.burst, 11, 95), hop = Math.abs(Math.sin(t * 2.4)) * 7 * Math.min(1, p);
  return (
    <>
      <Svg>
        <rect x={150} y={1222} width={780} height={9} rx={5} fill={C.kraftDeep} opacity={go * 0.8} />
        <g transform={`translate(${lerp(-420, 540, go)} 1062) scale(.7)`}><Car uid="z" spin={go * 720} tilt={dip} inside={p < 0.05 ? <g transform="translate(0 74) scale(.3)"><Boke uid="zi" /></g> : null} /></g>
        <Sparkles />
        {p > 0 ? <g transform={`translate(${lerp(430, 540, p)} ${lerp(990, 868, p) - hop}) scale(${lerp(0.2, 0.66, p)}) rotate(${(1 - p) * -14 + Math.sin(t * 1.8) * 1.4})`}><Boke uid="zb" /></g> : null}
      </Svg>
      <div style={{position: 'absolute', top: 200, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="Sampai dengan" at={24.85} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 92, lineHeight: 1.05, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
        <Rise text="selamat!" at={25.05} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 124, lineHeight: 1.05, letterSpacing: '-0.035em', color: C.roseDeep, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
