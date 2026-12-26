import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {Cop, Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Drop, GlassBack, GlassFront, Scissors, Vase} from './Vase';
import {Gula, Jag, Kuman, Paket, Serap, Tong, TongBelakang} from './Paket';

const lin = (u: number) => u, STOP = '#B3263A';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Tanda: React.FC<{p: number; x: number; y: number; ok?: boolean}> = ({p, x, y, ok}) => p <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={46} fill={ok ? C.sageDeep : STOP} stroke={C.paper} strokeWidth={6} /><path d={ok ? 'M-20 2L-6 17L21 -15' : 'M-16 -16L16 16M16 -16L-16 16'} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>;

/* ───────────── 1. Hook: paket hampir masuk tong, kemudian berpatah balik ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.35);
  const go = ramp(frame, CUE.buang, CUE.buang + 0.95), back = sp(frame, CUE.jangan, 13, 110), u = go * (1 - back), wob = go >= 1 && back <= 0 ? Math.sin(t * 16) * 5 : 0;
  const px = lerp(640, 850, u), py = lerp(1110, 880, u) - Math.sin(u * Math.PI) * 110, lid = ramp(frame, 0.8, 1.4) * (1 - sp(frame, CUE.jangan + 0.15, 15, 130));
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(352 1160) scale(.92) rotate(${Math.sin(t * 1.5) * 1})`}><Bouquet uid="h" wrap={WRAPPED} hero={1} middle={() => 1} small={() => 1} leaf={() => 1} /></g>
        <g transform="translate(866 1070)"><TongBelakang /></g>
        <g transform="translate(866 1070)"><Tong lid={lid} /></g>
        <g transform={`translate(${px} ${py}) rotate(${lerp(-8, 24, u) + wob}) scale(${lerp(0.98, 0.84, u) * (1 + 0.1 * Math.sin(Math.min(1, back) * Math.PI))})`}><Paket /></g>
        <Cop x={540} y={760} at={CUE.jangan} out={out} text="JANGAN!" color={STOP} size={138} />
      </Svg>
      <div style={{position: 'absolute', top: 186, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="JANGAN BUANG" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 114, color: C.ink}} />
        <Rise text="PAKET NI!" at={-0.5} out={out + 0.05} gap={0.08} style={{...big, fontSize: 168, color: C.roseDeep, marginTop: 2}} />
      </div>
    </>
  );
};

/* ───────────── 2. Isi paket ───────────── */
const ISI = [
  {name: 'Gula', role: 'untuk tenaga', art: () => <Gula />},
  {name: 'Asid', role: 'bantu serap air', art: () => <Serap />},
  {name: 'Kurang bakteria', role: 'air lebih bersih', art: (p: number) => <Kuman ban={p} />},
];
export const Isi: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.isi) || frame > f(CUE.isiOut + 0.6)) return null;
  const inn = sp(frame, CUE.isi + 0.05, 12, 110), up = sp(frame, CUE.isian[0] - 0.5, 15, 90), open = ramp(frame, CUE.koyak, CUE.koyak + 0.6), out = ramp(frame, CUE.isiOut, CUE.isiOut + 0.3);
  const S = lerp(1.95, 0.9, up), Y = lerp(880, 600, up);
  return (
    <>
      <Header tag="APA ISINYA?" title="Makanan bunga" at={4.95} out={CUE.isiOut} color={C.sageDeep} />
      <Svg>
        <g opacity={1 - out}>
          {/* Serbuk terpancut bila paket dikoyak */}
          {open > 0.3 ? Array.from({length: 26}, (_, i) => { const u = ((t - CUE.koyak - 0.25) * 0.75 + random(`a${i}`)) % 1, a = -Math.PI / 2 + (random(`b${i}`) - 0.5) * 1.9, d = u * 260 * (S / 1.4); return t - CUE.koyak - 0.25 < random(`c${i}`) * 0.4 ? null : <circle key={i} cx={540 + Math.cos(a) * d} cy={Y - 112 * S + Math.sin(a) * d * 0.7 + u * u * 110} r={(3 + random(`r${i}`) * 5) * Math.sqrt(S)} fill={[C.rose, C.paper, C.kraft][i % 3]} stroke={i % 3 === 1 ? C.kraft : 'none'} strokeWidth={2} opacity={Math.sin(u * Math.PI)} />; }) : null}
          <g transform={`translate(540 ${Y + (1 - inn) * 300}) rotate(${Math.sin(t * 2) * 2 + (open > 0 && open < 1 ? Math.sin(t * 50) * 1.5 : 0)}) scale(${S * inn})`}><Paket open={open} /></g>
        </g>
        {ISI.map((c, i) => {
          const y = 768 + i * 194, p = sp(frame, CUE.isian[i], 11, 150), q = ramp(frame, CUE.isiOut + i * 0.05, CUE.isiOut + 0.3 + i * 0.05);
          return p <= 0 || q >= 1 ? null : (
            <g key={c.name} opacity={(1 - q) * Math.min(1, p * 1.6)} transform={`translate(540 ${y + 88 + (1 - p) * 110 + q * 140}) scale(${0.5 + 0.5 * p}) translate(-440 -88)`}>
              <rect y={10} width={880} height={176} rx={34} fill={C.ink} opacity={0.08} /><rect width={880} height={176} rx={34} fill={C.paper} /><rect x={8} y={8} width={864} height={160} rx={27} fill="none" stroke={C.kraft} strokeWidth={3} strokeDasharray="10 9" />
              <g transform="translate(140 88) scale(.94)"><circle r={80} fill={i === 1 ? C.blushSoft : C.sageSoft} />{c.art(sp(frame, CUE.isian[i] + 0.55, 10, 160))}</g>
              <text x={262} y={88} fontFamily={BODY} fontWeight={800} fontSize={66} letterSpacing={-2} fill={C.ink}>{c.name}</text>
              <text x={262} y={138} fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={42} fill={C.roseDeep}>{c.role}</text>
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ───────────── 3. Step 1: basuh vas, larutkan ikut sukatan ───────────── */
export const Larut: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.larut) || frame > f(CUE.larutOut + 0.4)) return null;
  const v = sp(frame, CUE.larut + 0.05, 13, 120), vo = ramp(frame, CUE.basuhOut, CUE.basuhOut + 0.3), wash = ramp(frame, CUE.basuh, CUE.basuh + 0.85, lin), shine = sp(frame, 13.4, 10, 150);
  const j = sp(frame, CUE.jag, 14, 110), out = ramp(frame, CUE.larutOut, CUE.larutOut + 0.3), pk = sp(frame, CUE.serbuk - 0.55, 14, 110) * (1 - ramp(frame, 16.5, 16.9)), pour = ramp(frame, CUE.serbuk - 0.3, CUE.serbuk) , on = t > CUE.serbuk && t < 16.35;
  const keruh = ramp(frame, CUE.serbuk + 0.4, CUE.serbuk + 1.0) * (1 - ramp(frame, 16.5, 17.5)), garis = sp(frame, CUE.sukatan, 14, 120);
  return (
    <>
      <Header tag="STEP 1" title="Basuh vas dulu" at={12.5} out={CUE.basuhOut - 0.05} color={C.roseDeep} />
      <Header tag="STEP 1" title="Ikut sukatan paket" at={13.95} out={CUE.larutOut} color={C.roseDeep} />
      <Svg>
        {vo < 1 ? <g transform={`translate(${540 - vo * 700} ${680 + (1 - v) * 300}) scale(1.42)`} opacity={Math.min(1, v * 1.6)}>
          <GlassBack /><GlassFront uid="b" level={0.4} />
          {/* Span dan buih */}
          {Array.from({length: 22}, (_, i) => { const r = (k: string) => random(`${k}${i}`), life = ramp(frame, 12.65 + r('t') * 0.4, 12.85 + r('t') * 0.4) * (1 - ramp(frame, 13.3 + r('o') * 0.2, 13.5 + r('o') * 0.2)); return <circle key={i} cx={(r('x') - 0.5) * 270} cy={60 + r('y') * 300 - (t - 12.7) * 30} r={(12 + r('s') * 24) * life} fill="#fff" stroke="#A9D3D6" strokeWidth={4} opacity={0.92} />; })}
          <g transform={`translate(${Math.sin(wash * 14) * 76} ${100 + wash * 170}) rotate(${Math.sin(wash * 14) * 10})`} opacity={1 - ramp(frame, 13.35, 13.5)}><rect x={-62} y={-38} width={124} height={76} rx={18} fill="#F4C56B" stroke="#C98F2E" strokeWidth={5} />{[-34, 0, 32].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? -10 : 12} r={8} fill="#C98F2E" opacity={0.55} />)}</g>
          {shine > 0 ? [[150, 40, 1.4], [-150, 130, 1], [130, 320, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s * shine})`} d="M0 -30C3 -8 8 -3 30 0C8 3 3 8 0 30C-3 8 -8 3 -30 0C-8 -3 -3 -8 0 -30Z" fill={C.rose} />) : null}
        </g> : null}
        {j > 0 ? <g opacity={1 - out} transform={`translate(${lerp(1300, 510, j)} 850)`}>
          <Jag level={ramp(frame, CUE.jag + 0.2, CUE.jag + 0.9)} garis={garis} keruh={keruh} />
        </g> : null}
        {on || (t > 16.35 && t < 16.8) ? Array.from({length: 34}, (_, i) => { const u = (t * 1.7 + random(`p${i}`)) % 1, born = t - u / 1.7; if (born < CUE.serbuk || born > 16.3) return null; return <circle key={i} cx={596 + (random(`q${i}`) - 0.5) * lerp(24, 90, u)} cy={lerp(728, 1000, u * u * 0.6 + u * 0.4)} r={4 + random(`s${i}`) * 5} fill={[C.rose, '#fff', C.kraft][i % 3]} stroke={C.kraft} strokeWidth={1.5} />; }) : null}
        {pk > 0 ? <g opacity={Math.min(1, pk * 2)} transform={`translate(${lerp(1250, 700, pk)} ${632 + Math.sin(t * 18) * (on ? 6 : 0)}) rotate(${-125 * pour}) scale(1.05)`}><Paket open={1} empty={ramp(frame, 15.2, 16.4)} /></g> : null}
        <Tag x={300} y={792} p={garis * (1 - out)} text="Ikut paket" bg={C.roseDeep} size={46} rot={-3} />
        {garis > 0 ? <path d="M300 836Q300 940 338 986" fill="none" stroke={C.roseDeep} strokeWidth={8} strokeLinecap="round" strokeDasharray={170} strokeDashoffset={170 * (1 - Math.min(1, garis))} opacity={1 - out} /> : null}
        <Cop x={540} y={640} at={CUE.agak} out={CUE.larutOut} text="JANGAN AGAK!" color={STOP} size={88} rot={-5} />
      </Svg>
    </>
  );
};

/* ───────────── 4. Step 2: tukar air setiap dua hari ───────────── */
const DAYS = ['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'];
const Bulat: React.FC<{p: number; id: string; children: React.ReactNode}> = ({p, id, children}) => p <= 0.01 ? null : (
  <g transform={`translate(836 860) scale(${p})`}><circle cx={5} cy={12} r={182} fill={C.ink} opacity={0.14} /><circle r={182} fill={C.paper} /><clipPath id={id}><circle r={170} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle r={176} fill="none" stroke={C.ink} strokeWidth={9} /></g>
);
export const Tukar: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.tukar) || frame > f(CUE.tukarOut + 0.4)) return null;
  const inn = sp(frame, CUE.tukar + 0.05, 14, 110), out = ramp(frame, CUE.tukarOut, CUE.tukarOut + 0.3);
  const level = 0.85 * (1 - ramp(frame, CUE.surut, CUE.surut + 0.6) + ramp(frame, CUE.naik, CUE.naik + 0.8)), murk = frame < f(CUE.naik) ? 0.75 : 0;
  const a = sp(frame, CUE.potong, 13, 140) * (1 - ramp(frame, 22.0, 22.2)), b = sp(frame, CUE.habis, 13, 140) * (1 - ramp(frame, 23.15, 23.35)), c = sp(frame, CUE.bersih, 12, 140), cut = Math.max(0, t - CUE.snip), open = cut > 0 ? 9 * Math.min(1, cut * 3) : 16 + Math.sin(t * 9) * 3;
  return (
    <>
      <Header tag="STEP 2" title="Tukar setiap 2 hari" at={18.45} out={CUE.tukarOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(${lerp(540, 350, sp(frame, CUE.potong - 0.1, 16, 100))} ${960 + (1 - inn) * 260}) scale(.92)`} opacity={Math.min(1, inn * 1.6)}><Vase uid="v" wilt={0} level={level} murk={murk} /></g>
        {DAYS.map((d, i) => {
          const p = sp(frame, CUE.tukar + 0.25 + i * 0.05, 14, 150), on = i % 2 === 0 ? sp(frame, CUE.hari + i * 0.06, 9, 170) : 0;
          return p > 0 ? <g key={d} transform={`translate(${216 + i * 108} 484) scale(${p * (1 + 0.1 * Math.sin(Math.min(1, on) * Math.PI))})`}>
            <circle r={45} fill={on > 0.3 ? C.sageDeep : C.paper} stroke={on > 0.3 ? C.sageDeep : C.kraft} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={34} fill={on > 0.3 ? '#fff' : C.ink}>{d}</text>
            {on > 0 ? <g transform={`translate(30 -34) scale(${on * 0.44})`}><Drop /></g> : null}
          </g> : null;
        })}
        <Bulat p={a} id="ca">
          <rect x={-200} y={-200} width={400} height={400} fill={C.sageSoft} />
          <path d="M-19 -200H19V28L-19 58Z" fill={C.sage} /><path d="M-7 -200V36" stroke="#9DB6A0" strokeWidth={7} />
          <g transform={`translate(${cut * 50} ${cut * cut * 700}) rotate(${cut * 70} 0 110)`}><path d="M-19 58L19 28V128H-19Z" fill={C.sageDeep} /></g>
          <g transform={`translate(${74 + Math.max(0, cut - 0.4) * 160} 4) rotate(-38) scale(.72)`}><Scissors open={open} /></g>
        </Bulat>
        <Tag x={836} y={1086} p={a} text="Potong sedikit" size={42} />
        <Bulat p={b} id="cb"><rect x={-200} y={-200} width={400} height={400} fill={C.blushSoft} /><g transform={`rotate(${Math.sin(t * 9) * 5}) scale(.92)`}><Paket open={1} empty={1} /></g></Bulat>
        <Tag x={836} y={1086} p={b} text="Paket habis?" size={42} />
        <Bulat p={c} id="cc"><rect x={-200} y={-200} width={400} height={400} fill="#E3F1F2" /><g transform={`translate(-22 ${8 + Math.sin(t * 4) * 6})`}><Drop s={2.1} /></g><g transform={`translate(88 ${-62 + Math.sin(t * 4 + 1) * 6})`}><Drop s={0.9} /></g></Bulat>
        <Tanda p={sp(frame, CUE.bersih + 0.35, 9, 170)} x={962} y={726} ok />
        <Tag x={836} y={1086} p={c} text="Air bersih" size={46} bg={C.sageDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, 25.15, 10, 120), jump = Math.abs(Math.sin(t * 4.2)) * 18, nom = Math.sin(ramp(frame, 27.9, 28.6, lin) * Math.PI);
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform="translate(400 850) scale(.94)"><Vase uid="z" wilt={0} level={0.85} grow={(i) => sp(frame, CUE.siap + 0.05 + i * 0.05, 12, 120)} /></g>
        <ellipse cx={800} cy={1204} rx={108} ry={12} fill={C.ink} opacity={0.13 * Math.min(1, p)} />
        <g transform={`translate(800 ${1056 - jump - (1 - p) * 160}) rotate(${Math.sin(t * 4.2) * 5}) scale(${p * (1 + nom * 0.1)})`}><Paket face /></g>
        <Tag x={800} y={786} p={sp(frame, 25.6, 9, 150)} text="Simpan saya!" serif size={50} bg={C.roseDeep} rot={4} />
      </Svg>
      <div style={{position: 'absolute', top: 214, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Bunga pun nak makan!" at={24.95} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 88, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
