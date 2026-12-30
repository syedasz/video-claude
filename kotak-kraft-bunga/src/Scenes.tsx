import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Eucalyptus, Gerbera, Mum, Rose} from './flowers';
import {Kotak} from './Kotak';

const lin = (u: number) => u, HIJAU = '#3F8F5B', X = 540, STAR = 'M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Cahaya: React.FC<{p: number; r: number}> = ({p, r}) => { const t = useCurrentFrame() / FPS; return p <= 0.01 ? null : <g>{Array.from({length: 8}, (_, i) => { const a = i * 0.785 + 0.3, d = r + (i % 2) * 40; return <path key={i} d={STAR} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) scale(${p * (0.62 + 0.3 * Math.sin(t * 5 + i * 1.8))})`} fill={i % 2 ? C.paper : '#F2C14E'} stroke={C.rose} strokeWidth={4} />; })}</g>; };
const satu = () => 1;

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(4.6)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.3), pus = ramp(frame, CUE.pusing1, CUE.pusing1 + 0.85), k = sp(frame, CUE.kopi, 9, 150), b = sp(frame, CUE.bunga, 9, 150), d = sp(frame, CUE.dua, 9, 150);
  const hop = Math.sin(ramp(frame, CUE.kopi, CUE.kopi + 0.4, lin) * Math.PI) * 34 + Math.sin(ramp(frame, CUE.dua, CUE.dua + 0.5, lin) * Math.PI) * 60;
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X} ${1190 - hop * 0.7}) scale(1.32)`}><Kotak yaw={210 + Math.sin(t * 1.6) * 4 + pus * 180} plastik={1} span={1} bunga={satu} kopi={1} /></g>
        <g transform={`translate(${X} 860)`}><Cahaya p={d} r={430} /></g>
        <Tag x={196} y={700} p={k * (1 - pus)} text="Kopi?" serif size={76} bg={C.ink} rot={-7} />
        <Tag x={876} y={640} p={b * (1 - Math.min(1, d))} text="Bunga?" serif size={76} bg={C.roseDeep} rot={6} />
        <Tag x={X} y={1286} p={d} text="Dua-dua boleh!" serif size={78} bg={HIJAU} rot={-3} />
      </Svg>
      <div style={{position: 'absolute', top: 176, left: 10, right: 10, textAlign: 'center', opacity: 1 - ramp(frame, out, out + 0.25)}}>
        <div style={{...big, fontSize: 128, color: C.ink}}>KOTAK KOPI</div><div style={{...big, fontSize: 88, color: C.roseDeep, marginTop: 8}}>JADI KOTAK BUNGA?</div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan ───────────── */
const Plastik: React.FC = () => (
  <g strokeLinejoin="round" transform="rotate(-7)"><path d="M-104 -92L-40 -112L30 -94L106 -108L98 96L24 82L-46 102L-110 84Z" fill="#DDEFF4" stroke="#8FB7C4" strokeWidth={6} /><path d="M-40 -112L-46 102M30 -94L24 82" stroke="#8FB7C4" strokeOpacity={0.6} strokeWidth={4} /><path d="M-84 -56L-62 -64M-86 -30L-58 -40M52 -50L84 -58M50 -22L84 -32M-20 40L8 46" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
);
const Span: React.FC = () => { const t = useCurrentFrame() / FPS; return (
  <g strokeLinejoin="round"><path d="M-110 -34L-50 -78H112L56 -34Z" fill="#83AC86" /><path d="M-110 -34H56V74H-110Z" fill="#5C8A64" /><path d="M56 -34L112 -78V28L56 74Z" fill="#476F50" />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={-98 + ((i * 0.618) % 1) * 142} cy={-20 + ((i * 0.37) % 1) * 82} r={3 + (i % 3)} fill="#35563E" opacity={0.4} />)}
    {[-76, -10, 40].map((x, i) => { const u = (t * 0.9 + i * 0.35) % 1; return <path key={x} transform={`translate(${x} ${84 + u * 34}) scale(${0.9 * (1 - u * 0.5)})`} opacity={1 - u} d="M0 -18C10 -4 13 2 13 9A13 13 0 0 1 -13 9C-13 2 -10 -4 0 -18Z" fill="#6DB1CB" />; })}</g>
); };
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.bahan) || frame > f(CUE.bahanOut + 0.4)) return null;
  const q = ramp(frame, CUE.bahanOut, CUE.bahanOut + 0.3), N = ['Kotak kraft', 'Plastik', 'Span basah', 'Bunga'], L = [C.blushSoft, C.sageSoft, C.kraftSoft, C.blushSoft];
  const isi = [
    <g key="a" transform="translate(0 92) scale(.53)"><Kotak yaw={30 + Math.sin(t * 1.6) * 12} /></g>,
    <Plastik key="b" />, <Span key="c" />,
    <g key="d"><g transform="translate(-10 120) rotate(-14) scale(.8)"><Eucalyptus len={270} /></g><g transform="translate(40 120) rotate(22) scale(.7)"><Eucalyptus len={250} /></g><path d="M-58 0L0 126L62 4M4 -60L0 126" fill="none" stroke={C.sage} strokeWidth={9} strokeLinecap="round" /><g transform="translate(4 -70) scale(.6)"><Gerbera /></g><g transform="translate(-62 18) scale(.54)"><Rose /></g><g transform="translate(66 22) scale(.5)"><Mum /></g></g>,
  ];
  return (
    <>
      <Header tag="SEDIAKAN" title="4 bahan je" at={4.4} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        {N.map((n, i) => {
          const c = sp(frame, CUE.bahan + 0.08 + i * 0.07, 14, 120), p = sp(frame, CUE.barang[i], 10, 150);
          return <g key={n} transform={`translate(${i % 2 ? 765 : 315} ${i > 1 ? 1120 : 678}) translate(0 ${(1 - c) * 220})`} opacity={Math.min(1, c * 1.6)}>
            <rect x={-202} y={-196} width={416} height={416} rx={44} fill={C.ink} opacity={0.1} /><rect x={-208} y={-206} width={416} height={416} rx={44} fill={C.paper} stroke={p > 0.1 ? C.rose : C.kraft} strokeWidth={6} strokeDasharray={p > 0.1 ? undefined : '18 14'} />
            <circle cy={-46} r={136} fill={L[i]} /><g transform={`translate(0 -46) scale(${p})`}>{isi[i]}</g>
            <text y={176} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={62} letterSpacing={-2} fill={C.ink} opacity={Math.min(1, p)}>{n}</text>
            <g transform={`translate(172 -170) scale(${p})`}><circle r={36} fill={HIJAU} stroke={C.paper} strokeWidth={6} /><path d="M-15 1L-4 13L17 -11" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
          </g>;
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Buka lipatan, kunci slot, lapik plastik, masuk span ───────────── */
export const Buka: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.buka) || frame > f(CUE.bukaOut + 0.4)) return null;
  const inn = sp(frame, CUE.buka + 0.2, 16, 130), q = ramp(frame, CUE.bukaOut, CUE.bukaOut + 0.3), b = ramp(frame, CUE.lipatan, CUE.lipatan + 0.95), klik = sp(frame, CUE.klik, 9, 170), habis = ramp(frame, 12.75, 13.05), A = ramp(frame, 12.8, 13.6), pl = sp(frame, CUE.plastik, 15, 90), le = sp(frame, CUE.lembap, 9, 150), s = ramp(frame, CUE.span, CUE.span + 0.55, (u) => u * u), sq = Math.sin(ramp(frame, CUE.span + 0.55, CUE.span + 0.85, lin) * Math.PI);
  return (
    <>
      <Header tag="STEP 1" title="Buka & kunci" at={9.5} out={12.7} color={C.roseDeep} />
      <Header tag="STEP 2" title="Lapik, letak span" at={12.95} out={CUE.bukaOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X + (1 - b) * 10} ${1150 + A * 20 + (1 - inn) * 240 - Math.sin(Math.min(1, klik) * Math.PI) * 14}) scale(${lerp(1.42, 1.56, A)} ${lerp(1.42, 1.56, A) * (1 - sq * 0.03)})`} opacity={Math.min(1, inn * 1.6)}>
          <Kotak yaw={lerp(12, 30, b) + Math.sin(t * 1.3) * 2.5} pitch={lerp(lerp(8, 24, b), 40, A)} buka={0.03 + 0.97 * b} plastik={pl} span={s} slot={klik * (1 - habis)} bayang={b} />
        </g>
        {b < 0.98 ? <g opacity={Math.min(1, inn) * (1 - b)} fill="none" stroke={C.roseDeep} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round">{[-1, 1].map((d) => <path key={d} transform={`translate(${X + d * (380 + Math.sin(t * 6) * 10)} 640) scale(${d} 1)`} d="M-44 0H40M10 -32L42 0L10 32" />)}</g> : null}
        <Tag x={820} y={1276} p={klik * (1 - habis)} text="Klik!" serif size={78} bg={HIJAU} rot={-6} />
        <Tag x={210} y={694} p={Math.min(1.1, pl) * (1 - ramp(frame, CUE.span - 0.25, CUE.span))} text="Plastik" serif size={62} bg="#4F8597" rot={-6} />
        <Tag x={824} y={1290} p={le} text="Tak lembap" serif size={62} bg={HIJAU} rot={-4} />
        <Tag x={196} y={694} p={sp(frame, CUE.span + 0.5, 9, 150)} text="Span" serif size={66} bg={C.sageDeep} rot={-6} />
      </Svg>
    </>
  );
};

/* ───────────── 4. Bunga sebelah pemegang, kopi sebelah lagi ───────────── */
export const Susun: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.susun) || frame > f(CUE.susunOut + 0.4)) return null;
  const inn = sp(frame, CUE.susun + 0.02, 16, 120), q = ramp(frame, CUE.susunOut, CUE.susunOut + 0.3), pus = ramp(frame, CUE.pusing2, CUE.pusing2 + 0.9), k = ramp(frame, CUE.letak, CUE.letak + 0.4, (u) => u * u), sq = Math.sin(ramp(frame, CUE.letak + 0.4, CUE.letak + 0.7, lin) * Math.PI), done = sp(frame, CUE.letak + 0.4, 9, 150), bu = sp(frame, 18.95, 9, 150);
  return (
    <>
      <Header tag="STEP 3" title="Bunga + kopi" at={17.85} out={CUE.susunOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X} ${1200 + (1 - inn) * 160}) scale(1.5 ${1.5 * (1 - sq * 0.03)})`} opacity={Math.min(1, inn * 1.6)}>
          <Kotak yaw={30 + pus * 180 + Math.sin(t * 1.3) * 2.5} pitch={lerp(38, 24, ramp(frame, 18.5, 19.6))} plastik={1} span={1} bunga={(i) => sp(frame, CUE.tangkai + i * 0.17, 14, 130)} kopi={k} />
        </g>
        <Tag x={870} y={620} p={bu * (1 - pus)} text="Bunga" serif size={70} bg={C.roseDeep} rot={6} />
        <Tag x={196} y={640} p={done} text="Kopi" serif size={74} bg={C.ink} rot={-6} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: dijinjing ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.22, 12, 130), naik = ramp(frame, 23.9, 24.35), w = naik * (1 - 0.45 * ramp(frame, 25.2, 26.2)), pus = ramp(frame, CUE.pusing3, CUE.pusing3 + 0.75);
  // Jinjing: berayun pada pemegang dan melantun ikut langkah
  const S = 1.3, PY = 1160 - naik * 26 - Math.abs(Math.sin(t * 5)) * 22 * w, top = -430 * 0.93 * S;
  return (
    <>
      <Svg>
        <ellipse cx={X} cy={1180} rx={300 - naik * 50} ry={26} fill={C.ink} opacity={0.12 * naik * Math.min(1, p)} />
        <Sparkles />
        <g transform={`translate(${X} ${PY + (1 - p) * 200}) rotate(${Math.sin(t * 5) * 5 * w} 0 ${top}) scale(${S * (0.7 + 0.3 * p)})`} opacity={Math.min(1, p * 1.7)}>
          <Kotak yaw={30 + pus * 180 + Math.sin(t * 1.5) * 9} plastik={1} span={1} bunga={satu} kopi={1} bayang={1 - naik} />
        </g>
        {[['Bunga?', 178, 600, -7, C.roseDeep], ['Kopi?', 906, 560, 6, C.ink], ['Dua-dua?', 868, 1120, -5, HIJAU]].map(([n, x, y, r, bg], i) => <Tag key={n as string} x={x as number} y={(y as number) + Math.sin(t * 2 + i) * 6} p={sp(frame, CUE.pilih[i], 9, 150)} text={n as string} serif size={62} bg={bg as string} rot={r as number} />)}
      </Svg>
      <div style={{position: 'absolute', top: 216, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Terus boleh jinjing!" at={23.35} out={40} gap={0.1} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 100, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
