/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05    f0–149    Boke terbaring atas kerusi kereta       │
 * │ bahan  00:05–00:11    f150–329  Kotak, tuala, tisu dan plastik di but   │
 * │ satu   00:11–00:18.6  f330–557  Balut hujung tangkai, sarung plastik    │
 * │ dua    00:18.6–00:24.8 f558–743 Kotak boke di lantai kereta             │
 * │ siap   00:24.8–00:30  f744–899  Serah boke di pintu rumah               │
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
  hook: [0, 5], bahan: [5, 11], satu: [11, 18.6], dua: [18.6, 24.8], siap: [24.8, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  bumps: [0.75, 1.55, 2.35, 3.05], fall: 1.95, hookOut: 4.6,
  slots: 4.95, ingredients: [5.9, 6.55, 7.62, 8.6], bahanOut: 10.55,
  stems: 10.95, tisu: 11.75, basah: 12.9, plastik: 14.0, ikat: 14.95, kering: 15.95, out1: 18.1,
  kotak: 18.4, masuk: 19.35, tuala: [20.8, 21.3], suhu: 22.45, panas: 23.5, out2: 24.45,
  car: 24.6, stop: 25.4, burst: 25.55, pills: 26.5, save: 27.08, cuba: 27.95, follow: 28.7,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Boke cantik di kedai,', 0.2, 1.75]],
  [['sampai rumah dah rosak?', 2.03, 3.32]],
  [['Buat macam ni.', 3.75, 4.53]],
  [['Sediakan kotak,', 5.18, 6.23], ['tuala kecil,', 6.54, 7.31]],
  [['tisu basah,', 7.6, 8.38], ['dan plastik.', 8.48, 9.2]],
  [['Balut hujung tangkai dengan tisu basah,', 11.32, 13.52]],
  [['kemudian sarung plastik', 13.75, 15.1], ['supaya air tidak menitik.', 15.2, 16.74]],
  [['Dirikan boke dalam kotak,', 18.92, 20.52], ['sendal dengan tuala.', 20.73, 22.02]],
  [['Jangan tinggal dalam kereta panas.', 22.4, 24.28]],
  [['Sampai pun masih cantik.', 25.05, 26.76]],
  [['Save sebelum ambil boke.', 27.06, 28.95]],
];
