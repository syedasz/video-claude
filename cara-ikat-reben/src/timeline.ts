/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.00  f0–149  Reben senget pada boke
 * │ bahan   00:05.00–00:10.35  f150–309  Flat-lay reben dan gunting
 * │ gelung  00:10.35–00:18.00  f310–539  Tangan membuat dua gelung reben
 * │ potong  00:18.00–00:24.55  f540–735  Potong hujung reben serong
 * │ siap    00:24.55–00:30.00  f736–899  Boke siap dengan reben
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'gelung' | 'potong' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 10.35], gelung: [10.35, 18], potong: [18, 24.55], siap: [24.55, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, gelung: null, potong: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  titik: 3.85, hookOut: 4.75,
  bahan: 4.75, isian: [6.2, 6.9, 7.6], bahanOut: 10.0,
  gelung: 10.15, lipat: 11.1, tanda: 12.3, buka: 12.9, titikOut: 12.95, telinga: 13.35, sama: 14.45, silang: 15.8, ikat: 16.95, gelungOut: 17.7,
  tarik: 18.6, tarikan: [18.7, 19.5, 20.3], kemas: 21.1, tarikOut: 21.45, garis: 21.9, snip: [22.5, 23.35], serong: 23.75, potongOut: 24.3,
  siap: 24.3, burst: 24.95, pills: 25.6, save: 26.13, cuba: 27.7, follow: 28.55,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Reben asyik senget sebelah?', 0.24, 1.71]],
  [['Rahsianya bermula dari titik tengah.', 2.19, 4.54]],
  [['Sediakan reben, gunting', 5.69, 7.2], ['dan boke yang dah siap dibalut.', 7.26, 9.54]],
  [['Lipat dua untuk cari titik tengah.', 10.96, 13.01]],
  [['Buat dua gelung sama besar,', 13.4, 15.11]],
  [['kemudian silang dan ikat.', 15.31, 17.12]],
  [['Tarik gelung sikit demi sikit', 18.56, 20.6], ['sampai kemas,', 20.6, 21.57]],
  [['kemudian potong hujung secara serong.', 21.81, 24.15]],
  [['Kemas, kan?', 25.02, 25.81]],
  [['Save dulu,', 26.13, 26.82], ['nanti boleh terus cuba!', 27.12, 28.5]],
];
