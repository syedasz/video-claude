import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS, SCENES} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Header, Pills, PriceTag, Rise, Sparkles, Svg} from './Shared';

const src = (n: string) => staticFile(`img/${n}.png`);
/** Potongan bunga daripada poster, berpusat pada (x, y) dalam kotak `size` */
const Bloom: React.FC<{img: string; x: number; y: number; size: number; scale?: number; rot?: number; opacity?: number}> = ({img, x, y, size, scale = 1, rot = 0, opacity = 1}) => (
  <Img src={src(img)} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, objectFit: 'contain', transform: `rotate(${rot}deg) scale(${scale})`, opacity, filter: img === 'lily' || img === 'anemone' ? undefined : 'drop-shadow(0 8px 7px rgba(43,33,30,.2))'}} />
);
const inScene = (frame: number, id: keyof typeof SCENES) => frame >= f(SCENES[id][0] - 0.25) && frame <= f(SCENES[id][1] + 0.1);

/* ───────────── Hook: gelang bunga berpusing ───────────── */
const RING = ['mawar', 'sunflower', 'peony', 'hydrangea', 'carnation', 'orkid', 'ranunculus', 'tulip'];
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, out = 2.95;
  if (frame > f(3.35)) return null;
  const q = ramp(frame, out, out + 0.35);
  const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
  return (
    <>
      {RING.map((n, i) => {
        const p = sp(frame, -0.5 + i * 0.04, 12, 110), a = (i / 8) * 6.2832 - 1.57 + t * 0.22, r = lerp(120, 258, p) + q * 520;
        return <Bloom key={n} img={n} x={540 + Math.cos(a) * r} y={1010 + Math.sin(a) * r} size={212} scale={p * (1 - q * 0.5)} opacity={1 - q} rot={Math.sin(t * 1.6 + i) * 5} />;
      })}
      <Bloom img="gerbera" x={540} y={1010} size={316} scale={sp(frame, -0.6, 11, 120) * (1 - q) * (1 + 0.02 * Math.sin(t * 3))} rot={t * 14} />
      <Svg><PriceTag at={CUE.badge} out={out} x={846} y={920} top="" main="5" below="ASAS" /></Svg>
      <div style={{position: 'absolute', top: 190, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="KENALI JENIS" at={-0.5} out={out} gap={0.08} style={{...big, fontSize: 118, color: C.ink}} />
        <Rise text="BUNGA" at={-0.4} out={out} style={{...big, fontSize: 206, color: C.rose, marginTop: 2}} />
        <Rise text="di Malaysia" at={-0.3} out={out} style={{fontFamily: DISPLAY, fontStyle: 'italic', fontWeight: 600, fontSize: 76, lineHeight: 1.1, color: C.sageDeep, marginTop: 2}} />
      </div>
    </>
  );
};

/* ───────────── Grid kad bunga (babak 1, 2, 3) ───────────── */
type Item = {img: string; name: string; role?: string; hit?: number};
const Grid: React.FC<{id: 'utama' | 'filler' | 'greenery'; rows: Item[][]; w: number; font: number; pic: number}> = ({id, rows, w, font, pic}) => {
  const frame = useCurrentFrame(), t = frame / FPS, [a, b] = SCENES[id], H = 430, G = 20;
  let k = -1;
  return <>{rows.map((row, r) => row.map((c, i) => {
    k++;
    const p = sp(frame, a - 0.18 + k * 0.045, 13, 140), q = ramp(frame, b - 0.22 + k * 0.012, b + k * 0.012);
    if (p <= 0 || q >= 1) return null;
    const total = row.length * w + (row.length - 1) * G, x = 540 - total / 2 + i * (w + G), y = 454 + r * (H + 24);
    const h = c.hit ? sp(frame, c.hit, 10, 170) : 0, pulse = c.hit ? Math.sin(Math.min(1, ramp(frame, c.hit, c.hit + 0.45, (u) => u)) * Math.PI) : 0;
    return (
      <div key={c.img} style={{position: 'absolute', left: x, top: y, width: w, height: H, borderRadius: 30, background: C.paper, zIndex: pulse > 0 ? 2 : 1,
        boxShadow: '0 10px 0 rgba(43,33,30,.07)', transform: `translateY(${(1 - p) * 160 + q * 120}px) scale(${(0.7 + 0.3 * p) * (1 + 0.09 * pulse)}) rotate(${(1 - p) * (k % 2 ? 7 : -7)}deg)`, opacity: Math.min(1, p * 2) * (1 - q)}}>
        <div style={{position: 'absolute', inset: 8, borderRadius: 23, border: h > 0.2 ? `5px solid ${C.rose}` : `3px dashed ${C.kraft}`}} />
        <Bloom img={c.img} x={w / 2} y={164} size={pic} scale={(0.5 + 0.5 * p) * (1 + 0.05 * h)} rot={Math.sin(t * 1.5 + k) * 2.2} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 292, height: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <div style={{fontFamily: BODY, fontWeight: 800, fontSize: c.name.length > 11 && w < 250 ? font * 0.84 : font, lineHeight: 1.08, letterSpacing: '-0.03em', color: C.ink, whiteSpace: 'nowrap'}}>{c.name}</div>
          {c.role ? <div style={{fontFamily: DISPLAY, fontStyle: 'italic', fontWeight: 600, fontSize: font * 0.76, lineHeight: 1.2, color: id === 'greenery' ? C.sageDeep : C.roseDeep, whiteSpace: 'nowrap', marginTop: 5}}>{c.role}</div> : null}
        </div>
      </div>
    );
  }))}</>;
};
export const Utama: React.FC = () => inScene(useCurrentFrame(), 'utama') ? (
  <>
    <Header tag="1 • FOCAL FLOWER" title="Bunga utama" at={3.08} out={8.05} color={C.roseDeep} />
    <Grid id="utama" w={226} font={42} pic={212} rows={[
      [{img: 'mawar', name: 'Mawar', hit: CUE.mawar}, {img: 'tulip', name: 'Tulip'}, {img: 'carnation', name: 'Carnation'}, {img: 'gerbera', name: 'Gerbera'}],
      [{img: 'lily', name: 'Lily', hit: CUE.lily}, {img: 'sunflower', name: 'Sunflower'}, {img: 'hydrangea', name: 'Hydrangea'}, {img: 'orkid', name: 'Orkid', hit: CUE.orkid}],
    ]} />
  </>
) : null;
export const Filler: React.FC = () => inScene(useCurrentFrame(), 'filler') ? (
  <>
    <Header tag="2 • PENGISI RUANG" title="Bunga filler" at={8.18} out={12.25} color={C.kraftDeep} />
    <Grid id="filler" w={226} font={35} pic={214} rows={[
      [{img: 'babys', name: "Baby's Breath", role: 'ringan & halus', hit: CUE.babys}, {img: 'caspia', name: 'Caspia', role: 'tahan lama'}, {img: 'statice', name: 'Statice', role: 'warna cantik'}, {img: 'wax', name: 'Wax Flower', role: 'kecil & harum'}],
      [{img: 'misty', name: 'Misty Blue', role: 'biru lembut'}, {img: 'rice', name: 'Rice Flower', role: 'putih bersih'}, {img: 'solidago', name: 'Solidago', role: 'kuning ceria'}],
    ]} />
  </>
) : null;
export const Greenery: React.FC = () => inScene(useCurrentFrame(), 'greenery') ? (
  <>
    <Header tag="3 • DAUN HIASAN" title="Greenery" at={12.38} out={16.1} color={C.sageDeep} />
    <Grid id="greenery" w={306} font={42} pic={256} rows={[
      [{img: 'eucalyptus', name: 'Eucalyptus', role: 'aroma segar'}, {img: 'ruscus', name: 'Ruscus', role: 'tahan lama'}, {img: 'fern', name: 'Leather Fern', role: 'beri volume'}],
      [{img: 'monstera', name: 'Monstera', role: 'gaya tropika'}, {img: 'song', name: 'Song of India', role: 'kontras warna'}, {img: 'pittosporum', name: 'Pittosporum', role: 'mudah dipadan'}],
    ]} />
  </>
) : null;

/* ───────────── Babak 4: segar vs kering ───────────── */
const SIDES = [
  {title: 'Segar', big: '5–14', unit: 'hari, ikut penjagaan', hit: CUE.segar, num: CUE.hari, color: C.roseDeep, soft: C.blushSoft, pics: ['mawar', 'tulip', 'gerbera', 'orkid'], ticks: ['Haruman semula jadi', 'Nampak hidup', 'Hadiah & majlis']},
  {title: 'Kering', big: 'Berbulan', unit: 'hingga bertahun', hit: CUE.kering, num: CUE.bulan, color: C.kraftDeep, soft: C.kraftSoft, pics: ['pampas', 'bunny', 'p-hydrangea', 'cotton'], ticks: ['Penjagaan minimum', 'Dekorasi rumah', 'Hadiah premium']},
];
export const SegarKering: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, [a, b] = SCENES.beza;
  if (!inScene(frame, 'beza')) return null;
  const vs = sp(frame, a + 0.35, 9, 150), q = ramp(frame, b - 0.25, b);
  return (
    <>
      <Header tag="4 • APA BEZANYA?" title="Segar vs kering" at={16.24} out={21.65} color={C.roseDeep} />
      {SIDES.map((s, i) => {
        const p = sp(frame, a - 0.2 + i * 0.06, 14, 110), h = sp(frame, s.hit, 12, 150), n = sp(frame, s.num, 9, 150), d = i ? 1 : -1;
        const dim = i === 0 ? ramp(frame, CUE.kering - 0.1, CUE.kering + 0.2) : 1 - ramp(frame, CUE.kering - 0.1, CUE.kering + 0.2);
        return (
          <div key={s.title} style={{position: 'absolute', left: i ? 550 : 60, top: 454, width: 470, height: 884, borderRadius: 36, background: C.paper, boxShadow: '0 12px 0 rgba(43,33,30,.07)', overflow: 'hidden',
            transform: `translateX(${d * ((1 - p) * 620 + q * 620)}px) scale(${1 + 0.018 * Math.min(1, h) * (1 - dim)})`}}>
            <div style={{position: 'absolute', inset: '0 0 auto 0', height: 108, background: s.color, color: '#fff', fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '-0.02em'}}>{s.title}</div>
            {s.pics.map((n2, j) => {
              const pp = sp(frame, a + 0.05 + i * 0.06 + j * 0.06, 11, 150), x = 130 + (j % 2) * 210, y = 212 + (j >> 1) * 190;
              return (
                <React.Fragment key={n2}>
                  <div style={{position: 'absolute', left: x - 87, top: y - 87, width: 174, height: 174, borderRadius: 90, background: s.soft, transform: `scale(${pp})`}} />
                  {i ? <Img src={src(n2)} style={{position: 'absolute', left: x - 80, top: y - 80, width: 160, height: 160, transform: `scale(${pp})`}} /> : <Bloom img={n2} x={x} y={y} size={156} scale={pp} rot={Math.sin(t * 1.6 + j) * 3} />}
                </React.Fragment>
              );
            })}
            <div style={{position: 'absolute', left: 22, right: 22, top: 512, height: 172, borderRadius: 26, background: s.soft, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.94 + 0.06 * n})`}}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: s.big.length > 5 ? 82 : 98, lineHeight: 1.05, letterSpacing: '-0.03em', color: s.color, transform: `scale(${0.4 + 0.6 * n})`, opacity: Math.min(1, n * 2)}}>{s.big}</div>
              <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 38, lineHeight: 1.15, color: C.ink, opacity: Math.min(1, n * 2)}}>{s.unit}</div>
              {n < 0.5 ? <div style={{position: 'absolute', fontFamily: BODY, fontWeight: 800, fontSize: 40, color: s.color, opacity: 1 - Math.min(1, n * 3)}}>Tahan berapa lama?</div> : null}
            </div>
            {s.ticks.map((k, j) => {
              const pp = soft(frame, a + 0.55 + i * 0.1 + j * 0.12);
              return (
                <div key={k} style={{position: 'absolute', left: 30, top: 702 + j * 56, display: 'flex', alignItems: 'center', gap: 14, fontFamily: BODY, fontWeight: 800, fontSize: 36, letterSpacing: '-0.02em', color: C.ink, whiteSpace: 'nowrap', opacity: pp, transform: `translateX(${(1 - pp) * 40}px)`}}>
                  <svg width={40} height={40} viewBox="-20 -20 40 40"><circle r={19} fill={s.color} /><path d="M-8 0L-2 7L9 -7" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>{k}
                </div>
              );
            })}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 487, top: 455, width: 106, height: 106, borderRadius: 60, background: C.ink, color: C.blush, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 6, boxSizing: 'border-box', transform: `scale(${vs * (1 - q)}) rotate(${(1 - vs) * -90}deg)`}}>vs</div>
    </>
  );
};

/* ───────────── Babak 5: ikut musim ───────────── */
const SEASON = [
  {title: 'Mudah didapati sepanjang tahun', hit: CUE.tahun, color: C.sageDeep, items: [['mawar', 'Mawar'], ['carnation', 'Carnation'], ['gerbera', 'Gerbera'], ['orkid', 'Orkid'], ['babys', "Baby's Breath"]]},
  {title: 'Bergantung musim import', hit: CUE.tulip, color: C.roseDeep, items: [['tulip', 'Tulip'], ['peony', 'Peony'], ['ranunculus', 'Ranunculus'], ['anemone', 'Anemone'], ['sweetpea', 'Sweet Pea']]},
];
export const Musim: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, [a, b] = SCENES.musim;
  if (!inScene(frame, 'musim')) return null;
  return (
    <>
      <Header tag="5 • DI MALAYSIA" title="Bunga ikut musim" at={21.78} out={26.65} color={C.sageDeep} />
      {SEASON.map((s, r) => {
        const p = sp(frame, a - 0.2 + r * 0.08, 14, 120), q = ramp(frame, b - 0.25 + r * 0.03, b + r * 0.03), on = sp(frame, s.hit, 12, 150);
        return (
          <div key={s.title} style={{position: 'absolute', left: 50, top: 454 + r * 454, width: 980, height: 430, borderRadius: 36, background: C.paper, overflow: 'hidden', boxShadow: '0 12px 0 rgba(43,33,30,.07)', opacity: 1 - q,
            transform: `translateY(${(1 - p) * 220 + q * 120}px) scale(${1 + 0.022 * Math.sin(Math.min(1, ramp(frame, s.hit, s.hit + 0.5, (u) => u)) * Math.PI)})`}}>
            <div style={{height: 96, background: s.color, color: '#fff', fontFamily: BODY, fontWeight: 800, fontSize: 45, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
              <svg width={52} height={52} viewBox="-26 -26 52 52"><circle r={25} fill="#fff" />{r === 0
                ? <path d="M-11 0L-3 9L12 -9" fill="none" stroke={s.color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                : <path transform="rotate(45)" d="M0 -18C3 -18 4 -13 4 -9V-4L17 5V9L4 5V12L8 16V18L0 16L-8 18V16L-4 12V5L-17 9V5L-4 -4V-9C-4 -13 -3 -18 0 -18Z" fill={s.color} />}</svg>
              {s.title}
            </div>
            {s.items.map(([img, name], i) => {
              const pp = sp(frame, a - 0.05 + r * 0.2 + i * 0.05, 11, 150), wave = Math.max(0, Math.sin(ramp(frame, s.hit + i * 0.08, s.hit + 0.45 + i * 0.08, (u) => u) * Math.PI)), first = i === 0 ? Math.min(1, on) : 0, x = 108 + i * 191;
              return (
                <React.Fragment key={img}>
                  <Bloom img={img} x={x} y={208 - wave * 14} size={172} scale={pp * (1 + 0.1 * wave + 0.08 * first)} rot={Math.sin(t * 1.5 + i + r) * 3} />
                  <div style={{position: 'absolute', left: x - 95, width: 190, top: 312, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: Math.min(1, pp)}}>
                    <span style={{fontFamily: BODY, fontWeight: 800, fontSize: 34, lineHeight: 1.12, letterSpacing: '-0.03em', color: first > 0.3 ? '#fff' : C.ink, background: first > 0.3 ? s.color : 'transparent', borderRadius: 18, padding: '5px 13px 7px'}}>{name}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        );
      })}
    </>
  );
};

/* ───────────── Siap: logo dalam gelang bunga ───────────── */
const WREATH = ['mawar', 'babys', 'peony', 'eucalyptus', 'sunflower', 'statice', 'ranunculus', 'fern', 'hydrangea', 'caspia', 'orkid', 'ruscus'];
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, a = SCENES.siap[0] - 0.15;
  if (frame < f(a)) return null;
  const p = sp(frame, a + 0.05, 11, 110);
  return (
    <>
      <Svg><Sparkles /></Svg>
      {WREATH.map((n, i) => {
        const pp = sp(frame, a + 0.05 + i * 0.03, 12, 110), g = (i / 12) * 6.2832 - 1.57 + t * 0.12, r = lerp(90, 310, pp);
        return <Bloom key={n} img={n} x={540 + Math.cos(g) * r} y={800 + Math.sin(g) * r} size={198} scale={pp} rot={(g * 180) / Math.PI + 90 + Math.sin(t * 1.6 + i) * 4} />;
      })}
      <div style={{position: 'absolute', left: 540 - 236, top: 800 - 236, width: 472, height: 472, borderRadius: 240, overflow: 'hidden', border: `8px solid ${C.paper}`, boxSizing: 'border-box', transform: `scale(${p}) rotate(${(1 - p) * -40}deg)`, boxShadow: '0 14px 30px rgba(43,33,30,.22)', background: C.paper}}>
        <Img src={src('logo')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
      </div>
      <div style={{position: 'absolute', top: 206, left: 40, right: 40, textAlign: 'center'}}>
        <Rise text="Save panduan ni!" at={a + 0.05} out={40} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 112, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
