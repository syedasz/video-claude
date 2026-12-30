import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Babak} from './Babak';
import {Kapsyen} from './Kapsyen';

export const Pilih3Warna: React.FC = () => (
  <AbsoluteFill>
    <Babak />
    <Kapsyen />
    <Audio src={staticFile('audio/vo.mp3')} />
    <Audio src={staticFile('audio/music-sfx.mp3')} />
  </AbsoluteFill>
);
