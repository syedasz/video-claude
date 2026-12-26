import React from 'react';
import {Composition, continueRender, delayRender, registerRoot, staticFile} from 'remotion';
import {KenaliJenisBunga} from './Video';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timeline';

const fonts: [string, string, FontFaceDescriptors][] = [
  ['Fraunces', 'fraunces-latin-900-normal', {weight: '900'}],
  ['Fraunces', 'fraunces-latin-600-normal', {weight: '600'}],
  ['Fraunces', 'fraunces-latin-600-italic', {weight: '600', style: 'italic'}],
  ['DM Sans', 'dm-sans-latin-600-normal', {weight: '600'}],
  ['DM Sans', 'dm-sans-latin-800-normal', {weight: '800'}],
];
const handle = delayRender('Memuatkan fon');
Promise.all(fonts.map(([family, file, d]) =>
  new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)}) format('woff2')`, d).load().then((x) => document.fonts.add(x)),
)).then(() => continueRender(handle));

const style = document.createElement('style');
style.textContent = '.hide-art svg,.hide-art img{display:none}';
document.head.appendChild(style);

registerRoot(() => (
  <Composition id="KenaliJenisBunga" component={KenaliJenisBunga} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
));
