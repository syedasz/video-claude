import React from 'react';
import {Img, random, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS, SCENES} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Header, Pills, PriceTag, Rise, Sparkles, Svg} from './Shared';
import {Scissors} from './Vase';

const lin = (u: number) => u;
const inScene = (frame: number, id: keyof typeof SCENES) => frame >= f(SCENES[id][0] - 0.25) && frame <= f(SCENES[id][1] + 0.1);
const GOLD = '#C99A4B';

/* ───────────── Hamper: gambar sebenar daripada poster, belon ialah lapisan berasingan ─────────────
   Koordinat (0..512, 0..1100) ikut potongan poster. */
export const Hamper: React.FC<{sway?: number; belon?: number; children?: React.ReactNode}> = ({sway = 1, belon = 1, children}) => {
  const t = useCurrentFrame() / FPS;
  return (
    <div style={{position: 'absolute', width: 512, height: 1100}}>
      <Img src={staticFile('img/belon.png')} style={{position: 'absolute', left: 205, top: 0, width: 307, height: 330, transformOrigin: '132px 322px', opacity: Math.min(1, belon * 2), transform: `rotate(${Math.sin(t * 1.7) * 3.2 * sway}deg) scale(${belon})`}} />
      <Img src={staticFile('img/hamper.png')} style={{position: 'absolute', left: 0, top: 0, width: 512, height: 1100}} />
      <Img src={staticFile('img/ros.png')} style={{position: 'absolute', left: 290, top: 985, width: 222}} />
      {children}
    </div>
  );
};
/** Kamera: titik (cx, cy) hamper diletakkan di (x, y) pada skrin dengan skala s */
const Cam: React.FC<{cx: number; cy: number; s: number; x: number; y: number; rot?: number; pivot?: [number, number]; opacity?: number; children: React.ReactNode}> = ({cx, cy, s, x, y, rot = 0, pivot = [253, 1077], opacity = 1, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 512, height: 1100, transformOrigin: '0 0', opacity, transform: `translate(${x - cx * s}px, ${y - cy * s}px) scale(${s})`}}>
    <div style={{position: 'absolute', width: 512, height: 1100, transformOrigin: `${pivot[0]}px ${pivot[1]}px`, transform: `rotate(${rot}deg)`}}>{children}</div>
  </div>
);
const Chip: React.FC<{x: number; y: number; p: number; text: string; bg?: string; fg?: string; size?: number}> = ({x, y, p, text, bg = C.ink, fg = '#fff', size = 40}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, background: bg, color: fg, fontFamily: BODY, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: '-0.02em', padding: '12px 26px 15px', borderRadius: 40, whiteSpace: 'nowrap', boxShadow: '0 7px 0 rgba(43,33,30,.13)'}}>{text}</div>
);
const Mark: React.FC<{x: number; y: number; p: number; ok?: boolean; r?: number}> = ({x, y, p, ok, r = 50}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}>
    <circle r={50} fill={ok ? C.sageDeep : C.rose} stroke="#fff" strokeWidth={7} />
    <path d={ok ? 'M-22 1L-6 18L24 -17' : 'M-18 -18L18 18M18 -18L-18 18'} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ───────────── Hook 00:00–00:04.7 ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, out = 4.4;
  if (frame > f(4.85)) return null;
  const q = ramp(frame, out, out + 0.35), p = sp(frame, -0.7, 13, 90);
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  const left = soft(frame, CUE.badge - 0.25);
  return (
    <>
      <Cam cx={256} cy={1077} s={0.845 * (1 - 0.35 * q) * (0.9 + 0.1 * p) * (1 + 0.012 * t) } x={lerp(540, 430, left)} y={1366} opacity={1 - q} rot={Math.sin(t * 1.3) * 0.7}><Hamper sway={1.5} belon={sp(frame, -0.5, 10, 90)} /></Cam>
      <Svg><PriceTag at={CUE.badge} out={out} x={850} y={860} size={1.12} top="" main="4" below="RAHSIA" /></Svg>
      <div style={{position: 'absolute', top: 168, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="KOTAK BUNGA" at={-0.5} out={out} gap={0.08} style={{...big, fontSize: 118, color: C.ink}} />
        <Rise text="NAMPAK MEWAH" at={-0.4} out={out} gap={0.08} style={{...big, fontSize: 108, color: C.roseDeep, marginTop: 4}} />
      </div>
    </>
  );
};

/* ───────────── Mawar putih: kelopak luar boleh dilipat satu demi satu ───────────── */
const petalD = (l: number, w: number) => `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
const RINGS = [[6, 100, 64], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const;
const WhiteRose: React.FC<{open: (ring: number, i: number) => number}> = ({open}) => (
  <g>
    <defs>
      <linearGradient id="wA" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#D8BE97" /><stop offset="0.55" stopColor="#F4E8D3" /><stop offset="1" stopColor="#FFFCF5" /></linearGradient>
      <linearGradient id="wB" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" stopColor="#CDB088" /><stop offset="0.55" stopColor="#EEDDC2" /><stop offset="1" stopColor="#FFF8EC" /></linearGradient>
    </defs>
    {RINGS.map(([n, l, w], k) => Array.from({length: n}, (_, i) => {
      const o = open(k, i), s = lerp(0.6, 1, o), curl = Math.sin(Math.min(1, Math.max(0, o)) * Math.PI);
      return (
        <g key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 37}) scale(${s * (1 + 0.1 * curl)} ${s})`}>
          <path d={petalD(l, w)} transform="translate(2 5)" fill={C.ink} opacity={0.09} />
          <path d={petalD(l, w)} fill={`url(#${k % 2 ? 'wB' : 'wA'})`} stroke="#BFA077" strokeOpacity={0.7} strokeWidth={1.2} />
          {k === 0 && o > 0.6 ? <path d={`M${-w * 0.5} ${-l * 0.9}Q0 ${-l * 1.02} ${w * 0.45} ${-l * 0.92}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={(o - 0.6) * 2} /> : null}
        </g>
      );
    }))}
    <circle r={17} fill="#E9D3AE" /><path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke="#B08C5C" strokeWidth={2.6} strokeLinecap="round" />
  </g>
);
const LEAF = 'M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z';

/* ───────────── Tip 1: segarkan mawar 00:04.7–00:18.7 ───────────── */
const CUT = 1150, END = 1232, WATER = 850;
export const Segar: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (!inScene(frame, 'segar')) return null;
  const inn = sp(frame, 4.75, 12, 100), m = soft(frame, CUE.potong - 0.2), out = ramp(frame, 18.35, 18.7);
  const petalAt = (i: number) => CUE.fold + i * 0.48;
  const mid = ramp(frame, CUE.fold + 1.5, CUE.bloom + 0.6);
  const open = (k: number, i: number) => k === 0 ? sp(frame, petalAt(i), 13, 90) : k === 1 ? lerp(0.35, 1, sp(frame, CUE.fold + 0.7 + i * 0.5, 14, 90)) : lerp(0.75, 1, mid);
  const hy = lerp(880, 610, m), hs = lerp(3.45, 1.35, m) * (1 + 0.05 * sp(frame, CUE.bloom, 9, 120) * (1 - m));
  const glass = sp(frame, CUE.potong - 0.05, 15, 100), stemP = soft(frame, CUE.potong);
  const snip = sp(frame, CUE.snip, 16, 200), cutDone = frame >= f(CUE.snip + 0.1), fall = Math.max(0, t - CUE.snip - 0.1), away = ramp(frame, CUE.snip + 0.45, CUE.snip + 0.95), sIn = soft(frame, CUE.scissors);
  const ang = sp(frame, CUE.angle, 13, 140) * (1 - ramp(frame, 15.95, 16.2)), wave = Math.sin(t * 2.6) * 5;
  const tap = (i: number) => ramp(frame, petalAt(i) - 0.25, petalAt(i) + 0.4, lin);
  const chip = sp(frame, 6.1, 13, 140) * (1 - ramp(frame, CUE.bloom - 0.1, CUE.bloom + 0.1)), chip2 = sp(frame, CUE.bloom + 0.15, 10, 150) * (1 - ramp(frame, 12.4, 12.65));
  return (
    <>
      <Header tag="1 • KESEGARAN" title="Segarkan mawar" at={4.9} out={12.4} color={C.sageDeep} />
      <Header tag="1 • DALAM AIR" title="Potong serong" at={12.85} out={16.0} color={C.roseDeep} />
      <Header tag="1 • ELAK BAKTERIA" title="Buang daun bawah" at={16.25} out={18.35} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {/* Bekas air */}
        {glass > 0 ? <g transform={`translate(0 ${(1 - glass) * 160})`} opacity={Math.min(1, glass * 1.5)}>
          <ellipse cx={548} cy={1326} rx={270} ry={20} fill={C.ink} opacity={0.12} />
          <path d="M296 740L330 1290Q334 1322 366 1322H714Q746 1322 750 1290L784 740Z" fill={C.paper} opacity={0.75} />
          <path d={`M${302} ${WATER + wave}Q420 ${WATER - wave * 2} 540 ${WATER}T778 ${WATER - wave}L747 1290Q744 1318 714 1318H366Q336 1318 333 1290Z`} fill="#BFE0E2" opacity={0.8} />
        </g> : null}
        {/* Batang */}
        {stemP > 0 ? <g>
          <g transform={cutDone ? `translate(${fall * 40} ${Math.min(70, fall * fall * 260)}) rotate(${Math.min(62, fall * 80)} 540 ${END})` : undefined} opacity={Math.max(0, stemP * 12 - 11)}><path d={`M527 ${CUT + 13}L553 ${CUT - 13}V${END}H527Z`} fill={C.sageDeep} /></g>
          <path d={`M527 ${hy}V${lerp(hy, CUT + 13, stemP)}L553 ${lerp(hy, CUT - 13, stemP)}V${hy}Z`} fill={C.sage} />
          <path d={`M535 ${hy}V${lerp(hy, CUT - 14, stemP)}`} stroke="#9DB6A0" strokeWidth={5} opacity={0.8} />
          {cutDone ? <path d={`M527 ${CUT + 13}L553 ${CUT - 13}`} stroke="#E6F0CF" strokeWidth={8} strokeLinecap="round" /> : null}
          {([[1, 768, 0], [-1, 806, 0], [-1, 960, 1], [1, 1040, 2]] as const).map(([d, y, low], i) => {
            const p = sp(frame, CUE.potong + 0.25 + i * 0.06, 12, 140), go = low ? ramp(frame, CUE.leafOff + low * 0.32 - 0.32, CUE.leafOff + 0.75 + low * 0.32) : 0, warn = low ? ramp(frame, CUE.daun, CUE.daun + 0.25) * (1 - go) : 0;
            return go >= 1 || p <= 0 ? null : <g key={i} opacity={1 - Math.max(0, go * 2 - 1)} transform={`translate(${540 + d * (10 + go * 420)} ${y - Math.sin(go * Math.PI) * 260}) rotate(${d * (58 + go * 230)}) scale(${1.65 * p})`}>
              <path d={LEAF} fill={`url(#${i % 2 ? 'leafA' : 'leafB'})`} stroke={C.rose} strokeWidth={3.5 * warn} strokeDasharray="5 4" /><path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.6} strokeWidth={1.8} /></g>;
          })}
        </g> : null}
        {/* Mawar */}
        {m < 0.5 && chip > 0 ? <circle cx={540} cy={880} r={226} fill="none" stroke={C.sageDeep} strokeWidth={5} strokeDasharray="14 14" opacity={Math.min(1, chip) * sp(frame, CUE.fold, 14, 120)} /> : null}
        <g transform={`translate(540 ${hy}) rotate(${Math.sin(t * 1.4) * 2}) scale(${hs * inn})`}><WhiteRose open={open} /></g>
        {/* Anak panah lipat keluar pada setiap kelopak */}
        {m < 0.05 ? Array.from({length: 6}, (_, i) => { const u = tap(i); return u > 0 && u < 1 ? (
          <g key={i} transform={`translate(540 880) rotate(${i * 60})`} opacity={Math.sin(u * Math.PI)}><g transform={`translate(0 ${-262 - u * 90})`}><path d="M-34 46C-34 6 -20 -14 14 -18M-8 -40L18 -18L-4 8" fill="none" stroke={C.roseDeep} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></g></g>) : null; }) : null}
        {/* Kaca di hadapan */}
        {glass > 0 ? <g transform={`translate(0 ${(1 - glass) * 160})`} opacity={Math.min(1, glass * 1.5)} fill="none">
          <path d={`M302 ${WATER + wave}Q420 ${WATER - wave * 2} 540 ${WATER}T778 ${WATER - wave}`} stroke="#7FB6BB" strokeWidth={5} />
          <path d="M296 740L330 1290Q334 1322 366 1322H714Q746 1322 750 1290L784 740" stroke={C.sage} strokeWidth={8} strokeLinejoin="round" />
          <path d="M336 800L358 1180" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.75} />
          {Array.from({length: 9}, (_, i) => { const u = (t * (0.35 + random(`b${i}`) * 0.3) + random(`c${i}`)) % 1; return <circle key={i} cx={390 + random(`x${i}`) * 300} cy={1290 - u * (1290 - WATER - 20)} r={5 + random(`r${i}`) * 7} stroke="#fff" strokeWidth={3} opacity={Math.sin(u * Math.PI) * 0.9} />; })}
        </g> : null}
        {/* Sudut 45° */}
        {ang > 0 ? <g opacity={Math.min(1, ang * 2)}>
          <path d={`M${540 - 105 * ang} ${CUT + 105 * ang}L${540 + 105 * ang} ${CUT - 105 * ang}`} stroke={C.rose} strokeWidth={7} strokeDasharray="15 12" strokeLinecap="round" />
          <path d={`M540 ${CUT - 78}A78 78 0 0 1 595 ${CUT - 55}`} fill="none" stroke={C.ink} strokeWidth={5} />
          <g transform={`translate(420 ${CUT - 62}) scale(${ang})`}><rect x={-82} y={-46} width={164} height={92} rx={28} fill={C.ink} /><text y={21} x={5} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={60} fill={C.blush}>45°</text></g>
        </g> : null}
        {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1300, 622, sIn) + away * 600} ${lerp(980, CUT - 82, sIn) - away * 120}) rotate(${(1 - sIn) * 20})`}><g transform="rotate(-45) scale(.98)"><Scissors open={15 - 15 * Math.min(1, snip) + 9 * away + (snip > 0 ? 0 : Math.sin(t * 9) * 3)} /></g></g> : null}
      </Svg>
      <Chip x={540} y={1300} p={chip} text="Kuncup rapat" bg={C.paper} fg={C.ink} />
      <Chip x={540} y={1300} p={chip2} text="Kembang & mewah" bg={C.roseDeep} />
      <Chip x={890} y={WATER} p={sp(frame, CUE.daun, 13, 150) * (1 - out)} text="Paras air" bg={C.paper} fg={C.ink} size={36} />
      <Svg style={{opacity: 1 - out}}><Mark x={690} y={1010} p={sp(frame, CUE.leafOff + 1.05, 10, 160)} ok r={44} /></Svg>
    </>
  );
};

/* ───────────── Tip 2: ruffle 00:18.7–00:29.8 ───────────── */
const STEPS = [
  {img: 't1', name: 'Potong tulle', w: 212 / 248}, {img: 't2', name: 'Pinkan & staple', w: 202 / 216},
  {img: 't3', name: 'Susun berlapis', w: 201 / 214}, {img: 't4', name: 'Cucuk pada span', w: 225 / 242},
];
export const Ruffle: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (!inScene(frame, 'ruffle')) return null;
  const inn = sp(frame, 18.65, 14, 90), go = ramp(frame, CUE.cards - 0.15, CUE.cards + 0.25), out = 29.5, puff = sp(frame, CUE.volume, 8, 90);
  return (
    <>
      <Header tag="2 • TULLE & ORGANZA" title="Ruffle kembang" at={18.85} out={out} color={C.roseDeep} />
      {go < 1 ? <>
        <div style={{position: 'absolute', left: 60, top: 450, width: 960, height: 890, borderRadius: 44, overflow: 'hidden', background: C.blushSoft, border: `8px solid ${C.paper}`, boxSizing: 'border-box', opacity: 1 - go, transform: `scale(${(0.8 + 0.2 * inn) * (1 - 0.12 * go)}) rotate(${(1 - inn) * -4}deg)`}}>
          <Cam cx={500} cy={660} s={1.8 + 0.08 * (t - 18.7)} x={950} y={450}><Hamper /></Cam>
        </div>
        <Svg style={{opacity: 1 - go}}>{[-1, 1].map((d) => { const u = puff; return u > 0 ? <g key={d} transform={`translate(${540 + d * (330 + 40 * Math.sin(t * 7) * 0.4 + 20 * u)} 930) scale(${d * u} ${u})`}><path d="M-60 0H46M14 -36L50 0L14 36" fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M-60 0H46M14 -36L50 0L14 36" fill="none" stroke={C.roseDeep} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g> : null; })}</Svg>
        <Chip x={540} y={1250} p={puff * (1 - go)} text="Kolar tulle yang bervolume" bg={C.ink} size={44} />
      </> : null}
      {STEPS.map((s, i) => {
        const slot = sp(frame, CUE.cards + i * 0.07, 14, 130), p = sp(frame, CUE.step[i], 11, 140), q = ramp(frame, out + i * 0.03, out + 0.3 + i * 0.03), pc = Math.min(1, p);
        if (slot <= 0 || q >= 1) return null;
        const next = CUE.step[i + 1] ?? 99, live = t >= CUE.step[i] && t < next, last = i === 3 ? Math.sin(ramp(frame, CUE.keliling, CUE.keliling + 0.5, lin) * Math.PI) : 0;
        return (
          <div key={s.img} style={{position: 'absolute', left: i % 2 ? 550 : 60, top: 446 + (i >> 1) * 454, width: 470, height: 434, borderRadius: 34, background: C.paper, overflow: 'hidden', boxShadow: '0 10px 0 rgba(43,33,30,.09)', opacity: Math.min(1, slot * 2) * (1 - q), zIndex: live ? 2 : 1,
            transform: `translateY(${(1 - slot) * 140 + q * 120}px) scale(${(0.85 + 0.15 * slot) * (1 + 0.05 * Math.sin(pc * Math.PI) + 0.03 * last)})`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 470, height: 336, overflow: 'hidden', background: C.kraftSoft}}>
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.kraft}}>{i + 1}</div>
              {p > 0 ? <Img src={staticFile(`img/${s.img}.jpg`)} style={{position: 'absolute', left: 0, width: 470, top: -((470 / s.w - 336) * [0.45, 0.6, 0.45, 0.25][i]), opacity: Math.min(1, p * 2), transform: `scale(${1.28 - 0.24 * p + 0.012 * Math.min(4, t - CUE.step[i])})`}} /> : null}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 98, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 20, boxSizing: 'border-box', background: live ? C.roseDeep : C.paper}}>
              <div style={{width: 58, height: 58, borderRadius: 30, background: live ? '#fff' : C.roseDeep, color: live ? C.roseDeep : '#fff', fontFamily: DISPLAY, fontWeight: 900, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 4, boxSizing: 'border-box'}}>{i + 1}</div>
              <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 43, letterSpacing: '-0.03em', color: live ? '#fff' : C.ink, opacity: 0.35 + 0.65 * pc, whiteSpace: 'nowrap'}}>{s.name}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

/* ───────────── Tip 3: seimbangkan berat 00:29.8–00:40.7 ───────────── */
const BOX = {l: 270, r: 810, top: 930, bot: 1290, ry: 56};
const STONES: [number, number, number][] = [[330, 1268, 44], [414, 1288, 46], [502, 1296, 45], [590, 1296, 47], [676, 1286, 45], [752, 1266, 43], [370, 1218, 42], [458, 1232, 44], [546, 1238, 45], [634, 1234, 43], [716, 1216, 42], [500, 1190, 38], [590, 1192, 39]];
export const Berat: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (!inScene(frame, 'berat')) return null;
  const inn = sp(frame, 29.75, 13, 90), go = ramp(frame, CUE.cutaway - 0.2, CUE.cutaway + 0.15), out = ramp(frame, 40.35, 40.7);
  const w = Math.max(0, t - CUE.wobble), tilt = 11 * Math.sin(w * 3.6) * Math.min(1, w * 1.6);
  const box = sp(frame, CUE.cutaway, 14, 100), foam = sp(frame, CUE.span, 13, 80), foamY = lerp(560, 1010, foam), grip = sp(frame, CUE.ketat, 10, 150);
  const bel = soft(frame, CUE.belon), tegak = sp(frame, CUE.tegak, 8, 90), lean = (1 - Math.min(1.15, tegak)) * (12 + 3 * Math.sin(t * 4)) + Math.sin(t * 1.8) * 1.2 * Math.min(1, tegak);
  const {l, r, top, bot, ry} = BOX, cx = 540, rx = (r - l) / 2, sy = (1 - bel) * -70;
  const squeeze = Math.sin(t * 8) * 7;
  return (
    <>
      <Header tag="3 • JANGAN TUMBANG" title="Imbangkan berat" at={29.95} out={40.3} color={C.sageDeep} />
      {go < 1 ? <Cam cx={253} cy={1077} s={0.82 * (0.4 + 0.6 * inn)} x={540} y={1345} rot={tilt} pivot={[253 + (tilt > 0 ? 165 : -165), 1070]} opacity={Math.min(1, inn * 2) * (1 - go)}><Hamper sway={2.4} /></Cam> : null}
      {go < 1 ? <Svg style={{opacity: 1 - go}}>{[-1, 1].map((d) => { const p = sp(frame, 30.5 + (d > 0 ? 0 : 0.35), 11, 140); return p > 0 ? <g key={d} transform={`translate(${540 + d * 330} 720) scale(${d * p} ${p})`}><path d="M-20 -110C60 -80 92 -10 78 70M40 38L77 76L112 36" fill="none" stroke={C.rose} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g> : null; })}</Svg> : null}
      {box > 0 ? <div style={{position: 'absolute', inset: 0, opacity: (1 - out) * Math.min(1, box * 1.5), transform: `translateY(${(1 - box) * 70}px)`}}>
        <Svg>
          <ellipse cx={cx + 6} cy={bot + ry - 6} rx={rx + 24} ry={34} fill={C.ink} opacity={0.14} />
          <path d={`M${l} ${top}A${rx} ${ry} 0 0 1 ${r} ${top}V${bot - 14}A${rx} ${ry} 0 0 1 ${l} ${bot - 14}Z`} fill="#3A3634" />
          <ellipse cx={cx} cy={bot - 14} rx={rx} ry={ry} fill="#2A2624" />
        </Svg>
        {/* Belon: batang masuk di belakang span */}
        {bel > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 1080px', opacity: Math.min(1, bel * 2.5), transform: `translateY(${sy}px) rotate(${lean}deg)`}}>
          <Svg><path d="M540 745V1120" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><path d="M540 745V1120" stroke="#CFC6BC" strokeWidth={4} strokeLinecap="round" transform="translate(4 0)" /></Svg>
          <Img src={staticFile('img/belon.png')} style={{position: 'absolute', left: 540 - 132 * 1.02, top: 750 - 322 * 1.02, width: 307 * 1.02}} />
        </div> : null}
        <Svg>
          {/* Batu hiasan jatuh satu demi satu */}
          {STONES.map(([x, y, rr], i) => { const s0 = CUE.batu + i * 0.075, u = ramp(frame, s0, s0 + 0.34, (k) => k * k), b = Math.max(0, t - s0 - 0.34), hop = b > 0 && b < 0.2 ? Math.sin((b / 0.2) * Math.PI) * 14 : 0; return u > 0 ? (
            <g key={i} transform={`translate(${x} ${lerp(430, y - 12, u) - hop}) rotate(${(1 - u) * 140 + i * 40})`} opacity={Math.min(1, u * 5)}><ellipse rx={rr} ry={rr * 0.8} fill={['#E8E4DC', '#D9D3C8', '#F3F0EA'][i % 3]} stroke="#A79F92" strokeWidth={4} /><ellipse cx={-rr * 0.25} cy={-rr * 0.28} rx={rr * 0.35} ry={rr * 0.18} fill="#fff" opacity={0.8} /></g>) : null; })}
          {/* Span bunga */}
          {foam > 0 ? <g transform={`translate(0 ${foamY - 1010})`} opacity={Math.min(1, foam * 3)}>
            <path d={`M${l + 8} 980A${rx - 8} ${ry - 4} 0 0 1 ${r - 8} 980V1140A${rx - 8} ${ry - 4} 0 0 1 ${l + 8} 1140Z`} fill="#4F6E55" />
            <ellipse cx={cx} cy={980} rx={rx - 8} ry={ry - 4} fill="#6B8D70" />
            {Array.from({length: 46}, (_, i) => <circle key={i} cx={l + 30 + random(`fx${i}`) * (r - l - 60)} cy={1040 + random(`fy${i}`) * 110} r={3 + random(`fr${i}`) * 3} fill="#3D5843" opacity={0.6} />)}
            {bel > 0.55 ? <><ellipse cx={540} cy={968} rx={20} ry={7} fill="#2F4634" /><path d="M540 900V966" stroke="#fff" strokeWidth={14} opacity={bel > 0.98 ? 1 : 0} transform={`rotate(${lean} 540 1080)`} /></> : null}
          </g> : null}
          {/* Dinding kotak dipotong: garis luar dan bibir hadapan */}
          <path d={`M${l} ${top}V${bot - 14}A${rx} ${ry} 0 0 0 ${r} ${bot - 14}V${top}`} fill="none" stroke={C.ink} strokeWidth={16} strokeLinejoin="round" />
          <path d={`M${l} ${bot - 26}A${rx} ${ry} 0 0 0 ${r} ${bot - 26}V${bot - 8}A${rx} ${ry} 0 0 1 ${l} ${bot - 8}Z`} fill={C.ink} />
          <path d={`M${l} ${top}A${rx} ${ry} 0 0 1 ${r} ${top}`} fill="none" stroke={C.ink} strokeWidth={16} opacity={foam > 0.6 ? 0 : 1} />
          {/* Tekanan ketat dari kiri dan kanan */}
          {grip > 0 ? [-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * (372 + squeeze)} 1070) scale(${-d * grip} ${grip})`} opacity={1 - ramp(frame, CUE.belon + 0.6, CUE.belon + 0.9)}><path d="M-52 0H38M8 -32L42 0L8 32" fill="none" stroke={C.rose} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
          <Mark x={800} y={620} p={sp(frame, CUE.tegak + 0.35, 10, 160)} ok r={56} />
        </Svg>
        <Chip x={540} y={1236} p={sp(frame, CUE.batu + 1.0, 12, 150)} text="Batu hiasan" bg={C.paper} fg={C.ink} />
        <Chip x={540} y={1098} p={sp(frame, CUE.ketat, 12, 150)} text="Span ketat" bg={C.sageDeep} />
        <Chip x={254} y={820} p={sp(frame, CUE.belon + 0.75, 12, 150)} text="Batang belon" bg={C.roseDeep} size={38} />
      </div> : null}
    </>
  );
};

/* ───────────── Tip 4: sentuhan akhir 00:40.7–00:52.4 ───────────── */
export const Akhir: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (!inScene(frame, 'akhir')) return null;
  const inn = sp(frame, 40.65, 14, 90), out = ramp(frame, 52.05, 52.4);
  // kamera: seluruh hamper → tulle dan bunga → pita → kad
  const a = ramp(frame, 42.6, 43.3), b = ramp(frame, CUE.pita - 0.1, CUE.pita + 0.65), c = ramp(frame, CUE.kad - 0.15, CUE.kad + 0.55);
  const mix = (k: [number, number, number, number]) => lerp(lerp(lerp(k[0], k[1], a), k[2], b), k[3], c);
  const cx = mix([256, 226, 208, 372]), cy = mix([545, 580, 850, 900]), s = mix([0.78, 1.42, 2.0, 1.95]) * (1 + 0.004 * (t - 40.7));
  const X = mix([472, 561, 472, 683]), Y = 447;
  const at = (x: number, y: number): [number, number] => [60 + X + (x - cx) * s, 446 + Y + (y - cy) * s];
  const bottle = sp(frame, CUE.spray - 0.45, 13, 100) * (1 - ramp(frame, CUE.pita - 0.35, CUE.pita - 0.05));
  const puff = [0, 0.65, 1.3].reduce((n, d) => Math.max(n, Math.sin(ramp(frame, CUE.spray + d, CUE.spray + d + 0.3, lin) * Math.PI)), 0);
  const off = 1 - ramp(frame, CUE.pita - 0.3, CUE.pita), T = at(120, 712), R = at(300, 610), K = at(395, 415), L = at(205, 950), G = at(396, 925);
  const ring = (p: number, x: number, y: number, rx: number, ry: number) => p > 0 ? <ellipse cx={x} cy={y} rx={rx * s * (1.4 - 0.4 * p)} ry={ry * s * (1.4 - 0.4 * p)} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray="22 16" strokeDashoffset={-t * 40} strokeLinecap="round" opacity={Math.min(1, p)} /> : null;
  const lg = sp(frame, CUE.logo, 12, 120) * (1 - ramp(frame, CUE.kad - 0.3, CUE.kad)), kd = sp(frame, CUE.kad + 0.3, 12, 120);
  return (
    <>
      <Header tag="4 • PREMIUM TOUCH" title="Sentuhan akhir" at={40.85} out={52.0} color={C.roseDeep} />
      <div style={{position: 'absolute', left: 60, top: 446, width: 960, height: 896, borderRadius: 44, overflow: 'hidden', background: `radial-gradient(circle at 50% 40%, #FFF6EC, ${C.blushSoft})`, border: `8px solid ${C.paper}`, boxSizing: 'border-box', opacity: 1 - out, transform: `scale(${(0.82 + 0.18 * inn) * (1 - 0.1 * out)}) rotate(${(1 - inn) * 4}deg)`, boxShadow: '0 12px 0 rgba(43,33,30,.08)'}}>
        {/* bokeh */}
        {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`bx${i}`) * 900, top: random(`by${i}`) * 800, width: 60 + random(`bs${i}`) * 90, height: 60 + random(`bs${i}`) * 90, borderRadius: 100, background: '#fff', opacity: 0.28 + 0.2 * Math.sin(t * 1.6 + i)}} />)}
        <Cam cx={cx} cy={cy} s={s} x={X} y={Y}><Hamper /></Cam>
      </div>
      <Svg style={{opacity: 1 - out}}>
        {/* Botol wangian */}
        {bottle > 0 ? <g transform={`translate(${lerp(-160, 170, bottle)} ${1150 + puff * 8}) rotate(${4 - puff * 6})`}>
          <rect x={-62} y={-70} width={124} height={190} rx={26} fill={C.paper} stroke={C.ink} strokeWidth={7} /><path d="M-55 -5H55V94Q55 113 36 113H-36Q-55 113 -55 94Z" fill={C.blush} /><rect x={-24} y={-104} width={48} height={36} fill={GOLD} stroke={C.ink} strokeWidth={6} />
          <path d={`M-44 ${-150 + puff * 14}H38L58 ${-132 + puff * 14}V${-112 + puff * 8}H-44Z`} fill={C.ink} strokeLinejoin="round" /><path d="M0 26C-22 10 -18 -8 0 4C18 -8 22 10 0 26Z" transform="translate(0 38) scale(1.1)" fill={C.roseDeep} />
        </g> : null}
        {[0, 0.65, 1.3].map((d, j) => Array.from({length: 16}, (_, i) => { const u = ramp(frame, CUE.spray + d + random(`m${i}`) * 0.12, CUE.spray + d + 0.75 + random(`m${i}`) * 0.3, (k) => 1 - (1 - k) ** 2), g = (random(`g${i}${j}`) - 0.5) * 0.85; return u > 0 && u < 1 ? <circle key={`${j}${i}`} cx={236 + Math.cos(g) * u * 270} cy={1030 + Math.sin(g) * u * 250} r={5 + random(`k${i}`) * 9} fill="#fff" stroke={C.blush} strokeWidth={2.5} opacity={1 - u * u} /> : null; }))}
        <g opacity={off}>
          <Mark x={T[0] + 120} y={T[1] + 20} p={sp(frame, CUE.tulle, 10, 160)} ok r={54} />
          <Mark x={R[0]} y={R[1]} p={sp(frame, CUE.noBunga, 9, 170)} r={58} />
          <Mark x={K[0]} y={K[1]} p={sp(frame, CUE.noCoklat, 9, 170)} r={58} />
        </g>
        {ring(lg, L[0], L[1], 98, 66)}
        {ring(kd, G[0], G[1], 88, 138)}
      </Svg>
      <Chip x={T[0] + 150} y={T[1] + 118} p={sp(frame, CUE.tulle + 0.1, 12, 150) * off} text="Tulle sahaja" bg={C.sageDeep} />
      <Chip x={540} y={1282} p={lg} text="Logo hadap depan" bg={C.ink} size={44} />
      <Chip x={400} y={1282} p={kd * (1 - out)} text="Kad ucapan eksklusif" bg={C.ink} size={44} />
    </>
  );
};

/* ───────────── Siap 00:52.4–01:00 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, a = SCENES.siap[0] - 0.1;
  if (frame < f(a)) return null;
  const p = sp(frame, a, 12, 90), lg = sp(frame, CUE.follow - 0.1, 11, 120), pulse = 1 + 0.02 * Math.sin(t * 3);
  return (
    <>
      <Svg><Sparkles /></Svg>
      <Cam cx={253} cy={1077} s={0.775 * p} x={lerp(540, 380, lg)} y={1222} rot={Math.sin(t * 1.3) * 0.7}><Hamper sway={1.5} belon={sp(frame, a + 0.25, 9, 90)} /></Cam>
      <div style={{position: 'absolute', left: 640, top: 690, width: 350, height: 350, borderRadius: 180, overflow: 'hidden', border: `8px solid ${C.paper}`, boxSizing: 'border-box', transform: `scale(${lg * pulse}) rotate(${(1 - lg) * 50}deg)`, boxShadow: '0 14px 30px rgba(43,33,30,.22)', background: C.paper}}>
        <Img src={staticFile('img/logo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
      </div>
      <div style={{position: 'absolute', top: 168, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="Sentuhan kecil," at={52.65} out={70} style={{fontFamily: DISPLAY, fontStyle: 'italic', fontWeight: 600, fontSize: 74, lineHeight: 1.1, color: C.roseDeep}} />
        <Rise text="kesan yang besar!" at={53.8} out={70} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 102, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
