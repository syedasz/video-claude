import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {Mum} from './flowers';
import {lerp} from './anim';

/** Paket makanan bunga 220x290, berpusat di (0,0). open 0..1 = mulut koyak, face = senyum, empty = kempis */
export const Paket: React.FC<{open?: number; face?: boolean; empty?: number}> = ({open = 0, face, empty = 0}) => {
  const t = useCurrentFrame() / 30, blink = t % 1.9 < 0.12 ? 0.1 : 1, k = empty * 16;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-110 -106H110V145H-110Z" transform="translate(6 13)" fill={C.ink} opacity={0.14} />
      {open > 0 ? <path d="M-104 -112L104 -112L98 -92H-98Z" fill={C.ink} opacity={0.35 * Math.min(1, open * 3)} /> : null}
      <path d={`M-110 -106L-88 -114L-66 -106L-44 -114L-22 -106L0 -114L22 -106L44 -114L66 -106L88 -114L110 -106Q${110 - k * 2} 20 110 118Q0 ${118 - k} -110 118Q${-110 + k * 2} 20 -110 -106Z`} fill={C.blushSoft} stroke={C.roseDeep} strokeWidth={5} />
      <path d={`M-110 118Q0 ${118 - k} 110 118V145H-110Z`} fill={C.rose} stroke={C.roseDeep} strokeWidth={5} />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-96 + i * 16} 126V138`} stroke={C.paper} strokeWidth={4} />)}
      {open < 1 ? <g transform={`translate(${open * 150} ${-open * 120}) rotate(${open * 80} 110 -125)`} opacity={1 - Math.max(0, open * 2 - 1)}>
        <path d="M-110 -145H110V-106L88 -114L66 -106L44 -114L22 -106L0 -114L-22 -106L-44 -114L-66 -106L-88 -114L-110 -106Z" fill={C.rose} stroke={C.roseDeep} strokeWidth={5} />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-96 + i * 16} -136V-124`} stroke={C.paper} strokeWidth={4} />)}
      </g> : null}
      <g opacity={1 - empty * 0.35}>
        {face ? <g>
          <g fill={C.ink}><ellipse cx={-36} cy={-34} rx={10} ry={14 * blink} /><ellipse cx={36} cy={-34} rx={10} ry={14 * blink} /></g>
          <path d="M-26 -8Q0 24 26 -8Z" fill={C.roseDeep} stroke={C.ink} strokeWidth={5} /><circle cx={-66} cy={-8} r={14} fill={C.rose} opacity={0.55} /><circle cx={66} cy={-8} r={14} fill={C.rose} opacity={0.55} />
        </g> : <g transform="translate(0 -40) scale(.46)"><Mum /></g>}
        <text y={62} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={27} letterSpacing={1} fill={C.roseDeep}>MAKANAN</text>
        <text y={100} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={42} fill={C.ink}>BUNGA</text>
      </g>
    </g>
  );
};

/** Tong sampah; mulut di y = 0, tinggi 250. lid 0..1 = penutup terbuka */
export const TongBelakang: React.FC = () => <ellipse rx={118} ry={24} fill="#33443A" />;
export const Tong: React.FC<{lid: number}> = ({lid}) => (
  <g strokeLinejoin="round">
    <ellipse cx={6} cy={252} rx={122} ry={16} fill={C.ink} opacity={0.14} />
    <path d="M-120 0Q0 46 120 0L98 238Q96 252 82 252H-82Q-96 252 -98 238Z" fill={C.sage} stroke={C.sageDeep} strokeWidth={6} />
    {[-52, 0, 52].map((x) => <path key={x} d={`M${x} 62L${x * 0.86} 214`} stroke={C.sageDeep} strokeWidth={9} strokeLinecap="round" />)}
    <g transform={`translate(122 0) rotate(${lid * 82})`}><path d="M-250 -4Q-122 -54 6 -4Q-122 26 -250 -4Z" fill="#86A28B" stroke={C.sageDeep} strokeWidth={6} /><path d="M-146 -36Q-122 -66 -98 -36" fill="none" stroke={C.sageDeep} strokeWidth={10} strokeLinecap="round" /></g>
  </g>
);

const JUG = 'M-178 0L-150 440Q-147 462 -124 462H124Q147 462 150 440L178 0';
/** Jag bersukat; mulut di y = 0, dasar y = 462. garis 0..1 = garis sukatan menyala; keruh 0..1 = serbuk belum larut */
export const JAG_Y = 150;
export const Jag: React.FC<{level: number; garis: number; keruh: number}> = ({level, garis, keruh}) => {
  const t = useCurrentFrame() / 30, y = lerp(462, JAG_Y, level), w = (k: number) => Math.sin(t * 3 + k) * 5;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={8} cy={468} rx={186} ry={17} fill={C.ink} opacity={0.13} />
      <path d="M166 90C290 70 300 330 158 340" fill="none" stroke={C.sage} strokeWidth={30} /><path d="M166 90C290 70 300 330 158 340" fill="none" stroke={C.paper} strokeWidth={17} />
      <path d={JUG + 'Z'} fill={C.paper} opacity={0.75} />
      <clipPath id="jag"><path d={JUG + 'Z'} /></clipPath>
      {level > 0.01 ? <g clipPath="url(#jag)">
        <path d={`M-190 ${y + w(0)}Q-95 ${y + w(1) - 6} 0 ${y + w(2)}T190 ${y + w(3)}V480H-190Z`} fill="#A9D3D6" opacity={0.55} />
        <path d={`M-190 ${y + w(0)}Q-95 ${y + w(1) - 6} 0 ${y + w(2)}T190 ${y + w(3)}V480H-190Z`} fill="#fff" opacity={0.55 * keruh} />
        <path d={`M-190 ${y + w(0)}Q-95 ${y + w(1) - 6} 0 ${y + w(2)}T190 ${y + w(3)}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.9} />
        {Array.from({length: 26}, (_, i) => { const a = t * (1.4 + (i % 4) * 0.3) + i * 2.4, r = 30 + ((i * 37) % 100); return <circle key={i} cx={Math.cos(a) * r} cy={320 + Math.sin(a * 1.1) * r * 0.8} r={5 + (i % 3) * 2} fill={i % 2 ? C.rose : '#fff'} opacity={keruh} />; })}
      </g> : null}
      {[60, 105, JAG_Y, 195, 240, 285, 330, 375].map((g, i) => <path key={g} d={`M-150 ${g}H${i % 2 ? -112 : -84}`} stroke={C.sageDeep} strokeWidth={6} opacity={g === JAG_Y ? 1 - garis : 0.8} />)}
      {garis > 0 ? <path d={`M-160 ${JAG_Y}H${lerp(-84, 160, garis)}`} stroke={C.roseDeep} strokeWidth={10} strokeDasharray="22 16" /> : null}
      <path d={JUG} fill="none" stroke={C.sage} strokeWidth={8} /><path d="M-178 0Q-206 -14 -214 -30Q-150 -18 0 -18T178 0" fill="none" stroke={C.sage} strokeWidth={8} /><path d="M-178 0H178" stroke={C.sage} strokeWidth={8} />
      <path d="M118 60L104 330" stroke="#fff" strokeWidth={13} opacity={0.85} />
    </g>
  );
};

export const Gula: React.FC = () => <g strokeLinejoin="round" stroke={C.kraftDeep} strokeWidth={4}>{[[-32, 24, -6], [32, 26, 7], [0, -28, 14]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-26 -14L0 -28L26 -14L0 0Z" fill="#fff" /><path d="M-26 -14V16L0 30V0Z" fill="#F4ECDD" /><path d="M26 -14V16L0 30V0Z" fill="#E6D8C1" /></g>)}</g>;
export const Serap: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return <g><rect x={-17} y={-66} width={34} height={132} rx={17} fill={C.sage} stroke={C.sageDeep} strokeWidth={4} />{[0, 1, 2].map((i) => { const u = (t * 0.7 + i / 3) % 1; return <path key={i} transform={`translate(0 ${lerp(56, -50, u)}) scale(.3)`} opacity={Math.sin(u * Math.PI)} d="M0 -50C26 -14 38 4 38 24A38 38 0 0 1 -38 24C-38 4 -26 -14 0 -50Z" fill="#CDEBEE" />; })}{[-48, 48].map((x) => <path key={x} d={`M${x} 38V-34M${x - 16} -16L${x} -38L${x + 16} -16`} fill="none" stroke="#5C9BA1" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />)}</g>;
};
export const Kuman: React.FC<{ban: number}> = ({ban}) => {
  const t = useCurrentFrame() / 30;
  return <g><g transform={`rotate(${Math.sin(t * 5) * 6}) scale(${1 - ban * 0.12})`}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40})`}><path d="M0 -38V-56" stroke="#7A8F3C" strokeWidth={7} /><circle cy={-58} r={7} fill="#7A8F3C" /></g>)}<circle r={42} fill="#A9BF5B" stroke="#7A8F3C" strokeWidth={5} /><circle cx={-14} cy={-8} r={7} fill={C.ink} /><circle cx={14} cy={-8} r={7} fill={C.ink} /><path d="M-14 18Q0 6 14 18" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /></g>
    {ban > 0 ? <g transform={`scale(${1.5 - 0.5 * ban})`} opacity={Math.min(1, ban * 2)} fill="none" stroke={C.roseDeep} strokeWidth={12}><circle r={74} /><path d="M-52 -52L52 52" /></g> : null}</g>;
};
