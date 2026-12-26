import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Stemmed, Straw} from './Gerbera';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';
import {GlassBack, GlassFront, Scissors, waterTop} from './Vase';

const RED = '#C8303C';
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string; fg?: string}> = ({x, y, p, text, w, bg = C.ink, fg = '#fff'}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-42} width={w} height={84} rx={42} fill={bg} stroke={bg === C.paper ? C.ink : C.paper} strokeWidth={bg === C.paper ? 4 : 5} /><text y={14} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={41} letterSpacing={-1} fill={fg}>{text}</text></g>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 60}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={ok ? C.sageDeep : RED} stroke="#fff" strokeWidth={7} /><path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Line: React.FC<{d: string; p: number}> = ({d, p}) => p <= 0 ? null : <path d={d} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} />;

/* ───────────── 1. Hook 00:00–00:05: cuba tegak, kemudian tunduk ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.15)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.32), fade = 1 - q;
  const up = sp(frame, CUE.up, 13, 170) * (1 - ramp(frame, CUE.droop, CUE.droop + 1.15));
  const shake = t > CUE.notSulk && t < CUE.notSulk + 0.75 ? Math.sin((t - CUE.notSulk) * 22) * 7 : 0;
  const bend = lerp(142, 14, up) + Math.sin(t * 2.2) * 4 + shake;
  const nod = lerp(1, 0, up), sulk = sp(frame, CUE.sulk, 11, 150) * fade, no = sp(frame, CUE.notSulk, 9, 170) * fade, so = sp(frame, CUE.soft, 11, 150) * fade;
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      <Svg>
        <g transform={`translate(490 ${978 + q * 200}) scale(${1 - q * 0.5})`} opacity={fade}>
          <GlassBack />
          <g transform="translate(0 340)"><Stemmed len={690} r={138} bend={bend} firm={0.5} mood={-1} /></g>
          <GlassFront uid="h" level={0.72} />
        </g>
        {/* Merajuk ke? → bukan */}
        <g transform={`translate(262 712) scale(${sulk})`}>
          <path d="M-190 -62Q-190 -92 -160 -92H160Q190 -92 190 -62V32Q190 62 160 62H112L132 112L52 62H-160Q-190 62 -190 32Z" fill={C.paper} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
          <text y={2} textAnchor="middle" fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={60} fill={C.ink}>Merajuk ke?</text>
          {no > 0 ? <path d="M-166 -14H166" stroke={RED} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, no)} /> : null}
        </g>
        <Mark x={92} y={640} p={no} r={52} />
        <Line d="M250 958Q310 890 470 880" p={so} /><Chip x={218} y={1000} p={so} text="Tangkai lembut" w={346} bg={C.roseDeep} />
      </Svg>
      <div style={{position: 'absolute', top: 190, left: 20, right: 20, textAlign: 'center'}}>
        <div style={{...big, fontSize: 98, color: C.ink}}>
          {'KENAPA GERBERA'.split('').map((ch, i) => { const p = sp(frame, -0.55 + i * 0.02, 12, 170), o = ramp(frame, out + i * 0.01, out + 0.2 + i * 0.01), g = i === 7; return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color: g ? C.rose : C.ink, opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 70 - o * 50 + (g ? nod * 8 : 0)}px) rotate(${g ? nod * 13 : 0}deg)`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
        <div style={{...big, fontSize: 180, color: C.rose, marginTop: 8}}>
          {'TUNDUK?'.split('').map((ch, i) => { const p = sp(frame, -0.45 + i * 0.03, 11, 170), o = ramp(frame, out + i * 0.02, out + 0.22 + i * 0.02), w = nod * (0.6 + 0.4 * Math.sin(t * 2.2 - i * 0.5)); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 90 - o * 60 + w * i * 2.6}px) rotate(${w * (3 + i * 1.6)}deg)`, transformOrigin: '50% 100%'}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Bahan 00:05–00:11 ───────────── */
const CARDS = [
  {x: 80, y: 450, name: 'Gerbera', role: 'tangkai lembut', art: <g transform="translate(0 72)"><Stemmed len={168} r={76} bend={16} mood={1} /></g>},
  {x: 560, y: 450, name: 'Straw lut sinar', role: 'penyokong tangkai', art: <g transform="translate(0 -52)">{[-26, 6, 34].map((a, i) => <g key={a} transform={`rotate(${a} 0 110) translate(${(i - 1) * 10} -108)`}><Straw len={220} w={30} back /><Straw len={220} w={30} /></g>)}</g>},
  {x: 80, y: 890, name: 'Gunting', role: 'untuk hujung tangkai', art: <g transform="translate(22 -58) scale(.62) rotate(-24)"><Scissors open={13} /></g>},
  {x: 560, y: 890, name: 'Vas', role: 'dengan air cetek', art: <g transform="translate(0 -168) scale(.62)"><GlassBack /><GlassFront uid="cv" level={0.26} /></g>},
];
export const Bahan: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.slots) || frame > f(11.3)) return null;
  return (
    <>
      <Header tag="BAHAN" title="Sediakan 4 ni" at={5.0} out={CUE.bahanOut} color={C.sageDeep} />
      <Svg>
        {CARDS.map((c, i) => {
          const slot = sp(frame, CUE.slots + 0.05 + i * 0.07, 15, 130), p = sp(frame, CUE.ingredients[i], 10, 150), pc = Math.min(1, p);
          const q = ramp(frame, CUE.bahanOut + i * 0.04, CUE.bahanOut + 0.33 + i * 0.04);
          if (q >= 1) return null;
          return (
            <g key={c.name} opacity={1 - q} transform={`translate(${c.x + 220} ${c.y + 205 + (1 - slot) * 120 + q * 60}) scale(${(0.8 + 0.2 * slot) * (1 + 0.05 * Math.sin(pc * Math.PI))}) rotate(${(1 - pc) * (i % 2 ? 1.6 : -1.6)})`}>
              <rect x={-220} y={-193} width={440} height={410} rx={34} fill={C.ink} opacity={0.08 * slot * pc} />
              <rect x={-220} y={-205} width={440} height={410} rx={34} fill={C.paper} opacity={slot * (0.45 + 0.55 * pc)} />
              <rect x={-211} y={-196} width={422} height={392} rx={26} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" opacity={slot} />
              <text y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={100} fill={C.kraft} opacity={(1 - Math.min(1, p * 2)) * slot}>{i + 1}</text>
              {p > 0 ? <>
                <g transform={`translate(0 ${(1 - p) * 60}) scale(${p}) rotate(${(1 - p) * -30})`}>{c.art}</g>
                <g opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${(1 - p) * 30})`} textAnchor="middle">
                  <text y={134} fontFamily={BODY} fontWeight={800} fontSize={48} fill={C.ink} letterSpacing={-1}>{c.name}</text>
                  <text y={173} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={34} fill={C.roseDeep}>{c.role}</text>
                </g>
              </> : null}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3–4. Sarung straw, potong, air cetek (00:11–00:24.4) ───────────── */
const BASE = 1312, LEN = 652, R = 122, STRAW = 440, TOP = 146; // TOP = jarak hujung straw dari kepala bunga
const CUT = 46, V = {y: 940, s: 1.05};
export const Langkah: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.bunga) || frame > f(24.5)) return null;
  const inn = sp(frame, CUE.bunga, 14, 100), out = ramp(frame, CUE.out2, CUE.out2 + 0.32);
  // Tinggi bukaan straw diukur dari hujung tangkai
  const push = ramp(frame, CUE.straw + 0.2, CUE.near + 0.2), top = lerp(-120, LEN - TOP, push), firm = Math.max(0.42, top / LEN), show = sp(frame, CUE.straw, 14, 120);
  const straight = ramp(frame, CUE.arrow, CUE.near + 0.1), perk = sp(frame, CUE.near, 8, 110);
  const bend = lerp(140, 26, straight) * (1 - Math.min(1.12, perk)) + Math.sin(t * 1.9) * (straight < 1 ? 4 : 1.2) * (frame > f(CUE.tegak) ? 0.6 : 1);
  const mood = lerp(-1, 1, Math.min(1, perk)), hop = Math.sin(Math.min(1, ramp(frame, CUE.near + 0.1, CUE.near + 0.6, (u) => u)) * Math.PI) * 16;
  const lab = (a: number, b: number) => sp(frame, a, 12, 150) * (1 - ramp(frame, b, b + 0.2));
  // Potong, kemudian vas dan air cetek
  const sIn = soft(frame, CUE.scissors), snip = sp(frame, CUE.snip, 16, 200), away = ramp(frame, CUE.snip + 0.3, CUE.snip + 0.75), cutDone = frame >= f(CUE.snip + 0.08), fall = Math.max(0, t - CUE.snip - 0.08);
  const vas = sp(frame, CUE.vas, 15, 110), level = 0.24 * ramp(frame, CUE.air, CUE.air + 0.85), cy = V.y + waterTop(0.24) * V.s, py = V.y + waterTop(0.86) * V.s;
  const lift = soft(frame, CUE.vas - 0.05) * 14, full = lab(CUE.penuh, CUE.out2);
  const CY = BASE - CUT;
  return (
    <>
      <Header tag="STEP 1" title="Sarung straw" at={11.05} out={CUE.out1} color={C.roseDeep} />
      <Header tag="STEP 2" title="Air sedikit saja" at={18.35} out={CUE.out2} color={C.roseDeep} />
      <Svg style={{opacity: (1 - out) * Math.min(1, inn * 2)}}>
        <clipPath id="ruang"><rect x={0} y={420} width={1080} height={932} /></clipPath>
        <g clipPath="url(#ruang)">
          {vas > 0 ? <g transform={`translate(540 ${V.y + (1 - vas) * 130}) scale(${V.s})`} opacity={Math.min(1, vas * 1.6)}><GlassBack /></g> : null}
          <g transform={`translate(540 ${BASE + (1 - inn) * 160 - hop + lift}) scale(${0.85 + 0.15 * inn})`}>
            {cutDone && fall < 0.6 ? <g transform={`translate(${fall * 90} ${fall * fall * 700}) rotate(${fall * 160} 0 ${-CUT / 2})`} opacity={1 - ramp(frame, CUE.snip + 0.3, CUE.snip + 0.6)}><path d={`M-10 ${-CUT + 10}L10 ${-CUT - 10}V0H-10Z`} fill={C.sageDeep} /></g> : null}
            {show > 0 ? <g transform={`translate(0 ${-top})`} opacity={Math.min(1, show * 2)}><Straw len={STRAW} back /></g> : null}
            <Stemmed len={LEN} r={R} bend={bend} firm={firm} mood={mood} cut={cutDone ? CUT : 0} />
            {show > 0 ? <g transform={`translate(0 ${-top})`} opacity={Math.min(1, show * 2)}><Straw len={STRAW} /></g> : null}
          </g>
          {vas > 0 ? <g transform={`translate(540 ${V.y + (1 - vas) * 130}) scale(${V.s})`} opacity={Math.min(1, vas * 1.6)}><GlassFront uid="s" level={level} /></g> : null}
        </g>
        {/* Anak panah naik di sepanjang tangkai */}
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const u = ((t - CUE.arrow) * 0.9 + i / 3) % 1, a = ramp(frame, CUE.arrow, CUE.arrow + 0.2) * (1 - ramp(frame, CUE.near - 0.15, CUE.near + 0.05)); return a > 0 && t > CUE.arrow ? <path key={`${d}${i}`} transform={`translate(${540 + d * 92} ${1260 - u * 330})`} d="M-30 16L0 -14L30 16" fill="none" stroke={C.roseDeep} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(u * Math.PI) * a} /> : null; }))}
        <Chip x={250} y={1240} p={lab(CUE.arrow + 0.45, CUE.near - 0.1)} text="Dari bawah" w={272} bg={C.paper} fg={C.ink} />
        <Line d={`M706 ${BASE - LEN + TOP + 34}Q640 ${BASE - LEN + TOP + 34} 578 ${BASE - LEN + TOP + 8}`} p={lab(CUE.near + 0.15, CUE.out1)} />
        <Chip x={850} y={BASE - LEN + TOP + 38} p={lab(CUE.near + 0.15, CUE.out1)} text="Dekat kepala" w={312} bg={C.paper} fg={C.ink} />
        <Mark x={760} y={600} p={lab(CUE.tegak, CUE.out1)} ok r={62} />
        {/* Gunting */}
        {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1300, 632, sIn) + away * 600} ${lerp(1120, CY - 49, sIn) - away * 90})`}><g transform="rotate(-28) scale(.98)"><Scissors open={15 - 15 * Math.min(1, snip) + 9 * away + (snip > 0 ? 0 : Math.sin(t * 9) * 3)} /></g></g> : null}
        {/* Garis paras air */}
        {(() => { const p = lab(CUE.cetek, CUE.out2); return p > 0 ? <g><path d={`M${540 - 176 * Math.min(1, p)} ${cy}H${540 + 176 * Math.min(1, p)}`} stroke={C.sageDeep} strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round" /><Chip x={844} y={cy} p={p} text="CETEK" w={224} bg={C.sageDeep} /><Mark x={990} y={cy - 46} p={p} ok r={36} /></g> : null; })()}
        {full > 0 ? <g><path d={`M${540 - 150 * Math.min(1, full)} ${py}H${540 + 150 * Math.min(1, full)}`} stroke={RED} strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round" /><Chip x={222} y={py} p={full} text="Jangan penuh" w={322} bg={RED} /></g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:24.4–00:30: tiga gerbera berdiri serentak ───────────── */
const TRIO = [{a: -21, len: 500, r: 98, hue: 34}, {a: 21, len: 500, r: 98, hue: -34}, {a: 0, len: 600, r: 112, hue: 0}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.trio)) return null;
  const inn = sp(frame, CUE.trio, 14, 110), up = sp(frame, CUE.trio + 0.35, 8, 95), Y = 940, S = 0.76;
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(540 ${Y + (1 - inn) * 120})`} opacity={Math.min(1, inn * 2)}>
          <g transform={`scale(${S})`}><GlassBack /></g>
          {TRIO.map((g, i) => { const hop = Math.abs(Math.sin(t * 2.6 + i * 0.9)) * 8 * Math.min(1, up); return (
            <g key={i} transform={`translate(${-g.a * 1.5} ${352 * S - hop}) rotate(${g.a * Math.min(1, up) + Math.sin(t * 1.7 + i) * 1.5})`}>
              <g transform={`translate(0 ${-g.len + 118})`}><Straw len={g.len - 150} w={34} back /></g>
              <Stemmed len={g.len} r={g.r} bend={(1 - up) * 118 * (g.a < 0 ? -1 : 1)} firm={0.62} mood={lerp(-1, 1, Math.min(1, up))} hue={g.hue} />
              <g transform={`translate(0 ${-g.len + 118})`}><Straw len={g.len - 150} w={34} /></g>
            </g>); })}
          <g transform={`scale(${S})`}><GlassFront uid="z" level={0.24} /></g>
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 214, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="Tegak semula!" at={24.6} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
