import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS, PERKARA} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Bouquet, WRAPPED} from './Bouquet';
import {Buih, Cinta, Jam, Kalendar, Kedai, Kek, Nombor, Orang, Telefon, teks, Topi, Van} from './Props';
import {Header, Pills, Rise, Sparkles, Svg} from './Shared';

const one = () => 1, lin = (u: number) => u;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const Boke: React.FC<{uid: string; lain?: boolean}> = ({uid, lain}) => <Bouquet uid={uid} mode="bloom" wrap={WRAPPED} hero={1} middle={one} small={one} leaf={one} tukar={lain ? {rose: 'carnation', gerbera: 'rose', carnation: 'gerbera'} : undefined} />;
const Chip: React.FC<{x: number; y: number; p: number; text: string; w: number; bg?: string; s?: number}> = ({x, y, p, text, w, bg = C.ink, s = 1}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p * s})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={14} {...teks(40, '#fff')}>{text}</text></g>
);
const Tanda: React.FC<{x: number; y: number; p: number; r?: number}> = ({x, y, p, r = 40}) => p <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${(p * r) / 50})`}><circle r={50} fill={C.sageDeep} stroke="#fff" strokeWidth={7} /><path d="M-22 1L-6 18L24 -17" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;
const Kad: React.FC<{x: number; y: number; w: number; h: number; p: number; on?: number; children?: React.ReactNode}> = ({x, y, w, h, p, on = 0, children}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2} y={-h / 2 + 11} width={w} height={h} rx={38} fill={C.ink} opacity={0.08} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={C.paper} stroke={on > 0.5 ? C.rose : C.kraft} strokeWidth={5} />{children}</g>
);

/* ───────────── 1. Hook 00:00–00:05.4 ───────────── */
const BARIS = ['Untuk siapa', 'Tarikh & masa', 'Bajet', 'Warna & gambar'];
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.55)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.28), inn = sp(frame, -0.7, 13, 100), up = ramp(frame, CUE.senarai - 0.1, CUE.senarai + 0.4), titik = t < CUE.buntu + 1.6, jolt = sp(frame, CUE.empat, 7, 170), k4 = t > CUE.empat ? 1 + 0.32 * Math.sin(Math.min(1, (t - CUE.empat) / 0.5) * Math.PI) : 1;
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(540 ${914 + q * 60}) rotate(${Math.sin(t * 1.3) * 1.1 - (1 - inn) * 8}) scale(${0.88 + 0.12 * inn})`}>
          <Telefon>
            <g transform={`translate(0 ${-up * 700})`}>
              <Buih y={-252} p={1} w={486} h={100}><text y={13} {...teks(38)}>Nak boke macam mana?</text></Buih>
              <Buih y={-106} p={titik ? sp(frame, -0.2, 11, 140) : sp(frame, -0.2, 11, 140)} w={t > CUE.buntu ? 236 : 184} kanan>{t > CUE.buntu ? <text y={14} {...teks(46)}>Errr...</text> : <g>{[-1, 0, 1].map((i) => <circle key={i} cx={i * 42} cy={Math.sin(t * 9 - i * 0.9) * 10} r={13} fill={C.sageDeep} />)}</g>}</Buih>
              <Buih y={34} p={sp(frame, CUE.buntu + 0.65, 11, 140)} w={424} kanan><text y={14} {...teks(42)}>Tak tahu nak cakap</text></Buih>
              {[[-150, 250, 0], [10, 306, 0.16], [160, 236, 0.32]].map(([x, y, d]) => { const p = sp(frame, CUE.buntu + 1.0 + d, 9, 150); return <g key={x} transform={`translate(${x} ${y + Math.sin(t * 4 + x) * 9}) rotate(${Math.sin(t * 3 + x) * 10}) scale(${p})`}><circle r={52} fill={C.blush} /><text y={30} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={86} fill={C.roseDeep}>?</text></g>; })}
            </g>
            {/* Senarai empat perkara */}
            {up > 0 ? <g transform={`translate(0 ${(1 - up) * 500})`}>{BARIS.map((b, i) => { const p = sp(frame, CUE.senarai + 0.2 + i * 0.13, 11, 140); return <g key={b} transform={`translate(0 ${-196 + i * 156}) scale(${p})`}><rect x={-244} y={-62} width={488} height={124} rx={34} fill="#fff" stroke={C.kraft} strokeWidth={4} /><g transform="translate(-180 0)"><Nombor n={i + 1} r={42} bg={[C.roseDeep, C.sageDeep, '#B98235', '#5B70B4'][i]} /></g><rect x={-108} y={-14} width={[250, 296, 170, 316][i]} height={28} rx={14} fill={C.kraftSoft} /></g>; })}</g> : null}
          </Telefon>
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 178, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="NAK TEMPAH BOKE?" at={-0.6} out={out} style={{...big, fontSize: 90, color: C.ink}} />
        <div style={{...big, fontSize: 112, marginTop: 6, color: C.roseDeep}}>
          {['BERITAHU', '4', 'INI'].map((w, i) => { const p = sp(frame, -0.45 + i * 0.09, 11, 160), o = ramp(frame, out + i * 0.03, out + 0.22 + i * 0.03); return <span key={w} style={{display: 'inline-block', margin: i === 1 ? '0 26px' : 0, color: i === 1 ? '#fff' : C.roseDeep, background: i === 1 ? C.roseDeep : undefined, borderRadius: 28, padding: i === 1 ? '2px 26px 8px' : 0, opacity: Math.min(1, p * 3) * (1 - o), transform: `translateY(${(1 - p) * 80 - o * 50}px) scale(${(0.4 + 0.6 * p) * (i === 1 ? k4 : 1)}) rotate(${i === 1 ? -5 + jolt * 5 : 0}deg)`}}>{w}</span>; })}
        </div>
      </div>
    </>
  );
};

/* ───────────── Senarai semak di bawah: 1 hingga 4 ───────────── */
export const Senarai: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(5.3) || frame > f(25.2)) return null;
  const out = ramp(frame, CUE.out4, CUE.out4 + 0.25), X = [195, 425, 655, 885], line = PERKARA.reduce((n, [, b], i) => n + (i < 3 ? soft(frame, b - 0.1) / 3 : 0), 0);
  return (
    <Svg style={{opacity: 1 - out}}>
      <path d={`M${X[0]} 1218H${X[3]}`} stroke={C.kraftSoft} strokeWidth={12} strokeLinecap="round" opacity={sp(frame, 5.4, 20, 100)} /><path d={`M${X[0]} 1218H${lerp(X[0], X[3], line)}`} stroke={C.sage} strokeWidth={12} strokeLinecap="round" opacity={line > 0.01 ? 1 : 0} />
      {PERKARA.map(([a, b], i) => {
        const p = sp(frame, 5.4 + i * 0.07, 12, 140), on = t >= a && t < b, done = sp(frame, b - 0.12, 10, 160);
        return <g key={a} transform={`translate(${X[i]} 1218) scale(${p * (on ? 1.14 + 0.03 * Math.sin(t * 6) : 0.94)})`}>
          <circle r={52} fill={done > 0 ? C.sageDeep : on ? C.roseDeep : C.paper} stroke={done > 0 || on ? C.paper : C.kraft} strokeWidth={6} />
          {done > 0 ? <path transform={`scale(${done})`} d="M-22 1L-6 18L24 -17" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /> : <text y={19} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={58} fill={on ? '#fff' : C.kraftDeep}>{i + 1}</text>}
          <text y={98} {...teks(36, on || done > 0 ? C.ink : C.kraftDeep)}>{['Siapa', 'Bila', 'Bajet', 'Gaya'][i]}</text>
        </g>;
      })}
    </Svg>
  );
};

/* ───────────── 2. Perkara 1 dan 2 00:05.4–00:12.2 ───────────── */
export const Satu: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(5.4) || frame > f(12.35)) return null;
  const o1 = ramp(frame, CUE.out1, CUE.out1 + 0.25), o2 = ramp(frame, CUE.out2, CUE.out2 + 0.25);
  const org = [['ibu', 'Ibu', 126, <Kek key="k" />, 'Hari jadi', 216], ['kawan', 'Kawan', 172, <Topi key="t" />, 'Konvo', 164], ['pasangan', 'Pasangan', 226, <Cinta key="c" />, 'Anniversary', 262]] as const;
  return (
    <>
      <Header tag="PERKARA 1" title="Untuk siapa?" at={5.5} out={CUE.out1} color={C.roseDeep} />
      <Header tag="PERKARA 2" title="Tarikh dan masa" at={CUE.dua - 0.05} out={CUE.out2} color={C.sageDeep} />
      <Svg>
        <g opacity={1 - o1}>{org.map(([j, nama, w, art, majlis, w2], i) => {
          const p = sp(frame, 5.65 + i * 0.1, 13, 130), a = sp(frame, CUE.orang + i * 0.13, 10, 140), s = sp(frame, CUE.sempena + i * 0.16, 10, 140);
          return <g key={j} transform={`translate(0 ${-o1 * 40})`}><Kad x={204 + i * 336} y={788} w={306} h={650} p={p} on={s}>
            {a > 0 ? <g transform={`translate(0 -168) scale(${a})`}><Orang jenis={j} /></g> : <text y={-130} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={120} fill={C.kraftSoft}>?</text>}
            <Chip x={0} y={-22} p={a} text={nama} w={w} />
            <path d="M-110 52H110" stroke={C.kraftSoft} strokeWidth={6} strokeDasharray="3 15" strokeLinecap="round" />
            {s > 0 ? <g transform={`translate(0 154) scale(${s * 1.12})`}>{art}</g> : null}
            <Chip x={0} y={266} p={s} text={majlis} w={w2} bg={C.roseDeep} s={0.92} />
          </Kad></g>;
        })}</g>
        <g opacity={1 - o2} transform={`translate(0 ${-o2 * 40})`}>
          <g transform={`translate(310 716) rotate(${Math.sin(t * 1.6) * 1.5 - 2}) scale(${sp(frame, CUE.dua + 0.1, 12, 130)})`}><Kalendar pilih={ramp(frame, CUE.tarikh, CUE.tarikh + 0.5)} /></g>
          <g transform={`translate(780 690) scale(${sp(frame, CUE.dua + 0.25, 12, 130) * (1 + 0.06 * Math.sin(ramp(frame, CUE.masa, CUE.masa + 0.4, lin) * Math.PI))})`}><Jam putar={ramp(frame, CUE.dua + 0.3, CUE.masa + 0.7)} /></g>
          {([[CUE.ambil, 300, 'Ambil', <Kedai key="a" />], [CUE.hantar, 780, 'Hantar', <Van key="b" />]] as const).map(([at, x, l, art]) => { const g = sp(frame, CUE.dua + 0.4, 13, 130), p = sp(frame, at, 10, 140); return <Kad key={l} x={x} y={1038} w={430} h={178} p={g} on={p}><g opacity={0.35 + 0.65 * Math.min(1, p)}><g transform={`translate(${-102 + (l === 'Hantar' ? (1 - Math.min(1, p)) * -30 : 0)} 4) scale(${0.86 + 0.08 * p})`}>{art}</g><text x={92} y={17} {...teks(50, p > 0.5 ? C.roseDeep : C.ink)}>{l}</text></g></Kad>; })}
          <g transform={`translate(540 1038) scale(${sp(frame, CUE.hantar - 0.2, 10, 150)})`}><circle r={33} fill={C.ink} stroke={C.paper} strokeWidth={4} /><text y={9} {...teks(25, '#fff')}>atau</text></g>
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 3. Perkara 3: bajet 00:12.2–00:17.5 ───────────── */
export const Tiga: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(12.2) || frame > f(17.65)) return null;
  const o = ramp(frame, CUE.out3, CUE.out3 + 0.25), g = sp(frame, 12.5, 13, 110);
  // Slaid: kecil → besar → sederhana (saiz sesuai)
  const v = lerp(lerp(lerp(0, 0.55, ramp(frame, CUE.bajet, 13.7)), 1, ramp(frame, 14.9, 15.6)), 0.5, ramp(frame, 15.8, CUE.saiz + 0.1)), s = lerp(0.36, 0.64, v), fit = sp(frame, CUE.saiz + 0.15, 9, 150), malu = sp(frame, CUE.malu, 10, 140) * (1 - ramp(frame, 15.3, 15.5));
  return (
    <>
      <Header tag="PERKARA 3" title="Bajet awak" at={12.3} out={CUE.out3} color="#9A6A24" />
      <Svg style={{opacity: 1 - o}}>
        <ellipse cx={540} cy={968} rx={250 * s} ry={20 * s} fill={C.ink} opacity={0.12 * g} />
        <g transform={`translate(540 ${962 - 184 * s}) scale(${s * g}) rotate(${Math.sin(t * 1.5) * 1.6})`}><Boke uid="b" /></g>
        <g transform={`translate(232 600) scale(${malu}) rotate(-4)`}><path d="M-164 -66H164Q190 -66 190 -40V36Q190 62 164 62H96L118 104L48 62H-164Q-190 62 -190 36V-40Q-190 -66 -164 -66Z" fill={C.paper} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><text y={14} {...teks(43)}>Tak perlu malu!</text></g>
        <Tanda x={792} y={596} p={fit} r={60} /><Chip x={792} y={704} p={fit} text="Saiz sesuai" w={270} bg={C.sageDeep} />
        <g transform={`translate(540 1050) scale(${g})`}>
          <rect x={-390} y={-13} width={780} height={26} rx={13} fill={C.kraftSoft} /><rect x={-390} y={-13} width={780 * v} height={26} rx={13} fill={C.rose} />
          {[0, 0.5, 1].map((u) => <circle key={u} cx={-390 + 780 * u} r={11} fill={v >= u - 0.01 ? C.roseDeep : C.kraft} />)}
          <g transform={`translate(${-390 + 780 * v} 0)`}><circle r={43} fill={C.paper} stroke={C.roseDeep} strokeWidth={9} /><text y={13} {...teks(34, C.roseDeep)}>RM</text></g>
          {['Kecil', 'Sederhana', 'Besar'].map((l, i) => <text key={l} x={-390 + i * 390} y={82} {...teks(36, Math.abs(v - i / 2) < 0.2 ? C.ink : C.kraftDeep)}>{l}</text>)}
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 4. Perkara 4: warna dan gambar 00:17.5–00:25.1 ───────────── */
const WARNA = ['#F4C56B', '#C8303C', C.rose, '#B9A0D8', '#FFFFFF'];
export const Empat: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(17.5) || frame > f(25.2)) return null;
  const o = ramp(frame, CUE.out4, CUE.out4 + 0.25), m = soft(frame, CUE.beza - 0.25), pick = sp(frame, CUE.warna + 0.55, 9, 150), foto = sp(frame, CUE.gambar, 12, 110), real = sp(frame, CUE.beza, 12, 110), bz = sp(frame, CUE.beza + 0.5, 11, 140) * (1 - ramp(frame, CUE.sama - 0.2, CUE.sama)), sm = sp(frame, CUE.sama + 0.35, 10, 140);
  return (
    <>
      <Header tag="PERKARA 4" title="Warna dan gaya" at={17.6} out={CUE.out4} color="#5B70B4" />
      <Svg style={{opacity: 1 - o}}>
        {/* Palet warna */}
        <g transform={`translate(${lerp(306, -420, m)} 800) scale(.88)`} opacity={1 - m}>
          {WARNA.map((c, i) => { const p = sp(frame, 17.75 + i * 0.08, 11, 130), on = i === 2 ? pick : 0; return <g key={c} transform={`rotate(${(i - 2) * 18 * Math.min(1, p)} 0 230) scale(${p})`}><rect x={-58} y={-286 - on * 40} width={116} height={380} rx={26} fill={C.paper} stroke={C.ink} strokeWidth={6} /><rect x={-42} y={-270 - on * 40} width={84} height={230} rx={16} fill={c} stroke={C.kraft} strokeWidth={i === 4 ? 4 : 0} /><circle cy={62 - on * 40} r={10} fill={C.kraft} /></g>; })}
          <g transform={`translate(0 -204) scale(${pick * 0.62})`}><Cinta /></g>
          <Chip x={0} y={236} p={sp(frame, CUE.warna + 0.15, 11, 140)} text="Warna kegemaran" w={372} bg={C.roseDeep} />
        </g>
        {/* Gambar contoh */}
        {foto > 0 ? <g transform={`translate(${lerp(lerp(1300, 806, foto), 278, m)} ${lerp(774, 772, m)}) rotate(${lerp(5, -3, m) + Math.sin(t * 1.4) * 0.8}) scale(${lerp(1, 0.98, m)})`}>
          <rect x={-206} y={-268} width={412} height={552} rx={16} fill={C.ink} opacity={0.12} transform="translate(6 12)" /><rect x={-206} y={-268} width={412} height={552} rx={16} fill="#fff" stroke={C.kraft} strokeWidth={5} /><rect x={-178} y={-240} width={356} height={420} rx={8} fill={C.blushSoft} />
          <clipPath id="foto"><rect x={-178} y={-240} width={356} height={420} rx={8} /></clipPath><g clipPath="url(#foto)"><g transform="translate(0 96) scale(.46)"><Boke uid="f" /></g></g><text y={248} {...teks(44)}>Gambar contoh</text>
        </g> : null}
        {/* Boke sebenar: susunan sama, jenis bunga lain */}
        {real > 0 ? <g transform={`translate(${lerp(1300, 794, real)} 772)`}>
          <rect x={-206} y={-268} width={412} height={552} rx={34} fill={C.paper} stroke={sm > 0.5 ? C.sageDeep : C.kraft} strokeWidth={6} /><g transform={`translate(0 96) scale(.5) rotate(${Math.sin(t * 1.5) * 1.4})`}><Boke uid="r" lain /></g><text y={248} {...teks(44)}>Boke awak</text>
        </g> : null}
        <g transform={`translate(536 760) scale(${sm})`}><circle r={64} fill={C.sageDeep} stroke={C.paper} strokeWidth={7} /><text y={28} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={94} fill="#fff">≈</text></g>
        <Chip x={540} y={1100} p={bz} text="Jenis bunga ikut stok" w={458} bg="#9A6A24" />
        <Chip x={540} y={1100} p={sp(frame, CUE.sama + 0.2, 11, 140)} text="Gaya hampir sama" w={400} bg={C.sageDeep} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap 00:25.1–00:30 ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.05, 13, 110), b = sp(frame, CUE.siap + 0.25, 11, 100), c = Math.max(0, t - CUE.copy), hit = c > 0 && c < 0.45 ? Math.sin((c / 0.45) * Math.PI) : 0, done = c > 0.2;
  return (
    <>
      <Svg>
        <Sparkles />
        <g transform={`translate(832 946) scale(${b * 0.6}) rotate(${5 + Math.sin(t * 1.5) * 1.8})`}><Boke uid="z" /></g>
        <g transform={`translate(${lerp(-300, 336, p)} 790) rotate(${-2 + Math.sin(t * 1.2) * 0.6})`}>
          <rect x={-268} y={-346} width={536} height={724} rx={34} fill={C.ink} opacity={0.12} transform="translate(5 12)" /><rect x={-268} y={-346} width={536} height={724} rx={34} fill={C.paper} stroke={C.ink} strokeWidth={7} />
          <path d="M-265 -252V-312Q-265 -343 -234 -343H234Q265 -343 265 -312V-252Z" fill={C.rose} /><text y={-281} {...teks(46, '#fff')}>Senarai tempahan</text>
          {[['Untuk siapa', '& sempena apa'], ['Tarikh & masa', 'ambil / hantar'], ['Bajet', ''], ['Warna kegemaran', '& gambar contoh']].map(([l1, l2], i) => <g key={l1} transform={`translate(-208 ${-186 + i * 122})`}>
            <rect x={-30} y={-30} width={60} height={60} rx={16} fill={C.sageSoft} stroke={C.sageDeep} strokeWidth={5} /><path transform={`scale(${sp(frame, 25.55 + i * 0.16, 9, 170)})`} d="M-17 0L-4 14L22 -20" fill="none" stroke={C.sageDeep} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <text x={54} y={l2 ? -4 : 13} fontFamily={BODY} fontWeight={800} fontSize={42} letterSpacing={-1} fill={C.ink}>{l1}</text>{l2 ? <text x={54} y={38} fontFamily={BODY} fontWeight={600} fontSize={36} letterSpacing={-0.5} fill={C.kraftDeep}>{l2}</text> : null}</g>)}
          <g transform={`translate(0 312) scale(${1 + hit * 0.12})`}><rect x={-150} y={-38} width={300} height={76} rx={38} fill={done ? C.sageDeep : C.ink} /><text y={14} {...teks(39, '#fff')}>{done ? 'Dah copy!' : 'Copy'}</text></g>
        </g>
      </Svg>
      <div style={{position: 'absolute', top: 226, left: 20, right: 20, textAlign: 'center'}}>
        <Rise text="Senang tempah!" at={25.2} out={40} style={{...big, fontSize: 118, lineHeight: 1.1, color: C.ink}} />
      </div>
      <Pills />
    </>
  );
};
