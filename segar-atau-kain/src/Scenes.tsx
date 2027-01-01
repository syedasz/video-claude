import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {Boke} from './Boke';
import {Berus, Denyut, Gunting, IkonHari, IkonHias, Kalendar, Kanta, Pasu, Siram, Titis} from './Props';

const lin = (u: number) => u, HIJAU = '#3F8F5B', UNGU = '#7D67A0', BIRU = '#3F7F97', AMBER = '#B0701C', X = 540;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};
const SegarB: React.FC<{uid: string}> = ({uid}) => <Boke uid={uid} a="pink" reben={C.roseDeep} />;
const KainB: React.FC<{uid: string}> = ({uid}) => <Boke uid={uid} a="pastel" kain reben={UNGU} />;

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, a = Denyut(CUE.hSegar), b = Denyut(CUE.hKain);
  if (frame > f(4.6)) return null;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.3), undur = ramp(frame, 2.95, 3.2), hit = ramp(frame, 3.2, CUE.banding, (u) => u * u), dx = -44 * undur * (1 - hit), goyang = frame > f(CUE.banding) ? Math.sin((t - CUE.banding) * 26) * 7 * Math.exp(-(t - CUE.banding) * 5) : 0, vs = sp(frame, CUE.banding, 8, 170);
  return (
    <>
      <Svg style={{opacity: 1 - q}}>
        {[[-1, a], [1, b]].map(([d, h], i) => <g key={i} transform={`translate(${X + d * 252 + d * -dx} ${1090 - h * 64 + Math.sin(t * 2 + i * 2) * 5}) rotate(${d * 5 + goyang * d}) scale(${0.63 * (1 + h * 0.05)})`}>{i ? <KainB uid="hk" /> : <SegarB uid="hs" />}</g>)}
        {vs > 0 ? <g transform={`translate(${X} 830) scale(${vs}) rotate(-8)`}><circle r={92} fill={C.paper} /><circle r={80} fill={C.ink} /><text y={26} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={76} fill="#fff">VS</text></g> : null}
        <Tag x={274} y={1282} p={1 + a * 0.18} text="Segar" serif size={76} bg={C.roseDeep} rot={-4} /><Tag x={806} y={1282} p={1 + b * 0.18} text="Kain" serif size={76} bg={UNGU} rot={4} />
      </Svg>
      <div style={{position: 'absolute', top: 176, left: 10, right: 10, textAlign: 'center', opacity: 1 - ramp(frame, out, out + 0.25)}}>
        <div style={{...big, fontSize: 122, color: C.roseDeep}}>BUNGA SEGAR</div><div style={{...big, fontSize: 92, color: C.ink, marginTop: 10}}>ATAU BUNGA KAIN?</div>
      </div>
    </>
  );
};

/* ───────────── 2. Segar ───────────── */
export const Segar: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.segar) || frame > f(CUE.segarOut + 0.4)) return null;
  const inn = sp(frame, CUE.segar + 0.22, 14, 120), q = ramp(frame, CUE.segarOut, CUE.segarOut + 0.3), w = sp(frame, CUE.wangi, 9, 150), k = sp(frame, CUE.tekstur - 0.2, 13, 110), kx = ramp(frame, CUE.tapi, CUE.tapi + 0.35), te = sp(frame, CUE.tekstur + 0.1, 9, 150), s = sp(frame, CUE.air - 0.35, 14, 120), air = sp(frame, CUE.air, 9, 150), j = sp(frame, CUE.jaga, 12, 130), sejuk = ramp(frame, CUE.tapi, CUE.tapi + 0.3);
  return (
    <>
      <Header tag="1" title="Bunga segar" at={4.6} out={CUE.segarOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X} ${1108 + (1 - inn) * 260}) rotate(${Math.sin(t * 1.5) * 1.5}) scale(.84)`} opacity={Math.min(1, inn * 1.6)}><SegarB uid="ss" /></g>
        {/* Haruman */}
        {t > CUE.wangi - 0.1 ? [-230, -80, 90, 240].map((x, i) => { const u = ((t - CUE.wangi) * 0.55 + i * 0.27) % 1; return <path key={x} transform={`translate(${X + x} ${660 - u * 150 + Math.abs(x) * 0.5})`} d="M0 0C-36 -28 36 -56 0 -84C-30 -108 22 -130 4 -150" fill="none" stroke={C.rose} strokeWidth={13} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * Math.min(1, w) * (1 - 0.7 * sejuk)} />; }) : null}
        {k > 0 && kx < 1 ? <g transform={`translate(${lerp(1260, 742, k) + kx * 520} ${800 + Math.sin(t * 2.4) * 8}) rotate(${Math.sin(t * 1.9) * 3})`}><Kanta /></g> : null}
        {s > 0 ? <g transform={`translate(${lerp(1300, 872, s)} ${640 + Math.sin(t * 5) * 5}) rotate(${-26 * Math.min(1, air)})`}><Siram /></g> : null}
        {t > CUE.air ? Array.from({length: 9}, (_, i) => { const u = ((t - CUE.air) * 1.5 + i / 9) % 1; return <g key={i} opacity={Math.min(1, (1 - u) * 3) * Math.min(1, air)} transform={`translate(${662 - u * 110 - (i % 3) * 34} ${650 + u * u * 260 + (i % 3) * 14}) rotate(14)`}><Titis s={0.36} /></g>; }) : null}
        {j > 0 ? <g transform={`translate(${lerp(-240, 214, j)} 1086) rotate(-14) scale(-1 1)`}><Gunting open={11 + 10 * Math.sin((t - CUE.jaga) * 21)} /></g> : null}
        <Tag x={208} y={516} p={w} text="✓ Wangi" size={50} bg={HIJAU} rot={-5} /><Tag x={778} y={1068} p={te * (1 - kx)} text="✓ Tekstur asli" size={50} bg={HIJAU} rot={4} />
        <Tag x={806} y={1084} p={air} text="Perlu air" serif size={62} bg={BIRU} rot={5} /><Tag x={256} y={1262} p={j} text="Perlu dijaga" serif size={62} bg={AMBER} rot={-4} />
      </Svg>
    </>
  );
};

/* ───────────── 3. Kain ───────────── */
const HABUK = Array.from({length: 110}, (_, i) => { const a = random(`ha${i}`) * 6.283, r = Math.sqrt(random(`hr${i}`)); return {x: Math.cos(a) * r * 290, y: -270 + Math.sin(a) * r * 250, r: 7 + random(`hs${i}`) * 12, d: random(`hd${i}`)}; });
export const Kain: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.kain) || frame > f(CUE.kainOut + 0.4)) return null;
  const inn = sp(frame, CUE.kain + 0.22, 13, 120), q = ramp(frame, CUE.kainOut, CUE.kainOut + 0.3), ta = sp(frame, CUE.takAir, 9, 150), cop = sp(frame, CUE.takAir + 0.32, 14, 220), si = sp(frame, CUE.simpan, 9, 150), tapi = ramp(frame, CUE.habuk - 0.1, CUE.habuk + 0.2), ha = sp(frame, CUE.habuk + 0.45, 9, 150), br = sp(frame, CUE.bersih - 0.35, 14, 120), bu = ramp(frame, CUE.bersih, CUE.bersih + 0.9, lin), bx = lerp(-330, 330, bu), ok = sp(frame, CUE.bersih + 0.85, 9, 160), BY = 1060, S = 0.8;
  return (
    <>
      <Header tag="2" title="Bunga kain" at={11.1} out={CUE.kainOut} color={UNGU} />
      <Svg style={{opacity: 1 - q}}>
        <g opacity={Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 220})`}>
          {/* Rak */}
          <rect x={120} y={1228} width={840} height={46} rx={12} fill={C.kraftDeep} stroke={C.ink} strokeWidth={6} /><path d="M150 1250H930" stroke={C.ink} strokeOpacity={0.2} strokeWidth={5} /><path d="M240 1274V1326L300 1274ZM840 1274V1326L780 1274Z" fill={C.kraftDeep} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          <g transform={`translate(${X} ${BY}) scale(${S})`}><clipPath id="atasPasu"><rect x={-500} y={-800} width={1000} height={820} /></clipPath><g clipPath="url(#atasPasu)"><Boke uid="kk" a="pastel" kain /></g><Pasu />
            {HABUK.map((h, i) => { const at = CUE.habuk + h.d * 0.8, p = sp(frame, at, 16, 120), sapu = t > CUE.bersih && bx > h.x - 30 ? ramp(frame, CUE.bersih + ((h.x + 300) / 660) * 0.9, CUE.bersih + ((h.x + 300) / 660) * 0.9 + 0.55) : 0; return p > 0 && sapu < 1 ? <circle key={i} cx={h.x + sapu * (120 + h.d * 90)} cy={h.y - (1 - Math.min(1, p)) * 90 - sapu * (60 + h.d * 150)} r={h.r * Math.min(1, p) * (1 + sapu * 0.6)} fill="#9A9288" stroke="#7C746A" strokeWidth={1.5} opacity={0.86 * (1 - sapu)} /> : null; })}
            {br > 0 ? <g opacity={Math.min(1, br * 2) * (1 - ramp(frame, CUE.bersih + 0.95, CUE.bersih + 1.15))} transform={`translate(${bx} ${-250 + Math.sin(bu * 19) * 170 - (1 - br) * 260}) rotate(${26 + Math.sin(bu * 26) * 13}) scale(1.05)`}><Berus /></g> : null}
          </g>
        </g>
        {/* Tak perlu air */}
        {ta > 0 ? <g transform={`translate(182 756) scale(${ta * (1 - tapi)})`}><circle r={92} fill={C.paper} stroke={C.kraft} strokeWidth={6} /><g transform="translate(0 2)"><Titis s={1.05} /></g>{cop > 0 ? <g opacity={Math.min(1, cop * 1.6)} transform={`scale(${1.7 - 0.7 * cop})`} fill="none" stroke="#D2463C" strokeWidth={17}><circle r={92} /><path d="M-64 -64L64 64" /></g> : null}</g> : null}
        <Tag x={232} y={908} p={ta * (1 - tapi)} text="✓ Tak perlu air" size={38} bg={HIJAU} rot={-3} />
        {si > 0 ? <g transform={`translate(890 738) scale(${0.94 * si * (1 - tapi)})`}><Kalendar n={Math.min(6, Math.max(0, (t - CUE.simpan - 0.05) * 6.5))} /></g> : null}
        <Tag x={858} y={908} p={si * (1 - tapi)} text="✓ Simpan lama" size={38} bg={HIJAU} rot={3} />
        <Tag x={230} y={640} p={ha * (1 - ramp(frame, CUE.bersih + 0.6, CUE.bersih + 0.85))} text="Habuk!" serif size={70} bg={AMBER} rot={-6} />
        <Tag x={838} y={640} p={ok} text="Bersih!" serif size={70} bg={HIJAU} rot={5} />
      </Svg>
    </>
  );
};

/* ───────────── 4. Pilih ikut keperluan: neraca ───────────── */
export const Pilih: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, d1 = Denyut(CUE.pSegar + 0.35), d2 = Denyut(CUE.pKain + 0.3);
  if (frame < f(CUE.pilih) || frame > f(CUE.pilihOut + 0.4)) return null;
  const inn = sp(frame, CUE.pilih + 0.22, 14, 120), q = ramp(frame, CUE.pilihOut, CUE.pilihOut + 0.3), i1 = sp(frame, CUE.istimewa, 9, 150), i2 = sp(frame, CUE.hiasan, 9, 150);
  const a1 = sp(frame, CUE.pSegar - 0.05, 9, 60), a2 = sp(frame, CUE.pKain - 0.1, 9, 60), rata = ramp(frame, 22.0, 22.6), sud = -11 * a1 * (1 - rata) + 11 * a2 + Math.sin(t * 2.2) * 1.2, PX = X, PY = 560, L = 272;
  const hujung = (d: number) => { const r = (sud * Math.PI) / 180; return [PX + d * L * Math.cos(r), PY + d * L * Math.sin(r)]; };
  const aktif = [Math.min(1, a1) * (1 - rata), Math.min(1, a2)];
  return (
    <>
      <Header tag="PILIH" title="Ikut keperluan" at={18.45} out={CUE.pilihOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g opacity={Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 220})`}>
          <path d={`M${PX - 120} 1330Q${PX} 1270 ${PX + 120} 1330Z`} fill={C.kraftDeep} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><rect x={PX - 13} y={PY} width={26} height={744} fill={C.kraft} stroke={C.ink} strokeWidth={6} />
          <g transform={`translate(${PX} ${PY}) rotate(${sud})`}><path d={`M${-L - 14} -6Q0 -44 ${L + 14} -6V12Q0 -8 ${-L - 14} 12Z`} fill={C.kraftDeep} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><circle r={30} fill="#F2C14E" stroke={C.ink} strokeWidth={6} /></g>
          {[-1, 1].map((d, i) => { const [x, y] = hujung(d), P = 440, h = i ? d2 : d1; return (
            <g key={d} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.2 + 1) * 0.8})`}>
              <path d={`M0 0L-172 ${P}M0 0L172 ${P}`} stroke={C.ink} strokeWidth={5} /><circle r={11} fill={C.ink} />
              <circle cy={250} r={188 * aktif[i]} fill={i ? '#E0D5EF' : C.blush} opacity={0.75} />
              <g transform={`translate(0 ${P - 74 - h * 34}) scale(${0.42 * (1 + h * 0.08)})`}>{i ? <KainB uid="pk" /> : <SegarB uid="ps" />}</g>
              <path d={`M-188 ${P}H188Q150 ${P + 62} 0 ${P + 62}T-188 ${P}Z`} fill={C.kraft} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
              <g transform={`translate(0 ${P + 112}) scale(${i ? i2 : i1})`}>{i ? <IkonHias /> : <IkonHari />}</g>
              <Tag x={0} y={P + 218} p={i ? i2 : i1} text={i ? 'Hiasan lama' : 'Hari istimewa'} serif size={50} bg={i ? UNGU : C.roseDeep} />
            </g>); })}
        </g>
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS, a = Denyut(CUE.tSegar), b = Denyut(CUE.tKain);
  if (frame < f(CUE.siap)) return null;
  const p = sp(frame, CUE.siap + 0.22, 12, 120), lompat = (i: number) => (t > 27.4 ? Math.max(0, Math.sin((t - 27.4) * 5 + i * Math.PI)) * 30 : 0);
  return (
    <>
      <Svg>
        <Sparkles />
        {[a, b].map((h, i) => { const d = i ? 1 : -1; return <g key={i} opacity={Math.min(1, p * 1.7)} transform={`translate(${X + d * 250} ${980 - h * 64 - lompat(i) + (1 - p) * 200}) rotate(${d * 5 + Math.sin(t * 1.7 + i) * 2}) scale(${0.62 * (0.7 + 0.3 * p) * (1 + h * 0.06)})`}>{i ? <KainB uid="zk" /> : <SegarB uid="zs" />}</g>; })}
        <Tag x={276} y={1160} p={sp(frame, CUE.tSegar, 9, 150)} text="Team segar" serif size={62} bg={C.roseDeep} rot={-4} /><Tag x={804} y={1160} p={sp(frame, CUE.tKain, 9, 150)} text="Team kain" serif size={62} bg={UNGU} rot={4} />
        <g transform={`translate(${X} 1000) scale(${sp(frame, CUE.tKain + 0.5, 9, 150)})`}><circle r={58} fill={C.paper} /><text y={30} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={86} fill={C.ink}>?</text></g>
      </Svg>
      <div style={{position: 'absolute', top: 216, left: 6, right: 6, textAlign: 'center'}}>
        <Rise text="Awak team mana?" at={24.95} out={40} gap={0.1} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 112, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
      </div>
      <Pills />
    </>
  );
};
