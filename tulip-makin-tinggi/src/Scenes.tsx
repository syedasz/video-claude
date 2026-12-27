import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Pembaris, Setangkai, Tingkap, TulipDefs, VasTulip, Warna, WARNA} from './Tulip';
import {Scissors} from './Vase';

const lin = (u: number) => u, LANTAI = 1326, H0 = 320;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};

/* ───────────── 1. Hook: tulip memanjang ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5)) return <TulipDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), g = ramp(frame, CUE.naik, CUE.naik + 2.3), h = lerp(225, 365, g);
  return (
    <>
      <TulipDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(470 ${LANTAI})`}><VasTulip uid="h" H={H0} h={h} /></g>
        <g transform={`translate(936 ${LANTAI})`}><Pembaris tinggi={900} tanda={H0 + h * 1.12 + 124} /></g>
        <Tag x={752} y={1130} p={sp(frame, 3.05, 9, 160)} text="Eh?" serif size={66} bg={C.roseDeep} rot={-8} />
      </Svg>
      <div style={{position: 'absolute', top: 180, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="TULIP MAKIN" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 108, color: C.ink}} />
        <div style={{...big, fontSize: 158, color: C.roseDeep, marginTop: 2, height: 160}}>
          {'TINGGI?'.split('').map((ch, i) => { const o = ramp(frame, out + i * 0.02, out + 0.22 + i * 0.02), k = ramp(frame, CUE.naik + i * 0.12, CUE.naik + 1.5 + i * 0.12); return <span key={i} style={{display: 'inline-block', opacity: 1 - o, transform: `translateY(${-o * 50}px) scaleY(${lerp(0.72, 1.02, k)})`, transformOrigin: '50% 0%'}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Terus memanjang, kemudian condong ───────────── */
export const Panjang: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.panjang) || frame > f(CUE.condongOut + 0.4)) return null;
  const inn = sp(frame, CUE.panjang + 0.05, 14, 100), out = ramp(frame, CUE.condongOut, CUE.condongOut + 0.3), days = CUE.hari.map((s) => sp(frame, s, 14, 90)), h = 165 + 58 * days.reduce((a, b) => a + b, 0);
  const win = sp(frame, CUE.tingkap, 12, 110), lean = soft(frame, CUE.condong), away = ramp(frame, CUE.panjangOut, CUE.panjangOut + 0.4);
  return (
    <>
      <Header tag="BUKAN SILAP" title="Terus memanjang" at={4.95} out={CUE.panjangOut} color={C.sageDeep} />
      <Header tag="SATU LAGI" title="Ikut cahaya" at={8.5} out={CUE.condongOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform="translate(884 700)"><Tingkap p={win} glow={ramp(frame, CUE.tingkap + 0.3, CUE.tingkap + 0.9)} /></g>
        <g transform={`translate(${lerp(545, 385, soft(frame, CUE.panjangOut + 0.1))} ${LANTAI + (1 - inn) * 240})`} opacity={Math.min(1, inn * 1.6)}><VasTulip uid="p" H={H0} h={h} lean={lean * 0.95} /></g>
        <g opacity={(1 - away) * Math.min(1, inn)} transform={`translate(${940 + away * 200} ${LANTAI})`}><Pembaris tinggi={885} tanda={H0 + h * 1.12 + 124} /></g>
        {CUE.hari.map((s, i) => <Tag key={s} x={132 + (i % 2) * 8} y={1110 - i * 130} p={sp(frame, s, 10, 160) * (1 - away)} text={`Hari ${i + 1}`} size={44} bg={[C.kraftDeep, C.rose, C.roseDeep][i]} rot={i % 2 ? 3 : -3} />)}
      </Svg>
    </>
  );
};

/* ───────────── 3. Potong semula, kemudian pusing vas ───────────── */
const TIGA: {c: Warna; x: number; r: number; h: number}[] = [{c: 'kuning', x: -128, r: -9, h: 600}, {c: 'merah', x: 128, r: 9, h: 610}, {c: 'pink', x: 0, r: 0, h: 660}];
const POTONG = 1206;
export const Jaga: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.jaga) || frame > f(CUE.jagaOut + 0.4)) return null;
  const inn = sp(frame, CUE.jaga + 0.05, 14, 100), o1 = ramp(frame, CUE.potongOut, CUE.potongOut + 0.3), out = ramp(frame, CUE.jagaOut, CUE.jagaOut + 0.3);
  const cut = Math.max(0, t - CUE.snip - 0.08), sIn = soft(frame, CUE.gunting), away = ramp(frame, CUE.snip + 0.5, CUE.snip + 1), snip = sp(frame, CUE.snip, 16, 200), garis = ramp(frame, 11.6, 12.0) * (1 - ramp(frame, CUE.snip + 0.05, CUE.snip + 0.2));
  const v = sp(frame, CUE.vas, 14, 110), rot = ramp(frame, CUE.pusing, CUE.pusing + 1.0) * Math.PI, up = soft(frame, CUE.tegak);
  const bunga = <g>{TIGA.map((b) => <g key={b.c} transform={`translate(${540 + b.x} ${LANTAI}) rotate(${b.r + Math.sin(t * 1.5 + b.x) * 0.5})`}><Setangkai c={b.c} h={b.h} s={0.98} w={24} /></g>)}</g>;
  return (
    <>
      <Header tag="STEP 1" title="Potong semula" at={11.1} out={CUE.potongOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Pusing vas" at={14.45} out={CUE.jagaOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {o1 < 1 ? <g opacity={(1 - o1) * Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 260})`}>
          <clipPath id="atas"><path d={`M0 0H1080V${POTONG - 20}L0 ${POTONG + 20}Z`} /></clipPath><clipPath id="bawah"><path d={`M0 ${POTONG + 20}L1080 ${POTONG - 20}V1920H0Z`} /></clipPath>
          <g transform={`translate(0 ${26 * sp(frame, CUE.snip + 0.25, 12, 130)})`}><g clipPath={cut > 0 ? 'url(#atas)' : undefined}>{bunga}</g></g>
          {cut > 0 && cut < 0.8 ? <g opacity={1 - ramp(frame, CUE.snip + 0.45, CUE.snip + 0.8)} transform={`translate(${cut * 40} ${cut * cut * 620}) rotate(${cut * 14} 540 1260)`}><g clipPath="url(#bawah)">{bunga}</g></g> : null}
          {garis > 0 ? <path d={`M290 ${POTONG + 9}L${lerp(290, 800, Math.min(1, garis))} ${lerp(POTONG + 9, POTONG - 10, Math.min(1, garis))}`} stroke={C.ink} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" opacity={garis} /> : null}
          {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1400, 800, sIn) - 90 * Math.min(1, snip) + away * 600} ${POTONG - 10}) rotate(-2) scale(1.12)`}><Scissors open={snip > 0 ? 15 - 15 * Math.min(1, snip) + 10 * away : 15 + Math.sin(t * 9) * 2} /></g> : null}
        </g> : null}
        {v > 0 ? <g>
          <g transform="translate(884 700)"><Tingkap p={v} glow={v} /></g>
          <g transform={`translate(${486} ${LANTAI - 24 + (1 - v) * 240})`} opacity={Math.min(1, v * 1.6)}>
            <VasTulip uid="j" H={H0} h={290} rot={rot} lean={lerp(0.8, 0, up)} />
            {/* Anak panah pusingan keliling vas */}
            {(() => { const p = ramp(frame, CUE.pusing - 0.1, CUE.pusing + 0.6), o = 1 - ramp(frame, 17.2, 17.5); return p > 0 ? <g opacity={o} fill="none" stroke={C.roseDeep} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round"><path d="M-176 -96C-190 -30 190 -30 186 -104" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - p} />{p > 0.9 ? <path d="M150 -84L188 -110L214 -72" /> : null}</g> : null; })()}
          </g>
          <Tag x={838} y={1120} p={sp(frame, CUE.setiap, 9, 160)} text="Setiap hari" size={48} bg={C.sageDeep} rot={-3} />
        </g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 4. Vas tinggi ───────────── */
export const VasTinggi: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.lembik) || frame > f(CUE.vasOut + 0.4)) return null;
  const inn = sp(frame, CUE.lembik + 0.05, 14, 100), out = ramp(frame, CUE.vasOut, CUE.vasOut + 0.3), k = sp(frame, CUE.tinggi, 15, 80), sk = sp(frame, CUE.sokong, 10, 150), flop = 0.95 * (1 - Math.min(1, k)) + 0.03 * Math.sin(t * 3) * (1 - Math.min(1, k)), H = lerp(H0 - 20, 560, k);
  return (
    <>
      <Header tag="STEP 3" title="Guna vas tinggi" at={18.5} out={CUE.vasOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(540 ${LANTAI + (1 - inn) * 240})`} opacity={Math.min(1, inn * 1.6)}><VasTulip uid="t" H={H} h={lerp(350, 205, k)} flop={Math.max(0, flop)} gather={Math.max(0, Math.min(1, k))} level={lerp(0.72, 0.5, k)} /></g>
        <Tag x={540} y={1180} p={sp(frame, 18.75, 10, 150) * (1 - ramp(frame, CUE.tinggi - 0.1, CUE.tinggi + 0.1))} text="Vas rendah, terkulai" size={42} />
        {/* Anak panah ke atas mengikut tinggi vas */}
        {k > 0.02 ? <g opacity={Math.min(1, k * 2) * (1 - Math.min(1, sk))} fill="none" stroke={C.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d={`M770 ${LANTAI - 10}V${LANTAI - H + 8}M742 ${LANTAI - H + 36}L770 ${LANTAI - H + 6}L798 ${LANTAI - H + 36}M742 ${LANTAI - 10}H798`} /></g> : null}
        {/* Dinding vas menyokong tangkai */}
        {sk > 0 ? [-1, 1].map((d) => <g key={d} opacity={Math.min(1, sk)} transform={`translate(${540 + d * (182 - Math.abs(Math.sin(t * 5)) * 16)} 870) scale(${-d * sk} ${sk})`}><path d="M-52 0H34M6 -28L38 0L6 28" fill="none" stroke={C.roseDeep} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
        <Tag x={250} y={1010} p={sk} text="Sokongan" serif size={62} bg={C.roseDeep} rot={-4} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: pilih warna ───────────── */
const EMPAT: {c: Warna; x: number; h: number; n: string}[] = [{c: 'pink', x: 168, h: 520, n: 'Pink'}, {c: 'kuning', x: 416, h: 590, n: 'Kuning'}, {c: 'merah', x: 664, h: 560, n: 'Merah'}, {c: 'ungu', x: 912, h: 510, n: 'Ungu'}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const loop = t > CUE.undi ? Math.floor((t - CUE.undi) / 0.42) % 4 : -1, lu = t > CUE.undi ? ((t - CUE.undi) / 0.42) % 1 : 0;
  return (
    <>
      <Svg>
        <Sparkles />
        {EMPAT.map((b, i) => {
          const p = sp(frame, CUE.siap + 0.05 + i * 0.09, 12, 110), hop = loop === i ? Math.sin(lu * Math.PI) : 0;
          return p > 0 ? <g key={b.c} transform={`translate(${b.x} ${1190 - hop * 26}) rotate(${Math.sin(t * 1.9 + i * 1.4) * 3.2}) scale(${p * (1 + hop * 0.05)})`}><Setangkai c={b.c} h={b.h * (0.5 + 0.5 * p)} s={1.12} w={21} /></g> : null;
        })}
        {EMPAT.map((b, i) => <Tag key={b.c} x={b.x} y={1186} p={sp(frame, 24.6 + i * 0.1, 10, 150) * (loop === i ? 1.08 : 1)} text={b.n} serif size={50} bg={WARNA[b.c][4]} />)}
      </Svg>
      <div style={{position: 'absolute', top: 212, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Cantik ikut cara dia!" at={24.2} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 92, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
