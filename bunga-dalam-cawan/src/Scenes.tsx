import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Eucalyptus, MumSpray, Rose} from './flowers';
import {Blooms, CupBack, CupFront, Foam} from './Cup';
import {Header, Pills, PriceTag, Rise, Sparkles, Svg} from './Shared';

/* ───────────── 1. Hook 00:00–00:05: cawan kosong, bunga meletus keluar ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.1)) return null;
  const t = frame / FPS, out = CUE.hookOut, q = ramp(frame, out, out + 0.35);
  const rattle = ramp(frame, CUE.shake, CUE.shake + 0.2) * (1 - ramp(frame, CUE.bloom, CUE.bloom + 0.15));
  const squash = Math.sin(ramp(frame, CUE.bloom - 0.3, CUE.bloom + 0.15) * Math.PI) * 0.13;
  const b = (d: number) => sp(frame, CUE.bloom + d, 11, 120), away = ramp(frame, CUE.swap, CUE.swap + 0.2);
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        <g transform={`translate(${lerp(540, 500, soft(frame, CUE.badge - 0.2))} ${1022 + q * 250}) scale(${0.98 * (1 - q)}) rotate(${rattle * Math.sin(t * 26) * 4.5} 0 228)`}>
          <g transform={`translate(0 ${228 * squash}) scale(${1 + squash * 0.5} ${1 - squash})`}>
            <CupBack saucer={1} />
            <Blooms burst tall={(i) => b(i * 0.05)} low={(i) => b(0.12 + i * 0.045)} leaf={(i) => b(0.04 + i * 0.04)} />
            <CupFront />
            {/* Habuk: cawan lama tak diguna */}
            {frame < f(CUE.bloom + 0.3) ? [[-70, -40], [10, -66], [84, -36]].map(([x, y], i) => <circle key={i} cx={x + Math.sin(t * 3 + i) * 12} cy={y - ((t * 30 + i * 24) % 70)} r={13 + i * 4} fill={C.kraft} opacity={0.5 * (1 - ((t * 30 + i * 24) % 70) / 70) * (1 - ramp(frame, CUE.bloom - 0.1, CUE.bloom + 0.2))} />) : null}
          </g>
        </g>
        <PriceTag at={CUE.badge} out={out} x={880} y={690} top="" main="3" below="LANGKAH" />
      </Svg>
      <div style={{position: 'absolute', top: 196, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="CAWAN LAMA" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 126, color: C.ink}} />
        <div style={{position: 'relative', height: 190, marginTop: 8}}>
          <div style={{...big, position: 'absolute', left: 0, right: 0, fontSize: 152, color: C.rose}}>
            {'TAK GUNA?'.split('').map((ch, i) => {
              const p = sp(frame, -0.35 + i * 0.04, 11, 170);
              return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: Math.min(1, p * 3) * (1 - away), transform: `translateY(${(1 - p) * 90 + away * 70}px) rotate(${away * (i % 2 ? 26 : -26) + rattle * Math.sin(t * 26 + i) * 2}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>;
            })}
          </div>
          <div style={{...big, position: 'absolute', left: 0, right: 0, top: 6, fontSize: 114, color: C.rose}}>
            {'JADI GUBAHAN'.split('').map((ch, i) => {
              const p = sp(frame, CUE.swap + 0.2 + i * 0.035, 10, 170), o = ramp(frame, out + i * 0.015, out + 0.2 + i * 0.015);
              return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 110 - o * 60}px) scale(${0.3 + 0.7 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>;
            })}
          </div>
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const LeafyStem: React.FC<{h: number}> = ({h}) => (
  <g><path d={`M0 0Q8 ${h / 2} 0 ${h}`} stroke={C.sage} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path transform={`translate(4 ${h * 0.84}) rotate(58) scale(1.05)`} d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill="url(#leafB)" /></g>
);
const CARDS = [
  {x: 80, y: 450, w: 440, h: 436, name: 'Cawan', role: 'yang lama pun boleh', art: <g transform="translate(-14 -128) scale(.86)"><CupBack /><CupFront /></g>},
  {x: 560, y: 450, w: 440, h: 436, name: 'Span bunga', role: 'simpan air untuk bunga', art: <g transform="translate(-16 -104) scale(.9)"><Foam wet={0} /></g>},
  {x: 80, y: 922, w: 286, h: 400, name: 'Ros mini', role: 'bunga tinggi', art: <g transform="translate(0 -72)"><LeafyStem h={136} /><g transform="scale(.9)"><Rose /></g></g>},
  {x: 397, y: 922, w: 286, h: 400, name: 'Kekwa', role: 'bunga rendah', art: <g transform="translate(0 -58) scale(1.12)"><MumSpray /></g>},
  {x: 714, y: 922, w: 286, h: 400, name: 'Daun hijau', role: 'isi ruang', art: <g transform="translate(0 66) scale(.88)"><g transform="rotate(-24) scale(.85)"><Eucalyptus len={235} /></g><g transform="rotate(22) scale(.85)"><Eucalyptus len={240} /></g><g transform="scale(.9)"><Eucalyptus len={270} /></g></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 5 ni" at={4.98} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {CARDS.map((c, i) => {
          const slot = sp(frame, CUE.slots + 0.06 + i * 0.06, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.035, CUE.bahanOut + 0.3 + i * 0.035), w = c.w, h = c.h;
          if (q >= 1) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(${c.x + w / 2} ${c.y + h / 2 + (1 - slot) * 120 + q * 160}) scale(${(0.8 + 0.2 * slot) * (1 + 0.05 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.6 : -1.6)})`}>
              <rect x={-w / 2} y={-h / 2 + 12} width={w} height={h} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={-w / 2 + 9} y={-h / 2 + 9} width={w - 18} height={h - 18} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={100} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? (
                <>
                  <g transform={`translate(0 ${(1 - p) * 60}) scale(${p}) rotate(${(1 - p) * -30})`}>{c.art}</g>
                  <g opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${(1 - p) * 30})`} textAnchor="middle">
                    <text y={h / 2 - 66} fontFamily={BODY} fontWeight={800} fontSize={i < 2 ? 50 : 44} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                    <text y={h / 2 - 27} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={32} fill={C.roseDeep}>{c.role}</text>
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

/* ───────────── 3. Basahkan span 00:11–00:15 ───────────── */
const BASIN = 'M-330 0C-318 170 -280 268 -196 296H196C280 268 318 170 330 0Z';
const CUP = {x: 540, y: 1036, s: 1.05};
const Knife: React.FC = () => (
  <g><path d="M0 0L26 -10L26 -190Q24 -214 4 -226Z" fill="#DDE3E1" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /><rect x={-3} y={-4} width={32} height={116} rx={14} fill={C.rose} stroke={C.ink} strokeWidth={4} /></g>
);
export const Span: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.basin) || frame > f(19.4)) return null;
  const t = frame / FPS, inn = sp(frame, CUE.basin, 14, 100), out = ramp(frame, CUE.basinOut, CUE.basinOut + 0.45);
  const sink = ramp(frame, CUE.sink, CUE.sink + 1.9, (u) => 1 - (1 - u) ** 1.8), wet = ramp(frame, CUE.sink + 0.1, CUE.sink + 1.8);
  const lift = soft(frame, CUE.basinOut), wy = 880, drop = ramp(frame, CUE.drop, CUE.drop + 0.4, (u) => u * u);
  const fall = lerp(-420, 0, inn);
  const by = lerp(lerp(775, 985, sink) + fall + Math.sin(t * 3) * 6 * (1 - sink), 640, lift);
  const stamp = sp(frame, CUE.stamp, 10, 220) * (1 - ramp(frame, CUE.basinOut - 0.1, CUE.basinOut + 0.15));
  const c1 = ramp(frame, CUE.cut, CUE.cut + 0.4), c2 = ramp(frame, CUE.cut + 0.42, CUE.cut + 0.82), round = frame >= f(CUE.cut + 0.84);
  const kn = ramp(frame, CUE.cut - 0.25, CUE.cut) * (1 - ramp(frame, CUE.cut + 0.9, CUE.cut + 1.1)), fl = Math.max(0, t - CUE.cut - 0.84);
  const plugY = lerp(by, CUP.y - 12, drop), landed = drop >= 1;
  const water = 'M-326 0C-314 160 -276 254 -194 282H194C276 254 314 160 326 0Z';
  const guide = ramp(frame, CUE.basinOut + 0.35, CUE.cut) * (round ? 0 : 1);
  return (
    <>
      <Header tag="STEP 1" title="Basahkan span" at={11.1} out={CUE.spanOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Potong ikut saiz" at={15.2} out={CUE.potongOut} color={C.roseDeep} />
      <Svg>
        {/* Cawan menunggu di bawah; bahagian depannya dilukis selepas span */}
        {lift > 0 && !landed ? <g transform={`translate(${CUP.x} ${CUP.y + (1 - lift) * 500}) scale(${CUP.s})`}><CupBack saucer={1} /></g> : null}
        {out < 1 ? <g transform={`translate(540 ${wy + (1 - inn) * 700 + out * 700})`} opacity={1 - out}><ellipse cy={302} rx={260} ry={20} fill={C.ink} opacity={0.13} /><path d={BASIN} fill={C.paper} opacity={0.75} /></g> : null}
        {!landed ? (
          <g transform={`translate(${540 - (round ? 0 : 16 * (1 - lift))} ${round ? plugY : by}) rotate(${(1 - sink) * Math.sin(t * 2.4) * 3 * (1 - lift)}) scale(${lerp(1, CUP.s, lift)})`}>
            <Foam wet={wet} round={round} />
            {guide > 0 ? <g fill="none" stroke={C.paper} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={guide}><path d="M-126 -14L-94 180" /><path d="M126 -14L94 180" /></g> : null}
          </g>
        ) : null}
        {/* Lebihan span jatuh selepas dipotong */}
        {round && fl < 0.8 ? [-1, 1].map((d) => <path key={d} transform={`translate(${540 + d * (fl * 190)} ${640 + fl * fl * 1500}) rotate(${d * fl * 130} ${d * 130} 80) scale(${CUP.s})`} d={`M${d * 150} 0H${d * 128}L${d * 96} 168H${d * 150}Z`} fill="#4F7A58" opacity={1 - ramp(frame, CUE.cut + 1.3, CUE.cut + 1.6)} />) : null}
        {kn > 0 ? <g opacity={kn} transform={`translate(${540 + (c2 > 0 ? lerp(126, 94, c2) : lerp(-126, -94, c1)) * CUP.s} ${655 + (c2 > 0 ? c2 : c1) * 185 - 226 * 0.72}) rotate(${c2 > 0 ? 189 : 171}) scale(.72)`}><Knife /></g> : null}
        {/* Air di depan span */}
        {out < 1 ? (
          <g transform={`translate(540 ${wy + (1 - inn) * 700 + out * 700})`} opacity={1 - out}>
            <g transform="translate(0 44) scale(.985 .85)"><path d={water} fill="#A9D3D6" opacity={0.52} /><path d={`M-326 0Q-160 ${Math.sin(t * 3) * 12} 0 0T326 0`} fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} /></g>
            {Array.from({length: 14}, (_, i) => {
              const u = (t * 0.7 + i * 0.137) % 1, on = ramp(frame, CUE.sink + 0.2, CUE.sink + 0.5) * (1 - ramp(frame, CUE.sink + 2.2, CUE.sink + 2.9));
              return <circle key={i} cx={-170 + i * 26 + Math.sin(t * 4 + i) * 7} cy={lerp(240, 60, u)} r={(5 + (i % 4) * 3) * Math.sin(u * Math.PI) * on} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={2.5} />;
            })}
            <path d={BASIN} fill="none" stroke={C.sage} strokeWidth={7} strokeLinejoin="round" /><path d="M-286 70C-272 160 -246 214 -212 246" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
          </g>
        ) : null}
        {lift > 0 && !landed ? <g transform={`translate(${CUP.x} ${CUP.y + (1 - lift) * 500}) scale(${CUP.s})`}><CupFront /></g> : null}
        {stamp > 0 ? (
          <g transform={`translate(540 625) rotate(-6) scale(${(2.1 - 1.1 * stamp)})`} opacity={Math.min(1, stamp * 1.6)}>
            <rect x={-318} y={-82} width={636} height={164} rx={26} fill={C.paper} stroke={C.roseDeep} strokeWidth={11} /><rect x={-300} y={-64} width={600} height={128} rx={16} fill="none" stroke={C.roseDeep} strokeWidth={3} strokeDasharray="10 9" />
            <text y={29} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={68} fill={C.roseDeep} letterSpacing={-2}>JANGAN TEKAN</text>
          </g>
        ) : null}
      </Svg>
    </>
  );
};

/* ───────────── 4–5. Cucuk bunga, kemudian hasil akhir (00:17.6–00:30) ───────────── */
const Tag: React.FC<{p: number; x: number; y: number; w: number; text: string; line: string; dot: [number, number]}> = ({p, x, y, w, text, line, dot}) => p <= 0 ? null : (
  <g>
    <path d={line} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} opacity={Math.min(1, p * 2)} />
    <circle cx={dot[0]} cy={dot[1]} r={10 * p} fill={C.ink} stroke={C.paper} strokeWidth={3} />
    <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-38} width={w} height={76} rx={25} fill={C.paper} stroke={C.ink} strokeWidth={3} /><text y={13} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={37} fill={C.ink}>{text}</text></g>
  </g>
);
export const Cawan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.drop + 0.4)) return null;
  const t = frame / FPS, land = Math.max(0, t - CUE.drop - 0.4), fin = sp(frame, 24.9, 13, 90);
  const squash = Math.sin(Math.min(1, land / 0.32) * Math.PI) * 0.06, wig = fin * Math.sin((t - 25) * 2.4) * 2.2;
  const dome = ramp(frame, CUE.dome, CUE.dome + 0.9), domeOp = dome > 0 ? 1 - ramp(frame, CUE.leaf + 0.4, CUE.leaf + 0.9) : 0;
  const lab = (at: number, off: number) => sp(frame, at, 13, 150) * (1 - ramp(frame, off, off + 0.25));
  return (
    <>
      <Header tag="STEP 3" title="Cucuk ikut tinggi" at={19.05} out={CUE.cucukOut} color={C.roseDeep} />
      <Svg>
        <g transform={`translate(${CUP.x} ${lerp(CUP.y, 958, fin)}) scale(${lerp(CUP.s, 0.98, fin)}) rotate(${wig} 0 228)`}>
          <g transform={`translate(0 ${228 * squash}) scale(${1 + squash * 0.6} ${1 - squash})`}>
            <CupBack saucer={1} />
            <g transform="translate(0 -12)"><Foam wet={1} round /></g>
            {domeOp > 0 ? <path d="M-262 -40C-262 -270 -120 -420 0 -420C120 -420 262 -270 262 -40" fill="none" stroke={C.roseDeep} strokeWidth={6} strokeDasharray="3 17" strokeLinecap="round" opacity={domeOp * dome} /> : null}
            <Blooms tall={(i) => sp(frame, CUE.tall + i * 0.24, 14, 110)} low={(i) => sp(frame, CUE.low + i * 0.18, 14, 120)} leaf={(i) => sp(frame, CUE.leaf + i * 0.1, 15, 110)} />
            <CupFront />
          </g>
        </g>
        <Tag p={lab(CUE.tallLabel, 23.9)} x={880} y={600} w={196} text="Tinggi" line="M782 600C720 600 680 640 622 676" dot={[616, 680]} />
        <Tag p={lab(CUE.lowLabel, 23.9)} x={190} y={1130} w={214} text="Rendah" line="M200 1092C210 1030 270 980 340 958" dot={[346, 956]} />
        {frame >= f(25) ? <Sparkles /> : null}
      </Svg>
      {frame >= f(25) ? (
        <>
          <div style={{position: 'absolute', top: 214, left: 40, right: 40, textAlign: 'center'}}>
            <Rise text="Bloom in a Cup!" at={25.1} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 118, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
          </div>
          <Pills />
        </>
      ) : null}
    </>
  );
};
