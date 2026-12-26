import React from 'react';
import {C} from './theme';

/** Foto kecil gaya polaroid dengan ilustrasi pantai. (0,0) = tengah foto, 190 x 226. */
export const Photo = React.memo<{stick?: boolean; shadow?: boolean}>(({stick, shadow = true}) => (
  <g>
    {stick ? <><path d="M0 90V330" stroke="#9C7B52" strokeWidth={9} strokeLinecap="round" /><path d="M-2 90V330" stroke="#D9BC8C" strokeWidth={4} strokeLinecap="round" /></> : null}
    {shadow ? <rect x={-90} y={-104} width={190} height={226} rx={9} fill={C.ink} opacity={0.16} /> : null}
    <rect x={-95} y={-113} width={190} height={226} rx={9} fill="#FFFFFF" stroke="#E3D7C4" strokeWidth={2.5} />
    <svg x={-81} y={-99} width={162} height={158} viewBox="0 0 162 158">
      <rect width={162} height={158} fill="#FBD9C6" /><rect width={162} height={46} fill="#F7C3B4" />
      <circle cx={112} cy={58} r={23} fill="#FFF1CF" /><circle cx={112} cy={58} r={32} fill="#FFF1CF" opacity={0.35} />
      <path d="M0 82H162V124H0Z" fill="#8FBFC4" /><path d="M84 88H140M92 96H132M98 104H126" stroke="#FFF1CF" strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
      <path d="M0 116Q40 104 84 116T162 112V158H0Z" fill="#F1DDB8" /><path d="M0 116Q40 104 84 116T162 112" fill="none" stroke="#fff" strokeWidth={4} />
      <path d="M26 142Q30 96 50 60" fill="none" stroke="#8A6A45" strokeWidth={6.5} strokeLinecap="round" />
      {[-160, -120, -75, -35, 5, 45].map((a) => <path key={a} transform={`translate(50 60) rotate(${a})`} d="M0 0Q22 -13 44 5Q22 -1 0 0Z" fill={C.sageDeep} />)}
      <path d="M100 138l7 -9 7 9ZM112 141l5 -7 5 7Z" fill={C.rose} />
    </svg>
    <path d="M-10 84C-17 76 -27 85 -10 97C7 85 -3 76 -10 84Z" transform="translate(10 0)" fill={C.rose} />
  </g>
));

/** Klip kayu. (0,0) = hujung pengapit, badan ke atas */
export const Peg: React.FC<{open?: number}> = ({open = 0}) => (
  <g>
    {[-1, 1].map((d) => <g key={d} transform={`translate(0 -52) rotate(${-d * open}) translate(0 52)`}><path d={`M${d * 1} 8L${d * 15} 2L${d * 17} -58L${d * 13} -112L${d * 3} -110L${d * 1} -50Z`} fill={d > 0 ? '#D2A96F' : '#E3C08B'} stroke="#8A6A45" strokeWidth={3} strokeLinejoin="round" /></g>)}
    <path d="M-19 -56H19M-19 -48H19" stroke="#8B9490" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const Skewers: React.FC = () => (
  <g>{[-20, 0, 20].map((a) => <g key={a} transform={`rotate(${a} 0 120)`}><path d="M0 -106L5 -92V118H-5V-92Z" fill="#D9BC8C" stroke="#9C7B52" strokeWidth={3} strokeLinejoin="round" /></g>)}</g>
);
