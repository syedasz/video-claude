import {interpolate, spring, Easing} from 'remotion';
import {f, FPS} from './timeline';

/** Spring yang bermula pada saat `at`. Sedikit melantun secara lalai. */
export const sp = (frame: number, at: number, damping = 13, stiffness = 120, mass = 0.8) =>
  frame < f(at) ? 0 : spring({frame: frame - f(at), fps: FPS, config: {damping, stiffness, mass}});

export const soft = (frame: number, at: number) => sp(frame, at, 22, 90, 1);

/** 0→1 linear antara dua saat, dengan easing */
export const ramp = (frame: number, a: number, b: number, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(frame, [a * FPS, b * FPS], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
