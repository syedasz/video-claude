/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05     f0–149    Boke hampir layu atas meja             │
 * │ bahan  00:05–00:11     f150–329  Flat-lay penyangkut dan tali           │
 * │ satu   00:11–00:18.3   f330–548  Ikat dan gantung bunga terbalik        │
 * │ dua    00:18.3–00:24.4 f549–731  Bunga tergantung di sudut gelap        │
 * │ siap   00:24.4–00:30   f732–899  Bunga kering dalam bingkai             │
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
  toBin: 0.15, stop: 1.35, back: 1.75, kenangan: 3.3, hookOut: 4.72,
  slots: 4.98, ingredients: [5.8, 6.6, 7.6, 8.3], bahanOut: 10.55,
  bunga: 10.95, daun: 11.75, getah: 13.05, snap: 13.6, gantung: 14.9, terbalik: 16.1, out1: 17.95,
  gelap: 19.45, kering: 20.35, angin: 20.95, minggu: [22.0, 22.65, 23.2], dry: 21.6, out2: 24.05,
  siap: 24.3, bingkai: 24.95, burst: 25.15, pills: 26.0, save: 26.56, cuba: 27.5, follow: 28.4,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Sayang nak buang bunga hadiah?', 0.2, 1.98]],
  [['Jom keringkan jadi kenangan.', 2.43, 4.0]],
  [['Sediakan bunga,', 5.17, 6.21], ['gelang getah,', 6.55, 7.29]],
  [['tali', 7.59, 8.06], ['dan penyangkut baju.', 8.19, 9.29]],
  [['Buang daun berlebihan,', 11.31, 12.67]],
  [['ikat ikatan kecil,', 12.97, 14.11]],
  [['kemudian gantung bunga secara terbalik.', 14.42, 16.62]],
  [['Simpan di tempat gelap,', 18.72, 20.06]],
  [['kering,', 20.38, 20.81], ['dan berangin,', 20.88, 21.69]],
  [['selama dua hingga tiga minggu.', 21.9, 23.81]],
  [['Boleh dibingkaikan pula!', 24.72, 26.15]],
  [['Save sebelum bunga awak layu.', 26.54, 28.35]],
];
