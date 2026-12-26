import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';
import {lerp} from './anim';

const BULU = '#E3A15F', BULU2 = '#C97F3C', KRIM = '#FFF1DE', GARIS = '#6B4226';
export type Mood = 'biasa' | 'risau' | 'gembira';
/** Kepala kucing, pusat (0,0), lebih kurang 270 x 240. mulut 0 = tutup, 1 = ternganga; lidah 0→1; debu = debunga pada hidung */
export const KepalaKucing: React.FC<{mood?: Mood; mulut?: number; lidah?: number; debu?: number; pandang?: [number, number]}> = ({mood = 'biasa', mulut = 0, lidah = 0, debu = 0, pandang = [0, 0]}) => {
  const t = useCurrentFrame() / 30, kelip = mood !== 'gembira' && t % 2.7 > 2.58 ? 0.12 : 1;
  return (
    <g stroke={GARIS} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${mood === 'risau' ? 13 : 0} 80 -70)`}><path d="M34 -92L104 -160Q118 -170 122 -152L130 -34Z" fill={BULU} /><path d="M62 -92L102 -132L110 -62Z" fill="#F2B3AC" stroke="none" /></g>)}
      <path d="M0 -112C82 -112 138 -62 136 6C134 72 76 104 0 104S-134 72 -136 6C-138 -62 -82 -112 0 -112Z" fill={BULU} />
      <path d="M0 -4C-22 14 -74 14 -78 50C-78 88 -40 100 0 100S78 88 78 50C74 14 22 14 0 -4Z" fill={KRIM} stroke="none" />
      <path d="M0 -106V-66M-32 -102L-26 -68M32 -102L26 -68M-131 -2L-104 4M-127 28L-103 26M131 -2L104 4M127 28L103 26" fill="none" stroke={BULU2} strokeWidth={13} />
      {[-54, 54].map((x) => mood === 'gembira'
        ? <path key={x} d={`M${x - 26} 4Q${x} -28 ${x + 26} 4`} fill="none" strokeWidth={9} />
        : <g key={x} transform={`translate(${x} -4) scale(1 ${kelip})`}><ellipse rx={27} ry={31} fill="#FFFDF8" strokeWidth={5} /><ellipse cx={pandang[0]} cy={pandang[1]} rx={19} ry={23} fill="#6E9A57" stroke="none" /><ellipse cx={pandang[0]} cy={pandang[1]} rx={mood === 'risau' ? 15 : 11} ry={19} fill="#2B211E" stroke="none" /><circle cx={pandang[0] - 6} cy={pandang[1] - 9} r={6} fill="#fff" stroke="none" /></g>)}
      {mood === 'risau' ? <path d="M-80 -42L-40 -56M80 -42L40 -56" fill="none" strokeWidth={8} /> : null}
      {mood === 'gembira' ? <g stroke="none" fill="#F2A3A0" opacity={0.75}><ellipse cx={-88} cy={34} rx={20} ry={12} /><ellipse cx={88} cy={34} rx={20} ry={12} /></g> : null}
      {mulut > 0.03 ? <path d={`M-24 58Q0 ${48} 24 58Q${22} ${62 + mulut * 38} 0 ${62 + mulut * 38}Q-22 ${62 + mulut * 38} -24 58Z`} fill="#8A3A3E" strokeWidth={5} /> : null}
      {lidah > 0.03 ? <path d={`M-13 58V${62 + lidah * 26}Q0 ${78 + lidah * 26} 13 ${62 + lidah * 26}V58Z`} fill="#EE8F96" strokeWidth={5} /> : null}
      <path d="M0 42V54Q-16 72 -34 58M0 54Q16 72 34 58" fill="none" />
      <path d="M-13 26H13Q15 36 0 44Q-15 36 -13 26Z" fill="#D9747C" strokeWidth={5} />
      <path d="M-92 46L-160 34M-92 58L-162 62M92 46L160 34M92 58L162 62" fill="none" strokeWidth={4} opacity={0.75} />
      {debu > 0 ? <g stroke="none" opacity={debu}>{[[-20, 20, 8], [18, 14, 7], [-6, 8, 6], [30, 34, 8], [-36, 38, 7], [4, 64, 7], [-24, 62, 6], [26, 58, 6], [44, 20, 5], [-46, 18, 5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#E07B1F' : '#F09A3A'} />)}</g> : null}
    </g>
  );
};
/** Kucing duduk; (0,0) = tapak di tengah, tinggi lebih kurang 500 */
export const Kucing: React.FC<React.ComponentProps<typeof KepalaKucing> & {dx?: number; dy?: number; rot?: number}> = ({dx = 0, dy = 0, rot = 0, ...muka}) => {
  const t = useCurrentFrame() / 30, s = Math.sin(t * 2.1) * 16, nafas = 1 + 0.012 * Math.sin(t * 3);
  const ekor = `M96 -34C${190 + s * 0.3} -20 ${232 + s} -92 ${196 + s} -150C${178 + s} -182 ${206 + s * 1.5} -214 ${236 + s * 1.8} -206`;
  return (
    <g stroke={GARIS} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={170} ry={15} fill={C.ink} opacity={0.13} stroke="none" />
      <path d={ekor} fill="none" strokeWidth={56} /><path d={ekor} fill="none" stroke={BULU} strokeWidth={45} />
      <g transform={`scale(1 ${nafas})`}>
        <path d={`M${-70 + dx * 0.5} -262C-128 -196 -146 -90 -132 0H132C146 -90 128 -196 ${70 + dx * 0.5} -262Z`} fill={BULU} />
        <path d="M-122 -120L-88 -112M-130 -78L-96 -74M122 -120L88 -112M130 -78L96 -74" fill="none" stroke={BULU2} strokeWidth={13} />
        <path d={`M${dx * 0.4} -262C-54 -224 -66 -120 -44 -60H44C66 -120 54 -224 ${dx * 0.4} -262Z`} fill={KRIM} stroke="none" />
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 70} -150C${d * 74} -80 ${d * 74} -40 ${d * 78} -22Q${d * 80} 0 ${d * 52} 0H${d * 22}Q${d * 4} 0 ${d * 8} -22C${d * 14} -60 ${d * 12} -110 ${d * 14} -140`} fill={BULU} /><path d={`M${d * 78} -22Q${d * 80} 0 ${d * 52} 0H${d * 22}Q${d * 4} 0 ${d * 8} -22Q${d * 42} -44 ${d * 78} -22Z`} fill={KRIM} strokeWidth={5} /><path d={`M${d * 32} -16V-3M${d * 52} -16V-3`} strokeWidth={4} /></g>)}
      </g>
      <g transform={`translate(${dx} ${-352 + dy}) rotate(${rot})`}>
        <path d="M-84 88Q0 134 84 88" fill="none" stroke={C.sageDeep} strokeWidth={24} /><circle cy={122} r={17} fill="#F4C56B" strokeWidth={5} /><path d="M0 122V134" strokeWidth={4} />
        <KepalaKucing {...muka} />
      </g>
    </g>
  );
};

/** Segi tiga amaran, tinggi 170 */
export const Amaran: React.FC = () => <g><path d="M0 -92Q12 -92 19 -80L96 54Q106 76 82 78H-82Q-106 76 -96 54L-19 -80Q-12 -92 0 -92Z" fill="#F4C042" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d="M0 -44V18" stroke={C.ink} strokeWidth={17} strokeLinecap="round" /><circle cy={48} r={10} fill={C.ink} /></g>;

/** Sangkar dengan kucing di dalam; (0,0) = tapak, 380 x 330 */
export const Sangkar: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={200} ry={15} fill={C.ink} opacity={0.14} />
      <path d="M-62 -268C-62 -330 62 -330 62 -268" fill="none" stroke={C.ink} strokeWidth={32} /><path d="M-62 -268C-62 -330 62 -330 62 -268" fill="none" stroke={C.rose} strokeWidth={21} />
      <rect x={-190} y={-270} width={380} height={270} rx={54} fill={C.rose} stroke={C.ink} strokeWidth={7} /><path d="M-187 -128H187" stroke={C.ink} strokeWidth={6} />
      <rect x={-138} y={-232} width={276} height={196} rx={36} fill="#5B4632" stroke={C.ink} strokeWidth={7} />
      <clipPath id="pintu"><rect x={-138} y={-232} width={276} height={196} rx={36} /></clipPath>
      <g clipPath="url(#pintu)"><g transform={`translate(0 ${-108 + Math.sin(t * 3) * 3}) scale(.78)`}><KepalaKucing mood="risau" /></g></g>
      {[-92, -46, 0, 46, 92].map((x) => <path key={x} d={`M${x} -228V-40`} stroke="#EFE7DA" strokeWidth={7} opacity={0.88} />)}
      <path d="M-134 -134H134" stroke="#EFE7DA" strokeWidth={7} opacity={0.88} /><rect x={-138} y={-232} width={276} height={196} rx={36} fill="none" stroke={C.ink} strokeWidth={7} />
    </g>
  );
};
const Tapak: React.FC<{fill: string}> = ({fill}) => <g fill={fill}><path d="M0 -6C20 -6 38 16 32 32C26 46 12 36 0 36S-26 46 -32 32C-38 16 -20 -6 0 -6Z" /><ellipse cx={-38} cy={-10} rx={11} ry={15} transform="rotate(-24 -38 -10)" /><ellipse cx={-14} cy={-32} rx={12} ry={16} /><ellipse cx={14} cy={-32} rx={12} ry={16} /><ellipse cx={38} cy={-10} rx={11} ry={15} transform="rotate(24 38 -10)" /></g>;
export const Klinik: React.FC = () => (
  <g strokeLinejoin="round">
    <ellipse cy={4} rx={260} ry={15} fill={C.ink} opacity={0.12} />
    <rect x={-240} y={-400} width={480} height={400} rx={18} fill={C.paper} stroke={C.ink} strokeWidth={7} />
    <path d="M-268 -400L-232 -486H232L268 -400Z" fill={C.sage} stroke={C.ink} strokeWidth={7} />
    <rect x={-206} y={-366} width={412} height={82} rx={16} fill={C.sageDeep} /><text y={-311} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={45} letterSpacing={-0.5} fill="#fff">KLINIK HAIWAN</text>
    <rect x={20} y={-232} width={156} height={232} rx={12} fill="#BFE0E4" stroke={C.ink} strokeWidth={7} /><circle cx={50} cy={-108} r={9} fill={C.ink} />
    <rect x={-190} y={-232} width={164} height={136} rx={12} fill="#DDF0F1" stroke={C.ink} strokeWidth={7} /><path d="M-108 -232V-96M-190 -164H-26" stroke={C.ink} strokeWidth={5} />
    <g transform="translate(0 -560)"><path d="M0 70V104" stroke={C.ink} strokeWidth={12} /><circle r={78} fill={C.rose} stroke={C.ink} strokeWidth={7} /><g transform="translate(0 2) scale(1.05)"><Tapak fill="#fff" /></g></g>
  </g>
);
export const Hati: React.FC = () => <path d="M0 34C-46 2 -44 -36 -18 -36C-6 -36 0 -26 0 -20C0 -26 6 -36 18 -36C44 -36 46 2 0 34Z" fill={C.rose} stroke="#fff" strokeWidth={5} />;

/** Kuntum orkid bulan, jejari 100 */
export const Orkid: React.FC = React.memo(() => (
  <g stroke="#A9689C" strokeWidth={2.6} strokeLinejoin="round">
    {[0, 128, -128].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 6C-30 -14 -34 -70 0 -98C34 -70 30 -14 0 6Z" fill="#EBCBE6" />)}
    {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M2 2C18 -58 74 -82 98 -46C116 -12 72 34 2 10Z" fill="#F7E2F3" /><path d="M14 -4C40 -20 64 -28 84 -34M16 2C42 -4 62 -4 82 -8M16 6C36 10 52 12 66 12" fill="none" stroke="#C987BC" strokeWidth={2.4} /></g>)}
    <path d="M0 0C-22 6 -26 28 -10 34C-14 48 -6 58 0 62C6 58 14 48 10 34C26 28 22 6 0 0Z" fill="#B8408C" /><ellipse cy={6} rx={9} ry={8} fill="#F4C56B" />
  </g>
));
/** Tangkai orkid melengkung dengan lima kuntum; (0,0) = mulut vas. g 0→1 tumbuh */
export const TangkaiOrkid: React.FC<{g: number}> = ({g}) => (
  <g>
    <path d="M-20 330C10 120 20 -40 70 -190C100 -280 190 -330 262 -262" fill="none" stroke={C.sageDeep} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, g)} />
    {([[84, -214, 0.62, -8], [150, -292, 0.6, 10], [226, -276, 0.52, 20], [66, -116, 0.56, -4], [272, -226, 0.34, 34]] as const).map(([x, y, s, r], i) => { const p = Math.max(0, Math.min(1.1, (g - 0.3 - i * 0.1) * 2.4)); return p > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * p})`}><Orkid /></g> : null; })}
  </g>
);

/** Meja dengan alas berkerawang, n kerawang bermula dari x0 */
export const LEBAR = 86;
export const Meja: React.FC<{x0: number; n: number; y: number; h?: number}> = ({x0, n, y, h = 84}) => {
  const w = LEBAR, x1 = x0 + n * w;
  let d = `M${x0} ${y + 16}V${y + h - 22}`;
  for (let i = 0; i < n; i++) d += `a${w / 2} 24 0 0 0 ${w} 0`;
  return (
    <g>
      <path d={`${d}V${y + 16}Z`} fill={C.kraftSoft} stroke={C.kraft} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x0 + 8} ${y + h * 0.52}H${x1 - 8}`} stroke={C.rose} strokeWidth={6} strokeDasharray="2 17" strokeLinecap="round" />
      <rect x={x0 - 12} y={y - 8} width={x1 - x0 + 24} height={28} rx={14} fill={C.paper} stroke={C.kraft} strokeWidth={4} />
    </g>
  );
};

