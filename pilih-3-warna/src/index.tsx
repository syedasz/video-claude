import React from 'react';
import {Composition, continueRender, delayRender, registerRoot, staticFile} from 'remotion';
import {Pilih3Warna} from './Video';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timeline';

const fonts: [string, string, FontFaceDescriptors][] = [
  ['Lora', 'lora-latin-600-normal', {weight: '600'}],
  ['Lora', 'lora-latin-600-italic', {weight: '600', style: 'italic'}],
  ['Lora', 'lora-latin-700-normal', {weight: '700'}],
  ['Archivo Black', 'archivo-black-latin-400-normal', {weight: '400'}],
];
const handle = delayRender('Memuatkan fon');
Promise.all(fonts.map(([family, file, d]) =>
  new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)}) format('woff2')`, d).load().then((x) => document.fonts.add(x)),
)).then(() => continueRender(handle));

registerRoot(() => (
  <Composition id="Pilih3Warna" component={Pilih3Warna} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
));
