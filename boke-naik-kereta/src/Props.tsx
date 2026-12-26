import React from 'react';
import {C} from './theme';

/** Kereta pandangan sisi, bergerak ke kanan. (0,0) = tengah badan, tayar di y = 150. `inside` dilukis dalam tingkap belakang (tengahnya 0,0). */
export const Car: React.FC<{uid: string; spin: number; inside?: React.ReactNode; tilt?: number}> = ({uid, spin, inside, tilt = 0}) => (
  <g>
    <ellipse cx={0} cy={238} rx={440} ry={20} fill={C.ink} opacity={0.14} />
    <g transform={`rotate(${tilt} 0 150)`}>
      <path d="M-430 96V-30Q-430 -62 -404 -70L-366 -262Q-358 -312 -306 -312H118Q160 -312 186 -278L306 -86L398 -62Q436 -50 436 -8V96Q436 132 400 132H-394Q-430 132 -430 96Z" fill={C.rose} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-426 62H432V96Q432 128 400 128H-394Q-426 128 -426 96Z" fill={C.roseDeep} />
      <clipPath id={`${uid}win`}><path d="M-366 -78L-330 -256Q-326 -276 -304 -276H24Q40 -276 40 -260V-78Z" /></clipPath>
      <path d="M-366 -78L-330 -256Q-326 -276 -304 -276H24Q40 -276 40 -260V-78Z" fill="#E6F1F1" />
      <g clipPath={`url(#${uid}win)`}><g transform="translate(-158 -170)">{inside}</g><path d="M-20 -290L-130 -70H-80L30 -290Z" fill="#fff" opacity={0.28} /></g>
      <path d="M-366 -78L-330 -256Q-326 -276 -304 -276H24Q40 -276 40 -260V-78Z" fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M74 -78V-260Q74 -276 90 -276H112Q136 -276 150 -256L260 -78Z" fill="#CFE4E5" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><path d="M96 -90L150 -230" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      <path d="M57 -60V126" stroke={C.ink} strokeWidth={5} opacity={0.45} /><rect x={88} y={-30} width={62} height={15} rx={7} fill={C.ink} />
      <rect x={394} y={-34} width={40} height={50} rx={16} fill="#FBE3A6" stroke={C.ink} strokeWidth={7} /><rect x={-434} y={-30} width={26} height={56} rx={10} fill={C.blush} stroke={C.ink} strokeWidth={7} />
      <path d="M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z" transform="translate(-160 6) scale(1.25)" fill={C.blush} />
    </g>
    {[-256, 262].map((x) => (
      <g key={x} transform={`translate(${x} 150)`}><circle r={84} fill={C.ink} /><circle r={48} fill={C.kraftSoft} /><g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-24} rx={12} ry={17} fill={C.rose} />)}</g><circle r={11} fill={C.cream} stroke={C.ink} strokeWidth={4} /></g>
    ))}
  </g>
);

/** Kotak kadbod terbuka: (0,0) = tengah bibir hadapan. Belakang dan hadapan berasingan supaya boke duduk di antaranya. */
const W = 250, H = 290;
export const BoxBack: React.FC = () => (
  <g>
    <ellipse cx={4} cy={H + 6} rx={W + 30} ry={20} fill={C.ink} opacity={0.14} />
    <path d={`M${-W + 26} -62H${W - 26}L${W} 0V60H${-W}V0Z`} fill="#8E7048" />
    <path d={`M${-W + 26} -62L${-W - 72} -104L${-W - 96} -40L${-W} 0Z`} fill="#D9BE95" stroke="#8E7048" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${W - 26} -62L${W + 72} -104L${W + 96} -40L${W} 0Z`} fill="#D9BE95" stroke="#8E7048" strokeWidth={5} strokeLinejoin="round" />
  </g>
);
export const BoxFront: React.FC = () => (
  <g>
    <rect x={-W} y={0} width={W * 2} height={H} rx={8} fill={C.kraft} stroke="#8E7048" strokeWidth={6} />
    <rect x={-W} y={0} width={W * 2} height={26} fill="#fff" opacity={0.18} /><rect x={-34} y={0} width={68} height={H} fill="#fff" opacity={0.13} />
    <g transform="translate(0 -135)" fill="none" stroke="#7A5F3B" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d={`M${W - 92} 250V190M${W - 114} 210L${W - 92} 188L${W - 70} 210M${W - 48} 250V190M${W - 70} 210L${W - 48} 188L${W - 26} 210`} /></g>
    <path d="M0 -8C-14 -34 -48 -12 0 30C48 -12 14 -34 0 -8Z" transform="translate(0 130) scale(1.7)" fill={C.roseDeep} />
  </g>
);

/** Tuala bergulung, dilihat dari sisi */
export const TowelRoll: React.FC = () => (
  <g>
    <path d="M-58 -70Q-58 -98 -30 -98H30Q58 -98 58 -70V90H-58Z" fill="#BCD0C0" stroke={C.sageDeep} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-34 -72Q0 -90 34 -72M-24 -52Q0 -66 24 -52" fill="none" stroke={C.sageDeep} strokeWidth={5} strokeLinecap="round" /><path d="M-58 -20H58M-58 -2H58" stroke="#fff" strokeWidth={8} opacity={0.75} />
  </g>
);
export const TowelFold: React.FC = () => (
  <g stroke={C.sageDeep} strokeWidth={5} strokeLinejoin="round">
    {[44, 6, -32].map((y, i) => <path key={y} d={`M-108 ${y}Q-128 ${y + 19} -108 ${y + 38}H108V${y}Z`} fill={['#A9C2AF', '#BCD0C0', '#CFE0D2'][i]} />)}
    <path d="M58 -32V82M78 -32V82" stroke="#fff" strokeWidth={8} opacity={0.8} />
  </g>
);
export const Tissue: React.FC = () => (
  <g>
    <path d="M-96 -58L-30 -84L36 -62L98 -80L86 -4L102 62L34 76L-28 58L-94 80L-82 8Z" fill="#fff" stroke="#A9C7CB" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60 40Q-20 -10 30 20T84 -30" fill="none" stroke="#CFE2E4" strokeWidth={7} strokeLinecap="round" /><ellipse cx={-30} cy={-18} rx={34} ry={20} fill="#CDE8EC" opacity={0.8} /><ellipse cx={42} cy={38} rx={28} ry={16} fill="#CDE8EC" opacity={0.8} />
  </g>
);
export const PlasticBag: React.FC = () => (
  <g>
    <path d="M-78 -84H78L70 84Q0 100 -70 84Z" fill="#D8ECF1" fillOpacity={0.75} stroke="#7FB0BD" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-78 -84Q-40 -66 0 -84T78 -84" fill="none" stroke="#7FB0BD" strokeWidth={6} /><path d="M-50 -50L-42 54M-28 -48L-24 6" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><path d="M46 -40Q30 20 48 66" fill="none" stroke="#A8CDD6" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Termometer: level 0..1 */
export const Thermo: React.FC<{level: number}> = ({level}) => {
  const y = 150 - level * 330, col = level > 0.6 ? '#C8303C' : level > 0.3 ? '#E9A94B' : C.sage;
  return (
    <g>
      <rect x={-46} y={-240} width={92} height={420} rx={46} fill={C.paper} stroke={C.ink} strokeWidth={8} /><circle cy={210} r={78} fill={C.paper} stroke={C.ink} strokeWidth={8} /><rect x={-42} y={100} width={84} height={80} fill={C.paper} />
      <rect x={-20} y={y} width={40} height={210 - y} rx={20} fill={col} /><circle cy={210} r={54} fill={col} /><circle cx={-18} cy={192} r={12} fill="#fff" opacity={0.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M58 ${120 - i * 60}h${i % 2 ? 22 : 34}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};
