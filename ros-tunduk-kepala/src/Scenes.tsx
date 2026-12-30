import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {CUE, f, FPS} from './timeline';
import {lerp, ramp, soft, sp} from './anim';
import {Header, Pills, Rise, Sparkles, Svg, Tag} from './Shared';
import {KertasBelakang, KertasDepan, laluan, RosDefs, RosTangkai} from './RosSisi';
import {Drop, GlassBack, GlassFront, Scissors, VASE_BOTTOM} from './Vase';

const lin = (u: number) => u, MERAH = '#B3263A', HIJAU = '#3F8F5B', LANTAI = 1326, TUNDUK = 138;
const big: React.CSSProperties = {fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap'};

/** Ros dalam vas kaca; (0,0) = lantai */
const RosVas: React.FC<{uid: string; bend: number; layu: number; len?: number; s?: number; mood?: number}> = ({uid, bend, layu, len = 760, s = 1.35, mood}) => (
  <g transform={`translate(0 ${-VASE_BOTTOM})`}>
    <GlassBack /><g transform="translate(0 352)"><RosTangkai len={len} bend={bend} layu={layu} s={s} w={24} firm={0.68} daun={[0.55, 0.64]} mood={mood} /></g><GlassFront uid={uid} level={0.62} />
  </g>
);

/* ───────────── 1. Hook ───────────── */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame > f(5.2)) return <RosDefs />;
  const out = CUE.hookOut, q = ramp(frame, out, out + 0.3), j = sp(frame, CUE.tunduk, 7, 70), b = lerp(92, TUNDUK, j) + Math.sin(t * 2) * 2, tong = sp(frame, CUE.jangan, 11, 140), x = sp(frame, 2.72, 10, 200), c = sp(frame, CUE.cuba1, 9, 150);
  const tunduk = Math.min(1, j) * (1 - sp(frame, CUE.cuba1, 12, 120));
  return (
    <>
      <RosDefs />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(430 ${LANTAI})`}><RosVas uid="h" bend={b} layu={lerp(0.7, 1, Math.min(1, j))} mood={-1} /></g>
        {tong > 0 ? <g transform={`translate(850 ${LANTAI - 6}) scale(${tong})`}>
          <path d="M-92 -210H92L74 0H-74Z" fill={C.kraft} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M-42 -180L-34 -30M0 -180V-30M42 -180L34 -30" stroke={C.ink} strokeOpacity={0.45} strokeWidth={8} strokeLinecap="round" /><rect x={-108} y={-240} width={216} height={36} rx={14} fill={C.kraftDeep} stroke={C.ink} strokeWidth={7} /><path d="M-30 -242C-30 -272 30 -272 30 -242" fill="none" stroke={C.ink} strokeWidth={9} />
          {x > 0 ? <g transform={`translate(0 -118) scale(${x})`} strokeLinecap="round"><path d="M-104 -104L104 104M104 -104L-104 104" stroke="#fff" strokeWidth={46} /><path d="M-104 -104L104 104M104 -104L-104 104" stroke={MERAH} strokeWidth={28} /></g> : null}
        </g> : null}
        <Tag x={836} y={1010} p={tong} text="Jangan buang!" serif size={52} bg={MERAH} rot={5} />
        <Tag x={210} y={760} p={c} text="Cuba ni" serif size={62} bg={HIJAU} rot={-7} />
      </Svg>
      <div style={{position: 'absolute', top: 184, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="KEPALA ROS" at={-0.6} out={out} gap={0.08} style={{...big, fontSize: 112, color: C.ink}} />
        <div style={{...big, fontSize: 158, color: C.roseDeep, height: 176, opacity: 1 - ramp(frame, out, out + 0.25)}}>
          {'TUNDUK?'.split('').map((ch, i) => <span key={i} style={{display: 'inline-block', transformOrigin: '50% 92%', transform: `rotate(${tunduk * (16 + i * 3)}deg) translateY(${tunduk * i * 3}px)`}}>{ch}</span>)}
        </div>
      </div>
    </>
  );
};

/* ───────────── 2. Punca: air tersekat di leher ───────────── */
export const Punca: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.punca) || frame > f(CUE.puncaOut + 0.4)) return null;
  const inn = sp(frame, CUE.punca + 0.05, 14, 100), q = ramp(frame, CUE.puncaOut, CUE.puncaOut + 0.3), len = 960, W = 92, L = laluan(len, TUNDUK - 6 + Math.sin(t * 2) * 1.5, 0.6), had = 0.66, stop = sp(frame, CUE.sekat, 10, 180), naik = ramp(frame, CUE.air, CUE.sekat, lin) * had;
  const at = (u: number) => L.pts[Math.max(0, Math.min(60, Math.round(u * 60)))], [sx, sy] = at(had + 0.03), isi = L.pts.slice(0, Math.max(2, Math.round(naik * 60) + 1)).map(([a, b], i) => `${i ? 'L' : 'M'}${a} ${b}`).join('');
  return (
    <>
      <Header tag="PUNCA" title="Air tersekat" at={5.15} out={CUE.puncaOut} color={C.sageDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(400 ${LANTAI + (1 - inn) * 240})`} opacity={Math.min(1, inn * 1.6)}>
          <path d="M-190 -230L-170 -6Q-168 6 -154 6H154Q168 6 170 -6L190 -230Z" fill={C.paper} opacity={0.75} />
          <RosTangkai len={len} bend={TUNDUK - 6 + Math.sin(t * 2) * 1.5} firm={0.6} w={W} s={1.65} layu={1} daun={[]}>
            <path d={L.d} fill="none" stroke="#E9F2E6" strokeWidth={W * 0.52} /><path d={isi} fill="none" stroke="#8CC4CB" strokeWidth={W * 0.52} />
            {Array.from({length: 7}, (_, i) => { const u = ((t * 0.34 + i / 7) % 1) * had; if (u > naik) return null; const [a, b] = at(u); return <g key={i} transform={`translate(${a} ${b})`} opacity={Math.min(1, (had - u) * 14)}><Drop s={0.36} /></g>; })}
          </RosTangkai>
          <path d="M-184 -170Q-92 -184 0 -170T184 -170L170 -6Q168 6 154 6H-154Q-168 6 -170 -6Z" fill="#A9D3D6" opacity={0.5} /><path d="M-190 -230L-170 -6Q-168 6 -154 6H154Q168 6 170 -6L190 -230" fill="none" stroke={C.sage} strokeWidth={7} strokeLinejoin="round" />
          {stop > 0 ? <g transform={`translate(${sx} ${sy}) scale(${stop * (1 + 0.04 * Math.sin(t * 7))})`}><circle r={78} fill={C.paper} /><circle r={68} fill={MERAH} /><rect x={-42} y={-13} width={84} height={26} rx={8} fill="#fff" /></g> : null}
        </g>
        <Tag x={196} y={920} p={sp(frame, CUE.air, 10, 160)} text="Air naik" size={46} bg="#3F7F8C" rot={-4} />
        <Tag x={776} y={1190} p={sp(frame, CUE.kepala, 9, 160)} text="Tak sampai!" serif size={62} bg={MERAH} rot={-4} />
      </Svg>
    </>
  );
};

/* ───────────── 3. Potong serong, kemudian balut tegak ───────────── */
const PX = 560, LEN = 720;
export const Rawat: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.rawat) || frame > f(CUE.rawatOut + 0.4)) return null;
  const inn = sp(frame, CUE.rawat + 0.05, 14, 100), o1 = ramp(frame, CUE.potongOut, CUE.potongOut + 0.28), out = ramp(frame, CUE.rawatOut, CUE.rawatOut + 0.3);
  const cut = Math.max(0, t - CUE.snip - 0.08), sIn = soft(frame, CUE.gunting), away = ramp(frame, CUE.snip + 0.3, CUE.snip + 0.75), snip = sp(frame, CUE.snip, 16, 200), garis = ramp(frame, 10.5, 11.2) * (1 - ramp(frame, CUE.snip, CUE.snip + 0.15)), kanta = sp(frame, 11.85, 12, 170);
  const ros = <g transform={`translate(${PX} ${LANTAI + 14})`}><RosTangkai len={LEN + 130} bend={TUNDUK + Math.sin(t * 2) * 2} layu={1} w={34} s={1.35} daun={[0.42]} /></g>;
  const k2 = sp(frame, CUE.kertas, 14, 110), bl = ramp(frame, CUE.balut, 14.75), tegak = sp(frame, CUE.tegak, 9, 150), bend = lerp(TUNDUK, 0, ramp(frame, CUE.balut - 0.1, 14.35)) + Math.sin(t * 2) * (1 - bl) * 2, tali = sp(frame, 14.65, 11, 160);
  return (
    <>
      <Header tag="STEP 1" title="Potong serong" at={9.4} out={CUE.potongOut} color={C.roseDeep} />
      <Header tag="STEP 2" title="Balut tegak" at={12.65} out={CUE.rawatOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - out}}>
        {o1 < 1 ? <g opacity={(1 - o1) * Math.min(1, inn * 1.6)} transform={`translate(0 ${(1 - inn) * 240})`}>
          <clipPath id="atas"><path d={`M0 0H1080V${1200 - 260}L${PX} 1200L0 ${1200 + 280}Z`} /></clipPath><clipPath id="bawah"><path d={`M0 ${1200 + 280}L${PX} 1200L1080 ${1200 - 260}V1920H0Z`} /></clipPath>
          <g clipPath={cut > 0 ? 'url(#atas)' : undefined}>{ros}</g>
          {cut > 0 && cut < 0.8 ? <g opacity={1 - ramp(frame, CUE.snip + 0.4, CUE.snip + 0.8)} transform={`translate(${cut * 60} ${cut * cut * 420}) rotate(${cut * 24} ${PX} 1270)`}><g clipPath="url(#bawah)">{ros}</g></g> : null}
          {garis > 0 ? <path d={`M${PX - 150} 1275L${lerp(PX - 150, PX + 150, Math.min(1, garis))} ${lerp(1275, 1125, Math.min(1, garis))}`} stroke={C.ink} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" opacity={Math.min(1, garis * 3)} /> : null}
          {sIn > 0 && away < 1 ? <g transform={`translate(${lerp(1400, PX + 160, sIn) - 80 * Math.min(1, snip) + away * 560} ${lerp(1120 - 200, 1120, sIn) + 40 * Math.min(1, snip) - away * 280}) rotate(-26.6) scale(.92)`}><Scissors open={snip > 0 ? 15 - 15 * Math.min(1, snip) + 10 * away : 15 + Math.sin(t * 9) * 2} /></g> : null}
          {kanta > 0 ? <g transform={`translate(250 970) scale(${kanta})`}><path d={`M150 110L${PX - 250 - 16} 226`} stroke={C.ink} strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" /><circle r={168} fill={C.ink} /><clipPath id="kn"><circle r={156} /></clipPath><circle r={156} fill={C.paper} /><g clipPath="url(#kn)"><path d="M-62 -180H62V-22L-62 80Z" fill={C.sageDeep} /><path d="M-40 -180H-14V60H-40Z" fill="#8FAE94" /><path d="M62 -22L-62 80C-52 96 78 -8 62 -22Z" fill="#DDEBD0" stroke={C.sage} strokeWidth={6} strokeLinejoin="round" /></g></g> : null}
          <Tag x={250} y={1168} p={kanta} text="Serong" serif size={56} bg={HIJAU} rot={-4} />
        </g> : null}
        {k2 > 0 ? <g transform={`translate(${540} ${LANTAI + (1 - k2) * 200})`} opacity={Math.min(1, k2 * 1.6)}>
          <KertasBelakang len={LEN - 60} p={bl} />
          <RosTangkai len={LEN - 60} bend={bend} layu={lerp(1, 0.6, bl)} w={28} s={1.25} daun={[0.24]} mood={lerp(-1, 0.6, tegak)} />
          <KertasDepan len={LEN - 60} p={bl} />
          {tali > 0 ? <g transform={`translate(0 ${-LEN + 60 + 210}) scale(${tali} 1)`}><rect x={-114} y={-13} width={228} height={26} rx={12} fill={C.rose} stroke={C.roseDeep} strokeWidth={4} /></g> : null}
        </g> : null}
        {tegak > 0 ? <><path d={`M806 ${1010}V${1010 - 270 * tegak}M762 ${1054 - 270 * tegak}L806 ${1006 - 270 * tegak}L850 ${1054 - 270 * tegak}`} fill="none" stroke={HIJAU} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><Tag x={830} y={1080} p={tegak} text="Tegak!" serif size={68} bg={HIJAU} rot={-4} /></> : null}
      </Svg>
    </>
  );
};

/* ───────────── 4. Rendam dalam air yang dalam ───────────── */
export const Rendam: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.rendam) || frame > f(CUE.rendamOut + 0.4)) return null;
  const inn = sp(frame, CUE.rendam + 0.05, 14, 100), q = ramp(frame, CUE.rendamOut, CUE.rendamOut + 0.3), celup = sp(frame, CUE.celup, 14, 80), pulih = ramp(frame, CUE.jam, 21.7), jam = sp(frame, CUE.jam, 11, 140), putar = ramp(frame, CUE.jam + 0.2, 21.55, lin) * 2, dalam = sp(frame, CUE.dalam, 11, 140);
  const X = 420, atas = lerp(1130, 985, ramp(frame, CUE.celup + 0.1, CUE.dalam + 0.2)), w = (k: number) => Math.sin(t * 3 + k) * 5, len = LEN - 60;
  return (
    <>
      <Header tag="STEP 3" title="Air yang dalam" at={17.2} out={CUE.rendamOut} color={C.roseDeep} />
      <Svg style={{opacity: 1 - q}}>
        <g transform={`translate(${X} ${(1 - inn) * 240})`} opacity={Math.min(1, inn * 1.6)}>
          <ellipse cx={6} cy={LANTAI + 6} rx={200} ry={16} fill={C.ink} opacity={0.13} /><path d={`M-190 890L-170 ${LANTAI - 12}Q-168 ${LANTAI} -154 ${LANTAI}H154Q168 ${LANTAI} 170 ${LANTAI - 12}L190 890Z`} fill={C.paper} opacity={0.72} />
          <g transform={`translate(0 ${LANTAI - 24 - (1 - celup) * 24})`}>
            <KertasBelakang len={len} p={1} /><RosTangkai len={len} bend={Math.sin(t * 1.6) * 1.5} layu={0.6 * (1 - pulih)} w={28} s={1.25} daun={[]} mood={lerp(0.2, 1, pulih)} /><KertasDepan len={len} p={1} />
            <g transform={`translate(0 ${-len + 210})`}><rect x={-114} y={-13} width={228} height={26} rx={12} fill={C.rose} stroke={C.roseDeep} strokeWidth={4} /></g>
            {/* Air naik dalam tangkai hingga ke kepala */}
            {pulih > 0 && t < 22.6 ? Array.from({length: 5}, (_, i) => { const u = (t * 0.6 + i / 5) % 1; return <g key={i} transform={`translate(0 ${-u * (len - 30) - 20})`} opacity={Math.sin(u * Math.PI) * Math.min(1, pulih * 5)}><Drop s={0.42} /></g>; }) : null}
          </g>
          <clipPath id="bk"><path d={`M-190 890L-170 ${LANTAI - 12}Q-168 ${LANTAI} -154 ${LANTAI}H154Q168 ${LANTAI} 170 ${LANTAI - 12}L190 890Z`} /></clipPath>
          <g clipPath="url(#bk)"><path d={`M-200 ${atas + w(0)}Q-100 ${atas + w(1) - 6} 0 ${atas + w(2)}T200 ${atas + w(3)}V1400H-200Z`} fill="#8CC4CB" opacity={0.5} /><path d={`M-200 ${atas + w(0)}Q-100 ${atas + w(1) - 6} 0 ${atas + w(2)}T200 ${atas + w(3)}`} fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={6} /></g>
          <path d={`M-190 890L-170 ${LANTAI - 12}Q-168 ${LANTAI} -154 ${LANTAI}H154Q168 ${LANTAI} 170 ${LANTAI - 12}L190 890`} fill="none" stroke={C.sage} strokeWidth={8} strokeLinejoin="round" /><path d="M-160 960L-150 1190" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
          {dalam > 0 ? <g opacity={Math.min(1, dalam)} fill="none" stroke="#3F7F8C" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d={`M236 ${atas + 6}V${LANTAI - 6}M210 ${atas + 34}L236 ${atas + 4}L262 ${atas + 34}M210 ${LANTAI - 34}L236 ${LANTAI - 4}L262 ${LANTAI - 34}`} /></g> : null}
        </g>
        <Tag x={850} y={1160} p={dalam} text="Air dalam" size={48} bg="#3F7F8C" rot={-3} />
        {jam > 0 ? <g transform={`translate(832 690) scale(${jam})`}>
          <circle cx={4} cy={12} r={166} fill={C.ink} opacity={0.14} /><circle r={166} fill={C.ink} /><circle r={150} fill={C.paper} />
          {putar > 0 ? <path d={`M0 0V-132A132 132 0 0 1 ${Math.sin(putar * 0.5236) * 132} ${-Math.cos(putar * 0.5236) * 132}Z`} fill={C.blush} /> : null}
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 -134V${i % 3 ? -120 : -108}`} stroke={C.ink} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />)}
          <path transform={`rotate(${putar * 30})`} d="M0 10V-72" stroke={C.ink} strokeWidth={15} strokeLinecap="round" /><path transform={`rotate(${putar * 360})`} d="M0 14V-106" stroke={C.roseDeep} strokeWidth={9} strokeLinecap="round" /><circle r={13} fill={C.ink} />
        </g> : null}
        <Tag x={832} y={910} p={sp(frame, CUE.jam + 0.15, 10, 150) * (1 + 0.08 * Math.sin(ramp(frame, CUE.dua, CUE.dua + 0.4, lin) * Math.PI))} text="1–2 jam" serif size={74} bg={C.roseDeep} rot={-3} />
      </Svg>
    </>
  );
};

/* ───────────── 5. Siap: sebelum dan selepas ───────────── */
export const Siap: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (frame < f(CUE.siap)) return null;
  const up = sp(frame, CUE.bangun, 8, 60);
  return (
    <>
      <Svg>
        <Sparkles />
        {[0, 1].map((i) => {
          const p = sp(frame, CUE.siap + 0.05 + i * 0.12, 13, 110), x = i ? 786 : 294;
          return <g key={i} transform={`translate(${x} 846) scale(${0.75 + 0.25 * p}) rotate(${(1 - p) * (i ? 6 : -6)})`} opacity={Math.min(1, p * 1.7)}>
            <rect x={-222} y={-366} width={456} height={752} rx={40} fill={C.ink} opacity={0.13} /><rect x={-228} y={-376} width={456} height={752} rx={40} fill={i ? C.sageSoft : '#EFE7DC'} stroke={C.paper} strokeWidth={12} />
            <g transform={`translate(${i ? lerp(-60, 0, Math.min(1, up)) : -52} 268) scale(.68)`}><RosVas uid={`s${i}`} len={650} s={1.45} bend={i ? lerp(TUNDUK, 0, up) + Math.sin(t * 1.8) * 2.5 : TUNDUK + Math.sin(t * 1.6) * 2} layu={i ? Math.max(0, 1 - up) : 1} mood={i ? lerp(-1, 1, Math.min(1, up)) : -1} /></g>
            <Tag x={0} y={328} p={p} text={i ? 'Selepas' : 'Sebelum'} size={44} bg={i ? HIJAU : C.kraftDeep} />
          </g>;
        })}
      </Svg>
      <div style={{position: 'absolute', top: 206, left: 10, right: 10, textAlign: 'center'}}>
        <Rise text="Berbaloi cuba!" at={23.0} out={40} gap={0.07} style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 108, lineHeight: 1.1, letterSpacing: '-0.035em', color: C.ink, whiteSpace: 'nowrap'}} />
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 42, color: C.ink, marginTop: 6, opacity: ramp(frame, CUE.tua, CUE.tua + 0.4)}}>Ros terlalu tua mungkin tak pulih</div>
      </div>
      <Pills />
    </>
  );
};
