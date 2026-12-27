import React from 'react';
import {random} from 'remotion';
import {C} from './theme';

/** Semua bunga dilukis di sekeliling (0,0) dengan jejari 100. */
const petal = (len: number, w: number) =>
  `M0 0C${-w} ${-len * 0.35} ${-w * 0.95} ${-len * 0.96} 0 ${-len}C${w * 0.95} ${-len * 0.96} ${w} ${-len * 0.35} 0 0Z`;
const range = (n: number) => Array.from({length: n}, (_, i) => i);

export const FlowerDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {([
        ['gA', '#8F3A54', '#E27F9B', '#F09DB2'],
        ['gB', '#A84664', '#EE95AB', '#F8BCC8'],
        ['gC', '#B4546F', '#F4B0BF', '#FCD5DC'],
        ['roseA', '#DE97A3', '#F3C3CA', '#FBE1E2'],
        ['roseB', '#D07F90', '#F0B4BE', '#FAD8DB'],
        ['mum', '#D9D3BE', '#FBF6EA', '#FFFFFF'],
      ] as const).map(([id, a, b, c]) => (
        <linearGradient key={id} id={id} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0.12" stopColor={a} /><stop offset="0.55" stopColor={b} /><stop offset="1" stopColor={c} />
        </linearGradient>
      ))}
      <radialGradient id="eye"><stop offset="0" stopColor="#7A3A45" /><stop offset="1" stopColor="#3A1D22" /></radialGradient>
      <linearGradient id="leafA" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9DB6A0" /><stop offset="1" stopColor={C.sage} /></linearGradient>
      <linearGradient id="leafB" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#86A28B" /><stop offset="1" stopColor="#56735D" /></linearGradient>
      <linearGradient id="foldShade" x1="0" y1="0" x2="1" y2="0"><stop stopColor={C.ink} stopOpacity="0.2" /><stop offset="0.35" stopColor={C.ink} stopOpacity="0" /></linearGradient>
      {/* Kertas surat khabar vintage: tajuk rekaan + baris teks */}
      <pattern id="news" width="230" height="250" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
        <rect width="230" height="250" fill="#D8C4AB" />
        <text x="10" y="38" fontFamily="Fraunces" fontWeight="900" fontSize="27" textLength="206" lengthAdjust="spacingAndGlyphs" fill={C.ink} opacity="0.5">BUNGA SEGAR</text>
        <rect x="10" y="49" width="210" height="2" fill={C.ink} opacity="0.4" />
        {range(17).map((i) => (
          <g key={i} fill={C.ink} opacity="0.26">
            <rect x="10" y={64 + i * 10.6} width={i % 6 === 5 ? 40 : 62} height="3.6" />
            <rect x="82" y={64 + i * 10.6} width={i % 5 === 4 ? 36 : 62} height="3.6" />
            {i > 7 ? <rect x="154" y={64 + i * 10.6} width={i % 7 === 6 ? 30 : 64} height="3.6" /> : null}
          </g>
        ))}
        <rect x="154" y="64" width="64" height="76" fill={C.ink} opacity="0.13" />
        <circle cx="186" cy="96" r="17" fill={C.ink} opacity="0.2" /><path d="M186 112V136" stroke={C.ink} strokeWidth="3" opacity="0.25" />
      </pattern>
    </defs>
  </svg>
);

const Shadow = () => <circle cx={5} cy={11} r={97} fill={C.ink} opacity={0.13} />;

export const Gerbera = React.memo(() => (
  <g>
    <Shadow />
    {([[25, 100, 14, 'gA', 0], [23, 88, 13, 'gB', 7], [21, 64, 10, 'gC', 3]] as const).map(([n, len, w, g, off], k) =>
      range(n).map((i) => {
        const j = random(`ger${k}-${i}`);
        return (
          <g key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + off + (j - 0.5) * 5})`}>
            <path d={petal(len * (0.93 + j * 0.08), w)} fill={`url(#${g})`} stroke="#A84664" strokeOpacity={0.3} strokeWidth={0.8} />
            <path d={`M0 ${-len * 0.4}V${-len * 0.84}`} stroke="#A84664" strokeOpacity={0.22} strokeWidth={1} />
          </g>
        );
      }))}
    <circle r={29} fill="url(#eye)" />
    {range(30).map((i) => <circle key={i} cx={Math.cos((i / 30) * 6.283) * 26} cy={Math.sin((i / 30) * 6.283) * 26} r={2.7} fill={i % 2 ? '#F2CF8D' : '#E3A96B'} />)}
    {range(46).map((i) => { const r = 2.9 * Math.sqrt(i), a = i * 2.39996; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={1.7} fill={i < 16 ? '#C9D29A' : '#B98672'} />; })}
  </g>
));

const rosePetal = (l: number, w: number) =>
  `M0 14C${-w * 0.9} 8 ${-w * 1.25} ${-l * 0.72} ${-w * 0.55} ${-l * 0.96}C${-w * 0.25} ${-l * 1.05} ${w * 0.05} ${-l * 0.95} ${w * 0.3} ${-l * 1.01}C${w * 1.2} ${-l * 0.86} ${w * 0.95} 6 0 14Z`;
export const Rose = React.memo(() => (
  <g>
    <Shadow />
    {([[6, 100, 62], [5, 84, 58], [5, 67, 48], [4, 50, 39], [3, 35, 29]] as const).map(([n, l, w], k) =>
      range(n).map((i) => (
        <g key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + k * 37})`}>
          <path d={rosePetal(l, w)} fill={`url(#${k % 2 ? 'roseB' : 'roseA'})`} stroke="#C26C80" strokeOpacity={0.5} strokeWidth={1.3} />
        </g>
      )))}
    <circle r={19} fill="#E79FAD" />
    <path d="M-3 2C-3 -5 7 -5 7 3C7 12 -9 12 -10 1C-10 -11 9 -14 14 -1C17 11 4 19 -7 16" fill="none" stroke="#B4546F" strokeWidth={2.6} strokeLinecap="round" />
  </g>
));

const ruffle = (r: number, k: number) => {
  const N = 58;
  return range(N).map((i) => {
    const a = (i / N) * 6.2832;
    const rr = r * (1 + 0.07 * Math.sin(5 * a + k * 2.1) + 0.04 * Math.sin(9 * a + k)) * (i % 2 ? 0.9 : 1) * (0.97 + random(`car${k}-${i}`) * 0.06);
    return `${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`;
  }).join('') + 'Z';
};
export const Carnation = React.memo(() => (
  <g>
    <Shadow />
    {[96, 83, 69, 55, 41, 27, 14].map((r, k) => (
      <g key={k} transform={`translate(${Math.sin(k * 2) * 2.5} ${Math.cos(k * 3) * 2.5})`}>
        <path d={ruffle(r, k)} fill={['#C4627D', '#E08DA3', '#CE6E88', '#E899AD', '#D27790', '#EFA9B9', '#C4627D'][k]}
          stroke="#FBD9DF" strokeOpacity={0.75} strokeWidth={2} strokeLinejoin="round" />
        {range(15).map((i) => <path key={i} transform={`rotate(${i * 24 + k * 13})`} d={`M0 ${-r * 0.8}V${-r * 0.93}`} stroke="#A84664" strokeOpacity={0.45} strokeWidth={2} />)}
      </g>
    ))}
  </g>
));

export const Mum = React.memo(() => (
  <g>
    <circle cx={5} cy={11} r={96} fill={C.ink} opacity={0.17} />
    {([[20, 100, 17, 0], [18, 80, 15, 9], [14, 56, 12, 4]] as const).map(([n, l, w, off], k) =>
      range(n).map((i) => <path key={`${k}-${i}`} transform={`rotate(${(i * 360) / n + off})`} d={petal(l, w)} fill="url(#mum)" stroke="#B7A98C" strokeOpacity={0.65} strokeWidth={1.8} />))}
    <circle r={25} fill="#D9C46A" />
    {range(30).map((i) => { const r = 4.1 * Math.sqrt(i), a = i * 2.4; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={2.7} fill={i % 3 ? '#B7A548' : '#F1E3A0'} />; })}
  </g>
));

/** Eucalyptus tumbuh ke atas dari (0,0) */
export const Eucalyptus = React.memo<{len: number}>(({len}) => {
  const n = Math.round(len / 46);
  return (
    <g>
      <path d={`M0 0Q12 ${-len / 2} 0 ${-len}`} fill="none" stroke={C.sageDeep} strokeWidth={5} strokeLinecap="round" />
      {range(n).map((i) => {
        const t = 0.3 + (0.7 * i) / (n - 1), s = 1.16 - t * 0.6, y = -len * t, x = 24 * t * (1 - t);
        return [-1, 1].map((d) => (
          <g key={`${i}${d}`} transform={`translate(${x} ${y + d * 5}) rotate(${d * (62 - t * 22)}) scale(${s})`}>
            <path d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill={`url(#${(i + (d > 0 ? 1 : 0)) % 2 ? 'leafA' : 'leafB'})`} />
            <path d="M0 -4V-50" stroke="#EAF1E8" strokeOpacity={0.5} strokeWidth={1.8} />
          </g>
        ));
      })}
      <path transform={`translate(0 ${-len + 6}) scale(.5)`} d="M0 0C-27 -9 -31 -50 0 -62C31 -50 27 -9 0 0Z" fill="url(#leafA)" />
    </g>
  );
});

/** Kekwa mini: tiga kuntum pada satu dahan */
export const MumSpray = React.memo(() => (
  <g>
    <path d="M0 140Q0 60 -48 10M0 120Q5 60 50 30M0 130V-50" fill="none" stroke={C.sage} strokeWidth={7} strokeLinecap="round" />
    <g transform="translate(-52 6) scale(.5)"><Mum /></g>
    <g transform="translate(54 24) scale(.46)"><Mum /></g>
    <g transform="translate(2 -56) scale(.54)"><Mum /></g>
  </g>
));

export const KINDS = {gerbera: Gerbera, rose: Rose, carnation: Carnation, mum: Mum};
export type Kind = keyof typeof KINDS;
