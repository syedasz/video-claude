import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {Peg, Photo, Skewers} from './Photo';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

/** Kedudukan foto dalam ruang boke (titik ikatan = 0,0) */
const POS = [
  {x: 0, y: -372, rot: -3, s: 1.08},
  {x: 226, y: -486, rot: 15, s: 0.95},
  {x: 118, y: 36, rot: 6, s: 0.86},
];
const one = () => 1;
/** Foto tergantung pada reben: engsel di klip, berayun */
const Hanging: React.FC<{swing: number; p?: number; open?: number; photo?: boolean}> = ({swing, p = 1, open = 0, photo = true}) => (
  <g transform={`translate(${POS[2].x} ${POS[2].y}) scale(${POS[2].s})`}>
    {photo ? <g transform={`rotate(${POS[2].rot + swing}) translate(0 ${106 + (1 - p) * 150})`} opacity={Math.min(1, p * 3)}><Photo /></g> : null}
    <g transform={`translate(0 26) rotate(${(POS[2].rot + swing) * 0.6})`}><Peg open={open} /></g>
  </g>
);

/* ───────────── 1. Hook 00:00–00:05 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.2)) return null;
  const t = frame / FPS, out = CUE.hookOut, q = ramp(frame, out, out + 0.35), S = 0.76, ty = 1196;
  const fly = 1 - ramp(frame, 3.3, 3.65), a = 0.35 + t * 1.75;
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  const fr = sp(frame, CUE.frame, 11, 150), spots = [[0, -372], [226, -486], [118, 120]];
  const photo = fly > 0 ? <g transform={`translate(${540 + Math.cos(a) * 372} ${930 + Math.sin(a) * 232}) rotate(${Math.sin(t * 3) * 13}) scale(${(0.74 + Math.sin(a) * 0.12) * fly})`}><Photo /></g> : null;
  return (
    <>
      <Svg>
        {Math.sin(a) < 0 ? photo : null}
        <g transform={`translate(540 ${ty + q * 240}) scale(${S * (1 - q)}) rotate(${q * 14})`}>
          <Bouquet uid="h" mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} />
        </g>
        {Math.sin(a) >= 0 ? photo : null}
        {spots.map(([x, y], i) => { const p = sp(frame, CUE.spots[i], 9, 170) * (1 - ramp(frame, out, out + 0.15)); return p > 0 ? (
          <g key={i} transform={`translate(${540 + x * S} ${ty + y * S}) scale(${p})`}>
            <circle r={62 + Math.sin(t * 7 + i) * 4} fill={C.paper} fillOpacity={0.45} stroke={C.paper} strokeWidth={6} strokeDasharray="12 11" />
            <circle r={44} fill={C.roseDeep} stroke={C.paper} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={58} fill="#fff">{i + 1}</text>
          </g>) : null; })}
      </Svg>
      <div style={{position: 'absolute', top: 190, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="NAK SELIT" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 86, color: C.ink}} />
        <div style={{position: 'relative', display: 'inline-block', margin: '8px 0 10px', padding: '2px 30px 12px', transform: `rotate(${-2.5 * fr}deg) scale(${(1 - q) * (1 + 0.04 * Math.sin(Math.min(1, fr) * Math.PI))})`}}>
          <div style={{position: 'absolute', inset: 0, background: '#fff', borderRadius: 14, border: '3px solid #E3D7C4', boxShadow: '0 10px 0 rgba(43,33,30,.13)', opacity: Math.min(1, fr * 1.5), transform: `scale(${0.7 + 0.3 * fr})`}} />
          <div style={{...big, position: 'relative', fontSize: 150, color: C.rose}}>
            {'GAMBAR'.split('').map((ch, i) => { const p = sp(frame, -0.35 + i * 0.045, 11, 170); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 90}px) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
          </div>
        </div>
        <Rise text="DALAM BOKE?" at={-0.35} out={out} gap={0.08} style={{...big, fontSize: 86, color: C.ink}} />
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const CARDS = [
  {x: 80, y: 450, name: 'Boke', role: 'yang dah siap', art: <g transform="translate(0 20) scale(.312)"><Bouquet uid="c" mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} /></g>},
  {x: 560, y: 450, name: 'Foto kecil', role: 'kenangan pilihan', art: <g transform="translate(0 -62) rotate(-5) scale(1.02)"><Photo /></g>},
  {x: 80, y: 890, name: 'Lidi', role: 'untuk cucuk foto', art: <g transform="translate(0 -58) scale(1.05)"><Skewers /></g>},
  {x: 560, y: 890, name: 'Klip kayu', role: 'untuk reben', art: <g transform="translate(0 18) scale(1.5)"><g transform="translate(-34 0) rotate(-14)"><Peg /></g><g transform="translate(36 2) rotate(12)"><Peg open={7} /></g></g>},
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
            <g key={c.name} opacity={1 - q} transform={`translate(${c.x + 220} ${c.y + 205 + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.05 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.6 : -1.6)})`}>
              <rect x={-220} y={-193} width={440} height={410} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect x={-220} y={-205} width={440} height={410} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={-211} y={-196} width={422} height={392} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={100} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? (
                <>
                  <g transform={`translate(0 ${(1 - p) * 60}) scale(${p}) rotate(${(1 - p) * -30})`}>{c.art}</g>
                  <g opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${(1 - p) * 30})`} textAnchor="middle">
                    <text y={145} fontFamily={BODY} fontWeight={800} fontSize={48} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                    <text y={181} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={32} fill={C.roseDeep}>{c.role}</text>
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

/* ───────────── 3–5. Tiga posisi, kemudian pilihan (00:11–00:30) ───────────── */
const Tag: React.FC<{p: number; x: number; y: number; w: number; n: number; text: string; line: string; dot: [number, number]}> = ({p, x, y, w, n, text, line, dot}) => p <= 0 ? null : (
  <g>
    <path d={line} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} opacity={Math.min(1, p * 2)} />
    <circle cx={dot[0]} cy={dot[1]} r={10 * p} fill={C.ink} stroke={C.paper} strokeWidth={3} />
    <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-39} width={w} height={78} rx={25} fill={C.paper} stroke={C.ink} strokeWidth={3} /><circle cx={-w / 2 + 40} r={24} fill={C.rose} /><text x={-w / 2 + 40} y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={32} fill="#fff">{n}</text><text x={-w / 2 + 76} y={12} fontFamily={BODY} fontWeight={800} fontSize={35} fill={C.ink}>{text}</text></g>
  </g>
);
const TRIO = [{x: 288, y: 836}, {x: 792, y: 836}, {x: 540, y: 1102}];
export const Posisi: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.bouquet)) return null;
  const t = frame / FPS, S = 0.9, TX = 520, TY = 1112;
  const inn = sp(frame, CUE.bouquet, 13, 100), leave = ramp(frame, CUE.trio - 0.1, CUE.trio + 0.2);
  const at = (x: number, y: number): [number, number] => [TX + x * S, TY + y * S];
  const lab = (a: number, off: number) => sp(frame, a, 13, 150) * (1 - ramp(frame, off, off + 0.25));
  // Foto masuk mengikut arah lidi, keluar ke arah yang sama
  const slot = (i: 0 | 1, a: number, b: number) => {
    const p = sp(frame, a, 14, 105), o = ramp(frame, b, b + 0.4, (u) => u * u), P = POS[i], r = (P.rot * Math.PI) / 180, d = (1 - p + o) * 330;
    return p > 0 && o < 1 ? <g opacity={Math.min(1, p * 2.5) * (1 - ramp(frame, b + 0.15, b + 0.4))} transform={`translate(${P.x + Math.sin(r) * d} ${P.y - Math.cos(r) * d}) rotate(${P.rot}) scale(${P.s})`}><Photo stick /></g> : null;
  };
  const ring = (i: number, a: number, b: number, w = 236, h = 278) => {
    const p = sp(frame, a, 12, 140) * (1 - ramp(frame, b + 0.1, b + 0.4)), [x, y] = at(POS[i].x, POS[i].y + (i === 2 ? 118 : 0));
    return p > 0 ? <g transform={`translate(${x} ${y}) rotate(${POS[i].rot}) scale(${p * S * POS[i].s * (1 + Math.sin(t * 7) * 0.03)})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={C.paper} fillOpacity={0.6} stroke={C.roseDeep} strokeWidth={8} strokeDasharray="20 16" strokeLinecap="round" /></g> : null;
  };
  // Posisi 3: klip, ayun, kemudian ditanggalkan dan dibesarkan sebagai simpanan
  const p3 = sp(frame, CUE.pos3, 14, 120), age = Math.max(0, t - CUE.clip), swing = Math.sin(age * 5.5) * 13 * Math.exp(-age * 1.1) + Math.sin(age * 1.9) * 1.5;
  const take = soft(frame, CUE.take), keepOut = ramp(frame, CUE.out3, CUE.out3 + 0.25), open = 13 * (1 - ramp(frame, CUE.clip - 0.05, CUE.clip + 0.08)) + 13 * ramp(frame, CUE.take - 0.1, CUE.take + 0.05);
  const [hx, hy] = at(POS[2].x, POS[2].y + 92), heart = (d: number) => sp(frame, CUE.keep + d, 9, 150) * (1 - keepOut);
  return (
    <>
      <Header tag="POSISI 1" title="Di tengah" at={11.1} out={CUE.out1} color={C.roseDeep} />
      <Header tag="POSISI 2" title="Di tepi" at={14.72} out={CUE.out2} color={C.roseDeep} />
      <Header tag="POSISI 3" title="Klip pada reben" at={19.05} out={CUE.out3} color={C.roseDeep} />
      <Svg>
        {leave < 1 ? (
          <g opacity={1 - leave} transform={`translate(${TX} ${TY + (1 - inn) * 500}) scale(${S * (1 - leave * 0.45)}) rotate(${(1 - inn) * 8})`}>
            <Bouquet uid="b" mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} behind={slot(1, CUE.pos2, CUE.leave2)} front={slot(0, CUE.pos1, CUE.lift - 0.1)} />
            {p3 > 0 ? <Hanging swing={swing * (1 - take)} p={p3} open={open} photo={take < 0.02} /> : null}
          </g>
        ) : null}
        {ring(0, CUE.ring1, CUE.pos1)}{ring(1, CUE.ring2, CUE.pos2)}{ring(2, CUE.ring3, CUE.pos3, 214, 246)}
        {/* Foto ditanggalkan untuk simpanan */}
        {take >= 0.02 && keepOut < 1 ? (
          <>
            <rect y={420} width={1080} height={960} fill={C.cream} opacity={0.62 * Math.min(1, take) * (1 - keepOut)} />
            <g opacity={1 - keepOut} transform={`translate(${lerp(hx, 540, take)} ${lerp(hy, 838, take)}) rotate(${lerp(POS[2].rot, -4 + Math.sin(t * 2) * 1.5, take)}) scale(${lerp(S * POS[2].s, 2.25, take)})`}><Photo /></g>
            {[[-300, -190, 1.5], [310, -120, 1.9], [-318, 130, 1.1], [296, 178, 1.3]].map(([x, y, s], i) => <path key={i} transform={`translate(${540 + x} ${838 + y - Math.sin(t * 2 + i) * 9}) scale(${s * heart(i * 0.09)}) rotate(${(i % 2 ? 1 : -1) * 12})`} d="M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z" fill={i % 2 ? C.rose : C.roseDeep} />)}
            <g transform={`translate(540 1206) scale(${heart(0.2)})`}><rect x={-250} y={-46} width={500} height={92} rx={46} fill={C.ink} /><text y={15} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={42} fill={C.paper}>Tanggal dan simpan</text></g>
          </>
        ) : null}
        <Tag p={lab(CUE.tag1, CUE.out1)} n={1} x={866} y={1050} w={240} text="Tengah" line="M860 1012C850 900 740 830 640 800" dot={[632, 798]} />
        <Tag p={lab(CUE.tag2, CUE.out2)} n={2} x={886} y={1050} w={196} text="Tepi" line="M900 1012C930 930 900 840 826 774" dot={[819, 768]} />
        <Tag p={lab(CUE.tag3, CUE.take - 0.15)} n={3} x={880} y={1050} w={230} text="Reben" line="M860 1088C840 1130 780 1160 708 1168" dot={[700, 1169]} />
        {/* Tiga versi untuk dipilih */}
        {frame >= f(CUE.trio) ? TRIO.map((b, i) => {
          const p = sp(frame, CUE.trio + 0.05 + i * 0.1, 12, 120), v = sp(frame, CUE.votes[i], 9, 160), hop = Math.sin(Math.min(1, v) * Math.PI), P = POS[Math.min(i, 1)];
          const ph = <g transform={`translate(${P.x} ${P.y}) rotate(${P.rot}) scale(${P.s})`}><Photo stick /></g>;
          return p > 0 ? (
            <g key={i} transform={`translate(${b.x} ${b.y - hop * 22}) scale(${0.485 * p * (1 + hop * 0.07)}) rotate(${Math.sin(t * 2 + i * 2) * 1.5})`}>
              <Bouquet uid={`t${i}`} mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} behind={i === 1 ? ph : undefined} front={i === 0 ? ph : undefined} />
              {i === 2 ? <Hanging swing={Math.sin(t * 2.2) * 5} /> : null}
              <g transform={`translate(${i === 2 ? -250 : i ? 238 : -238} ${i === 2 ? 60 : 40}) scale(${1 + hop * 0.35})`}><circle r={76} fill={v > 0.3 ? C.roseDeep : C.ink} stroke={C.paper} strokeWidth={10} /><text y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={98} fill="#fff">{i + 1}</text></g>
            </g>
          ) : null;
        }) : null}
        {frame >= f(25) ? <Sparkles /> : null}
      </Svg>
      {frame >= f(25) ? (
        <>
          <div style={{position: 'absolute', top: 206, left: 40, right: 40, textAlign: 'center'}}>
            <Rise text="Pilih 1, 2 atau 3?" at={25.1} out={40} gap={0.05} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 108, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
          </div>
          <Pills />
        </>
      ) : null}
    </>
  );
};
