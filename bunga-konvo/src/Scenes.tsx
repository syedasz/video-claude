import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Boke, BokeDefs, TITIK, Warna} from './Boke';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {campurJubah, Fokus, JUBAH, Kamera, Taman, Topi, Watak} from './Watak';

const lin = (u: number) => u, MERAH = '#B3263A', HIJAU = '#3F8F5B';
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const WX = 540, WY = 1036, GY = 120;
/** Warna boke pada masa t: senarai [warna, saat bertukar] */
const rona = (frame: number, awal: Warna, tukar: [Warna, number][]) => {
  let a = awal, b: Warna | undefined, p = 0;
  for (const [w, s] of tukar) { if (frame < f(s)) break; if (b) a = b; b = w; p = ramp(frame, s, s + 0.45); }
  return {a, b, p};
};
/** Cip warna di sisi */
const Cip: React.FC<{x: number; y: number; p: number; on: boolean; w: Warna; text: string}> = ({x, y, p, on, w, text}) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p * (on ? 1.1 : 0.94)})`}><circle cx={3} cy={8} r={60} fill={C.ink} opacity={0.15} /><circle r={60} fill={on ? C.ink : C.paper} /><circle r={48} fill={TITIK[w][0]} />{TITIK[w][1] ? <path d="M0 -48A48 48 0 0 1 0 48Z" fill={TITIK[w][1]} /> : null}
    <g transform="translate(0 84)"><rect x={-text.length * 10.5 - 18} y={-24} width={text.length * 21 + 36} height={48} rx={24} fill={C.paper} stroke={C.kraft} strokeWidth={3} /><text y={12} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={34} fill={C.ink}>{text}</text></g></g>
);

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.7)) return <BokeDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.33), s = sp(frame, CUE.sama, 11, 140), e = sp(frame, CUE.sama + 0.4, 9, 160);
  return (
    <>
      <BokeDefs />
      <Svg style={{opacity: 1 - q}}>
        <Kamera id="kh" over={<>
          <Fokus x={WX} y={WY - 32} r={186 + 8 * Math.sin(t * 5)} ok={false} p={sp(frame, -0.4, 12, 140) * (1 - Math.min(1, s))} />
          <Tag x={806} y={776} p={sp(frame, CUE.mana, 9, 160) * (1 - Math.min(1, s))} text="Mana bunga?" serif size={54} bg={C.roseDeep} rot={5} />
          {s > 0 ? <g transform={`translate(540 1206) scale(${s})`}><rect x={-356} y={-92} width={712} height={184} rx={92} fill={C.paper} stroke={C.ink} strokeWidth={7} />
            {[['Jubah', -200], ['Bunga', 178]].map(([n, x]) => <g key={n} transform={`translate(${x} 0)`}><circle cx={-66} r={56} fill={JUBAH.gelap.isi} stroke={C.kraft} strokeWidth={5} /><text x={4} y={16} fontFamily={BODY} fontWeight={800} fontSize={44} fill={C.ink}>{n}</text></g>)}
            <g transform={`scale(${e})`}><circle r={43} fill={MERAH} /><path d="M-19 -10H19M-19 10H19" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g></g> : null}
        </>}>
          <g transform={`translate(${WX} ${WY})`}><Watak gy={GY} jubah={JUBAH.gelap} senyum={0.3}><Boke uid="h" a="gelap" /></Watak></g>
        </Kamera>
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="BUNGA KONVO" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 106, color: C.ink}} />
        <div style={{...big, fontSize: 128, color: C.roseDeep, height: 134, overflow: 'hidden', opacity: 1 - ramp(frame, out + 0.05, out + 0.3)}}>
          {'TENGGELAM?'.split('').map((ch, i) => { const k = Math.sin(ramp(frame, CUE.tenggelam + i * 0.05, CUE.tenggelam + 1.5 + i * 0.05, lin) * Math.PI); return <span key={i} style={{display: 'inline-block', transform: `translateY(${k * 74}px) rotate(${k * (i % 2 ? 7 : -7)}deg)`}}>{ch}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Jubah gelap → warna cerah ───────────── */
export const Gelap: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(CUE.gelap) || frame > f(CUE.gelapOut + 0.4)) return null;
  const inn = sp(frame, CUE.gelap + 0.05, 14, 100), q = ramp(frame, CUE.gelapOut, CUE.gelapOut + 0.3), W: [Warna, string][] = [['kuning', 'Kuning'], ['putih', 'Putih'], ['pink', 'Pink cerah']], r = rona(frame, 'gelap', W.map(([w], i) => [w, CUE.pilih[i]])), idx = CUE.pilih.filter((s) => frame >= f(s)).length - 1;
  return (
    <>
      <Header tag="JUBAH GELAP" title="Pilih warna cerah" at={5.55} out={CUE.gelapOut} color={C.ink} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kg" over={<>
            {W.map(([w, n], i) => <Cip key={w} x={226} y={620 + i * 212} p={sp(frame, CUE.pilih[i], 10, 160)} on={idx === i} w={w} text={n} />)}
            <Fokus x={WX + 20} y={WY - 32} r={196} ok p={sp(frame, CUE.jelas, 10, 150)} />
            <Tag x={748} y={1256} p={sp(frame, CUE.jelas + 0.15, 9, 150)} text="Bunga jelas!" serif size={56} bg={HIJAU} rot={-3} />
          </>}>
            <g transform={`translate(${WX + 20} ${WY})`}><Watak gy={GY} jubah={JUBAH.gelap} senyum={idx < 0 ? 0.4 : frame > f(CUE.jelas) ? 1 : 0.8}><Boke uid="g" {...r} /></Watak></g>
          </Kamera>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 3. Jubah terang → warna lembut ───────────── */
export const Terang: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.terang) || frame > f(CUE.terangOut + 0.4)) return null;
  const inn = sp(frame, CUE.terang + 0.05, 14, 100), q = ramp(frame, CUE.terangOut, CUE.terangOut + 0.3), W: [Warna, string][] = [['putih', 'Putih'], ['krim', 'Krim'], ['pastel', 'Pastel']], r = rona(frame, 'merah', W.map(([w], i) => [w, CUE.lembut[i]])), idx = CUE.lembut.filter((s) => frame >= f(s)).length - 1;
  const j = campurJubah(JUBAH.merah, JUBAH.biru, ramp(frame, CUE.biru, CUE.biru + 0.4)), age = Math.max(0, t - CUE.damai);
  return (
    <>
      <Header tag="JUBAH TERANG" title="Pilih warna lembut" at={11.3} out={CUE.terangOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kt" over={<>
            <Tag x={806} y={820} p={sp(frame, 12.4, 9, 150) * (1 - ramp(frame, CUE.lembut[0] - 0.25, CUE.lembut[0]))} text="Bersaing!" serif size={56} bg={MERAH} rot={6} />
            {W.map(([w, n], i) => <Cip key={w} x={226} y={620 + i * 212} p={sp(frame, CUE.lembut[i], 10, 160)} on={idx === i} w={w} text={n} />)}
            <Tag x={724} y={1256} p={sp(frame, CUE.damai, 8, 150)} text="Tak bersaing" serif size={56} bg={HIJAU} rot={Math.sin(age * 6) * 7 * Math.exp(-age * 1.8) - 3} />
          </>}>
            <g transform={`translate(${WX + 20} ${WY})`}><Watak gy={GY} jubah={j} tudung="#F5EBDD" senyum={idx < 0 ? 0.35 : t > CUE.damai ? 1 : 0.8}><Boke uid="t" {...r} /></Watak></g>
          </Kamera>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 4. Petua: reben ikut jubah ───────────── */
export const RebenBabak: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.reben) || frame > f(CUE.rebenOut + 0.4)) return null;
  const inn = sp(frame, CUE.reben + 0.05, 14, 100), q = ramp(frame, CUE.rebenOut, CUE.rebenOut + 0.3), z = sp(frame, 19.0, 16, 70), S = lerp(1, 1.46, z), k = ramp(frame, CUE.tukar, CUE.tukar + 0.4), j = campurJubah(JUBAH.merah, JUBAH.biru, k), tie = sp(frame, CUE.ikat, 9, 150), dah = frame >= f(CUE.ikat + 0.06);
  const X = WX - 0, Y = lerp(WY, 960, z), rx = X, ry = Y + (GY - 50) * S, jx = X + 176 * S * 0.98, jy = Y - 30 * S, garis = ramp(frame, CUE.jubah + 0.35, CUE.ikat), cincin = sp(frame, CUE.jubah, 11, 150);
  return (
    <>
      <Header tag="PETUA FLORIST" title="Ulang pada reben" at={18.2} out={CUE.rebenOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(0 ${(1 - inn) * 180})`} opacity={Math.min(1, inn * 1.6)}>
          <Kamera id="kr" over={<>
            {cincin > 0 ? <g transform={`translate(${jx} ${jy}) scale(${cincin})`}><circle r={52} fill={j.isi} stroke={C.paper} strokeWidth={9} /><circle r={62 + ((t * 40) % 24)} fill="none" stroke={C.paper} strokeWidth={5} opacity={1 - ((t * 40) % 24) / 24} /></g> : null}
            {garis > 0 ? <path d={`M${jx} ${jy + 58}Q${jx + 20} ${ry - 10} ${rx + 158} ${ry}`} fill="none" stroke={C.paper} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - garis} /> : null}
            <Tag x={798} y={jy - 100} p={cincin} text="Warna jubah" size={42} />
            <Tag x={292} y={1238} p={sp(frame, CUE.ikat + 0.1, 10, 150)} text="Warna reben" size={42} />
            <Tag x={752} y={1252} p={sp(frame, CUE.sepadan, 9, 150)} text="Sepadan!" serif size={62} bg={HIJAU} rot={-3} />
          </>}>
            <g transform={`translate(${X} ${Y}) scale(${S})`}><Watak gy={GY} jubah={j} tudung="#F5EBDD" senyum={0.9}><g transform="translate(0 -100)"><Boke uid="r" a="putih" reben={dah ? j.isi : C.paper} rs={1.12 + 0.2 * Math.sin(Math.min(1, tie) * Math.PI)} /></g></Watak></g>
          </Kamera>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: geng konvo ───────────── */
const GENG = [{j: JUBAH.merah, w: 'putih', x: 262, y: 1010, s: 0.68, td: '#F5EBDD'}, {j: JUBAH.biru, w: 'pastel', x: 818, y: 1010, s: 0.68, td: '#F8DCE2'}, {j: JUBAH.gelap, w: 'kuning', x: 540, y: 1046, s: 0.76, td: '#DDE7DC'}] as const;
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.05, 13, 100), F = {x: 70, y: 452, w: 940, h: 762};
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(540 833) scale(${0.8 + 0.2 * p}) translate(-540 -833)`} opacity={Math.min(1, p * 1.7)}>
          <rect x={F.x + 6} y={F.y + 16} width={F.w} height={F.h} rx={40} fill={C.ink} opacity={0.14} /><clipPath id="gg"><rect {...{x: F.x, y: F.y, width: F.w, height: F.h}} rx={40} /></clipPath>
          <g clipPath="url(#gg)"><Taman {...F} />
            {GENG.map((g, i) => { const l = sp(frame, CUE.siap + 0.2 + i * 0.1, 12, 120), hop = Math.abs(Math.sin(t * 3.4 + i * 1.1)) * 12 * (t > CUE.lambung ? 1 : 0); return <g key={i} transform={`translate(${g.x} ${g.y + (1 - l) * 300 - hop}) scale(${g.s})`}><Watak gy={GY} jubah={g.j} tudung={g.td} topi={t < CUE.lambung + i * 0.12} senyum={1}><Boke uid={`s${i}`} a={g.w} reben={g.j.isi} rs={1.15} /></Watak></g>; })}
          </g>
          <rect x={F.x} y={F.y} width={F.w} height={F.h} rx={40} fill="none" stroke={C.paper} strokeWidth={16} />
          {/* Topi dilambung berulang kali */}
          {GENG.map((g, i) => { const s = CUE.lambung + i * 0.12, hy = g.y - 446 * g.s; if (t < s) return null; const u = ((t - s) / 1.5) % 1, naik = Math.sin(u * Math.PI); return <g key={i} transform={`translate(${g.x + Math.sin(u * 6.28) * 16} ${hy - 26 - naik * 116}) rotate(${Math.sin(u * 6.28 + i) * 24}) scale(${g.s * 0.86})`}><Topi ayun={Math.sin(t * 9) * 2} /></g>; })}
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 214, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Jubah awak warna apa?" at={23.5} out={40} gap={0.05} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 82, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
