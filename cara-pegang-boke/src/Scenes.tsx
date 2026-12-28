import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {BokeDekat, Fokus, FR, Kamera, Sisi, Taman, Watak} from './Watak';

const lin = (u: number) => u, MERAH = '#B3263A';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
/** Kedudukan watak dalam bingkai */
const WX = 540, WY = 980;
const Panah: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) => { const t = useCurrentFrame() / FPS; return p <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}><g transform={`translate(${Math.abs(Math.sin(t * 5)) * 14} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-58 0H44M12 -32L46 0L12 32" stroke={C.paper} strokeWidth={30} /><path d="M-58 0H44M12 -32L46 0L12 32" stroke={C.roseDeep} strokeWidth={17} /></g></g>; };

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.45)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), hit = Math.sin(ramp(frame, CUE.tutup, CUE.tutup + 0.35, lin) * Math.PI), intai = sp(frame, CUE.intai, 11, 120), shake = t > CUE.tutup && t < CUE.tutup + 0.5 ? Math.sin(t * 60) * 7 * (1 - (t - CUE.tutup) * 2) : 0;
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <Kamera id="kh" over={<Fokus x={WX + shake} y={WY - 330} r={128 + hit * 16} ok={false} p={1 - Math.min(1, intai)} />}>
          <g transform={`translate(${WX} ${WY})`}><Watak uid="h" gy={-106 - hit * 14} siku={0.55} bahu={0.5} senyum={0.35} intai={intai} /></g>
        </Kamera>
        <Tag x={300} y={590} p={sp(frame, CUE.intai + 0.15, 9, 160)} text="Hai?" serif size={74} bg={C.roseDeep} rot={-8} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="BOKE TUTUP" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 116, color: C.ink}} />
        <Rise text="MUKA?" at={-0.5} out={out + 0.05} gap={0.08} style={{...big, fontSize: 134, color: C.roseDeep}} />
      </div>
    </>
  );
};

/* ───────────── 2. Step 1: paras pinggang ───────────── */
export const Pinggang: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.pinggang) || frame > f(CUE.pinggangOut + 0.4)) return null;
  const inn = sp(frame, CUE.pinggang + 0.05, 14, 100), q = ramp(frame, CUE.pinggangOut, CUE.pinggangOut + 0.3), d = sp(frame, CUE.turun, 14, 60), g = ramp(frame, CUE.garis, CUE.garis + 0.45), x = sp(frame, CUE.dada, 10, 150), y1 = WY + 148, y0 = WY - 96, L = FR.x + 24, R = FR.x + FR.w - 24;
  return (
    <>
      <Header tag="STEP 1" title="Paras pinggang" at={5.4} out={CUE.pinggangOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kp" over={<>
            <Fokus x={WX} y={WY - 326} r={124} ok={d > 0.75} />
            {g > 0 ? <path d={`M${L} ${y1}H${lerp(L, R, g)}`} stroke={C.sageDeep} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" /> : null}
            <Tag x={288} y={y1 + 4} p={sp(frame, CUE.garis + 0.2, 10, 150)} text="Pinggang" size={46} bg={C.sageDeep} />
            {x > 0 ? <g opacity={Math.min(1, x)}><path d={`M${R} ${y0}H${lerp(R, 700, Math.min(1, x))}`} stroke={MERAH} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" /></g> : null}
            <Tag x={822} y={y0} p={x} text="Bukan dada" size={40} bg={MERAH} />
          </>}>
            <g transform={`translate(${WX} ${WY})`}><Watak uid="p" gy={lerp(-22, 148, d)} siku={0.3 * (1 - d)} bahu={0.35 * (1 - d)} senyum={lerp(0.3, 0.7, d)} /></g>
          </Kamera>
          <Panah x={830} y={WY - 210} r={90} p={sp(frame, CUE.turun - 0.35, 12, 150) * (1 - ramp(frame, CUE.garis, CUE.garis + 0.2))} />
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 3. Step 2: condong ke kamera ───────────── */
export const Condong: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.condong) || frame > f(CUE.condongOut + 0.4)) return null;
  const inn = sp(frame, CUE.condong + 0.05, 14, 100), q = ramp(frame, CUE.condongOut, CUE.condongOut + 0.3);
  const c = soft(frame, CUE.senget) , k = sp(frame, CUE.kelopak, 10, 150), kt = sp(frame, CUE.kertas, 10, 150);
  return (
    <>
      <Header tag="STEP 2" title="Condong ke depan" at={10.45} out={CUE.condongOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kc">
            <g transform={`translate(540 ${lerp(860, 800, c)}) scale(${lerp(0.98, 1.06, c) + 0.02 * Math.sin(Math.min(1, k) * Math.PI)}) rotate(${Math.sin(t * 1.3) * 1.2})`}><BokeDekat c={c} /></g>
          </Kamera>
          <Tag x={400} y={1226} p={sp(frame, 10.95, 10, 150) * (1 - ramp(frame, CUE.senget - 0.1, CUE.senget + 0.15))} text="Nampak kertas je" size={46} />
          <Fokus x={540} y={810} r={262} ok p={k * (1 - ramp(frame, CUE.kertas - 0.15, CUE.kertas))} />
          <Tag x={372} y={516} p={k} text="Kelopak nampak" serif size={54} bg="#3F8F5B" rot={-3} />
          {/* Kertas pembalut: garis penunjuk dan pangkah */}
          {kt > 0 ? <path d="M318 1196Q356 1150 400 1096" fill="none" stroke={MERAH} strokeWidth={10} strokeLinecap="round" strokeDasharray={150} strokeDashoffset={150 * (1 - Math.min(1, kt))} /> : null}
          <Tag x={342} y={1232} p={kt} text="Bukan kertas" size={46} bg={MERAH} rot={2} />
          {/* Pandangan sisi */}
          <g transform={`translate(856 1196) scale(${sp(frame, CUE.senget - 0.75, 12, 140)})`}><circle cx={5} cy={12} r={148} fill={C.ink} opacity={0.13} /><circle r={148} fill={C.paper} stroke={C.ink} strokeWidth={9} /><Sisi a={lerp(0, 38, c)} /></g>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 4. Step 3: siku rapat, bahu santai ───────────── */
export const Santai: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.santai) || frame > f(CUE.santaiOut + 0.4)) return null;
  const inn = sp(frame, CUE.santai + 0.05, 14, 100), q = ramp(frame, CUE.santaiOut, CUE.santaiOut + 0.3), s = sp(frame, CUE.siku, 14, 80), b = sp(frame, CUE.bahu, 13, 60), ps = sp(frame, 19.3, 11, 150) * (1 - ramp(frame, CUE.siku + 0.6, CUE.siku + 0.85)), pb = sp(frame, CUE.bahu - 0.25, 11, 150) * (1 - ramp(frame, CUE.relaks + 0.1, CUE.relaks + 0.3));
  return (
    <>
      <Header tag="STEP 3" title="Siku rapat" at={17.9} out={CUE.sikuOut} color={C.roseDeep} />
      <Header tag="STEP 3" title="Bahu santai" at={20.95} out={CUE.santaiOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="ks" over={<>
            <Panah x={196} y={WY + 26} r={0} p={ps} /><Panah x={884} y={WY + 26} r={180} p={ps} />
            <Panah x={326} y={WY - 290} r={90} p={pb} /><Panah x={754} y={WY - 290} r={90} p={pb} />
            <Fokus x={WX} y={WY - 326} r={124} ok p={sp(frame, CUE.relaks, 10, 150)} />
            <Tag x={286} y={1252} p={sp(frame, CUE.siku + 0.35, 10, 150)} text="Siku rapat" size={46} bg={C.sageDeep} rot={-2} />
            <Tag x={800} y={1252} p={sp(frame, CUE.relaks, 9, 130)} text="Santai..." serif size={58} bg={C.roseDeep} rot={3} />
          </>}>
            <g transform={`translate(${WX} ${WY})`}><Watak uid="s" gy={140} siku={1 - s} bahu={1 - b} senyum={lerp(0.05, 0.8, b)} /></g>
          </Kamera>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: klik, foto jadi ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const inn = sp(frame, CUE.siap + 0.05, 14, 100), foto = frame >= f(CUE.kilat + 0.07), p = sp(frame, CUE.kilat + 0.07, 11, 110), flash = ramp(frame, CUE.kilat, CUE.kilat + 0.07, lin) * (1 - ramp(frame, CUE.kilat + 0.1, CUE.kilat + 0.5));
  const PW = 640, PH = 732;
  return (
    <>
      <Svg>
        {foto ? <>
          <Sparkles />
          <g transform={`translate(540 ${810 - (1 - p) * 160}) rotate(${-4 + (1 - p) * 14 + Math.sin(t * 1.4) * 0.8}) scale(${0.8 + 0.2 * p})`}>
            <rect x={-PW / 2 + 8} y={-PH / 2 + 20} width={PW} height={PH} rx={14} fill={C.ink} opacity={0.17} /><rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx={14} fill={C.paper} stroke={C.kraft} strokeWidth={3} />
            <clipPath id="plr"><rect x={-PW / 2 + 36} y={-PH / 2 + 36} width={PW - 72} height={PH - 160} rx={6} /></clipPath>
            <g clipPath="url(#plr)"><Taman x={-PW / 2 + 36} y={-PH / 2 + 36} w={PW - 72} h={PH - 160} /><g transform="translate(0 34) scale(.72)"><Watak uid="z" gy={140} senyum={1} /></g></g>
            <text y={PH / 2 - 44} textAnchor="middle" fontFamily={DISPLAY} fontStyle="italic" fontWeight={600} fontSize={58} fill={C.roseDeep}>Hari besar awak</text>
          </g>
        </> : <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kz" over={<Fokus x={WX} y={WY - 326} r={124 - 8 * Math.abs(Math.sin(t * 6))} ok />}><g transform={`translate(${WX} ${WY})`}><Watak uid="y" gy={140} senyum={t > CUE.senyum ? 1 : 0.8} /></g></Kamera>
        </g>}
      </Svg>
      <div style={{position: 'absolute', top: 210, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Senyum!" at={23.0} out={40} gap={0.06} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 140, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
      {flash > 0 ? <AbsoluteFill style={{background: '#fff', opacity: flash}} /> : null}
    </>
  );
};
