import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, Easing } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { renderFrame, W, H } from './engine';
import { Flourish, Letters, Masked, SmallHeart, Written, SERIF, SCRIPT } from './Type';

loadFont({ family: SERIF, url: staticFile('fonts/cormorant-garamond-latin-600-normal.woff2'), weight: '600' });
loadFont({ family: SERIF, url: staticFile('fonts/cormorant-garamond-latin-600-italic.woff2'), weight: '600', style: 'italic' });
loadFont({ family: SCRIPT, url: staticFile('fonts/pinyon-script-latin-400-normal.woff2') });

const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const World: React.FC = () => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    renderFrame(ref.current!.getContext('2d')!, f);
  }, [f]);
  return <canvas ref={ref} width={W} height={H} />;
};

/** Text layer that lives between two frames and leaves with the camera move. */
const Layer: React.FC<{ from: number; out: number; zoomOut?: number; children: React.ReactNode }> = ({ from, out, zoomOut = 1.35, children }) => {
  const f = useCurrentFrame();
  if (f < from || f > out + 14) return null;
  const k = interpolate(f, [out, out + 13], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const drift = 1 + 0.0003 * (f - from);
  return <AbsoluteFill style={{ opacity: 1 - k, transform: `scale(${drift * (1 + (zoomOut - 1) * k)})`, filter: k > 0 ? `blur(${k * 14}px)` : undefined }}>{children}</AbsoluteFill>;
};

const Vows: React.FC = () => {
  const f = useCurrentFrame();
  const s = (at: number) => spring({ frame: f - at, fps: 30, config: { damping: 18, stiffness: 80 } });
  const a = s(128), b = s(158);
  // Each new vow pushes the stack up so the newest line is always the centre of attention.
  const y = 330 - 165 * a - 165 * b;
  const older = (k: number): React.CSSProperties => ({ opacity: 1 - 0.08 * k });
  return (
    <AbsoluteFill style={{ transform: `translateY(${y}px)` }}>
      <div style={older(a)}>
        <Letters text="8 tahun" y={495} size={168} at={98} />
        <Letters text="bersama" y={640} size={138} at={105} italic tone="rose" />
      </div>
      <div style={older(b)}>
        <Letters text="Dalam suka" y={850} size={150} at={128} />
        <Letters text="dan duka" y={985} size={138} at={136} italic tone="rose" />
      </div>
      <Letters text="Dalam susah" y={1195} size={150} at={158} />
      <Letters text="dan senang" y={1330} size={138} at={166} italic tone="rose" />
    </AbsoluteFill>
  );
};

export const Anniversary: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070405' }}>
    <World />
    <Layer from={26} out={83}>
      <Written text="Happy Anniversary," y={1268} size={114} at={28} dur={22} />
      <Written text="Sayang" y={1400} size={196} at={40} dur={20} tone="rose" />
    </Layer>
    <Layer from={96} out={201} zoomOut={0.86}><Vows /></Layer>
    <Layer from={222} out={318}>
      <Masked text="Terima kasih kerana" y={1190} size={94} at={226} italic tone="rose" />
      <Masked text="Sentiasa di sisi abang" y={1308} size={105} at={243} />
      <Flourish y={1470} at={256} />
    </Layer>
    <Layer from={340} out={9999}>
      <Masked text="Semoga cinta kita" y={1100} size={94} at={344} italic tone="rose" step={3} />
      <Masked text="Kekal hingga ke Jannah" y={1206} size={98} at={356} step={3} />
      <Flourish y={1348} at={370} scale={0.85} />
      <Written text="I Love You, Sayang" y={1412} size={106} at={378} dur={22} after={<SmallHeart at={398} size={70} />} />
    </Layer>
  </AbsoluteFill>
);
