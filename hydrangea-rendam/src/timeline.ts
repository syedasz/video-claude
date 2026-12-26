/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook  00:00–00:04.7   f0–140    Hydrangea layu dalam vas                │
 * │ bahan 00:04.7–00:09.6 f141–287  Flat-lay gunting dan besen air          │
 * │ satu  00:09.6–00:16.5 f288–494  Potong tangkai, rendam kepala bunga     │
 * │ dua   00:16.5–00:22.9 f495–686  Timelapse hydrangea dalam air           │
 * │ siap  00:22.9–00:30   f687–899  Hydrangea segar dalam vas               │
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
  hook: [0, 4.7], bahan: [4.7, 9.6], satu: [9.6, 16.5], dua: [16.5, 22.9], siap: [22.9, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  layu: 0.45, tong: 2.3, tongOut: 3.35, tukar: 3.5, hookOut: 4.35,
  gunting: 5.75, besen: 6.8, air: 8.05, bahanOut: 9.3,
  angkat: 9.65, snip: 11.05, serong: 11.45, out1: 12.2,
  naik: 12.45, jatuh: 13.45, celup: 13.95, out2: 16.2,
  jam: 16.6, pulih: 17.2, minit: 19.3, keluar: 19.7, vas: 20.75, out3: 22.6,
  siap: 22.9, burst: 23.4, nota: 24.4, notaOut: 26.45, pills: 26.7, save: 27.4, cuba: 28.0, follow: 28.6,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Hydrangea layu tiba-tiba?', 0.28, 1.84]],
  [['Jangan buang dulu,', 2.27, 3.31], ['cuba rendam.', 3.57, 4.31]],
  [['Sediakan gunting tajam,', 5.16, 6.59]],
  [['besen yang besar,', 6.8, 7.85], ['dan air sejuk.', 8.05, 8.97]],
  [['Potong hujung tangkai secara serong.', 10.05, 12.12]],
  [['Kemudian, rendam', 12.47, 13.75], ['seluruh kepala bunga', 13.78, 14.9], ['dalam air sejuk.', 14.95, 16.03]],
  [['Tunggu tiga puluh hingga empat puluh lima minit,', 16.9, 19.4]],
  [['kemudian masukkan semula ke dalam vas.', 19.71, 22.3]],
  [['Kalau bunga dah terlalu tua,', 23.35, 25.17], ['mungkin tak pulih.', 25.3, 26.4]],
  [['Tapi berbaloi cuba, kan?', 26.79, 28.54]],
];
