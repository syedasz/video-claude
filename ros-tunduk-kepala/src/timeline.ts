/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.10  f0–152  Ros tunduk dalam vas
 * │ punca   00:05.10–00:09.50  f153–284  Close-up leher ros tunduk
 * │ rawat   00:09.50–00:17.35  f285–519  Potong tangkai, balut ros dengan kertas
 * │ rendam  00:17.35–00:23.00  f520–689  Ros berbalut dalam baldi air
 * │ siap    00:23.00–00:30.00  f690–899  Ros tegak semula
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'punca' | 'rawat' | 'rendam' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.1], punca: [5.1, 9.5], rawat: [9.5, 17.35], rendam: [17.35, 23.0], siap: [23.0, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, punca: null, rawat: null, rendam: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  tunduk: 1.3, jangan: 2.34, cuba1: 3.68, hookOut: 4.8,
  punca: 4.85, air: 5.6, sekat: 6.85, kepala: 7.4, puncaOut: 9.2,
  rawat: 9.25, gunting: 9.75, snip: 11.55, potongOut: 12.4, kertas: 12.42, balut: 13.35, tegak: 15.9, rawatOut: 17.0,
  rendam: 17.05, celup: 17.6, dalam: 18.7, jam: 19.75, dua: 20.6, rendamOut: 22.7,
  siap: 22.75, burst: 24.1, bangun: 23.35, tua: 23.3, pills: 25.8, cuba: 26.95, save: 27.7, follow: 28.45,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Kepala ros tiba-tiba', 0.15, 1.4], ['tunduk?', 1.42, 1.86]],
  [['Jangan buang dulu,', 2.34, 3.4], ['cuba selamatkan!', 3.68, 4.63]],
  [['Selalunya sebab air', 5.29, 6.8], ['tak sampai', 6.83, 7.27], ['ke kepala bunga.', 7.37, 8.43]],
  [['Potong hujung', 9.74, 10.62], ['tangkai secara serong.', 10.67, 11.76]],
  [['Kemudian balut bunga', 12.79, 13.85], ['dengan kertas', 13.85, 14.5]],
  [['supaya kepalanya', 14.6, 15.82], ['tegak.', 15.9, 16.26]],
  [['Rendam', 17.65, 18.06], ['tangkai dalam air yang dalam', 18.1, 19.4]],
  [['selama satu hingga', 19.45, 20.36], ['dua jam.', 20.5, 21.6]],
  [['Ros yang terlalu tua', 23.24, 24.82], ['mungkin tak pulih,', 24.91, 25.7]],
  [['tapi berbaloi cuba.', 26.0, 27.36]],
  [['Save dulu!', 27.7, 28.42]],
];
