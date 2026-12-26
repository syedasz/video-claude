import React from 'react';
import {interpolateColors, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {NAMA, Reben, Ros, RoseDefs, Tangkai, Warna, WARNA} from './Roses';
import {Cop, Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';

const HEART = 'M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z';
const TAG = 'IKUT TRADISI';
const lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};

const Hearts: React.FC<{at: number; out: number; n?: number; colors: string[]}> = ({at, out, n = 14, colors}) => {
  const frame = useCurrentFrame(), t = frame / FPS, q = 1 - ramp(frame, out, out + 0.25);
  return t < at || q <= 0 ? null : <g>{Array.from({length: n}, (_, i) => {
    const r = (k: string) => random(`${k}${i}-${at}`), u = (t - at) * (0.42 + r('v') * 0.25) - r('d') * 0.45;
    if (u <= 0 || u >= 1) return null;
    return <path key={i} d={HEART} transform={`translate(${130 + r('x') * 820 + Math.sin(t * 2 + i) * 18} ${1180 - u * 680}) scale(${(0.7 + r('s')) * Math.min(1, u * 6)}) rotate(${(r('r') - 0.5) * 40})`} fill={colors[i % colors.length]} opacity={Math.sin(u * Math.PI) * q} />;
  })}</g>;
};
/** Cahaya berputar di belakang ros */
const Sinar: React.FC<{x: number; y: number; r: number; p: number; color: string}> = ({x, y, r, p, color}) => {
  const t = useCurrentFrame() / FPS;
  return p <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${t * 14}) scale(${p})`} opacity={0.8}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d={`M0 ${-r}V${-r - (i % 2 ? 32 : 52)}`} stroke={i % 2 ? C.kraft : color} strokeWidth={9} strokeLinecap="round" />)}</g>;
};

/* ───────────── 1. Hook: sekuntum ros bertukar warna ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.45)) return <RoseDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33);
  // merah → pink → putih → kuning → merah
  const seq: Warna[] = [...NAMA, 'merah'], step = CUE.tukar.filter((s) => t >= s).length;
  const hop = CUE.tukar.reduce((m, s) => m + Math.sin(ramp(frame, s, s + 0.4, lin) * Math.PI), 0);
  const tone = interpolateColors(frame, CUE.tukar.flatMap((s) => [s * FPS, (s + 0.3) * FPS]), seq.slice(0, 4).flatMap((w, i) => [w, seq[i + 1]]).map((w) => (w === 'putih' ? '#8D8063' : w === 'kuning' ? '#D3920F' : w === 'pink' ? '#DF6C90' : WARNA[w].tag)));
  const grow = step ? ramp(frame, CUE.tukar[step - 1], CUE.tukar[step - 1] + 0.42) : 1;
  return (
    <>
      <RoseDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(540 ${820 - q * 80}) scale(${1 - q * 0.3}) rotate(${Math.sin(t * 1.6) * 2})`}>
          <Tangkai len={430} w={22} leaf={3} />
          <g transform={`scale(${2.5 * (1 + 0.06 * hop)})`}>
            <clipPath id="sapu"><circle r={2 + 118 * grow} /></clipPath>
            <Ros c={seq[Math.max(0, step - 1)]} />
            {step ? <g clipPath="url(#sapu)"><Ros c={seq[step]} /></g> : null}
          </g>
        </g>
        {/* Titik warna */}
        {NAMA.map((w, i) => {
          const on = step % 4 === i, p = sp(frame, -0.6 + i * 0.05, 12, 140), x = i < 2 ? 140 : 940, y = i % 2 ? 1010 : 830;
          const m = sp(frame, CUE.maksud + i * 0.1, 9, 170);
          return <g key={w} transform={`translate(${x} ${y}) scale(${p * (on ? 1.18 : 1)})`}>
            <circle r={62} fill={on ? C.ink : C.paper} /><circle r={48} fill={WARNA[w].a[1]} stroke={w === 'putih' ? C.kraft : 'none'} strokeWidth={3} />
            {m > 0 ? <text y={26} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={74 * m} fill={w === 'putih' || w === 'kuning' ? C.ink : '#fff'}>?</text> : null}
          </g>;
        })}
      </Svg>
      <div style={{position: 'absolute', top: 188, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="SALAH WARNA ROS," at={-0.6} out={out} gap={0.07} style={{...big, fontSize: 91, color: C.ink}} />
        <Rise text="LAIN MAKSUD?" at={-0.5} out={out + 0.05} gap={0.07} style={{...big, fontSize: 124, color: tone, marginTop: 2}} />
      </div>
    </>
  );
};

/* ───────────── 2. Merah: cinta ───────────── */
export const Merah: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.merah) || frame > f(CUE.merahOut + 0.4)) return null;
  const inn = sp(frame, CUE.merah + 0.1, 13, 90), out = ramp(frame, CUE.merahOut, CUE.merahOut + 0.3), open = ramp(frame, CUE.bloom, CUE.bloom + 1.5), beat = t > CUE.cinta ? 1 + 0.035 * Math.sin((t - CUE.cinta) * 7) : 1;
  return (
    <>
      <Header tag={TAG} title="Ros merah" at={5.3} out={CUE.merahOut} color={WARNA.merah.tag} />
      <Svg style={{opacity: 1 - out}}>
        <path d={HEART} transform={`translate(540 850) scale(${10.5 * inn * beat})`} fill={C.paper} opacity={0.85} />
        <Sinar x={540} y={790} r={262} p={sp(frame, CUE.istimewa, 11, 120)} color={WARNA.merah.tag} />
        <g transform={`translate(540 ${790 + (1 - inn) * 90}) rotate(${Math.sin(t * 1.5) * 1.6})`} opacity={Math.min(1, inn * 1.6)}>
          <Tangkai len={500} w={19} leaf={2.6} p={inn} />
          <g transform={`scale(${2.2 * (0.8 + 0.2 * inn)})`}><Ros c="merah" open={open} /></g>
        </g>
        <Hearts at={CUE.cinta} out={CUE.merahOut} n={18} colors={[WARNA.merah.tag, C.rose, C.blush]} />
        <Cop x={540} y={1104} at={CUE.cinta} out={CUE.merahOut} text="CINTA" color={WARNA.merah.tag} size={112} />
        <Tag x={540} y={1300} p={sp(frame, CUE.istimewa, 10, 150)} text="Untuk yang istimewa" bg={WARNA.merah.tag} serif size={52} />
      </Svg>
    </>
  );
};

/* ───────────── 3. Pink, kemudian putih ───────────── */
const DUA = [
  {c: 'pink' as Warna, x: 296, at: CUE.pink, tags: [['Terima kasih', CUE.kasih], ['Rasa kagum', CUE.kagum]] as [string, number][]},
  {c: 'putih' as Warna, x: 772, at: CUE.putih, tags: [['Tulus', CUE.tulus], ['Permulaan baharu', CUE.baharu]] as [string, number][]},
];
export const Lembut: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.lembut) || frame > f(CUE.lembutOut + 0.4)) return null;
  const out = ramp(frame, CUE.lembutOut, CUE.lembutOut + 0.3), sw = ramp(frame, CUE.putih - 0.2, CUE.putih + 0.3);
  return (
    <>
      <Header tag={TAG} title="Ros pink" at={11.0} out={CUE.pinkOut} color={WARNA.pink.tag} />
      <Header tag={TAG} title="Ros putih" at={14.45} out={CUE.lembutOut} color={WARNA.putih.tag} />
      <Svg style={{opacity: 1 - out}}>
        {DUA.map((d, i) => {
          const inn = sp(frame, CUE.lembut + 0.1 + i * 0.12, 13, 100), open = ramp(frame, d.at, d.at + 1.3), act = i ? sw : 1 - sw, s = lerp(1.45, 1.75, act);
          return (
            <g key={d.c}>
              <g transform={`translate(${d.x} ${790 + (1 - inn) * 200 - act * 20}) rotate(${Math.sin(t * 1.5 + i * 2) * 1.8})`} opacity={Math.min(1, inn * 1.6)}>
                <Tangkai len={320} w={15} leaf={1.7} p={inn} />
                <g transform={`scale(${s})`}><Ros c={d.c} open={open} /></g>
              </g>
              <Sinar x={d.x} y={770} r={182} p={sp(frame, d.tags[0][1], 11, 120) * act} color={WARNA[d.c].tag} />
              {d.tags.map(([text, at], k) => <Tag key={text} x={d.x} y={1156 + k * 112} p={sp(frame, at, 10, 160)} rot={k ? 1.5 : -2} text={text} serif size={k && i ? 45 : 56} bg={k ? C.paper : WARNA[d.c].tag} fg={k ? C.ink : '#fff'} />)}
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 4. Kuning: persahabatan ───────────── */
/** Penumbuk menghala ke kanan; buku jari di x = 78 */
const Penumbuk: React.FC<{skin: string; line: string; baju: string}> = ({skin, line, baju}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={-620} y={-54} width={530} height={108} rx={20} fill={baju} stroke={C.ink} strokeOpacity={0.35} strokeWidth={4} />
    <rect x={-112} y={-62} width={40} height={124} rx={14} fill={C.paper} stroke={C.ink} strokeOpacity={0.35} strokeWidth={4} />
    <path d="M-72 -46C-40 -66 20 -74 52 -68C80 -64 86 -44 78 -34C90 -26 90 -6 79 0C90 8 88 28 77 33C84 46 72 64 50 64C10 68 -40 62 -72 46Z" fill={skin} stroke={line} strokeWidth={5} />
    <path d="M78 -34H34M79 0H30M77 33H34" stroke={line} strokeWidth={5} fill="none" />
    <path d="M-40 -48C-14 -34 4 -26 28 -24C46 -22 46 4 24 4C-4 4 -30 -4 -48 -14" fill={skin} stroke={line} strokeWidth={5} />
  </g>
);
export const Kuning: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.kuning) || frame > f(CUE.kuningOut + 0.4)) return null;
  const inn = sp(frame, CUE.kuning + 0.1, 13, 90), out = ramp(frame, CUE.kuningOut, CUE.kuningOut + 0.3), open = ramp(frame, CUE.mekar, CUE.mekar + 1.6), up = sp(frame, 21.4, 15, 90);
  const near = sp(frame, 21.5, 16, 90), hit = ramp(frame, CUE.kawan - 0.2, CUE.kawan, (u) => u * u), age = Math.max(0, t - CUE.kawan), gap = lerp(lerp(620, 90, near), 0, hit) + (age > 0 ? Math.abs(Math.sin(age * 9)) * 16 * Math.exp(-age * 3) : 0), boom = ramp(frame, CUE.kawan, CUE.kawan + 0.55, (u) => 1 - (1 - u) ** 3);
  return (
    <>
      <Header tag={TAG} title="Ros kuning" at={18.1} out={CUE.kuningOut} color={WARNA.kuning.tag} />
      <Svg style={{opacity: 1 - out}}>
        <Sinar x={540} y={790 - up * 50} r={lerp(256, 216, up)} p={sp(frame, CUE.sahabat, 11, 120)} color="#E0A21B" />
        <g transform={`translate(540 ${790 - up * 50 + (1 - inn) * 90}) rotate(${Math.sin(t * 1.5) * 1.6}) scale(${lerp(1, 0.84, up)})`} opacity={Math.min(1, inn * 1.6)}>
          <Tangkai len={lerp(480, 330, up)} w={18} leaf={2.4} p={inn} />
          <g transform={`scale(${2.15 * (0.8 + 0.2 * inn)})`}><Ros c="kuning" open={open} /></g>
        </g>
        <Tag x={540} y={lerp(1150, 1032, up)} p={sp(frame, CUE.sahabat, 8, 150)} rot={Math.sin(Math.max(0, t - CUE.sahabat) * 5) * 7 * Math.exp(-Math.max(0, t - CUE.sahabat) * 1.2) - 2} text="Persahabatan" serif size={80} bg={WARNA.kuning.tag} />
        {near > 0 ? <g>
          <g transform={`translate(${462 - gap} 1222)`}><Penumbuk skin="#E3AE86" line="#9A6443" baju={C.rose} /></g>
          <g transform={`translate(${618 + gap} 1222) scale(-1 1)`}><Penumbuk skin="#C58A5F" line="#7C4A2B" baju={C.sage} /></g>
          {boom > 0 && boom < 1 ? Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + (i - 4.5) * 0.62; return <path key={i} d={`M${540 + Math.cos(a) * lerp(70, 118, boom)} ${1222 + Math.sin(a) * lerp(70, 112, boom)}L${540 + Math.cos(a) * lerp(80, 150, boom)} ${1222 + Math.sin(a) * lerp(80, 128, boom)}`} stroke="#E0A21B" strokeWidth={11} strokeLinecap="round" opacity={1 - boom * 0.5} />; }) : null}
        </g> : null}
        <Hearts at={CUE.kawan} out={CUE.kuningOut} n={10} colors={['#F5C233', C.paper, C.rose]} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: pilih satu ───────────── */
const EMPAT: {c: Warna; x: number; y: number; text: string}[] = [{c: 'merah', x: 310, y: 580, text: 'Cinta'}, {c: 'pink', x: 770, y: 580, text: 'Terima kasih'}, {c: 'putih', x: 310, y: 970, text: 'Tulus'}, {c: 'kuning', x: 770, y: 970, text: 'Sahabat'}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.empat)) return null;
  const loop = t > CUE.cuba ? Math.floor((t - CUE.cuba) / 0.42) % 4 : -1, lu = t > CUE.cuba ? ((t - CUE.cuba) / 0.42) % 1 : 0;
  return (
    <>
      <Svg>
        <Sparkles />
        {EMPAT.map((b, i) => {
          const p = sp(frame, CUE.empat + 0.05 + i * 0.09, 12, 120), v = ramp(frame, CUE.votes[i], CUE.votes[i] + 0.4, lin), hop = Math.max(Math.sin(v * Math.PI), loop === i ? Math.sin(lu * Math.PI) * 0.8 : 0);
          return p > 0 ? <g key={b.c} transform={`translate(${b.x} ${b.y - hop * 22}) scale(${p * (1 + hop * 0.07)}) rotate(${Math.sin(t * 1.8 + i * 2) * 1.6})`}>
            <Tangkai len={200} w={12} leaf={1.45} />
            <g transform="translate(0 176) scale(.5)"><Reben s={1} color={b.c === 'putih' ? C.sage : WARNA[b.c].a[1]} /></g>
            <g transform="scale(1.24)"><Ros c={b.c} /></g>
            <Tag x={0} y={122} p={1} text={b.text} serif size={48} bg={WARNA[b.c].tag} />
          </g> : null;
        })}
      </Svg>
      <div style={{position: 'absolute', top: 206, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Awak pilih warna apa?" at={24.2} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 86, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
