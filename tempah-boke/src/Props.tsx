import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY} from './theme';

const K = {stroke: C.ink, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** Watak ringkas dalam bulatan jejari 118 */
export const Orang: React.FC<{jenis: 'ibu' | 'kawan' | 'pasangan'}> = ({jenis}) => {
  const id = `or-${jenis}`, bg = {ibu: C.blushSoft, kawan: C.sageSoft, pasangan: '#F6E3C4'}[jenis];
  return (
    <g>
      <clipPath id={id}><circle r={118} /></clipPath><circle r={118} fill={bg} />
      <g clipPath={`url(#${id})`} {...K}>
        {jenis === 'pasangan' ? <>
          <path d="M-96 140C-92 66 -44 54 0 54S92 66 96 140Z" fill="#7C93B8" /><path d="M-22 34V62Q0 82 22 62V34" fill="#E9B48F" />
          <path d="M-52 -26C-52 44 52 44 52 -26C52 -76 -52 -76 -52 -26Z" fill="#F1C3A0" /><path d="M-56 -18C-66 -84 -22 -96 6 -90C48 -94 66 -56 56 -18C46 -34 44 -46 38 -52C14 -40 -22 -42 -38 -52C-46 -44 -48 -32 -56 -18Z" fill="#4A342A" />
        </> : <>
          <path d="M-104 140C-100 64 -56 50 0 50S100 64 104 140Z" fill={jenis === 'ibu' ? '#A9718A' : '#3E4A5C'} />
          <path d="M0 -92C-66 -92 -74 -36 -68 4C-64 44 -78 70 -62 92C-30 112 30 112 62 92C78 70 64 44 68 4C74 -36 66 -92 0 -92Z" fill={jenis === 'ibu' ? C.rose : C.sage} />
          <path d="M-44 -18C-46 42 46 42 44 -18C42 -62 -42 -62 -44 -18Z" fill="#F1C3A0" />
          {jenis === 'kawan' ? <><path d="M-78 -76L0 -108L78 -76L0 -44Z" fill="#2F3846" /><path d="M70 -74V-30" fill="none" /><circle cx={70} cy={-24} r={8} fill="#F4C56B" /></> : null}
        </>}
        <circle cx={-18} cy={-14} r={4.5} fill={C.ink} stroke="none" /><circle cx={18} cy={-14} r={4.5} fill={C.ink} stroke="none" /><path d="M-15 8Q0 22 15 8" fill="none" strokeWidth={5} />
        <g stroke="none" fill="#E9857F" opacity={0.5}><circle cx={-32} cy={4} r={8} /><circle cx={32} cy={4} r={8} /></g>
        {jenis === 'ibu' ? <path d="M-34 -14C-34 -30 -4 -30 -4 -14C-4 0 -34 0 -34 -14ZM34 -14C34 -30 4 -30 4 -14C4 0 34 0 34 -14Z" fill="none" strokeWidth={4} /> : null}
      </g>
      <circle r={118} fill="none" stroke={C.ink} strokeWidth={6} />
    </g>
  );
};
export const Kek: React.FC = () => { const t = useCurrentFrame() / 30; return <g {...K} strokeWidth={5}><path d="M-62 60V6Q-62 -8 -48 -8H48Q62 -8 62 6V60Z" fill="#FBE3D0" /><path d="M-62 10Q-50 34 -38 14Q-26 38 -12 16Q0 40 14 16Q28 38 40 14Q52 32 62 10V4Q62 -8 48 -8H-48Q-62 -8 -62 4Z" fill={C.rose} /><path d="M-76 60H76" strokeWidth={9} />{[-28, 0, 28].map((x, i) => <g key={x}><path d={`M${x} -10V-38`} stroke="#7C93B8" strokeWidth={9} /><path transform={`translate(${x} -42) scale(1 ${1 + 0.14 * Math.sin(t * 13 + i)})`} d="M0 0C-9 -6 -5 -18 0 -24C5 -18 9 -6 0 0Z" fill="#F4A93C" strokeWidth={3} /></g>)}</g>; };
export const Topi: React.FC = () => <g {...K} strokeWidth={5}><path d="M-42 4V36Q0 58 42 36V4" fill="#2F3846" /><path d="M-78 -8L0 -44L78 -8L0 28Z" fill="#3E4A5C" /><path d="M64 -4V40" fill="none" stroke="#C98F2E" /><path d="M56 40H72L76 66H52Z" fill="#F4C56B" /></g>;
export const Cinta: React.FC = () => { const t = useCurrentFrame() / 30; return <g {...K} strokeWidth={5} transform={`scale(${1 + 0.05 * Math.sin(t * 6)})`}><path d="M0 60C-84 6 -74 -58 -32 -58C-12 -58 0 -42 0 -32C0 -42 12 -58 32 -58C74 -58 84 6 0 60Z" fill={C.roseDeep} /><path d="M-46 -20C-44 -34 -36 -40 -26 -40" fill="none" stroke="#fff" strokeWidth={8} /></g>; };

/** Kalendar 380 x 420; pilih 0→1 melukis bulatan pada tarikh */
export const Kalendar: React.FC<{pilih: number}> = ({pilih}) => (
  <g>
    <rect x={-190} y={-198} width={380} height={420} rx={34} fill={C.ink} opacity={0.1} /><rect x={-190} y={-210} width={380} height={420} rx={34} fill={C.paper} stroke={C.ink} strokeWidth={7} />
    <path d="M-187 -112V-176Q-187 -207 -156 -207H156Q187 -207 187 -176V-112Z" fill={C.rose} /><path d="M-190 -112H190" stroke={C.ink} strokeWidth={6} />
    <text y={-140} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={48} letterSpacing={2} fill="#fff">TARIKH</text>
    {[-96, 96].map((x) => <path key={x} d={`M${x} -236V-190`} stroke={C.ink} strokeWidth={15} strokeLinecap="round" />)}
    {Array.from({length: 20}, (_, i) => { const x = -132 + (i % 5) * 66, y = -62 + Math.floor(i / 5) * 70, on = i === 12; return <g key={i}><rect x={x - 23} y={y - 23} width={46} height={46} rx={11} fill={on ? C.blush : C.kraftSoft} />{on ? null : <circle cx={x} cy={y} r={5} fill={C.kraft} />}</g>; })}
    <path d="M42 44C24 40 -28 38 -38 74C-44 112 8 122 34 108C62 92 50 44 0 42" fill="none" stroke="#C8303C" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - pilih} opacity={pilih > 0 ? 1 : 0} />
    <path transform="translate(0 78) scale(.42)" d="M0 60C-84 6 -74 -58 -32 -58C-12 -58 0 -42 0 -32C0 -42 12 -58 32 -58C74 -58 84 6 0 60Z" fill={C.roseDeep} />
  </g>
);
export const Jam: React.FC<{putar: number}> = ({putar}) => (
  <g><circle cy={10} r={158} fill={C.ink} opacity={0.1} /><circle r={158} fill={C.paper} stroke={C.ink} strokeWidth={9} />
    {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -138V-118" stroke={C.ink} strokeWidth={i % 3 ? 5 : 11} strokeLinecap="round" />)}
    <path transform={`rotate(${putar * 90})`} d="M0 12V-66" stroke={C.ink} strokeWidth={15} strokeLinecap="round" /><path transform={`rotate(${putar * 1080})`} d="M0 16V-106" stroke={C.rose} strokeWidth={10} strokeLinecap="round" /><circle r={13} fill={C.ink} /></g>
);
export const Kedai: React.FC = () => (
  <g {...K} strokeWidth={5}><rect x={-84} y={-34} width={168} height={104} fill={C.paper} /><rect x={12} y={-6} width={46} height={76} fill="#BFE0E4" /><rect x={-62} y={-8} width={56} height={44} fill={C.blushSoft} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-96 + i * 38.4} -76H${-57.6 + i * 38.4}V-36Q${-76.8 + i * 38.4} -14 ${-96 + i * 38.4} -36Z`} fill={i % 2 ? '#fff' : C.rose} />)}</g>
);
export const Van: React.FC = () => { const t = useCurrentFrame() / 30; return (
  <g {...K} strokeWidth={5}><g transform={`translate(0 ${Math.sin(t * 22) * 1.6})`}><path d="M-98 46V-46Q-98 -60 -84 -60H26V46Z" fill={C.blush} /><path d="M26 -36H62Q70 -36 74 -28L98 6V46H26Z" fill={C.rose} /><path d="M40 -22H60L78 6H40Z" fill="#DDF0F1" /><path transform="translate(-36 -4) scale(.36)" d="M0 60C-84 6 -74 -58 -32 -58C-12 -58 0 -42 0 -32C0 -42 12 -58 32 -58C74 -58 84 6 0 60Z" fill="#fff" strokeWidth={0} /></g>
    {[-52, 58].map((x) => <g key={x} transform={`translate(${x} 48) rotate(${t * 420})`}><circle r={22} fill={C.ink} /><circle r={10} fill={C.kraft} strokeWidth={0} /><path d="M0 -9V9" stroke={C.ink} strokeWidth={4} /></g>)}</g>
); };

/** Telefon 600 x 860 berpusat di (0,0) */
export const Telefon: React.FC<{children: React.ReactNode}> = ({children}) => (
  <g><rect x={-300} y={-416} width={600} height={860} rx={66} fill={C.ink} opacity={0.12} /><rect x={-300} y={-430} width={600} height={860} rx={66} fill={C.ink} /><clipPath id="skrin"><rect x={-280} y={-410} width={560} height={820} rx={48} /></clipPath>
    <g clipPath="url(#skrin)"><rect x={-280} y={-410} width={560} height={820} fill="#FBF3EA" />{children}
      <rect x={-280} y={-410} width={560} height={118} fill={C.rose} />
      <circle cx={-216} cy={-346} r={36} fill={C.paper} /><g transform="translate(-216 -346)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-14} rx={10} ry={13} fill={C.blush} />)}<circle r={7} fill="#F4C56B" /></g>
      <text x={-162} y={-331} fontFamily={BODY} fontWeight={800} fontSize={42} fill="#fff">Kedai bunga</text></g>
    <rect x={-62} y={-402} width={124} height={20} rx={10} fill={C.ink} /></g>
);
/** Gelembung chat; kanan = pelanggan */
export const Buih: React.FC<{y: number; p: number; w: number; h?: number; kanan?: boolean; children: React.ReactNode}> = ({y, p, w, h = 92, kanan, children}) => p <= 0 ? null : (
  <g transform={`translate(${kanan ? 252 : -252} ${y}) scale(${p})`}><path d={kanan ? `M8 ${h - 6}L-34 ${h - 30}V${h}Z` : `M-8 ${h - 6}L34 ${h - 30}V${h}Z`} fill={kanan ? C.sageSoft : '#fff'} /><rect x={kanan ? -w : 0} y={0} width={w} height={h} rx={34} fill={kanan ? C.sageSoft : '#fff'} stroke={kanan ? C.sage : C.kraft} strokeWidth={3} /><g transform={`translate(${kanan ? -w / 2 : w / 2} ${h / 2})`}>{children}</g></g>
);
export const teks = (size: number, fill: string = C.ink) => ({textAnchor: 'middle' as const, fontFamily: BODY, fontWeight: 800, fontSize: size, letterSpacing: -1, fill});
export const Nombor: React.FC<{n: number; r?: number; bg?: string}> = ({n, r = 44, bg = C.roseDeep}) => <g><circle r={r} fill={bg} stroke={C.paper} strokeWidth={5} /><text y={r * 0.36} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={r * 1.15} fill="#fff">{n}</text></g>;
