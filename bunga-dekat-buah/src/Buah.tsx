import React from 'react';
import {random} from 'remotion';
import {BODY, C} from './theme';
import {Rose} from './flowers';
import {lerp} from './anim';

export const BuahDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <linearGradient id="pisang" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F9DC7C" /><stop offset="0.6" stopColor="#F0C24B" /><stop offset="1" stopColor="#D79C2E" /></linearGradient>
    <radialGradient id="epal" cx="0.36" cy="0.32" r="0.8"><stop stopColor="#EE7A6B" /><stop offset="0.55" stopColor="#CB3E41" /><stop offset="1" stopColor="#97262F" /></radialGradient>
    <radialGradient id="mangga" cx="0.38" cy="0.3" r="0.85"><stop stopColor="#FBD070" /><stop offset="0.55" stopColor="#EFA03F" /><stop offset="1" stopColor="#CF6B34" /></radialGradient>
    <linearGradient id="mangkuk" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#FFFDF8" /><stop offset="0.65" stopColor="#F1E6D6" /><stop offset="1" stopColor="#D9C6AC" /></linearGradient>
    <radialGradient id="gasbola" cx="0.35" cy="0.3" r="0.8"><stop stopColor="#F3F0C4" /><stop offset="1" stopColor="#BDB853" /></radialGradient>
  </defs></svg>
);

const BANANA = 'M-104 -44C-100 40 0 92 96 40C106 34 110 20 102 12C46 34 -30 14 -66 -52C-74 -66 -100 -62 -104 -44Z';
/** Sesikat pisang, tangkai di kiri atas */
export const Pisang: React.FC = React.memo(() => (
  <g>
    {[20, 2, -17].map((a, k) => (
      <g key={a} transform={`rotate(${a} -86 -54)`}>
        <path d={BANANA} fill="url(#pisang)" stroke="#B47F22" strokeWidth={3} strokeLinejoin="round" />
        <path d="M-90 -30C-74 38 10 70 92 30" fill="none" stroke="#B47F22" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />
        <path d="M92 42C104 36 110 22 102 12L94 15C97 24 94 34 86 45Z" fill="#6A4A22" />
        {[[-58, 14], [-20, 42], [28, 50], [58, 38]].map(([x, y], i) => <ellipse key={i} cx={x + k * 5} cy={y - k * 2} rx={5 + (i % 2) * 3} ry={3.4} transform={`rotate(${28 - i * 14} ${x} ${y})`} fill="#8A5E22" opacity={0.6} />)}
      </g>
    ))}
    <path d="M-106 -46C-104 -66 -112 -78 -110 -96L-80 -98C-80 -80 -70 -66 -64 -52C-74 -40 -96 -36 -106 -46Z" fill="#C99A35" stroke="#8A5E22" strokeWidth={3} strokeLinejoin="round" />
    <path d="M-110 -96L-80 -98V-90L-109 -88Z" fill="#6A4A22" />
  </g>
));
export const Epal: React.FC = React.memo(() => (
  <g>
    <path d="M0 -52C18 -76 80 -72 82 -8C83 46 44 86 18 79C7 76 -7 76 -18 79C-44 86 -83 46 -82 -8C-80 -72 -18 -76 0 -52Z" fill="url(#epal)" stroke="#82212B" strokeWidth={3} />
    <path d="M-24 -52C-10 -40 10 -40 24 -52" fill="none" stroke="#82212B" strokeOpacity={0.6} strokeWidth={5} strokeLinecap="round" />
    <path d="M0 -46C-2 -66 4 -80 14 -90" fill="none" stroke="#6A4A22" strokeWidth={8} strokeLinecap="round" />
    <path d="M8 -72C24 -100 56 -100 68 -88C56 -66 28 -60 8 -72Z" fill={C.sage} stroke={C.sageDeep} strokeWidth={3} />
    <path d="M-58 -22C-58 -42 -46 -52 -34 -54" fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={10} strokeLinecap="round" />
  </g>
));
export const Mangga: React.FC = React.memo(() => (
  <g>
    <path d="M-66 -18C-56 -72 18 -86 64 -42C100 -4 84 62 28 74C-32 86 -86 42 -66 -18Z" fill="url(#mangga)" stroke="#A9552A" strokeWidth={3} />
    <path d="M-40 -62C-46 -74 -46 -82 -40 -92" fill="none" stroke="#6A4A22" strokeWidth={8} strokeLinecap="round" />
    <path d="M-46 -6C-44 -26 -32 -42 -14 -48" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={10} strokeLinecap="round" />
  </g>
));

/** (0,0) = tapak mangkuk atas meja; lebar 400, tinggi lebih kurang 330 */
export const Mangkuk: React.FC<{bob?: number}> = ({bob = 0}) => (
  <g>
    <ellipse cx={6} cy={3} rx={176} ry={14} fill={C.ink} opacity={0.14} />
    <ellipse cy={-150} rx={190} ry={26} fill="#CDB899" />
    <g transform={`translate(108 ${-204 - bob}) rotate(18)`}><Mangga /></g>
    <g transform={`translate(-6 ${-238 - bob * 1.6}) rotate(-6)`}><Epal /></g>
    <g transform={`translate(-116 ${-196 - bob}) rotate(-14) scale(.92)`}><Epal /></g>
    <g transform={`translate(34 ${-176 - bob * 1.3}) rotate(-4)`}><Pisang /></g>
    <path d="M-192 -150C-188 -58 -118 -24 -62 -17L-68 0H68L62 -17C118 -24 188 -58 192 -150C120 -122 -120 -122 -192 -150Z" fill="url(#mangkuk)" stroke={C.kraftDeep} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-181 -108C-110 -80 110 -80 181 -108" fill="none" stroke={C.rose} strokeWidth={10} />
    <path d="M-168 -82C-104 -56 104 -56 168 -82" fill="none" stroke={C.sage} strokeWidth={5} strokeDasharray="4 15" strokeLinecap="round" />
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

/** Titik gas bergerak dari A ke B. reach 1 = sampai ke sasaran, 0.3 = hilang di tengah jalan */
export const GasTitik: React.FC<{t: number; a: [number, number]; b: [number, number]; amt: number; reach?: number; n?: number; lift?: number; seed?: string}> = ({t, a, b, amt, reach = 1, n = 26, lift = 170, seed = 'g'}) => amt <= 0 ? null : (
  <g>
    {Array.from({length: n}, (_, i) => {
      const r = (k: string) => random(`${seed}${k}${i}`), u = (t * (0.24 + r('v') * 0.1) + r('o')) % 1, e = u * reach;
      const x = lerp(a[0] + (r('ax') - 0.5) * 230, b[0] + (r('bx') - 0.5) * 230, e) + Math.sin(t * 2 + i) * 13;
      const y = lerp(a[1] + (r('ay') - 0.5) * 60, b[1] + (r('by') - 0.5) * 210, e) - Math.sin(Math.min(1, e + (1 - reach) * u) * Math.PI) * lift * (0.6 + r('l') * 0.7) + Math.cos(t * 2.3 + i) * 9;
      return <circle key={i} cx={x} cy={y} r={8 + r('r') * 13} fill="url(#gasbola)" stroke="#8E8B33" strokeWidth={2.5} opacity={Math.sin(u * Math.PI) ** 0.6 * 0.85 * Math.min(1, amt)} />;
    })}
  </g>
);

/** Ros layu. (0,0) = pusat kuntum; tangkai menjulur ke bawah kiri */
export const RosLayu: React.FC = () => (
  <g style={{filter: 'saturate(.45) sepia(.5) brightness(.8)'}}>
    <path d="M0 0C-20 -96 -96 -136 -150 -70C-188 -16 -200 200 -226 372" fill="none" stroke={C.sage} strokeWidth={10} strokeLinecap="round" />
    <path transform="translate(-172 6) rotate(118)" d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill="url(#leafB)" />
    <g transform="rotate(100) scale(.78 .62)"><Rose /></g>
  </g>
);

/** Tong kecil; (0,0) = tapak. Bahagian belakang dan depan berasingan supaya bunga masuk di tengah */
export const TongBack: React.FC = () => <ellipse cy={-224} rx={122} ry={24} fill="#5B4632" />;
export const TongFront: React.FC = () => (
  <g>
    <path d="M-122 -224C-60 -194 60 -194 122 -224L96 -6Q94 4 82 4H-82Q-94 4 -96 -6Z" fill={C.kraft} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-122 -224C-60 -194 60 -194 122 -224L119 -196C60 -166 -60 -166 -119 -196Z" fill={C.kraftDeep} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-74} y={-122} width={148} height={64} rx={14} fill={C.paper} stroke={C.ink} strokeWidth={4} />
    <text y={-77} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={40} fill={C.ink}>LAYU</text>
  </g>
);
