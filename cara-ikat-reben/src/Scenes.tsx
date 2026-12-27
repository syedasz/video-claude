import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {campur, garisPotong, Gelendong, Jalur, Keratan, LURUS, RebenDefs, SILANG, Simpul, SimpulProps, TELINGA, TEPI} from './Reben';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Scissors} from './Vase';

const lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const BALUT = {...WRAPPED, wind: 0, bow: 0};
/** Boke berbalut dengan simpulan satin pada titik ikatan */
const Boke: React.FC<{uid: string; bow?: SimpulProps; bs?: number}> = ({uid, bow, bs = 0.8}) => (
  <g><Bouquet uid={uid} wrap={BALUT} hero={1} middle={() => 1} small={() => 1} leaf={() => 1} />{bow ? <g transform={`translate(0 6) scale(${bs})`}><Simpul {...bow} /></g> : null}</g>
);
const Titik: React.FC<{p: number; x: number; y: number}> = ({p, x, y}) => {
  const t = useCurrentFrame() / FPS, u = (t * 1.3) % 1;
  return p <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={22 + u * 46} fill="none" stroke={C.paper} strokeWidth={7} opacity={1 - u} /><circle r={23} fill={C.paper} stroke={C.ink} strokeWidth={7} /><circle r={8} fill={C.ink} /></g>;
};
const Betul: React.FC<{p: number; x: number; y: number}> = ({p, x, y}) => p <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={50} fill={C.sageDeep} stroke={C.paper} strokeWidth={7} /><path d="M-21 2L-6 18L22 -16" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;

/* ───────────── 1. Hook: reben senget, kemudian jadi lurus ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.2)) return <RebenDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.35), fix = sp(frame, CUE.titik, 9, 110);
  const sag = 1 - fix, sway = Math.sin(t * 3.1) * 4 * sag;
  return (
    <>
      <RebenDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(540 1090) scale(.98) rotate(${Math.sin(t * 1.5)})`}>
          <Boke uid="h" bs={1.05} bow={{l: lerp(0.62, 1, fix), r: lerp(1.12, 1, fix), tilt: 25 * sag + sway, ekorL: lerp(0.5, 0.72, fix), ekorR: lerp(0.84, 0.72, fix)}} />
        </g>
        <Titik p={sp(frame, CUE.titik, 9, 160)} x={540} y={1096} />
        <Tag x={540} y={930} p={sp(frame, CUE.titik + 0.1, 10, 160)} text="Titik tengah" size={48} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="REBEN ASYIK" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 112, color: C.ink}} />
        <div style={{...big, fontSize: 178, color: C.roseDeep, marginTop: 4, transform: `rotate(${-7 * sag + sway * 0.4}deg)`, opacity: 1 - ramp(frame, out + 0.05, out + 0.3)}}>
          {'SENGET?'.split('').map((ch, i) => <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - sp(frame, -0.6 + i * 0.04, 11, 170)) * 90}px) rotate(${sag * [6, -5, 7, -6, 8, -4, 10][i]}deg)`}}>{ch}</span>)}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan ───────────── */
const TOOLS = [
  {name: 'Reben', role: 'satin senang dibentuk', art: (p: number) => <g transform="translate(-10 -4)"><Gelendong p={p} /></g>},
  {name: 'Gunting', role: 'yang tajam', art: (p: number) => <g transform="translate(14 -8) scale(.5) rotate(-24)"><Scissors open={4 + 9 * Math.abs(Math.sin(p * 7))} /></g>},
  {name: 'Boke', role: 'dah siap dibalut', art: () => <g transform="translate(0 56) scale(.23)"><Boke uid="t" /></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.bahan) || frame > f(CUE.bahanOut + 0.55)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 3 ni" at={5.1} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {TOOLS.map((c, i) => {
          const y = 450 + i * 295, slot = sp(frame, CUE.bahan + 0.08 + i * 0.08, 15, 130), p = sp(frame, CUE.isian[i], 10, 150), pc = Math.min(1, p), q = ramp(frame, CUE.bahanOut + i * 0.05, CUE.bahanOut + 0.35 + i * 0.05);
          if (q >= 1 || slot <= 0) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(540 ${y + 135 + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.04 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.2 : -1.2)}) translate(-460 -135)`}>
              <rect y={12} width={920} height={270} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect width={920} height={270} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={9} y={9} width={902} height={252} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text x={460} y={170} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={110} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? <>
                <g transform={`translate(180 135) scale(${p}) rotate(${(1 - p) * -40})`}><circle r={112} fill={i === 1 ? C.blushSoft : C.sageSoft} />{c.art(Math.max(0, frame / FPS - CUE.isian[i]))}</g>
                <g opacity={Math.min(1, p * 1.5)} transform={`translate(${350 + (1 - p) * 50} 0)`}>
                  <text y={132} fontFamily={BODY} fontWeight={800} fontSize={72} fill={C.ink} letterSpacing={-2}>{c.name}</text>
                  <text y={186} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={42} fill={C.roseDeep}>{c.role}</text>
                </g>
              </> : null}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Titik tengah, dua gelung, silang dan ikat ───────────── */
const CX = 540, CY = 880;
export const Gelung: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.gelung) || frame > f(CUE.gelungOut + 0.4)) return null;
  const inn = sp(frame, CUE.gelung + 0.05, 15, 100), out = ramp(frame, CUE.gelungOut, CUE.gelungOut + 0.3);
  const fold = ramp(frame, CUE.lipat, CUE.lipat + 0.8) - ramp(frame, CUE.buka, CUE.buka + 0.45), th = Math.cos(Math.PI * fold);
  const ear = soft(frame, CUE.telinga), cross = sp(frame, CUE.silang, 16, 100), tie = sp(frame, CUE.ikat, 11, 130), strip = t < CUE.telinga;
  const pts = campur(campur(LURUS, TELINGA, ear), SILANG, cross), mark = sp(frame, CUE.tanda, 9, 160), eq = sp(frame, CUE.sama, 10, 150) * (1 - ramp(frame, CUE.silang - 0.25, CUE.silang));
  const S = 1.2;
  return (
    <>
      <Header tag="STEP 1" title="Cari titik tengah" at={10.45} out={CUE.titikOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Dua gelung sama" at={13.3} out={CUE.gelungOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {strip ? (
          <g transform={`translate(${CX} ${CY}) scale(${0.6 + 0.4 * inn}) rotate(${(1 - inn) * -12})`} opacity={Math.min(1, inn * 1.6)}>
            <g transform="scale(1.06)">
              {/* Separuh kiri, kemudian separuh kanan dilipat ke atasnya */}
              <rect x={-420} y={-24} width={420} height={66} fill={C.ink} opacity={0.12} />
              <rect x={-420} y={-33} width={420} height={66} fill="url(#satinB)" stroke={TEPI} strokeWidth={4} /><path d="M-420 -14H0" stroke="#F0B3C2" strokeWidth={7} opacity={0.8} />
              <g transform={`translate(0 ${-Math.sin(Math.PI * fold) * 20 - (th < 0 ? 12 * -th : 0)}) scale(${th} ${1 + 0.35 * Math.sin(Math.PI * fold)}) skewY(${-Math.sin(Math.PI * fold) * 16})`}>
                <rect y={-33} width={420} height={66} fill={th < 0 ? '#A94A68' : 'url(#satinB)'} stroke={TEPI} strokeWidth={4} /><path d="M0 -14H420" stroke="#F0B3C2" strokeWidth={7} opacity={th < 0 ? 0.35 : 0.8} />
              </g>
            </g>
            {/* Hujung bertemu hujung */}
            <Tag x={-330} y={-108} p={sp(frame, CUE.lipat + 0.65, 11, 160) * (1 - ramp(frame, CUE.buka - 0.1, CUE.buka + 0.1))} text="Hujung bertemu" size={38} bg={C.paper} fg={C.ink} />
          </g>
        ) : tie < 0.5 ? (
          <g transform={`translate(${CX} ${CY}) scale(${lerp(1.06, S, ear) * (1 - 0.1 * tie)})`}><Jalur p={pts} w={66} /></g>
        ) : null}
        {eq > 0 ? <g opacity={Math.min(1, eq)}>
          {[-1, 1].map((d) => <circle key={d} cx={CX + d * 222} cy={CY - 128} r={196 * (0.8 + 0.2 * eq)} fill="none" stroke={C.ink} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" transform={`rotate(${t * 12 * d} ${CX + d * 222} ${CY - 128})`} />)}
          <Tag x={CX} y={CY - 372} p={eq} text="Sama besar" size={50} bg={C.sageDeep} />
        </g> : null}
        {tie >= 0.5 ? <g transform={`translate(${CX} ${CY - 70}) scale(${1.3 * (0.75 + 0.25 * tie)})`}><Simpul l={0.8} r={0.95} tilt={7} ekorL={1.12} ekorR={1.12} /></g> : null}
        {tie > 0 && tie < 0.999 ? Array.from({length: 12}, (_, i) => { const u = ramp(frame, CUE.ikat, CUE.ikat + 0.5, (x) => 1 - (1 - x) ** 3), a = (i / 12) * 6.2832; return u < 1 ? <path key={i} d={`M${CX + Math.cos(a) * lerp(60, 330, u)} ${CY - 70 + Math.sin(a) * lerp(60, 330, u)}L${CX + Math.cos(a) * lerp(110, 370, u)} ${CY - 70 + Math.sin(a) * lerp(110, 370, u)}`} stroke={i % 2 ? C.rose : C.kraft} strokeWidth={10} strokeLinecap="round" /> : null; }) : null}
        <Titik p={mark * (1 - ramp(frame, CUE.silang, CUE.silang + 0.2))} x={CX} y={CY + 110 * lerp(1, S, ear) * ear} />
        <Tag x={CX} y={CY + 130} p={sp(frame, CUE.tanda + 0.05, 10, 160) * (1 - ramp(frame, CUE.telinga - 0.05, CUE.telinga + 0.15))} text="Titik tengah" size={52} />
      </Svg>
    </>
  );
};

/* ───────────── 4. Tarik gelung, kemudian potong serong ───────────── */
const BS = 1.42, BY = 740;
export const Potong: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(17.85) || frame > f(CUE.potongOut + 0.4)) return null;
  const inn = sp(frame, 17.85, 14, 110), out = ramp(frame, CUE.potongOut, CUE.potongOut + 0.3), pull = CUE.tarikan.reduce((n, s) => n + sp(frame, s, 9, 130), 0) / 3;
  const arrow = ramp(frame, CUE.tarik - 0.2, CUE.tarik) * (1 - ramp(frame, CUE.kemas - 0.2, CUE.kemas)), beat = Math.max(...CUE.tarikan.map((s) => Math.sin(ramp(frame, s, s + 0.45, lin) * Math.PI)));
  const cut = CUE.snip.map((s) => frame >= f(s + 0.08)), sIn = soft(frame, CUE.garis - 0.1), mv = soft(frame, CUE.snip[0] + 0.3), away = ramp(frame, CUE.snip[1] + 0.25, CUE.snip[1] + 0.7);
  const mid = (d: number) => { const [a, b] = garisPotong(d); return [540 + ((a[0] + b[0]) / 2) * BS, BY + ((a[1] + b[1]) / 2) * BS]; };
  const L = mid(-1), R = mid(1), dekat = Math.min(...CUE.snip.map((s) => Math.abs(t - s))), open = dekat < 0.3 ? 16 * Math.min(1, dekat / 0.18) : 16;
  // Mata gunting menghala ke kiri secara lalai; dicerminkan untuk ekor kiri
  const sx = lerp(1500, lerp(L[0], R[0], mv), sIn) + away * 700, sy = lerp(1500, lerp(L[1], R[1], mv), sIn);
  return (
    <>
      <Header tag="STEP 3" title="Tarik gelung" at={18.15} out={CUE.tarikOut} color={C.roseDeep} />
      <Header tag="STEP 3" title="Potong serong" at={21.75} out={CUE.potongOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(540 ${BY}) scale(${BS * (0.85 + 0.15 * inn)})`} opacity={Math.min(1, inn * 1.8)}>
          <Simpul l={lerp(0.76, 1, pull) + beat * 0.03} r={lerp(0.92, 1, pull) + beat * 0.03} tilt={lerp(9, 0, pull)} potongL={cut[0]} potongR={cut[1]} />
          {([-1, 1] as const).map((d, i) => { const age = t - CUE.snip[i] - 0.08; return age > 0 && age < 0.9 ? <g key={d} transform={`translate(${d * age * 40} ${age * age * 700}) rotate(${d * age * 60} ${d * 170} 360)`} opacity={1 - ramp(frame, CUE.snip[i] + 0.55, CUE.snip[i] + 0.9)}><Keratan d={d} /></g> : null; })}
          {([-1, 1] as const).map((d, i) => { const [a, b] = garisPotong(d), p = ramp(frame, CUE.garis + i * 0.1, CUE.garis + 0.3 + i * 0.1); if (p <= 0 || cut[i]) return null; const ex = (b[0] - a[0]) * 0.35, ey = (b[1] - a[1]) * 0.35; return <path key={d} d={`M${a[0] - ex} ${a[1] - ey}L${lerp(a[0] - ex, b[0] + ex, p)} ${lerp(a[1] - ey, b[1] + ey, p)}`} stroke={C.ink} strokeWidth={6} strokeDasharray="10 9" strokeLinecap="round" />; })}
        </g>
        {/* Anak panah tarikan */}
        {arrow > 0 ? [-1, 1].map((d) => <g key={d} opacity={arrow} transform={`translate(${540 + d * (400 + beat * 34)} ${BY + 170}) scale(${d} 1)`}><path d="M-70 0H56M22 -34L58 0L22 34" fill="none" stroke={C.ink} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
        <Tag x={540} y={BY + 300} p={sp(frame, CUE.tarik + 0.2, 11, 150) * (1 - ramp(frame, CUE.tarikOut, CUE.tarikOut + 0.2))} text="Sikit demi sikit" serif size={58} bg={C.paper} fg={C.ink} />
        <Betul p={sp(frame, CUE.kemas, 9, 170) * (1 - ramp(frame, CUE.tarikOut + 0.1, CUE.tarikOut + 0.3))} x={890} y={530} />
        {sIn > 0 && away < 1 ? <g transform={`translate(${sx + 100} ${sy + 24}) rotate(${lerp(28, 16, mv)}) scale(.86)`}><Scissors open={open} /></g> : null}
        <Tag x={540} y={1292} p={sp(frame, CUE.serong, 10, 160)} text="Hujung serong, kemas" size={46} bg={C.sageDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.05, 13, 100), b = sp(frame, 24.8, 9, 130);
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(540 ${970 + (1 - p) * 120}) scale(${0.8 * (0.7 + 0.3 * p)}) rotate(${Math.sin(t * 1.6) * 2.2})`} opacity={Math.min(1, p * 1.7)}>
          <Boke uid="z" bs={0.9 * (0.4 + 0.6 * b)} bow={{potongL: true, potongR: true, l: 1 + Math.sin(t * 3) * 0.012, r: 1 + Math.sin(t * 3) * 0.012}} />
        </g>
        <Betul p={sp(frame, 25.05, 9, 170)} x={840} y={1090} />
      </Svg>
      <div style={{position: 'absolute', top: 212, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Kemas macam florist!" at={24.7} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
