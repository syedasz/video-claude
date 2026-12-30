import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, SERIF} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';

const lin = (u: number) => u, img = (n: string) => staticFile(`img/${n}.jpg`);
type Cam = [skala: number, x: number, y: number];
/** Titik bunga (px, bingkai 1080x1920) yang muncul satu demi satu */
const P = (a: [number, number, number][]) => a.map(([x, y, r]) => [x * 2.5, y * 2.5, r * 2.5]);
const PUTIH = P([[187, 382, 34], [264, 421, 26], [96, 247, 34], [286, 295, 36], [225, 410, 38], [342, 260, 32], [96, 332, 32], [183, 272, 32], [364, 358, 32], [150, 192, 26], [374, 300, 34], [143, 403, 28], [229, 248, 24], [309, 322, 20]]);
const UNGU = P([[104, 214, 38], [328, 214, 36], [305, 395, 42]]);

/** Satu syot foto: kamera bergerak perlahan dari `dari` ke `ke`. atas = gambar kedua yang muncul melalui titik bunga */
const Syot: React.FC<{a: number; b: number; src: string; dari: Cam; ke: Cam; first?: boolean; filter?: string; atas?: {src: string; titik: number[][]; at: number; dur: number}; children?: React.ReactNode}> = ({a, b, src, dari, ke, first, filter, atas, children}) => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (t < a - 0.2 || t > b + 0.2) return null;
  const u = Math.max(0, Math.min(1, (t - a) / (b - a))), m = first ? 1 : ramp(frame, a - 0.17, a + 0.1), z = lerp(dari[0], ke[0], u) * (1 + 0.1 * (1 - m)), x = lerp(dari[1], ke[1], u), y = lerp(dari[2], ke[2], u);
  const penuh: React.CSSProperties = {position: 'absolute', inset: 0, width: 1080, height: 1920, objectFit: 'cover'};
  const mask = atas?.titik.map(([px, py, r], i) => { const s = atas.at + (i / Math.max(1, atas.titik.length - 1)) * atas.dur, p = sp(frame, s, 14, 150), R = Math.max(0.01, r * p); return `radial-gradient(circle at ${px}px ${py}px, #000 ${R * 0.86}px, transparent ${R}px)`; }).join(',');
  const siap = atas && t > atas.at + atas.dur + 0.7;
  return (
    <AbsoluteFill style={{opacity: m, overflow: 'hidden', filter}}>
      <div style={{position: 'absolute', width: 1080, height: 1920, transform: `translate(${x}px, ${y}px) scale(${z}) rotate(${Math.sin(t * 0.7) * 0.25}deg)`, transformOrigin: '50% 40%'}}>
        <Img src={img(src)} style={penuh} />
        {atas ? <Img src={img(atas.src)} style={{...penuh, ...(siap ? {} : {maskImage: mask, WebkitMaskImage: mask})}} /> : null}
        {/* Kilauan kecil bila setiap bunga muncul */}
        {atas ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{atas.titik.map(([px, py, r], i) => { const s = atas.at + (i / Math.max(1, atas.titik.length - 1)) * atas.dur, k = ramp(frame, s, s + 0.55, lin); return k > 0 && k < 1 ? <circle key={i} cx={px} cy={py} r={r * (0.7 + k * 0.7)} fill="none" stroke="#fff" strokeWidth={7 * (1 - k)} opacity={1 - k} /> : null; })}</svg> : null}
      </div>
      {children}
    </AbsoluteFill>
  );
};

/** Teks serif putih, perkataan demi perkataan */
const Teks: React.FC<{text: string; at: number; out: number; y: number; size: number; italic?: boolean; berat?: number; color?: string}> = ({text, at, out, y, size, italic, berat = 600, color = '#fff'}) => {
  const frame = useCurrentFrame(), q = ramp(frame, out - 0.15, out + 0.05);
  if (frame < f(at) || q >= 1) return null;
  return (
    <div style={{position: 'absolute', top: y, left: 60, right: 60, textAlign: 'center', fontFamily: SERIF, fontWeight: berat, fontStyle: italic ? 'italic' : undefined, fontSize: size, lineHeight: 1.12, color, opacity: 1 - q, textShadow: '0 3px 22px rgba(20,10,4,.75), 0 2px 5px rgba(20,10,4,.6)', whiteSpace: 'nowrap'}}>
      {text.split(' ').map((w, i) => { const p = ramp(frame, at + i * 0.09, at + 0.4 + i * 0.09); return <React.Fragment key={i}><span style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined}}>{w}</span>{' '}</React.Fragment>; })}
    </div>
  );
};
const Nombor: React.FC<{n: number; at: number; out: number}> = ({n, at, out}) => {
  const frame = useCurrentFrame(), p = sp(frame, at, 11, 160), q = ramp(frame, out - 0.15, out + 0.05);
  return p > 0 && q < 1 ? <div style={{position: 'absolute', left: 540 - 58, top: 1022, width: 116, height: 116, borderRadius: 60, border: '4px solid #fff', background: 'rgba(30,18,10,.38)', color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 68, lineHeight: '104px', textAlign: 'center', transform: `scale(${p})`, opacity: 1 - q}}>{n}</div> : null;
};
/** Bar nisbah warna: utama paling panjang, aksen paling pendek */
const Bar: React.FC = () => {
  const frame = useCurrentFrame(), on = sp(frame, CUE.banyak, 16, 120), q = ramp(frame, 23.6, 23.85), W = 720;
  if (on <= 0 || q >= 1) return null;
  const seg = [[C.pic, 0.62, ramp(frame, CUE.banyak + 0.1, CUE.banyakTeks + 0.5)], [C.putih, 0.28, ramp(frame, CUE.tambah + 0.1, 12.8)], [C.ungu, 0.1, ramp(frame, CUE.aksen, CUE.sikit + 0.1)]] as const;
  return <div style={{position: 'absolute', left: 540 - W / 2, top: 1376, width: W, height: 34, borderRadius: 20, background: 'rgba(255,255,255,.25)', border: '4px solid rgba(255,255,255,.95)', overflow: 'hidden', display: 'flex', opacity: Math.min(1, on) * (1 - q), boxShadow: '0 4px 20px rgba(0,0,0,.4)'}}>{seg.map(([c, w, p]) => <div key={c} style={{width: `${w * p * 100}%`, background: c}} />)}</div>;
};

const Bokeh: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{mixBlendMode: 'screen'}}>{Array.from({length: 16}, (_, i) => { const r = (k: string) => random(`${k}${i}`), s = 10 + r('s') * 46, y = 1960 - ((r('y') * 2100 + t * (30 + r('v') * 46)) % 2100); return <div key={i} style={{position: 'absolute', left: r('x') * 1080 + Math.sin(t * 0.7 + i) * 30, top: y, width: s, height: s, borderRadius: s, background: '#FFE6C2', filter: `blur(${s / 7}px)`, opacity: (0.12 + 0.2 * r('o')) * (0.6 + 0.4 * Math.sin(t * 1.8 + i * 2))}} />; })}</AbsoluteFill>;
};
const Bulat: React.FC<{src: string; pos: string; label?: string; p: number; d: number; warna: string}> = ({src, pos, label, p, d, warna}) => (
  <div style={{width: d, textAlign: 'center', transform: `translateY(${(1 - p) * 60}px) scale(${p})`}}>
    <div style={{width: d, height: d, borderRadius: d, border: `${d * 0.035}px solid #fff`, boxSizing: 'border-box', overflow: 'hidden', boxShadow: `0 0 0 ${d * 0.03}px ${warna}, 0 14px 34px rgba(0,0,0,.45)`}}><Img src={img(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} /></div>
    {label ? <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: '#fff', marginTop: 18, textShadow: '0 3px 14px rgba(0,0,0,.8)', whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
const TIGA = [['dekat-pic', '100% 14%', C.pic], ['dekat-putih', '50% 38%', C.putih], ['dekat-ungu', '50% 32%', C.ungu]] as const;

const HookTeks: React.FC = () => {
  const frame = useCurrentFrame();
  return <>
    {frame < f(5.4) ? <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 44, opacity: 1 - ramp(frame, 5.15, 5.35)}}>{TIGA.map(([s, pos, w], i) => <Bulat key={s} src={s} pos={pos} warna={w} d={280} p={sp(frame, CUE.titik[i], 11, 150)} label={['Utama', 'Sokongan', 'Aksen'][i]} />)}</div> : null}
    <Teks text="Warna boke" at={-1} out={CUE.kelabu} y={1090} size={128} berat={700} /><Teks text="tak ngam?" at={-1} out={CUE.kelabu} y={1232} size={140} italic />
    <Teks text="3 warna je" at={CUE.titik[0]} out={5.35} y={1190} size={132} berat={700} />
  </>;
};
const Hook: React.FC = () => {
  const frame = useCurrentFrame(), k = ramp(frame, CUE.kelabu - 0.1, CUE.kelabu + 0.3);
  return <>
    <Syot first a={0} b={1.85} src="campur" dari={[1.02, 0, 0]} ke={[1.1, 0, 10]} />
    <Syot a={1.85} b={CUE.kelabu} src="campur" dari={[1.5, 70, 90]} ke={[1.62, -70, 100]} filter={`hue-rotate(${Math.sin(Math.max(0, frame / FPS - CUE.ngam) * 11) * 38}deg) saturate(1.2)`} />
    <Syot a={CUE.kelabu} b={5.35} src="campur" dari={[1.12, 0, 0]} ke={[1.18, 0, 0]} filter={`grayscale(${k * 0.9}) blur(${k * 9}px) brightness(${1 - k * 0.3})`} />
  </>;
};

export const Babak: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Hook />
      <Syot a={5.35} b={8.4} src="dekat-pic" dari={[1.2, -60, 40]} ke={[1.06, 0, 0]} />
      <Syot a={8.4} b={10.3} src="utama" dari={[1.26, 0, -50]} ke={[1.12, 0, -80]} />
      <Syot a={10.3} b={14.25} src="utama" dari={[1.12, 0, -80]} ke={[1.2, 0, -76]} atas={{src: 'putih', titik: PUTIH, at: CUE.tambah, dur: 1.5}} />
      <Syot a={14.25} b={CUE.jelas} src="dekat-putih" dari={[1.05, 0, 0]} ke={[1.16, 20, 20]} />
      <Syot a={CUE.jelas} b={18.1} src="putih" dari={[1.42, 40, 10]} ke={[1.14, 0, -80]} />
      <Syot a={18.1} b={22.1} src="putih" dari={[1.12, 0, -80]} ke={[1.22, 0, -76]} atas={{src: 'siap', titik: UNGU, at: CUE.aksen, dur: 0.75}} />
      <Syot a={22.1} b={23.8} src="dekat-ungu" dari={[1.04, 0, 0]} ke={[1.18, 0, 40]} />
      <Syot a={23.8} b={30} src="siap" dari={[1.12, 0, -100]} ke={[1.22, 0, -120]} />
      <Bokeh />
      {/* Bayang di atas dan bawah supaya teks jelas */}
      <AbsoluteFill style={{background: 'linear-gradient(rgba(25,14,6,.3) 0%, rgba(25,14,6,0) 18%, rgba(25,14,6,0) 46%, rgba(25,14,6,.5) 68%, rgba(25,14,6,.62) 100%)'}} />
      <HookTeks />
      <Nombor n={1} at={5.7} out={10.25} /><Teks text="Warna utama" at={CUE.utama} out={10.25} y={1156} size={112} berat={700} /><Teks text="paling banyak" at={CUE.banyakTeks} out={10.25} y={1284} size={66} italic />
      <Nombor n={2} at={10.55} out={18.05} /><Teks text="Warna sokongan" at={12.12} out={18.05} y={1156} size={104} berat={700} /><Teks text="yang lembut" at={12.5} out={14.2} y={1284} size={66} italic /><Teks text="contoh: putih" at={14.36} out={15.7} y={1284} size={66} italic /><Teks text="warna utama lebih jelas" at={16.15} out={18.05} y={1284} size={62} italic />
      <Nombor n={3} at={18.45} out={23.75} /><Teks text="Warna aksen" at={CUE.aksen} out={23.75} y={1156} size={112} berat={700} /><Teks text="sikit je" at={CUE.sikit} out={22.05} y={1284} size={70} italic /><Teks text="contoh: ungu" at={22.2} out={23.75} y={1284} size={66} italic />
      <Bar />
      {/* Penutup */}
      {frame > f(23.9) ? <>
        <Teks text="Pic + Putih + Ungu" at={CUE.warna[0]} out={40} y={1010} size={92} berat={700} />
        <div style={{position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>{TIGA.map(([s, pos, w], i) => <Bulat key={s} src={s} pos={pos} warna={w} d={132} p={sp(frame, CUE.warna[i], 11, 150)} />)}</div>
        <div style={{position: 'absolute', top: 1312, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 20}}>
          {([['SAVE', CUE.save], ['KOMEN', CUE.cuba], ['FOLLOW', CUE.follow]] as const).map(([n, hit], i) => { const p = sp(frame, CUE.pills + i * 0.12, 11, 150), h = frame / FPS - hit, pul = h > 0 && h < 0.5 ? Math.sin((h / 0.5) * Math.PI) : 0; return <div key={n} style={{padding: '0 34px', height: 84, lineHeight: '80px', borderRadius: 50, border: '3px solid #fff', boxSizing: 'border-box', background: pul > 0 ? `rgba(255,255,255,${0.25 + pul * 0.6})` : 'rgba(30,18,10,.42)', color: pul > 0.45 ? C.ink : '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, letterSpacing: '.05em', transform: `scale(${p * (1 + pul * 0.09)})`}}>{n}</div>; })}
        </div>
      </> : null}
      <div style={{position: 'absolute', top: 150, right: 56, width: 196, height: 196, borderRadius: 100, overflow: 'hidden', opacity: 0.93, boxShadow: '0 6px 24px rgba(0,0,0,.28)'}}><Img src={staticFile('img/logo.png')} style={{width: 196, height: 196}} /></div>
    </AbsoluteFill>
  );
};
