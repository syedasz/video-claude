import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {Apung, Baris, Belon, Helai, Kad, Kek, Kuntum, lebar, TANGAN} from './Kad';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';

const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const penuh = {hero: 1, middle: () => 1, small: () => 1, leaf: () => 1};

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.2)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), kelip = 0.45 + 0.35 * Math.sin(t * 6), n = sp(frame, CUE.nama, 9, 160), a = sp(frame, CUE.ayat, 9, 160);
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(540 1090) scale(.92) rotate(${Math.sin(t * 1.5)})`}><Bouquet uid="h" wrap={{...WRAPPED, bow: 0}} {...penuh} /></g>
        <g transform={`translate(540 1130) rotate(${-3 + Math.sin(t * 1.2) * 0.8}) scale(.92)`}>
          <Kad aksen={C.rose} baris={[{text: 'Happy Birthday!', y: -72, size: 142, a: 0, b: 0, color: C.roseDeep}]}>
            {[[40, n], [150, a]].map(([y, p], i) => <path key={i} d={`M-290 ${y}H290`} stroke={C.kraftDeep} strokeWidth={6} strokeDasharray="22 16" strokeLinecap="round" opacity={kelip * (1 - Math.min(1, p))} />)}
          </Kad>
          <Tag x={0} y={22} p={n} text="+ Nama" size={56} bg={C.sageDeep} rot={2} /><Tag x={0} y={142} p={a} text="+ Satu ayat pendek" size={56} bg={C.ink} rot={-1} />
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="HAPPY BIRTHDAY" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 96, color: C.ink}} />
        <Rise text="JE?" at={-0.5} out={out + 0.05} gap={0.08} style={{...big, fontSize: 190, color: C.roseDeep, marginTop: -4}} />
      </div>
    </>
  );
};

/* ───────────── 2–4. Tiga contoh kad ───────────── */
type Contoh = {mula: number; out: number; no: number; title: string; color: string; aksen: string; baris: Baris[]; bunga: (p: (i: number) => number) => React.ReactNode; apung: 'hati' | 'konfeti'; warna: string[]};
const Babak: React.FC<Contoh> = ({mula, out, no, title, color, aksen, baris, bunga, apung, warna}) => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(mula - 0.3) || frame > f(out + 0.4)) return null;
  const inn = sp(frame, mula - 0.2, 14, 100), q = ramp(frame, out, out + 0.3), akhir = baris[baris.length - 1].b, hop = Math.sin(ramp(frame, akhir, akhir + 0.4, (u) => u) * Math.PI) * 0.025;
  return (
    <>
      <Header tag={`CONTOH ${no}`} title={title} at={mula + 0.1} out={out} color={color} />
      <Svg style={{opacity: 1 - q}}>
        <Apung at={akhir - 0.2} out={out} jenis={apung} colors={warna} />
        <g transform={`translate(0 ${(1 - inn) * 200})`} opacity={Math.min(1, inn * 1.8)}>{bunga((i) => sp(frame, mula + 0.15 + i * 0.07, 11, 130))}</g>
        <g transform={`translate(540 ${1010 + (1 - inn) * 420}) rotate(${(1 - inn) * -14 - 2 + Math.sin(t * 1.1) * 0.6}) scale(${1.06 + hop})`} opacity={Math.min(1, inn * 1.8)}><Kad aksen={aksen} baris={baris} pen penOut={out} /></g>
      </Svg>
    </>
  );
};
export const Kawan: React.FC = () => <Babak mula={4.95} out={11.0} no={1} title="Untuk kawan" color={C.sageDeep} aksen="#E0A24A" apung="konfeti" warna={['#F4C56B', C.rose, C.sage, C.blush]}
  baris={[{text: 'Happy Birthday, Aina!', y: -84, size: 104, a: 7.15, b: 8.4, color: C.roseDeep}, {text: 'Semoga tahun ni lebih', y: 38, size: 86, a: 8.59, b: 9.85}, {text: 'banyak senyum :)', y: 136, size: 86, a: 9.9, b: 10.55}]}
  bunga={(p) => <g>
    {[[150, '#F4C56B', 340], [250, C.rose, 410], [930, C.sage, 380], [835, C.blush, 300]].map(([x, c, l], i) => <g key={i} transform={`translate(${x} ${840 + (1 - p(i)) * 300})`}><Belon c={c as string} len={l as number * 0.64} i={i} /></g>)}
    {[[380, -30], [690, 32], [470, -10], [610, 12]].map(([x, r], i) => <Helai key={i} x={x} y={770} rot={r} s={1.5} p={p(i)} />)}
    <Kuntum kind="mum" x={392} y={690} r={62} p={p(3)} /><Kuntum kind="mum" x={690} y={684} r={66} p={p(4)} /><Kuntum kind="gerbera" x={540} y={646} r={128} p={p(2)} />
  </g>} />;
export const Mak: React.FC = () => <Babak mula={11.3} out={16.8} no={2} title="Untuk mak" color={C.roseDeep} aksen={C.rose} apung="hati" warna={[C.rose, C.blush, C.roseDeep]}
  baris={[{text: 'Happy Birthday, Mak.', y: -84, size: 108, a: 13.37, b: 14.4, color: C.roseDeep}, {text: 'Terima kasih sebab', y: 38, size: 90, a: 14.71, b: 15.75}, {text: 'selalu ada.', y: 138, size: 90, a: 15.8, b: 16.3}]}
  bunga={(p) => <g>
    {[[250, -42], [830, 44], [380, -18], [700, 20], [540, 0]].map(([x, r], i) => <Helai key={i} x={x} y={i === 4 ? 640 : 770} rot={r} s={1.7} p={p(i)} />)}
    <Kuntum kind="mum" x={236} y={712} r={56} p={p(4)} /><Kuntum kind="mum" x={846} y={708} r={58} p={p(5)} />
    <Kuntum kind="carnation" x={376} y={676} r={104} rot={-12} p={p(1)} /><Kuntum kind="carnation" x={708} y={672} r={106} rot={30} p={p(2)} /><Kuntum kind="carnation" x={542} y={616} r={124} p={p(3)} />
  </g>} />;
export const Pasangan: React.FC = () => <Babak mula={17.1} out={23.4} no={3} title="Untuk pasangan" color={C.sageDeep} aksen={C.roseDeep} apung="hati" warna={[C.roseDeep, C.rose, C.blush]}
  baris={[{text: 'Happy Birthday, sayang.', y: -84, size: 100, a: 19.47, b: 20.7, color: C.roseDeep}, {text: 'Tahun depan kita sambut', y: 38, size: 82, a: 21.0, b: 22.2}, {text: 'sama-sama lagi.', y: 136, size: 86, a: 22.25, b: 22.85}]}
  bunga={(p) => <g>
    {[[230, -48], [850, 48], [340, -26], [740, 26], [540, 0]].map(([x, r], i) => <Helai key={i} x={x} y={i === 4 ? 650 : 770} rot={r} s={1.7} p={p(i)} />)}
    <Kuntum kind="rose" x={262} y={724} r={72} rot={20} p={p(4)} /><Kuntum kind="rose" x={820} y={722} r={74} rot={-30} p={p(5)} />
    <Kuntum kind="rose" x={396} y={672} r={102} p={p(1)} /><Kuntum kind="rose" x={688} y={668} r={104} rot={40} p={p(2)} /><Kuntum kind="rose" x={542} y={622} r={126} rot={12} p={p(3)} />
  </g>} />;

/* ───────────── 5. Siap ───────────── */
const MINI = [{t: 'Aina', x: 236, y: 640, r: -12, c: '#E0A24A'}, {t: 'Mak', x: 540, y: 560, r: 2, c: C.rose}, {t: 'Sayang', x: 846, y: 640, r: 12, c: C.roseDeep}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const k = sp(frame, CUE.siap + 0.05, 12, 110);
  return (
    <>
      <Svg>
        <Apung at={24.1} out={60} jenis="konfeti" colors={['#F4C56B', C.paper, C.sage, C.roseDeep]} />
        <Sparkles />
        {MINI.map((m, i) => { const p = sp(frame, CUE.siap + 0.2 + i * 0.1, 11, 130), w = lebar(m.t, 84); return p > 0 ? <g key={m.t} transform={`translate(${lerp(540, m.x, p)} ${lerp(900, m.y, p) + Math.sin(t * 2 + i) * 8}) rotate(${m.r * p + Math.sin(t * 1.6 + i) * 2}) scale(${p})`}><rect x={-134} y={-88} width={268} height={190} rx={18} fill={C.ink} opacity={0.12} /><rect x={-138} y={-98} width={268} height={190} rx={18} fill={C.paper} stroke={C.kraft} strokeWidth={3} /><rect x={-126} y={-86} width={244} height={166} rx={11} fill="none" stroke={m.c} strokeWidth={5} /><text x={-4 - w / 2} y={26} fontFamily={TANGAN} fontWeight={700} fontSize={84} fill={C.roseDeep}>{m.t}</text></g> : null; })}
        <g transform={`translate(540 ${1206 + (1 - k) * 200}) scale(${1.06 * k})`}><Kek nyala={(i) => sp(frame, CUE.lilin + i * 0.2, 10, 150)} /></g>
        <Kuntum kind="gerbera" x={196} y={1130} r={78} p={sp(frame, 24.0, 11, 130)} /><Kuntum kind="mum" x={128} y={1040} r={46} p={sp(frame, 24.1, 11, 130)} />
        <Kuntum kind="rose" x={886} y={1126} r={80} p={sp(frame, 24.05, 11, 130)} /><Kuntum kind="mum" x={958} y={1040} r={46} p={sp(frame, 24.15, 11, 130)} />
      </Svg>
      <div style={{position: 'absolute', top: 216, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Siapa birthday bulan ni?" at={23.8} out={40} gap={0.05} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 78, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
