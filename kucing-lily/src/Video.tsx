import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {BROLL, f, SceneId, SCENES} from './timeline';
import {FlowerDefs} from './flowers';
import {Backdrop, BurstBehind, DriftingPetals, Stepper} from './Shared';
import {Bahaya, Hook, LangkahDua, LangkahSatu, Pentas, Siap} from './Scenes';
import {Captions} from './Captions';

/** ← B-ROLL MASUK DI SINI. Isi BROLL dalam timeline.ts; komponen ini tidak perlu diubah. */
const BrollLayer: React.FC = () => (
  <>
    {(Object.keys(SCENES) as SceneId[]).map((id) => {
      const clip = BROLL[id], [a, b] = SCENES[id];
      return clip ? (
        <Sequence key={id} name={`B-roll: ${id}`} from={f(a)} durationInFrames={f(b - a)}>
          <OffthreadVideo muted src={staticFile(clip.src)} trimBefore={f(clip.trimSec ?? 0)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          {/* Lapisan krim supaya tajuk dan kapsyen kekal jelas */}
          <AbsoluteFill style={{background: 'linear-gradient(rgba(247,242,234,.94) 0%, rgba(247,242,234,.8) 24%, rgba(247,242,234,.12) 42%, rgba(247,242,234,.12) 66%, rgba(247,242,234,.75) 82%)'}} />
        </Sequence>
      ) : null;
    })}
  </>
);

export const KucingLily: React.FC = () => {
  const frame = useCurrentFrame();
  const id = (Object.keys(SCENES) as SceneId[]).find((k) => frame >= f(SCENES[k][0]) && frame < f(SCENES[k][1])) ?? 'siap';
  const clip = BROLL[id], art = !clip?.hideArt;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <FlowerDefs />
      <BrollLayer />
      {clip ? null : <Backdrop />}
      {clip ? null : <DriftingPetals />}
      <BurstBehind />
      {/* hideArt menyorokkan ilustrasi SVG sahaja; tajuk HTML dan kapsyen kekal */}
      <div className={art ? undefined : 'hide-art'} style={{position: 'absolute', inset: 0}}>
        <Pentas />
        <Hook />
        <Bahaya />
        <LangkahSatu />
        <LangkahDua />
        <Siap />
      </div>
      <Stepper />
      <Captions />
      <Img src={staticFile('grain.png')} style={{display: 'none'}} />
      <AbsoluteFill style={{backgroundImage: `url(${staticFile('grain.png')})`, opacity: 0.55, pointerEvents: 'none'}} />
      <Audio src={staticFile('audio/vo.mp3')} />
      <Audio src={staticFile('audio/music-sfx.mp3')} />
    </AbsoluteFill>
  );
};
