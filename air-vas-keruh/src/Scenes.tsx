import React from 'react';
import {interpolateColors, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bau, Daun, JagTuang, Kuman, Lalat, Sabun, Setangkai, Span} from './Air';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {GlassBack, GlassFront, Scissors, Vase, waterTop} from './Vase';

const lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const BINTANG = 'M0 -30C3 -8 8 -3 30 0C8 3 3 8 0 30C-3 8 -8 3 -30 0C-8 -3 -3 -8 0 -30Z';

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.2)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), m = lerp(0.62, 1, ramp(frame, CUE.keruh, CUE.keruh + 1.3));
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(540 940) scale(.98) rotate(${Math.sin(t * 1.5) * 0.7})`}><Vase uid="h" wilt={0.2 + 0.12 * m} level={0.86} murk={m} /></g>
        <g transform="translate(540 1010)"><Bau p={lerp(0.7, 1, m)} /></g>
        <g transform="translate(236 720)"><Lalat i={0} /></g><g transform="translate(884 660)"><Lalat i={1} /></g>
        <Tag x={540} y={1130} p={sp(frame, CUE.bukan, 9, 160)} text="Bukan salah bunga!" serif size={58} bg={C.sageDeep} rot={-3} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="AIR VAS" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 128, color: C.ink}} />
        <Rise text="BERBAU?" at={-0.5} out={out + 0.05} gap={0.08} style={{...big, fontSize: 166, marginTop: 2, color: interpolateColors(frame, [f(0.35), f(1.6)], [C.roseDeep, '#7C6A35'])}} />
      </div>
    </>
  );
};

/* ───────────── 2. Punca: zum ke dalam air ───────────── */
const TANGKAI = [-190, -60, 70, 200];
const DAUNAN: [number, number, number, number][] = [[-190, 80, -58, 1.35], [-60, 150, 56, 1.5], [70, 60, -52, 1.45], [200, 170, 54, 1.3], [-60, -20, -50, 1.1], [200, 10, -58, 1.15]];
const KUMAN: [number, number, number][] = [[0, 110, 1.35], [-215, -20, 1.0], [205, 90, 1.1], [-110, 220, 1.15], [120, -50, 0.95], [-255, 130, 0.85], [30, 270, 0.9], [265, -30, 0.8], [-60, -70, 0.85], [180, 230, 0.95], [-190, 260, 0.75], [-330, 40, 0.75], [325, 110, 0.75], [70, 20, 0.7], [-140, 90, 0.7], [255, 190, 0.7]];
export const Punca: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.punca) || frame > f(CUE.puncaOut + 0.4)) return null;
  const inn = sp(frame, CUE.punca + 0.05, 14, 90), out = ramp(frame, CUE.puncaOut, CUE.puncaOut + 0.3), rp = ramp(frame, CUE.reput - 0.1, CUE.reput + 0.9), murk = ramp(frame, CUE.reput, 10);
  const tahap = [1, 2, 5, 10, 16], w = (k: number) => Math.sin(t * 2.4 + k) * 9;
  return (
    <>
      <Header tag="PUNCA 1" title="Daun terendam" at={5.1} out={CUE.daunOut} color={C.roseDeep} />
      <Header tag="PUNCA 2" title="Bakteria membiak" at={7.9} out={CUE.puncaOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        <g transform={`translate(540 890) scale(${0.35 + 0.65 * inn})`} opacity={Math.min(1, inn * 1.8)}>
          <circle cx={8} cy={16} r={424} fill={C.ink} opacity={0.12} /><circle r={420} fill={C.paper} />
          <clipPath id="kanta"><circle r={404} /></clipPath>
          <g clipPath="url(#kanta)">
            <path d={`M-420 ${-190 + w(0)}Q-210 ${-206 + w(1)} 0 ${-190 + w(2)}T420 ${-190 + w(3)}V430H-420Z`} fill={interpolateColors(murk, [0, 1], ['#CBE4E3', '#C3B480'])} />
            {TANGKAI.map((x, i) => <g key={x}><path d={`M${x} -430Q${x + 14} 0 ${x - x * 0.25} 430`} fill="none" stroke={C.sageDeep} strokeWidth={36} /><path d={`M${x} -430Q${x + 14} 0 ${x - x * 0.25} 430`} fill="none" stroke={interpolateColors(murk, [0, 1], ['#8DAA8C', '#8C9466'])} strokeWidth={26} />{i % 2 ? null : <path d={`M${x + 4} -400Q${x + 18} -100 ${x} 60`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={6} />}</g>)}
            {DAUNAN.map(([x, y, r, s], i) => <g key={i} transform={`translate(${x + 6} ${y}) rotate(${r + Math.sin(t * 1.6 + i) * 3 + rp * (r < 0 ? -26 : 26)}) scale(${s})`}><Daun reput={Math.max(0, Math.min(1, rp * 1.3 - i * 0.05))} /></g>)}
            {/* Serpihan daun */}
            {rp > 0.2 ? Array.from({length: 18}, (_, i) => { const u = (t * 0.22 + random(`s${i}`)) % 1; return <ellipse key={i} cx={(random(`x${i}`) - 0.5) * 720 + Math.sin(t + i) * 16} cy={lerp(-160, 400, u)} rx={7 + random(`r${i}`) * 7} ry={5} transform={`rotate(${i * 40 + t * 30} 0 0)`} fill="#6E5D38" opacity={0.55 * rp * Math.sin(u * Math.PI)} />; }) : null}
            {KUMAN.map(([x, y, s], i) => { const k = tahap.findIndex((n) => i < n), at = CUE.kuman[k] + (i % 5) * 0.05, p = sp(frame, at, 9, 170), src = i ? KUMAN[Math.floor(i / 2)] : [x, y]; return p > 0 ? <g key={i} transform={`translate(${lerp(src[0], x, Math.min(1, p)) + Math.sin(t * 1.7 + i) * 9} ${lerp(src[1], y, Math.min(1, p)) + Math.cos(t * 1.4 + i) * 9}) scale(${s * p})`}><Kuman i={i} /></g> : null; })}
            <path d={`M-420 ${-190 + w(0)}Q-210 ${-206 + w(1)} 0 ${-190 + w(2)}T420 ${-190 + w(3)}`} fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={9} />
          </g>
          <circle r={410} fill="none" stroke={C.ink} strokeWidth={15} /><path d="M-330 -170A372 372 0 0 1 -170 -330" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
          <g transform="translate(0 420)"><Tag x={0} y={0} p={sp(frame, CUE.reput, 9, 160) * (1 - ramp(frame, CUE.daunOut, CUE.daunOut + 0.2))} text="Mereput" serif size={60} bg="#7B5B31" /></g>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 3. Step 1 buang daun, Step 2 basuh vas ───────────── */
const TERENDAM: [number, number, number][] = [[-58, 236, -48], [54, 226, 50], [-44, 318, -62], [48, 316, 58]];
export const Basuh: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.daun) || frame > f(CUE.basuhOut + 0.4)) return null;
  const inn = sp(frame, CUE.daun + 0.05, 14, 100), o1 = ramp(frame, CUE.buangOut, CUE.buangOut + 0.3), v = sp(frame, CUE.basuh, 14, 110), out = ramp(frame, CUE.basuhOut, CUE.basuhOut + 0.3);
  const wash = ramp(frame, CUE.gosok, CUE.bilas - 0.1, lin), spOut = ramp(frame, CUE.bilas - 0.15, CUE.bilas + 0.1), rinse = ramp(frame, CUE.bilas, CUE.bilas + 0.9, lin), sabun = sp(frame, CUE.sabun - 0.35, 13, 130) * (1 - ramp(frame, CUE.bilas - 0.2, CUE.bilas)), alir = ramp(frame, CUE.bilas - 0.05, CUE.bilas + 0.12) - ramp(frame, CUE.bilas + 0.8, CUE.bilas + 0.95), pili = sp(frame, CUE.bilas - 0.3, 14, 130) * (1 - ramp(frame, 17.3, 17.5)), kilat = sp(frame, CUE.kilat, 10, 140), garis = ramp(frame, CUE.paras, CUE.paras + 0.4), SV = 1.36, VY = 790;
  return (
    <>
      <Header tag="STEP 1" title="Buang daun" at={11.15} out={CUE.buangOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Basuh vas" at={14.05} out={CUE.basuhOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {o1 < 1 ? <g opacity={(1 - o1) * Math.min(1, inn * 1.6)} transform={`translate(540 ${926 + (1 - inn) * 240}) scale(1.04)`}>
          <Vase uid="d" wilt={0.1} level={0.86} murk={0.85} />
          {TERENDAM.map(([x, y, r], i) => { const u = ramp(frame, CUE.buang[i], CUE.buang[i] + 0.6, lin), s = x < 0 ? -1 : 1; return u < 1 ? <g key={i} transform={`translate(${x * 0.3 + s * u * 420} ${y - Math.sin(u * 2.2) * 300 + u * u * 200}) rotate(${r + s * u * 240}) scale(.86)`} opacity={1 - ramp(frame, CUE.buang[i] + 0.4, CUE.buang[i] + 0.6)}><Daun reput={0.75} /></g> : null; })}
          {garis > 0 ? <g><path d={`M-215 ${waterTop(0.86)}H${lerp(-215, 215, garis)}`} stroke={C.roseDeep} strokeWidth={9} strokeDasharray="20 14" strokeLinecap="round" /><Tag x={318} y={waterTop(0.86) + 4} p={sp(frame, CUE.paras + 0.25, 10, 160)} text="Paras air" size={42} bg={C.roseDeep} /></g> : null}
        </g> : null}
        {v > 0 ? <g transform={`translate(540 ${VY + (1 - v) * 300})`} opacity={Math.min(1, v * 1.6)}>
          <g transform={`scale(${SV})`}>
            <GlassBack />
            {alir > 0 ? <g opacity={Math.min(1, alir * 2)}><path d={`M-17 -190H17L${20 + Math.sin(t * 30) * 3} 330H${-20 + Math.sin(t * 27) * 3}Z`} fill="#A9D3D6" opacity={0.85} /><path d="M-6 -186V320" stroke="#fff" strokeWidth={6} opacity={0.8} /></g> : null}
            <GlassFront uid="b" level={0.32 * Math.sin(Math.min(1, rinse) * Math.PI)} murk={0} />
            {Array.from({length: 34}, (_, i) => { const r = (k: string) => random(`${k}${i}`), y0 = -14 + r('y') * 370, life = ramp(frame, CUE.gosok + 0.1 + r('t') * 1.2, CUE.gosok + 0.35 + r('t') * 1.2) * (1 - ramp(frame, CUE.bilas + 0.1 + (y0 / 372) * 0.6, CUE.bilas + 0.35 + (y0 / 372) * 0.6)); return life > 0 ? <circle key={i} cx={(r('x') - 0.5) * 270 + Math.sin(t * 2 + i) * 3} cy={y0 + rinse * 46} r={(12 + r('s') * 24) * life} fill="#fff" stroke="#A9D3D6" strokeWidth={4} opacity={0.93} /> : null; })}
            <g transform={`translate(${Math.sin(wash * 26) * 84} ${60 + (0.5 - 0.5 * Math.cos(wash * 9.4)) * 260}) rotate(${Math.sin(wash * 26) * 12}) scale(${sp(frame, CUE.gosok - 0.25, 12, 140)})`} opacity={1 - spOut}><Span /></g>
            {kilat > 0 ? [[150, 30, 1.5], [-158, 120, 1.1], [140, 322, 1.2], [-120, 330, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s * kilat * (1 + 0.15 * Math.sin(t * 6 + i))})`} d={BINTANG} fill={C.roseDeep} stroke={C.paper} strokeWidth={4} />) : null}
          </g>
          {sabun > 0 ? <g transform={`translate(${lerp(620, 176, sabun)} -70) rotate(${-118 * Math.min(1, sabun)})`}><Sabun /></g> : null}
          {sabun > 0.8 && t > CUE.sabun ? [0, 1, 2].map((i) => { const u = (t * 2.2 + i / 3) % 1; return <circle key={i} cx={lerp(168, 60, u)} cy={-66 + u * u * 160} r={12} fill={C.blush} stroke={C.roseDeep} strokeWidth={3} opacity={1 - u * 0.4} />; }) : null}
          {pili > 0 ? <g transform={`translate(0 ${-258 - (1 - pili) * 260})`} opacity={Math.min(1, pili * 2)}><path d="M420 -44H70Q-26 -44 -26 40V52H26V44Q26 12 70 12H420Z" fill="#CBD3D0" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><path d="M190 -44V-84M150 -88H230" stroke={C.ink} strokeWidth={24} strokeLinecap="round" /><path d="M190 -44V-84M150 -88H230" stroke={C.rose} strokeWidth={13} strokeLinecap="round" /></g> : null}
        </g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 4. Step 3 potong hujung, kemudian isi air baharu ───────────── */
const TIGA = [{kind: 'mum', x: -150, r: -10, h: 590, s: 88}, {kind: 'gerbera', x: 150, r: 10, h: 590, s: 104}, {kind: 'rose', x: 0, r: 0, h: 660, s: 112}] as const;
const PT = 1200;
export const Isi: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.potong) || frame > f(CUE.isiOut + 0.4)) return null;
  const inn = sp(frame, CUE.potong + 0.05, 14, 100), o1 = ramp(frame, CUE.potongOut, CUE.potongOut + 0.3), out = ramp(frame, CUE.isiOut, CUE.isiOut + 0.3);
  const cut = Math.max(0, t - CUE.snip - 0.07), sIn = soft(frame, CUE.gunting - 0.1), snip = sp(frame, CUE.snip, 16, 200), away = ramp(frame, CUE.snip + 0.35, CUE.snip + 0.75), garis = ramp(frame, 19.05, 19.4) * (1 - ramp(frame, CUE.snip + 0.05, CUE.snip + 0.2));
  const v = sp(frame, CUE.vas, 14, 110), lv = 0.85 * ramp(frame, CUE.tuang + 0.1, CUE.tuang + 1.2, lin), jag = sp(frame, CUE.tuang - 0.5, 14, 110) * (1 - ramp(frame, CUE.tuang + 1.25, CUE.tuang + 1.6)), tilt = ramp(frame, CUE.tuang - 0.2, CUE.tuang + 0.1), alir = t > CUE.tuang && t < CUE.tuang + 1.2;
  const bunga = <g>{TIGA.map((b) => <g key={b.kind} transform={`translate(${540 + b.x} 1322) rotate(${b.r + Math.sin(t * 1.5 + b.x) * 0.5})`}><Setangkai kind={b.kind} h={b.h} r={b.s} /></g>)}</g>;
  return (
    <>
      <Header tag="STEP 3" title="Potong hujung" at={18.6} out={CUE.potongOut} color={C.roseDeep} />
      <Header tag="STEP 3" title="Isi air baharu" at={20.85} out={CUE.isiOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {o1 < 1 ? <g opacity={(1 - o1) * Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 260})`}>
          <clipPath id="atas"><path d={`M0 0H1080V${PT - 26}L0 ${PT + 26}Z`} /></clipPath><clipPath id="bawah"><path d={`M0 ${PT + 26}L1080 ${PT - 26}V1920H0Z`} /></clipPath>
          <g clipPath={cut > 0 ? 'url(#atas)' : undefined}>{bunga}</g>
          {cut > 0 && cut < 0.7 ? <g opacity={1 - ramp(frame, CUE.snip + 0.35, CUE.snip + 0.65)} transform={`translate(${cut * 40} ${cut * cut * 640}) rotate(${cut * 14} 540 1270)`}><g clipPath="url(#bawah)">{bunga}</g></g> : null}
          {garis > 0 ? <path d={`M280 ${PT + 13}L${lerp(280, 810, garis)} ${lerp(PT + 13, PT - 13, garis)}`} stroke={C.ink} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" opacity={garis} /> : null}
          {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1400, 810, sIn) - 90 * Math.min(1, snip) + away * 600} ${PT - 13}) rotate(-3) scale(1.12)`}><Scissors open={snip > 0 ? 15 - 15 * Math.min(1, snip) + 10 * away : 15 + Math.sin(t * 9) * 2} /></g> : null}
        </g> : null}
        {v > 0 ? <g>
          {alir ? <path d={`M728 806Q640 800 556 960`} fill="none" stroke="#8FC4C9" strokeWidth={28 + Math.sin(t * 30) * 3} strokeLinecap="round" /> : null}
          <g transform={`translate(424 ${936 + (1 - v) * 260}) scale(1.02)`} opacity={Math.min(1, v * 1.6)}><Vase uid="i" wilt={0} level={lv} grow={(i) => sp(frame, CUE.vas + 0.05 + i * 0.03, 13, 120)} /></g>
          {alir ? <path d={`M728 806Q640 800 552 940`} fill="none" stroke="#C6E4E6" strokeWidth={14} strokeLinecap="round" /> : null}
          {jag > 0 ? <g opacity={Math.min(1, jag * 2)} transform={`translate(${lerp(1300, 728, jag)} 800) rotate(${-38 * tilt})`}><JagTuang /></g> : null}
        </g> : null}
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap ───────────── */
const PILIH = [{text: 'Semalam!', x: 208, y: 700, r: -6, bg: C.sageDeep}, {text: 'Minggu lepas', x: 836, y: 830, r: 5, bg: C.roseDeep}, {text: 'Dah lupa...', x: 212, y: 1040, r: 4, bg: C.ink}];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const shine = sp(frame, CUE.burst + 0.1, 10, 130);
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform="translate(540 848) scale(.94)">
          <Vase uid="z" wilt={0} level={0.86} grow={(i) => sp(frame, CUE.siap + 0.05 + i * 0.05, 12, 120)} />
          {[[132, 200, 1.4], [-134, 300, 1.1], [70, 320, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s * shine * (1 + 0.2 * Math.sin(t * 5 + i * 2))})`} d={BINTANG} fill="#fff" stroke={C.roseDeep} strokeWidth={4} />)}
        </g>
        {PILIH.map((b, i) => <Tag key={b.text} x={b.x} y={b.y + Math.sin(t * 2 + i * 2) * 8} p={sp(frame, CUE.pilihan[i], 9, 150)} text={b.text} serif size={52} bg={b.bg} rot={b.r} />)}
      </Svg>
      <div style={{position: 'absolute', top: 206, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Jernih semula!" at={23.85} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 118, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
