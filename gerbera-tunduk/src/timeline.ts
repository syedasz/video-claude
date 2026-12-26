/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05     f0–149    Gerbera terkulai dalam vas             │
 * │ bahan  00:05–00:11     f150–329  Flat-lay gerbera dan straw             │
 * │ satu   00:11–00:18.3   f330–548  Sarung straw pada tangkai              │
 * │ dua    00:18.3–00:24.4 f549–731  Potong hujung, tuang air cetek         │
 * │ siap   00:24.4–00:30   f732–899  Vas gerbera tegak                      │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'satu' | 'dua' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], satu: [11, 18.3], dua: [18.3, 24.4], siap: [24.4, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  up: 0.12, droop: 0.45, sulk: 1.9, notSulk: 2.55, soft: 3.7, hookOut: 4.72,
  slots: 4.98, ingredients: [5.8, 6.62, 7.9, 8.75], bahanOut: 10.55,
  bunga: 10.95, straw: 11.95, arrow: 12.7, near: 14.6, tegak: 15.5, out1: 17.9,
  scissors: 18.35, snip: 19.15, vas: 19.6, air: 20.2, cetek: 20.85, penuh: 22.0, out2: 24.05,
  trio: 24.3, burst: 24.8, pills: 25.7, save: 26.2, cuba: 27.2, follow: 28.2,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Gerbera awak asyik tunduk?', 0.2, 1.58]],
  [['Bukan merajuk,', 1.94, 3.0]],
  [['tangkai dia memang lembut.', 3.31, 4.76]],
  [['Sediakan gerbera,', 5.29, 6.34], ['straw lut sinar,', 6.62, 7.61]],
  [['gunting,', 7.9, 8.46], ['dan vas.', 8.67, 9.36]],
  [['Masukkan tangkai ke dalam straw dari bawah,', 11.32, 13.79]],
  [['sampai dekat dengan kepala bunga.', 13.98, 15.8]],
  [['Potong hujung tangkai', 18.72, 19.9], ['dan guna air cetek,', 20.0, 21.18]],
  [['sebab tangkainya mudah lembik.', 21.42, 23.2]],
  [['Dah tegak semula!', 24.77, 25.77]],
  [['Hantar pada kawan yang suka gerbera.', 26.1, 28.1]],
];
