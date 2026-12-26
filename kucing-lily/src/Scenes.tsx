import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Gerbera, Rose} from './flowers';
import {DAUN, Lily, LilyDefs, OREN2} from './Lily';
import {Amaran, Hati, Klinik, Kucing, LEBAR, Meja, Mood, Sangkar, TangkaiOrkid} from './Kucing';
import {GlassBack, GlassFront} from './Vase';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const RED = '#C8303C';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string}> = ({x, y, p, text, w, bg = C.ink}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} letterSpacing={-1} fill="#fff">{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Daun: React.FC<{x: number; y: number; a: number; s: number; k?: number}> = ({x, y, a, s, k = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={DAUN} fill={`url(#${k % 2 ? 'leafA' : 'leafB'})`} stroke={C.sageDeep} strokeWidth={3} /><path d="M0 -8V-206" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={3} /></g>;

/* Gubahan lily: (0,0) = mulut vas */
const LilyBelakang: React.FC = () => <g><path d="M30 340Q10 100 -66 -230M-30 340Q20 120 112 -110M0 340Q20 60 40 -330" fill="none" stroke={C.sageDeep} strokeWidth={13} strokeLinecap="round" /><Daun x={-20} y={-40} a={-62} s={0.86} /><Daun x={50} y={-6} a={100} s={0.98} k={1} /><Daun x={30} y={-190} a={38} s={0.6} /><g transform="translate(40 -330) rotate(8)"><path d="M0 30C-34 0 -30 -80 0 -118C30 -80 34 0 0 30Z" fill="url(#tepal2)" stroke="#C86582" strokeWidth={3} /><path d="M0 24V-104" stroke="#E0708F" strokeWidth={5} opacity={0.6} /></g></g>;
const LilyDepan: React.FC<{t: number}> = ({t}) => <g><g transform={`translate(-66 -226) rotate(${-8 + Math.sin(t * 1.4) * 2}) scale(.76)`}><Lily /></g><g transform={`translate(116 -108) rotate(${14 + Math.sin(t * 1.4 + 1) * 2}) scale(.52)`}><Lily /></g></g>;
/* Gubahan selamat: ros, gerbera, orkid sahaja (tiada kekwa atau eucalyptus) */
const SelamatBelakang: React.FC<{p: number[]}> = ({p}) => <g>
  {p[0] > 0 ? <g opacity={Math.min(1, p[0])}><path d="M40 330Q0 100 -118 -176M20 330Q-10 100 -44 -44" fill="none" stroke={C.sageDeep} strokeWidth={11} strokeLinecap="round" /><Daun x={-60} y={-40} a={-74} s={0.52 * p[0]} /><Daun x={-86} y={-120} a={-34} s={0.4 * p[0]} k={1} /></g> : null}
  {p[1] > 0 ? <path d={`M0 330Q10 100 6 ${-250 * Math.min(1, p[1])}`} fill="none" stroke={C.sage} strokeWidth={13} strokeLinecap="round" /> : null}
</g>;
const SelamatDepan: React.FC<{p: number[]; t: number}> = ({p, t}) => <g>
  {p[2] > 0 ? <TangkaiOrkid g={p[2]} /> : null}
  {p[0] > 0 ? <><g transform={`translate(-128 -186) rotate(${Math.sin(t * 1.3) * 3}) scale(${0.98 * p[0]})`}><Rose /></g><g transform={`translate(-62 -46) rotate(20) scale(${0.72 * p[0]})`}><Rose /></g></> : null}
  {p[1] > 0 ? <g transform={`translate(4 -262) rotate(${Math.sin(t * 1.2 + 1) * 3}) scale(${1.02 * p[1]})`}><Gerbera /></g> : null}
</g>;

/* ───────────── Pentas: vas, kucing dan meja sepanjang video ───────────── */
type P3 = {vx: number; vs: number; cx: number; cs: number; ty: number};
const POSE: P3[] = [
  {vx: 292, vs: 0.9, cx: 772, cs: 1, ty: 1290}, {vx: 330, vs: 1, cx: 830, cs: 0.84, ty: 1290}, {vx: 372, vs: 1.06, cx: 1420, cs: 0.84, ty: 1290},
  {vx: 520, vs: 1, cx: 1420, cs: 0.95, ty: 1290}, {vx: 300, vs: 0.94, cx: 782, cs: 0.96, ty: 1290}, {vx: -520, vs: 0.9, cx: 520, cs: 1.16, ty: 1290},
  {vx: -520, vs: 0.9, cx: -420, cs: 1.1, ty: 1290}, {vx: 286, vs: 0.84, cx: 764, cs: 0.92, ty: 1150},
];
const TUKAR = [CUE.hookOut, CUE.pergi, CUE.bahayaOut, CUE.datang, CUE.out1, CUE.gerak - 0.15, CUE.out2];
const pose = (frame: number): P3 => { const k = TUKAR.map((s) => soft(frame, s)); return (Object.keys(POSE[0]) as (keyof P3)[]).reduce((o, key) => ({...o, [key]: k.reduce((v, u, i) => lerp(v, POSE[i + 1][key], u), POSE[0][key])}), {} as P3); };
export const Pentas: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, P = pose(frame), vy = P.ty - 6 - 372 * P.vs, inn = 0.86 + 0.14 * sp(frame, -0.7, 13, 100);
  const buang = ramp(frame, CUE.angkat, CUE.angkat + 0.6, (u) => u * u), lily = buang < 1, on = [CUE.ros, CUE.gerbera, CUE.orkid].map((s, i) => i === 2 ? ramp(frame, s - 0.4, s + 0.3, (u) => u) : sp(frame, s - 0.05, 11, 130));
  const beat = (at: number) => { const u = t - at; return u > 0 && u < 0.6 ? Math.sin((u / 0.6) * Math.PI) : 0; };
  // Kucing: menghidu, terkejut, cuba gigit, menjilat, gembira
  const hidu = soft(frame, CUE.hidu) * (1 - soft(frame, CUE.amaran - 0.05)), kejut = sp(frame, CUE.amaran, 8, 160) * (1 - ramp(frame, CUE.pergi, CUE.pergi + 0.4)), gigit = soft(frame, CUE.gigit - 0.7) * (1 - soft(frame, CUE.gigit + 0.35)), nyam = t > 16.9 && t < 17.9 ? Math.abs(Math.sin((t - 16.9) * 8)) : 0;
  const mood: Mood = t < CUE.amaran ? 'biasa' : t < CUE.pergi + 1 ? 'risau' : t < CUE.gigit + 0.4 ? 'biasa' : t < CUE.out2 ? 'risau' : 'gembira', jilat = t > CUE.jilat && t < 22.3 ? Math.abs(Math.sin((t - CUE.jilat) * 6)) : 0;
  const dx = -96 * hidu + 34 * kejut - 92 * gigit, dy = 24 * hidu - 6 * kejut + 14 * gigit + (hidu > 0.8 ? Math.sin(t * 16) * 3 : 0), rot = -10 * hidu + 6 * kejut - 9 * gigit + (mood === 'gembira' ? Math.sin(t * 2.6) * 4 : 0);
  const geleng = t > CUE.silang && t < CUE.gerak ? Math.sin((t - CUE.silang) * 16) * 7 * Math.exp(-(t - CUE.silang) * 2) : 0;
  return (
    <>
      <LilyDefs />
      <Svg>
        <Meja x0={540 - 7 * LEBAR} n={14} y={P.ty} h={lerp(84, 74, (1290 - P.ty) / 140)} />
        {P.vx > -400 ? <g transform={`translate(${P.vx} ${vy}) scale(${P.vs * inn})`}>
          <GlassBack />
          {lily ? <g opacity={1 - ramp(frame, CUE.angkat + 0.28, CUE.angkat + 0.46)} transform={`translate(0 ${-buang * 1150}) rotate(${buang * -14})`}><LilyBelakang /></g> : null}
          <SelamatBelakang p={on} />
          <GlassFront uid="v" level={0.76} racun={ramp(frame, CUE.air, CUE.air + 0.3) * (1 - ramp(frame, CUE.bahayaOut + 0.2, CUE.bahayaOut + 0.8)) * (0.85 + 0.15 * Math.sin(t * 8))} />
          {lily ? <g opacity={1 - ramp(frame, CUE.angkat + 0.28, CUE.angkat + 0.46)} transform={`translate(0 ${-buang * 1150}) rotate(${buang * -14}) scale(${1 + 0.05 * beat(CUE.bunga)})`}><LilyDepan t={t} /></g> : null}
          <SelamatDepan p={on} t={t} />
        </g> : null}
        {P.cx < 1330 && P.cx > -300 ? <g transform={`translate(${P.cx + geleng} ${P.ty - 4}) scale(${P.cs * inn})`}><Kucing mood={mood} dx={dx} dy={dy} rot={rot} mulut={nyam} lidah={jilat} debu={ramp(frame, 19.6, 19.9) * (1 - ramp(frame, CUE.out2 - 0.4, CUE.out2 - 0.2))} pandang={t < CUE.out1 ? [-7, t > 16 ? -3 : 0] : t < CUE.out2 ? [0, 4] : [0, 0]} /></g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 1. Hook 00:00–00:04.3 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(4.5)) return null;
  const out = CUE.hookOut, a = sp(frame, CUE.amaran, 8, 150) * (1 - ramp(frame, out, out + 0.2)), k = t > CUE.amaran ? Math.sin((t - CUE.amaran) * 24) * 8 * Math.exp(-(t - CUE.amaran) * 3) : 0;
  return (
    <>
      <Svg><g transform={`translate(560 640) rotate(${k}) scale(${a * (1.02 + 0.04 * Math.sin(t * 7))})`}><Amaran /></g></Svg>
      <div style={{position: 'absolute', top: 188, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="ADA KUCING?" at={-0.6} out={out} style={{...big, fontSize: 128, color: C.ink}} />
        <div style={{...big, fontSize: 126, marginTop: 4}}>
          {'JANGAN LILY!'.split('').map((ch, i) => { const p = sp(frame, -0.5 + i * 0.03, 11, 170), q = ramp(frame, out + i * 0.01, out + 0.2 + i * 0.01), hit = i > 6 && t > 3.6 ? Math.max(0, 1 - (t - 3.6) * 2.5) : 0; return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color: i > 6 ? RED : C.roseDeep, opacity: Math.min(1, p * 3) * (1 - q), transform: `translateY(${(1 - p) * 80 - q * 50}px) rotate(${hit * Math.sin(t * 40 + i) * 7}deg) scale(${(0.4 + 0.6 * p) * (1 + hit * 0.1)})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahaya 00:04.3–00:12.05 ───────────── */
export const Bahaya: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(4.3) || frame > f(12.2)) return null;
  const end = 1 - ramp(frame, CUE.bahayaOut, CUE.bahayaOut + 0.22), {vx, vs, ty} = POSE[2], my = ty - 6 - 372 * vs, at = (x: number, y: number) => [vx + x * vs, my + y * vs] as const, V = POSE[1];
  const parts = [
    {s: CUE.bunga, text: 'Bunga', w: 190, y: 540, to: at(26, -286), r: 0}, {s: CUE.debunga, text: 'Debunga', w: 236, y: 680, to: at(4, -212), r: 0},
    {s: CUE.daun, text: 'Daun', w: 172, y: 890, to: at(206, 22), r: 0}, {s: CUE.air, text: 'Air vas', w: 206, y: 1090, to: at(96, 250), r: 0},
  ];
  const semua = sp(frame, CUE.bulat, 12, 90) * (1 - ramp(frame, CUE.pergi, CUE.pergi + 0.25));
  return (
    <>
      <Header tag="BAHAYA UNTUK KUCING" title="Semua bahagian" at={4.4} out={CUE.bahayaOut} color={RED} />
      <Svg>
        {semua > 0 ? <ellipse cx={V.vx} cy={890} rx={290 * semua} ry={420 * semua} fill="none" stroke={RED} strokeWidth={9} strokeDasharray="24 18" strokeLinecap="round" strokeDashoffset={-t * 40} /> : null}
        {parts.map(({s, text, w, y, to}) => { const p = sp(frame, s, 10, 150) * end, l = ramp(frame, s, s + 0.25), x0 = 872 - w / 2; return p > 0 ? <g key={text}>
          <path d={`M${x0} ${y}L${lerp(x0, to[0], l)} ${lerp(y, to[1], l)}`} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={end} />
          <circle cx={to[0]} cy={to[1]} r={17 * p} fill={RED} stroke="#fff" strokeWidth={6} /><circle cx={to[0]} cy={to[1]} r={17 + ((t - s) % 0.9) * 60} fill="none" stroke={RED} strokeWidth={6} opacity={(1 - ((t - s) % 0.9) / 0.9) * end} />
          <Chip x={872} y={y} p={p} text={text} w={w} bg={RED} /></g> : null; })}
      </Svg>
    </>
  );
};

/* ───────────── 3. STEP 1 00:12.05–00:19.7 ───────────── */
export const LangkahSatu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(12) || frame > f(19.9)) return null;
  const move = 1 - ramp(frame, CUE.datang - 0.05, CUE.datang + 0.2), end = 1 - ramp(frame, CUE.out1, CUE.out1 + 0.2), {vx} = POSE[3];
  return (
    <>
      <Header tag="STEP 1" title="Pilih bunga lain" at={12.15} out={CUE.datang - 0.1} color={C.sageDeep} />
      <Header tag="STEP 1" title="Jangan biar gigit" at={CUE.datang + 0.25} out={CUE.out1} color={C.roseDeep} />
      <Svg>
        <Mark x={vx + 10} y={650} p={sp(frame, CUE.angkat - 0.45, 9, 160) * (1 - ramp(frame, CUE.angkat + 0.35, CUE.angkat + 0.6))} r={104} />
        {([[CUE.ros, 'Ros', 130, 178, 812], [CUE.gerbera, 'Gerbera', 222, 442, 500], [CUE.orkid + 0.1, 'Orkid', 166, 908, 800]] as const).map(([s, text, w, x, y]) => { const p = sp(frame, s + 0.1, 11, 140) * move; return p > 0 ? <g key={text}><Chip x={x} y={y} p={p} text={text} w={w} bg={C.sageDeep} /><Mark x={x + w / 2 - 2} y={y - 34} p={sp(frame, s + 0.22, 9, 160) * move} ok r={27} /></g> : null; })}
        <Mark x={560} y={760} p={sp(frame, CUE.gigit + 0.15, 9, 160) * end} r={78} />
        {t > CUE.gigit + 0.15 && t < CUE.gigit + 0.55 ? Array.from({length: 9}, (_, i) => { const a = (i / 9) * 6.283, u = (t - CUE.gigit - 0.15) / 0.4; return <path key={i} d={`M${560 + Math.cos(a) * (92 + u * 34)} ${760 + Math.sin(a) * (92 + u * 34)}l${Math.cos(a) * 30} ${Math.sin(a) * 30}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={1 - u} />; }) : null}
      </Svg>
    </>
  );
};

/* ───────────── 4. STEP 2 00:19.7–00:25.85 ───────────── */
export const LangkahDua: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(19.6) || frame > f(26)) return null;
  const end = 1 - ramp(frame, CUE.out2, CUE.out2 + 0.22), off = 1 - ramp(frame, CUE.gerak - 0.15, CUE.gerak + 0.1), k = sp(frame, CUE.gerak + 0.1, 13, 110), go = ramp(frame, CUE.vet - 0.05, 25.3, (u) => 1 - (1 - u) ** 2), hop = Math.abs(Math.sin(go * Math.PI * 4)) * 16 * (1 - go);
  return (
    <>
      <Header tag="STEP 2" title="Terkena lily?" at={19.85} out={CUE.tunggu - 0.2} color={C.roseDeep} />
      <Header tag="STEP 2" title="Jangan tunggu!" at={CUE.tunggu - 0.05} out={CUE.gerak - 0.1} color={RED} />
      <Header tag="STEP 2" title="Terus ke vet" at={CUE.gerak + 0.1} out={CUE.out2} color={C.sageDeep} />
      <Svg>
        {/* Sekuntum lily di sisi kucing */}
        {(() => { const p = sp(frame, 20.0, 12, 120) * off; return p > 0 ? <g transform={`translate(196 1150) rotate(-18) scale(${p * 0.62})`}><Lily /></g> : null; })()}
        <Chip x={204} y={640} p={sp(frame, 20.55, 11, 140) * (1 - ramp(frame, CUE.tunggu - 0.2, CUE.tunggu))} text="Termakan" w={258} bg={OREN2} />
        <Chip x={878} y={640} p={sp(frame, CUE.jilat, 11, 140) * (1 - ramp(frame, CUE.tunggu - 0.2, CUE.tunggu))} text="Terjilat" w={222} bg={OREN2} />
        {/* Jam tunggu simptom, kemudian dipangkah */}
        {(() => { const p = sp(frame, CUE.tunggu, 11, 140) * off; return p > 0 ? <g transform={`translate(866 640) scale(${p})`}><circle r={108} fill={C.paper} stroke={C.ink} strokeWidth={9} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -90V-76" stroke={C.ink} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />)}<path transform={`rotate(${(t - 22) * 300})`} d="M0 10V-68" stroke={C.rose} strokeWidth={9} strokeLinecap="round" /><path transform={`rotate(${(t - 22) * 40})`} d="M0 8V-44" stroke={C.ink} strokeWidth={12} strokeLinecap="round" /><circle r={11} fill={C.ink} /><Mark x={74} y={74} p={sp(frame, CUE.silang, 9, 160)} r={52} /></g> : null; })()}
        <Chip x={222} y={640} p={sp(frame, CUE.tunggu + 0.1, 11, 140) * off} text="Tunggu simptom" w={362} bg={RED} />
        {k > 0 ? <g opacity={end}><g transform={`translate(${lerp(1400, 752, k)} 1284) scale(1.06)`}><Klinik /></g>
          <g transform={`translate(${lerp(-240, 268, go)} ${1286 - hop}) rotate(${Math.sin(go * 25) * 2 * (1 - go)}) scale(.98)`}><Sangkar /></g>
          {go < 0.9 && go > 0.05 ? [0, 1, 2].map((i) => <path key={i} d={`M${lerp(-240, 268, go) - 226 - i * 6} ${1090 + i * 62}h${-60 - i * 14}`} stroke={C.kraftDeep} strokeWidth={10} strokeLinecap="round" opacity={1 - go} />) : null}</g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:25.85–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  return (
    <>
      <Svg>
        <Sparkles />
        {[0, 1, 2, 3].map((i) => { const u = ((t - 26.2) * 0.42 + i * 0.25) % 1; return t > 26.2 + i * 0.3 ? <g key={i} transform={`translate(${930 + Math.sin(u * 6 + i * 2) * 34 - (i % 2) * 330} ${720 - u * 250}) scale(${(0.8 + (i % 2) * 0.3) * Math.sin(u * Math.PI)})`}><Hati /></g> : null; })}
      </Svg>
      <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Sayang si bulus!" at={26.0} out={40} style={{...big, fontSize: 114, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
