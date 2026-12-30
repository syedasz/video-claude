import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Cop, Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Ros, RosDefs} from './RosMekar';
import {GlassBack, GlassFront, Scissors, VASE_BOTTOM} from './Vase';

const lin = (u: number) => u, MERAH = '#C0392B', HIJAU = '#3F8F5B', LANTAI = 1326;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
type Kuntum = {r: number; len: number; buka: number; s: number; daun?: number[]};
/** Vas kaca berisi ros; (0,0) = lantai */
const VasRos: React.FC<{uid: string; bunga: Kuntum[]; level?: number; warna?: string}> = ({uid, bunga, level = 0.62}) => (
  <g transform={`translate(0 ${-VASE_BOTTOM})`}><GlassBack />
    {bunga.map((b, i) => <g key={i} transform={`translate(${-b.r * 1.7} 350) rotate(${b.r})`}><Ros len={b.len} buka={b.buka} s={b.s} w={20} daun={b.daun ?? [0.6, 0.7]} /></g>)}
    <GlassFront uid={uid} level={level} /></g>
);
const Zzz: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => { const t = useCurrentFrame() / FPS; return <g opacity={o}>{[0, 1, 2].map((i) => { const u = (t * 0.45 + i / 3) % 1; return <text key={i} x={x + u * 46 + Math.sin(u * 9) * 8} y={y - u * 120} fontFamily={DISPLAY} fontWeight={900} fontSize={30 + u * 34} fill={C.roseDeep} opacity={Math.sin(u * Math.PI)}>z</text>; })}</g>; };

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.2)) return <RosDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.3), g = (i: number) => Math.sin(t * 2.4 + i * 1.6) * 2.4, o = 0.5 + 0.5 * Math.sin(t * 4.2 - 1.6), bulat = ramp(frame, 0.5, 1.1);
  return (
    <>
      <RosDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(390 ${LANTAI})`}><VasRos uid="h" bunga={[{r: -17 + g(0), len: 530, buka: 0.04, s: 1.12, daun: [0.72]}, {r: 17 + g(1), len: 515, buka: 0.04, s: 1.12, daun: [0.74, 0.82]}, {r: g(2), len: 600, buka: 0.06, s: 1.22, daun: [0.68, 0.77]}]} /></g>
        <Zzz x={650} y={650} />
        {/* Kalendar majlis */}
        <g transform={`translate(836 940) rotate(${4 + Math.sin(t * 2) * 1.2}) scale(1.02)`}>
          <rect x={-158} y={-172} width={330} height={360} rx={26} fill={C.ink} opacity={0.13} /><rect x={-165} y={-182} width={330} height={360} rx={26} fill={C.paper} stroke={C.kraft} strokeWidth={5} /><path d="M-165 -156Q-165 -182 -139 -182H139Q165 -182 165 -156V-92H-165Z" fill={C.roseDeep} />
          <text y={-122} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={48} fill="#fff" letterSpacing={3}>MAJLIS</text>{[-90, 90].map((x) => <rect key={x} x={x - 9} y={-210} width={18} height={54} rx={9} fill={C.ink} />)}
          {Array.from({length: 20}, (_, i) => { const x = -116 + (i % 5) * 58, y = -46 + Math.floor(i / 5) * 58, hit = i === 12; return <g key={i}>{i < 11 ? <path d={`M${x - 13} ${y - 13}L${x + 13} ${y + 13}M${x + 13} ${y - 13}L${x - 13} ${y + 13}`} stroke={C.kraft} strokeWidth={7} strokeLinecap="round" /> : <rect x={x - 15} y={y - 15} width={30} height={30} rx={9} fill={hit ? C.rose : C.kraftSoft} />}{hit ? <circle cx={x} cy={y} r={35} fill="none" stroke={MERAH} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - bulat} transform={`rotate(-90 ${x} ${y})`} /> : null}</g>; })}
        </g>
        <Tag x={800} y={1228} p={sp(frame, CUE.kuncup, 9, 160)} text="Masih kuncup!" serif size={56} bg={C.roseDeep} rot={-4} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 10, right: 10, textAlign: 'center', opacity: 1 - ramp(frame, out, out + 0.25)}}>
        <div style={{...big, fontSize: 118, color: C.ink}}>R<span style={{display: 'inline-block', transform: `scale(${lerp(0.55, 1.12, o)})`, color: C.roseDeep}}>O</span>S TAK</div>
        <div style={{...big, fontSize: 142, color: C.roseDeep, marginTop: 4}}>KEMBANG?</div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan ───────────── */
const Suhu: React.FC<{p: number; h?: number}> = ({p, h = 150}) => (
  <g><path d={`M-20 ${-h}A20 20 0 0 1 20 ${-h}V0A34 34 0 1 1 -20 0Z`} fill="#fff" stroke={C.ink} strokeWidth={6} /><circle cy={27} r={23} fill="#E8894F" /><path d={`M0 27V${-h * p}`} stroke="#E8894F" strokeWidth={16} strokeLinecap="round" />{[0.25, 0.5, 0.75, 1].map((u) => <path key={u} d={`M22 ${-h * u}H36`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />)}</g>
);
const Wap: React.FC<{x: number; y: number}> = ({x, y}) => { const t = useCurrentFrame() / FPS; return <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round">{[-36, 0, 36].map((d, i) => <path key={d} d={`M${x + d} ${y}q${12 * Math.sin(t * 3 + i)} -20 0 -40t0 -36`} opacity={0.5 + 0.35 * Math.sin(t * 2.6 + i)} />)}</g>; };
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.bahan) || frame > f(CUE.bahanOut + 0.4)) return null;
  const q = ramp(frame, CUE.bahanOut, CUE.bahanOut + 0.3), N = [['Gunting', 'tajam'], ['Vas', 'bersih'], ['Air suam', 'suam-suam kuku']], L = [C.blushSoft, C.sageSoft, '#FBE3D0'];
  return (
    <>
      <Header tag="SEDIAKAN" title="3 benda je" at={4.95} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        {N.map(([a, b], i) => {
          const c = sp(frame, CUE.bahan + 0.08 + i * 0.09, 14, 120), p = sp(frame, CUE.barang[i], 10, 150);
          return <g key={a} transform={`translate(540 ${594 + i * 300 + (1 - c) * 220})`} opacity={Math.min(1, c * 1.6)}>
            <rect x={-412} y={-126} width={836} height={270} rx={44} fill={C.ink} opacity={0.1} /><rect x={-418} y={-135} width={836} height={270} rx={44} fill={C.paper} stroke={p > 0.1 ? C.rose : C.kraft} strokeWidth={6} strokeDasharray={p > 0.1 ? undefined : '18 14'} />
            <circle cx={-252} r={112} fill={L[i]} />
            <g transform={`translate(-252 0) scale(${p})`}>
              {i === 0 ? <g transform={`translate(10 2) rotate(-32) scale(.42)`}><Scissors open={10 + Math.sin(t * 7) * 8} /></g> : i === 1 ? <g transform="translate(0 -84) scale(.45)"><GlassBack /><GlassFront uid="bv" level={0} /><path transform={`translate(62 86) scale(${1 + 0.2 * Math.sin(t * 6)})`} d="M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z" fill="#fff" stroke={C.sage} strokeWidth={4} /></g>
                : <g><Wap x={-20} y={-36} /><path d="M-78 -26H40L30 66Q28 78 16 78H-54Q-66 78 -68 66Z" fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><path d="M-72 0H36L30 62Q28 72 16 72H-54Q-64 72 -66 62Z" fill="#8CC4CB" /><g transform="translate(74 34) scale(.72)"><Suhu p={0.5} h={130} /></g></g>}
            </g>
            <g opacity={Math.min(1, p)} transform={`translate(${-96 + (1 - Math.min(1, p)) * 40} 0)`}><text y={4} fontFamily={DISPLAY} fontWeight={900} fontSize={84} letterSpacing={-2} fill={C.ink}>{a}</text><text y={62} fontFamily={BODY} fontWeight={600} fontSize={44} fill={C.roseDeep}>{b}</text></g>
            <g transform={`translate(366 -84) scale(${p})`}><circle r={36} fill={HIJAU} stroke={C.paper} strokeWidth={6} /><path d="M-15 1L-4 13L17 -11" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
          </g>;
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Potong serong, kemudian air suam ───────────── */
const PX = 560;
export const Air: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.potong) || frame > f(CUE.airOut + 0.4)) return null;
  const inn = sp(frame, CUE.potong + 0.05, 14, 100), o1 = ramp(frame, CUE.potongOut, CUE.potongOut + 0.28), out = ramp(frame, CUE.airOut, CUE.airOut + 0.3), cut = Math.max(0, t - CUE.snip - 0.08), sIn = soft(frame, CUE.gunting), away = ramp(frame, CUE.snip + 0.3, CUE.snip + 0.75), snip = sp(frame, CUE.snip, 16, 200), garis = ramp(frame, 11.2, 11.9) * (1 - ramp(frame, CUE.snip, CUE.snip + 0.15)), kanta = sp(frame, CUE.snip + 0.32, 12, 170);
  const ros = <g transform={`translate(${PX} ${LANTAI + 14}) rotate(${Math.sin(t * 2) * 0.6})`}><Ros len={630} buka={0.05} s={1.4} w={34} daun={[0.5, 0.62]} /></g>;
  const v = sp(frame, CUE.vas, 14, 110), masuk = soft(frame, CUE.masuk), naik = ramp(frame, CUE.masuk + 0.3, 15.2), suhu = ramp(frame, CUE.masuk + 0.5, 15.1) * 0.5 + Math.sin(t * 5) * 0.008, panas = sp(frame, CUE.panas, 11, 170), H = 420;
  return (
    <>
      <Header tag="STEP 1" title="Potong serong" at={9.95} out={CUE.potongOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Air suam" at={13.3} out={CUE.airOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {o1 < 1 ? <g opacity={(1 - o1) * Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 240})`}>
          <clipPath id="atas"><path d={`M0 0H1080V940L${PX} 1200L0 1480Z`} /></clipPath><clipPath id="bawah"><path d={`M0 1480L${PX} 1200L1080 940V1920H0Z`} /></clipPath>
          <g clipPath={cut > 0 ? 'url(#atas)' : undefined}>{ros}</g>
          {cut > 0 && cut < 0.8 ? <g opacity={1 - ramp(frame, CUE.snip + 0.4, CUE.snip + 0.8)} transform={`translate(${cut * 60} ${cut * cut * 420}) rotate(${cut * 24} ${PX} 1270)`}><g clipPath="url(#bawah)">{ros}</g></g> : null}
          {garis > 0 ? <path d={`M${PX - 150} 1275L${lerp(PX - 150, PX + 150, garis)} ${lerp(1275, 1125, garis)}`} stroke={C.ink} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" opacity={Math.min(1, garis * 3)} /> : null}
          {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1400, PX + 168, sIn) - 80 * Math.min(1, snip) + away * 560} ${lerp(916, 1116, sIn) + 40 * Math.min(1, snip) - away * 280}) rotate(-26.6)`}><Scissors open={snip > 0 ? 15 - 15 * Math.min(1, snip) + 10 * away : 15 + Math.sin(t * 9) * 2} /></g> : null}
          {kanta > 0 ? <g transform={`translate(250 970) scale(${kanta})`}><path d={`M150 110L${PX - 266} 226`} stroke={C.ink} strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" /><circle r={168} fill={C.ink} /><clipPath id="kn"><circle r={156} /></clipPath><circle r={156} fill={C.paper} /><g clipPath="url(#kn)"><path d="M-62 -180H62V-22L-62 80Z" fill={C.sageDeep} /><path d="M-40 -180H-14V60H-40Z" fill="#8FAE94" /><path d="M62 -22L-62 80C-52 96 78 -8 62 -22Z" fill="#DDEBD0" stroke={C.sage} strokeWidth={6} strokeLinejoin="round" /></g></g> : null}
          <Tag x={250} y={1168} p={kanta} text="Serong" serif size={56} bg={HIJAU} rot={-4} />
        </g> : null}
        {v > 0 ? <g opacity={Math.min(1, v * 1.6)} transform={`translate(0 ${(1 - v) * 220})`}>
          <g transform={`translate(350 ${LANTAI - VASE_BOTTOM * 1.12}) scale(1.12)`}><GlassBack /><g transform={`translate(0 ${350 - (1 - masuk) * 330})`} opacity={Math.min(1, masuk * 3)}><Ros len={495} buka={lerp(0.05, 0.16, naik)} s={1.25} w={22} daun={[0.74, 0.83]} /></g><GlassFront uid="a" level={0.12 + 0.55 * naik} />{naik > 0.7 ? <g opacity={ramp(frame, 15, 15.4) * 0.9}><Wap x={0} y={40} /></g> : null}</g>
          {/* Termometer: sejuk, suam, panas */}
          <g transform="translate(730 1130)">
            {[['Sejuk', '#7FB6C4', 0.02, 0.32], ['Suam', '#EFA25F', 0.34, 0.66], ['Panas', '#D4503E', 0.68, 0.98]].map(([n, c, a, b]) => { const on = n === 'Suam' ? sp(frame, CUE.suam, 10, 160) : n === 'Panas' ? panas : 0, y1 = -(H * 1.35) * (a as number) - 20, y2 = -(H * 1.35) * (b as number) - 20; return <g key={n as string} transform={`translate(64 0)`}><rect x={0} y={y2} width={26} height={y1 - y2} rx={13} fill={c as string} /><text x={50} y={(y1 + y2) / 2 + 18} fontFamily={BODY} fontWeight={800} fontSize={52 * (1 + 0.18 * on)} fill={on > 0.3 ? (n === 'Panas' ? MERAH : '#B5651D') : C.ink} opacity={on > 0.3 ? 1 : 0.55}>{n as string}</text>{n === 'Panas' && panas > 0 ? <path d={`M44 ${(y1 + y2) / 2}H${44 + 176 * Math.min(1, panas)}`} stroke={MERAH} strokeWidth={10} strokeLinecap="round" /> : null}</g>; })}
            <path d={`M-34 ${-H * 1.35 - 20}A34 34 0 0 1 34 ${-H * 1.35 - 20}V20A62 62 0 1 1 -34 20Z`} fill="#fff" stroke={C.ink} strokeWidth={8} /><circle cy={72} r={44} fill="#EFA25F" /><path d={`M0 72V${-20 - H * 1.35 * suhu}`} stroke="#EFA25F" strokeWidth={30} strokeLinecap="round" />
          </g>
        </g> : null}
        <Cop x={420} y={860} at={CUE.panas} out={CUE.airOut} text="BUKAN PANAS" color={MERAH} size={66} rot={-9} />
      </Svg>
    </>
  );
};

/* ───────────── 4. Tempat terang, jauh dari matahari terus ───────────── */
export const Terang: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.terang) || frame > f(CUE.terangOut + 0.4)) return null;
  const inn = sp(frame, CUE.terang + 0.05, 14, 100), q = ramp(frame, CUE.terangOut, CUE.terangOut + 0.3), j = ramp(frame, CUE.jauh, CUE.jauh + 0.8), mekar = ramp(frame, CUE.mekar, 22.5, lin), glow = ramp(frame, CUE.cahaya - 0.3, CUE.cahaya + 0.3), x = sp(frame, CUE.matahari, 11, 170);
  return (
    <>
      <Header tag="STEP 3" title="Tempat terang" at={17.6} out={CUE.terangOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 220})`} opacity={Math.min(1, inn * 1.6)}>
          {/* Meja */}
          <rect x={60} y={LANTAI - 6} width={960} height={30} rx={15} fill={C.kraft} stroke={C.kraftDeep} strokeWidth={5} />
          {/* Tingkap */}
          <g transform="translate(812 676)"><rect x={-186} y={-216} width={372} height={432} rx={24} fill={C.kraftDeep} /><rect x={-164} y={-194} width={328} height={388} rx={12} fill="#CDE6EE" /><clipPath id="tk"><rect x={-164} y={-194} width={328} height={388} rx={12} /></clipPath>
            <g clipPath="url(#tk)"><circle cx={46} cy={-70} r={120 + 6 * Math.sin(t * 3)} fill="#FCE9A9" opacity={0.6} /><circle cx={46} cy={-70} r={74} fill="#F6C445" />{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(46 -70) rotate(${i * 30 + t * 14})`} d="M0 -88V-112" stroke="#F6C445" strokeWidth={11} strokeLinecap="round" />)}<path d="M-164 130Q-60 70 40 120T164 100V200H-164Z" fill={C.sage} opacity={0.75} /></g>
            <path d="M0 -194V194M-164 0H164" stroke={C.kraftDeep} strokeWidth={16} /></g>
          {/* Pancaran terus ke atas meja */}
          <path d={`M660 520L960 520L1010 ${LANTAI - 6}H620Z`} fill="#F9D463" opacity={0.36 + 0.05 * Math.sin(t * 3)} />
          <g opacity={glow * 0.6}><circle cx={300} cy={820} r={330} fill="#FFF3C9" opacity={0.75} /></g>
          <g transform={`translate(${lerp(770, 312, j)} ${LANTAI - 6}) rotate(${Math.sin(j * Math.PI) * -5})`}><VasRos uid="t" bunga={[{r: Math.sin(t * 1.5) * 1.4, len: 555, buka: lerp(0.12, 1, mekar), s: 1.4, daun: [0.7, 0.8]}]} /></g>
          {x > 0 ? <g transform={`translate(816 1190) scale(${x})`}><circle r={84} fill={C.paper} /><circle r={74} fill={MERAH} /><path d="M-30 -30L30 30M30 -30L-30 30" stroke="#fff" strokeWidth={19} strokeLinecap="round" /></g> : null}
          <Tag x={800} y={1066} p={x} text="Matahari terus" size={44} bg={MERAH} rot={-3} />
          <Tag x={812} y={908} p={sp(frame, CUE.cahaya, 9, 160) * (1 - ramp(frame, CUE.matahari - 0.35, CUE.matahari - 0.1))} text="Terang" serif size={62} bg={HIJAU} rot={-5} />
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: kuncup atau kembang ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const vs = sp(frame, 23.5, 10, 170);
  return (
    <>
      <Svg>
        <Sparkles />
        {[0, 1].map((i) => {
          const p = sp(frame, CUE.siap + 0.05 + i * 0.12, 13, 110), hit = i ? CUE.kembang : CUE.kuncup2, h = Math.max(0, t - hit), hop = h > 0 && h < 0.6 ? Math.sin((h / 0.6) * Math.PI) : 0, on = t > hit && (i === 1 || t < CUE.kembang);
          return <g key={i} transform={`translate(${i ? 786 : 294} 830) scale(${(0.75 + 0.25 * p) * (1 + hop * 0.05)}) rotate(${(1 - p) * (i ? 6 : -6)})`} opacity={Math.min(1, p * 1.7)}>
            <rect x={-222} y={-372} width={456} height={780} rx={40} fill={C.ink} opacity={0.13} /><rect x={-228} y={-382} width={456} height={780} rx={40} fill={i ? C.blushSoft : C.sageSoft} stroke={on ? C.roseDeep : C.paper} strokeWidth={12} />
            <g transform={`translate(0 280) scale(.76)`}><VasRos uid={`s${i}`} bunga={[{r: Math.sin(t * 1.8 + i) * 2, len: i ? 540 : 550, buka: i ? 0.96 + 0.04 * Math.sin(t * 2.4) : 0.04, s: i ? 1.42 : 1.4, daun: [0.72, 0.82]}]} /></g>
            {i ? null : <Zzz x={70} y={-160} />}
            <Tag x={0} y={342} p={p} text={i ? 'Kembang' : 'Kuncup'} serif size={60} bg={i ? C.roseDeep : C.sageDeep} />
          </g>;
        })}
        {vs > 0 ? <g transform={`translate(540 850) scale(${vs})`}><circle r={66} fill={C.paper} /><circle r={56} fill={C.ink} /><text y={17} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={48} fill="#fff">VS</text></g> : null}
      </Svg>
      <div style={{position: 'absolute', top: 216, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Kuncup atau kembang?" at={23.2} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 88, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
