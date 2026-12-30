import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Eucalyptus, MumSpray} from './flowers';
import {Gelendong, RebenDefs} from './Reben';
import {Bunga, Ikat, KonBelakang, KonDepan, Pengisi, Siapkan} from './Setangkai';

const lin = (u: number) => u, HIJAU = '#3F8F5B', STAR = 'M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Cahaya: React.FC<{p: number; r: number}> = ({p, r}) => { const t = useCurrentFrame() / FPS; return p <= 0.01 ? null : <g>{Array.from({length: 8}, (_, i) => { const a = i * 0.785 + 0.3, d = r + (i % 2) * 40; return <path key={i} d={STAR} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) scale(${p * (0.62 + 0.3 * Math.sin(t * 5 + i * 1.8))})`} fill={i % 2 ? C.paper : '#F2C14E'} stroke={C.rose} strokeWidth={4} />; })}</g>; };

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(4.8)) return <RebenDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.3), sat = sp(frame, CUE.satu, 8, 130), hop = Math.sin(ramp(frame, CUE.satu, CUE.satu + 0.55, lin) * Math.PI), ist = sp(frame, CUE.istimewa, 9, 150), bob = Math.sin(t * 2.2) * 8;
  return (
    <>
      <RebenDefs />
      <Svg style={{opacity: 1 - q}}>
        {/* Dompet kecil: bajet */}
        <g transform={`translate(214 1190) rotate(${Math.sin(t * 5) * 3 * Math.exp(-t)})`}>
          {[[-46, -128, 0], [44, -112, 0.6]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 3 + d * 5) * 9})`}><circle r={36} fill="#F2C14E" stroke="#B98A22" strokeWidth={6} /><path d="M0 -15V15" stroke="#B98A22" strokeWidth={7} strokeLinecap="round" /></g>)}
          <path d="M-126 -34C-150 70 -110 128 0 128S150 70 126 -34Z" fill={C.rose} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M-132 -34Q0 -84 132 -34L126 0Q0 -44 -126 0Z" fill={C.kraft} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><circle cx={-13} cy={-62} r={15} fill={C.kraftDeep} stroke={C.ink} strokeWidth={5} /><circle cx={13} cy={-62} r={15} fill={C.kraft} stroke={C.ink} strokeWidth={5} /><path d="M-86 40Q-70 90 -30 100" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" />
        </g>
        <g transform={`translate(590 ${714 + bob - hop * 46}) rotate(${Math.sin(t * 1.7) * 3})`}><Cahaya p={ist} r={232} /><Bunga len={590} r={190 * (1 + 0.1 * Math.min(1, ist))} mood={t > CUE.satu ? 1 : 0.2} /></g>
        {sat > 0 ? <g transform={`translate(890 ${1000}) scale(${sat}) rotate(6)`}><circle r={104} fill={C.paper} /><circle r={92} fill={C.sageDeep} /><text y={44} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={134} fill="#fff">1</text></g> : null}
        <Tag x={800} y={1226} p={ist} text="Istimewa!" serif size={70} bg={C.roseDeep} rot={-5} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 10, right: 10, textAlign: 'center', opacity: 1 - ramp(frame, out, out + 0.25)}}>
        <div style={{...big, fontSize: 118, color: C.ink}}>SATU TANGKAI</div><div style={{...big, fontSize: 150, color: C.roseDeep, marginTop: 2}}>JE?</div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan ───────────── */
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.bahan) || frame > f(CUE.bahanOut + 0.4)) return null;
  const q = ramp(frame, CUE.bahanOut, CUE.bahanOut + 0.3), N = ['1 bunga', 'Filler', 'Kertas', 'Reben'], L = [C.blushSoft, C.sageSoft, C.kraftSoft, C.blushSoft];
  const isi = [
    <g key="a" transform="translate(0 -46) scale(.62)"><Bunga len={270} r={150} daun={false} /></g>,
    <g key="b"><g transform="translate(-30 128) rotate(-16) scale(.92)"><Eucalyptus len={270} /></g><g transform="translate(46 -18) rotate(10) scale(1.02)"><MumSpray /></g></g>,
    <g key="c" transform="rotate(-8)" strokeLinejoin="round"><path d="M-112 -106H96V88Q30 116 -40 92T-112 96Z" fill={C.kraft} stroke={C.kraftDeep} strokeWidth={6} /><path d="M96 -106Q132 -100 128 -70T96 -44Z" fill="#B89C78" stroke={C.kraftDeep} strokeWidth={6} /><path d="M-84 -66H60M-84 -26H60M-84 14H60" stroke={C.kraftDeep} strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" /></g>,
    <g key="d" transform="translate(-14 -14) scale(1.25)"><Gelendong p={t * 0.8} /></g>,
  ];
  return (
    <>
      <Header tag="SEDIAKAN" title="4 bahan je" at={4.5} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        {N.map((n, i) => {
          const c = sp(frame, CUE.bahan + 0.08 + i * 0.07, 14, 120), p = sp(frame, CUE.barang[i], 10, 150);
          return <g key={n} transform={`translate(${i % 2 ? 765 : 315} ${i > 1 ? 1120 : 678}) translate(0 ${(1 - c) * 220})`} opacity={Math.min(1, c * 1.6)}>
            <rect x={-202} y={-196} width={416} height={416} rx={44} fill={C.ink} opacity={0.1} /><rect x={-208} y={-206} width={416} height={416} rx={44} fill={C.paper} stroke={p > 0.1 ? C.rose : C.kraft} strokeWidth={6} strokeDasharray={p > 0.1 ? undefined : '18 14'} />
            <circle cy={-46} r={136} fill={L[i]} /><g transform={`translate(0 -46) scale(${p})`}>{isi[i]}</g>
            <text y={176} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={66} letterSpacing={-2} fill={C.ink} opacity={Math.min(1, p)}>{n}</text>
            <g transform={`translate(172 -170) scale(${p})`}><circle r={36} fill={HIJAU} stroke={C.paper} strokeWidth={6} /><path d="M-15 1L-4 13L17 -11" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
          </g>;
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Pilih yang segar, kemudian tambah filler ───────────── */
const X = 540, Y = 740;
export const Pilih: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.pilih) || frame > f(CUE.pilihOut + 0.4)) return null;
  const inn = sp(frame, CUE.pilih + 0.05, 14, 100), out = ramp(frame, CUE.pilihOut, CUE.pilihOut + 0.3), ok = sp(frame, CUE.segar, 9, 160), pergi = ramp(frame, CUE.tinggal, CUE.tinggal + 0.45), d = sp(frame, CUE.daun, 13, 100), m = sp(frame, CUE.filler, 13, 100), penuh = sp(frame, CUE.penuh, 9, 150), T = ramp(frame, CUE.tinggal, CUE.tinggal + 0.5);
  return (
    <>
      <Header tag="STEP 1" title="Pilih paling segar" at={9.55} out={11.8} color={C.roseDeep} />
      <Header tag="STEP 2" title="Tambah filler" at={12.0} out={CUE.pilihOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(0 ${(1 - inn) * 240})`} opacity={Math.min(1, inn * 1.6)}>
          {[-1, 1].map((s) => pergi < 1 ? <g key={s} opacity={(1 - pergi) * (1 - 0.35 * Math.min(1, ok))} transform={`translate(${X + s * (330 + pergi * 240)} ${880 + pergi * 60}) rotate(${s * pergi * 20 + Math.sin(t * 2 + s) * 1.5})`}><Bunga len={440} r={126} mood={-1} layu={s < 0 ? 1 : 0.75} bend={s * 34} /></g> : null)}
          <g transform={`translate(${X} ${lerp(800, Y, T)})`}>
            <Pengisi d={d} m={m} />
            <g transform={`rotate(${Math.sin(t * 1.8) * 1.6})`}><Bunga len={lerp(520, 560, T)} r={lerp(150, 172, T) * (1 + 0.06 * Math.sin(Math.min(1, ok) * Math.PI))} mood={1} daun={T < 0.5} /></g>
            <Cahaya p={penuh} r={330} />
          </g>
          {ok > 0 && T < 1 ? <g transform={`translate(${X + 120} 672) scale(${ok * (1 - T)})`}><circle r={62} fill={C.paper} /><circle r={52} fill={HIJAU} /><path d="M-22 2L-6 19L25 -16" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          <Tag x={X} y={1240} p={ok * (1 - T)} text="Paling segar" serif size={58} bg={HIJAU} rot={-3} />
          <Tag x={210} y={1100} p={d} text="Daun" serif size={56} bg={C.sageDeep} rot={-6} /><Tag x={860} y={1100} p={m} text="Filler" serif size={56} bg={C.roseDeep} rot={6} />
          <Tag x={X} y={1258} p={penuh} text="Nampak penuh!" serif size={62} bg={HIJAU} rot={-2} />
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 4. Balut kon dan ikat ───────────── */
export const Balut: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.balut) || frame > f(CUE.balutOut + 0.4)) return null;
  const inn = sp(frame, CUE.balut + 0.05, 14, 100), q = ramp(frame, CUE.balutOut, CUE.balutOut + 0.3), k = sp(frame, CUE.kertas, 14, 100), p = ramp(frame, CUE.kon + 0.1, 19.0), garis = ramp(frame, CUE.kon - 0.35, CUE.kon + 0.25), hilang = ramp(frame, 18.9, 19.15), kel = sp(frame, CUE.keluar, 10, 150), lil = ramp(frame, CUE.ikat, CUE.reben), s = sp(frame, CUE.reben, 9, 150);
  return (
    <>
      <Header tag="STEP 3" title="Balut & ikat" at={16.3} out={CUE.balutOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X} ${778 + (1 - inn) * 240}) rotate(${Math.sin(t * 1.6) * 1.2})`} opacity={Math.min(1, inn * 1.6)}>
          {k > 0.01 ? <g transform={`translate(0 ${(1 - k) * 300})`} opacity={Math.min(1, k * 2)}><KonBelakang p={p} /></g> : null}
          <Pengisi d={1} m={1} /><g transform={`scale(${1 + 0.07 * Math.sin(Math.min(1, kel) * Math.PI)})`}><Bunga len={590} mood={1} daun={false} /></g>
          <KonDepan p={p} /><Ikat p={lil} s={s} />
          {garis > 0 && hilang < 1 ? <path d="M-300 -40L-34 520H34L304 -52" fill="none" stroke={C.ink} strokeWidth={8} strokeDasharray="20 16" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, garis * 3) * (1 - hilang)} /> : null}
        </g>
        <Tag x={862} y={1060} p={sp(frame, CUE.kon + 0.15, 10, 150)} text="Kon" serif size={64} bg={C.kraftDeep} rot={6} />
        {kel > 0 ? <g opacity={Math.min(1, kel)} fill="none" stroke={C.roseDeep} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M250 1010Q206 862 350 816M310 804L354 814L334 854" /></g> : null}
        <Tag x={226} y={1064} p={kel} text="Kepala keluar" size={40} bg={C.roseDeep} rot={-4} />
        <Tag x={846} y={1240} p={s} text="Kemas!" serif size={62} bg={HIJAU} rot={-5} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.05, 11, 100), S = 0.86;
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(${X} ${660 + (1 - p) * 200 + Math.sin(t * 2.2) * 7}) scale(${S * (0.7 + 0.3 * p) * (0.955 + 0.045 * Math.cos(t * 2.4))} ${S * (0.7 + 0.3 * p)}) rotate(${Math.sin(t * 1.5) * 4})`} opacity={Math.min(1, p * 1.7)}><Siapkan /></g>
        {Array.from({length: 5}, (_, i) => { const u = ((t - CUE.burst) * 0.32 + i / 5) % 1; return t > CUE.burst ? <path key={i} transform={`translate(${X + (i % 2 ? 1 : -1) * (250 + i * 26) + Math.sin(u * 7 + i) * 18} ${1130 - u * 560}) scale(${0.7 + (i % 3) * 0.22})`} d="M0 26C-54 -10 -34 -48 0 -20C34 -48 54 -10 0 26Z" fill={i % 2 ? C.rose : C.roseDeep} opacity={Math.sin(u * Math.PI) * 0.9} /> : null; })}
        {[['Mak?', 176, 640, -7], ['Isteri?', 906, 590, 6], ['Kawan?', 176, 930, 5]].map(([n, x, y, r], i) => <Tag key={n as string} x={x as number} y={(y as number) + Math.sin(t * 2 + i) * 6} p={sp(frame, CUE.siapa[i], 9, 150)} text={n as string} serif size={58} bg={[C.roseDeep, C.sageDeep, C.kraftDeep][i]} rot={r as number} />)}
      </Svg>
      <div style={{position: 'absolute', top: 216, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Ringkas tapi bermakna!" at={22.65} out={40} gap={0.07} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 86, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
