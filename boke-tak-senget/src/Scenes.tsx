import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Carnation, Eucalyptus, Gerbera, MumSpray} from './flowers';
import {Bouquet, Twine, WRAPPED} from './Bouquet';
import {Header, Pills, PriceTag, Rise, Sparkles, Svg} from './Shared';
import {Spiral} from './Spiral';

/* ───────────── 1. Hook 00:00–00:05: senget, kemudian tegak ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > f(5.2)) return null;
  const t = frame / FPS, out = CUE.hookOut, q = ramp(frame, out, out + 0.35), up = sp(frame, CUE.upright, 8, 110);
  const lean = (1 - up) * (19 + Math.sin(t * 4.6) * 7);
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        <g transform={`translate(${lerp(470, 500, up)} ${1172 + q * 260}) rotate(${lean + q * 14}) scale(${0.83 * (1 - q)})`}>
          <Bouquet uid="h" mode="bloom" wrap={WRAPPED} hero={1} middle={() => 1} small={() => 1} leaf={() => 1} />
        </g>
        {/* Garis tegak rujukan supaya nampak sengetnya */}
        <path d="M500 1330V690" stroke={C.ink} strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" opacity={0.45 * (1 - Math.min(1, up)) * ramp(frame, 0.3, 0.7)} />
        <PriceTag at={CUE.badge} out={out} x={862} y={700} top="" main="2" below="LANGKAH" />
      </Svg>
      <div style={{position: 'absolute', top: 196, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="BOKE ASYIK" at={-0.45} out={out} gap={0.08} style={{...big, fontSize: 140, color: C.ink}} />
        <div style={{...big, fontSize: 184, color: C.rose, marginTop: 6, transform: `rotate(${(1 - up) * 6}deg)`}}>
          {'SENGET?'.split('').map((ch, i) => {
            const p = sp(frame, -0.35 + i * 0.045, 11, 170), o = ramp(frame, out + i * 0.02, out + 0.2 + i * 0.02), w = 1 - sp(frame, CUE.upright + i * 0.05, 9, 130);
            return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 90 - o * 60 + w * Math.sin(t * 4.6 + i) * 5}px) skewX(${w * -9}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: '50% 100%'}}>{ch}</span>;
          })}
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
const Spool: React.FC = () => (
  <g>
    <ellipse cy={88} rx={104} ry={18} fill={C.ink} opacity={0.12} />
    {[72, 48, 24, 0, -24, -48].map((y, i) => <Twine key={y} id={`sp${i}`} p={1} w={24} d={`M-84 ${y}Q0 ${y + 34} 84 ${y}`} />)}
    <ellipse cy={-58} rx={92} ry={26} fill={C.kraftDeep} stroke="#7E6243" strokeWidth={4} /><ellipse cy={-58} rx={34} ry={10} fill="#7E6243" />
    <Twine id="spt" p={1} w={11} d="M84 60C140 70 120 116 166 104" />
  </g>
);
const CARDS = [
  {x: 80, y: 450, name: 'Bunga utama', role: 'gerbera atau ros', art: <g transform="translate(0 -52)"><LeafyStem h={132} /><g transform="scale(1.04)"><Gerbera /></g></g>},
  {x: 560, y: 450, name: 'Bunga kecil', role: 'kekwa, carnation', art: <g transform="translate(0 -52)"><g transform="translate(-52 6)"><MumSpray /></g><g transform="translate(74 -6)"><LeafyStem h={128} /><g transform="scale(.68)"><Carnation /></g></g></g>},
  {x: 80, y: 890, name: 'Filler hijau', role: 'eucalyptus', art: <g transform="translate(0 84) scale(.86)"><g transform="rotate(-26) scale(.88)"><Eucalyptus len={235} /></g><g transform="rotate(25) scale(.88)"><Eucalyptus len={240} /></g><Eucalyptus len={255} /></g>},
  {x: 560, y: 890, name: 'Tali jut', role: 'untuk ikat', art: <g transform="translate(-10 -34) scale(.95)"><Spool /></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 4 ni" at={4.98} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {CARDS.map((c, i) => {
          const slot = sp(frame, CUE.slots + 0.06 + i * 0.07, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.04, CUE.bahanOut + 0.35 + i * 0.04);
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
                    <text y={141} fontFamily={BODY} fontWeight={800} fontSize={48} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                    <text y={179} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={32} fill={C.roseDeep}>{c.role}</text>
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

/* ───────────── 3–5. Satu boke lingkaran 3D, dari susun hingga pandangan atas (00:11–00:30) ───────────── */
const Tag: React.FC<{p: number; x: number; y: number; w: number; text: string; line: string; dot: [number, number]}> = ({p, x, y, w, text, line, dot}) => p <= 0 ? null : (
  <g>
    <path d={line} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} opacity={Math.min(1, p * 2)} />
    <circle cx={dot[0]} cy={dot[1]} r={10 * p} fill={C.ink} stroke={C.paper} strokeWidth={3} />
    <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-38} width={w} height={76} rx={25} fill={C.paper} stroke={C.ink} strokeWidth={3} /><text y={13} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={37} fill={C.ink}>{text}</text></g>
  </g>
);
export const Lingkaran: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.straight)) return null;
  const t = frame / FPS, S = 1.1;
  const inn = sp(frame, CUE.straight, 14, 95), top = ramp(frame, CUE.top, CUE.top + 1.0), out3 = ramp(frame, CUE.susunOut, CUE.susunOut + 0.3), out4 = ramp(frame, CUE.ikatOut, CUE.ikatOut + 0.25);
  // Boke dipusing 45 darjah setiap kali satu tangkai ditambah
  let yaw = 0;
  for (let i = 0; i < 8; i++) yaw += 45 * soft(frame, CUE.turn + i * CUE.turnGap - 0.12);
  yaw += Math.max(0, t - CUE.top) * 9;
  const pitch = lerp(16, 80, top);
  const scale = lerp(S, 1.26, top), tieY = lerp(1072, 890, top) + (1 - inn) * 800;
  const arrow = ramp(frame, CUE.arrow, CUE.arrow + 0.9) * (1 - ramp(frame, CUE.cross - 0.25, CUE.cross));
  const flow = -((t - CUE.arrow) * 60), show = Math.min(1, arrow * 4);
  const cross = sp(frame, CUE.cross, 10, 140) * (1 - out4), wind = ramp(frame, CUE.twine, CUE.twine + 0.8), bow = ramp(frame, CUE.bow, CUE.bow + 0.8);
  const guide = ramp(frame, CUE.straightLabel - 0.4, CUE.straightLabel + 0.2) * (1 - ramp(frame, CUE.slant, CUE.slant + 0.4));
  const ring = ramp(frame, CUE.ring, CUE.ring + 0.9), hold = 1 - Math.min(1, top * 2.5);
  const lab = (at: number, off: number) => sp(frame, at, 13, 150) * (1 - ramp(frame, off, off + 0.25));
  return (
    <>
      <Header tag="STEP 1" title="Satu arah sahaja" at={11.1} out={CUE.susunOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Pusing & ikat" at={19.05} out={CUE.ikatOut} color={C.roseDeep} />
      <Svg>
        <path d="M540 1345V470" stroke={C.roseDeep} strokeWidth={5} strokeDasharray="4 17" strokeLinecap="round" opacity={guide * 0.8} />
        <g transform={`translate(540 ${tieY}) scale(${scale * (1 - Math.sin(wind * Math.PI) * 0.02)} ${scale})`}>
          <Spiral yaw={yaw} pitch={pitch} hero={1}
            inner={(i) => sp(frame, CUE.slant + i * CUE.slantGap, 15, 95)}
            outer={(i) => sp(frame, CUE.turn + i * CUE.turnGap, 15, 130)}
            leaf={(i) => sp(frame, CUE.turn + 0.1 + i * CUE.turnGap, 15, 120)}
            back={arrow > 0 ? <path d="M-196 58A198 44 0 0 1 196 58" fill="none" stroke={C.rose} strokeWidth={11} strokeDasharray="20 18" strokeDashoffset={flow} strokeLinecap="round" opacity={show * 0.4} /> : null}
            front={arrow > 0 ? (
              <g fill="none" stroke={C.roseDeep} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={show}>
                <path d="M196 66A198 46 0 0 1 -196 66" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - arrow} />
                {arrow > 0.92 ? <path d="M-226 92L-198 58L-160 82" /> : null}
              </g>
            ) : null}
            tie={hold > 0 ? (
              <g opacity={hold}>
                <g transform="scale(.94)">
                  <Twine id="tw" p={wind} d="M-58 -12Q0 6 58 -10Q0 12 -58 2Q0 20 58 4Q0 26 -56 16Q0 34 58 18" />
                  <Twine id="tt1" p={bow * 1.6 - 0.6} w={9} d="M0 10C-24 60 -84 96 -66 172" /><Twine id="tt2" p={bow * 1.6 - 0.6} w={9} d="M0 10C30 62 70 100 86 158" />
                  <Twine id="tb1" p={bow * 1.4} d="M0 6C-50 -62 -160 -70 -152 -8C-146 46 -52 34 0 8" /><Twine id="tb2" p={bow * 1.4 - 0.2} d="M0 6C50 -66 164 -66 152 -2C142 50 52 36 0 8" />
                  {bow > 0.5 ? <ellipse cy={8} rx={17} ry={14} fill={C.kraftDeep} stroke="#7E6243" strokeWidth={3} /> : null}
                </g>
              </g>
            ) : null} />
          {cross > 0 && bow < 0.4 ? <g opacity={1 - bow * 2.5}><circle r={78 * cross + Math.sin(t * 9) * 4} fill={C.blush} fillOpacity={0.28} stroke={C.roseDeep} strokeWidth={7} /></g> : null}
        </g>
        <Tag p={lab(CUE.straightLabel, CUE.slant + 0.1)} x={834} y={850} w={296} text="Tangkai lurus" line="M690 850H562" dot={[556, 850]} />
        <Tag p={lab(CUE.arrowLabel, CUE.susunOut)} x={858} y={1240} w={226} text="Satu arah" line="M770 1202C750 1180 730 1172 700 1166" dot={[694, 1164]} />
        <Tag p={lab(CUE.crossLabel, CUE.ikatOut)} x={862} y={1240} w={254} text="Titik silang" line="M800 1202C770 1130 700 1096 622 1080" dot={[614, 1079]} />
        {/* Bulatan sempurna pada pandangan atas */}
        {ring > 0 ? <circle cx={540} cy={812} r={392} transform="rotate(-90 540 812)" fill="none" stroke={C.roseDeep} strokeWidth={8} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ring} strokeLinecap="round" /> : null}
        {frame >= f(25) ? <Sparkles /> : null}
      </Svg>
      {frame >= f(25) ? (
        <>
          <div style={{position: 'absolute', top: 214, left: 40, right: 40, textAlign: 'center'}}>
            <Rise text="Bulat & kemas!" at={25.15} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 122, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
          </div>
          <Pills />
        </>
      ) : null}
    </>
  );
};
