/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05  f0–149    Cawan lama di rak dapur                   │
 * │ bahan  00:05–00:11  f150–329  Flat-lay bahan di sisi cawan              │
 * │ span   00:11–00:15  f330–452  Span tenggelam sendiri dalam bekas air    │
 * │ potong 00:15–00:19  f453–569  Potong span, masukkan ke dalam cawan      │
 * │ cucuk  00:19–00:25  f570–749  Cucuk bunga dalam cawan                   │
 * │ siap   00:25–00:30  f750–899  Cawan siap atas meja kopi                 │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'span' | 'potong' | 'cucuk' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], span: [11, 15.1], potong: [15.1, 19], cucuk: [19, 25], siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, bahan: null, span: null, potong: null, cucuk: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  shake: 0.35, swap: 1.75, bloom: 2.3, badge: 3.1, hookOut: 4.6,
  slots: 4.92, ingredients: [5.75, 6.55, 7.7, 8.77, 9.6], bahanOut: 10.7,
  basin: 11.0, sink: 11.75, stamp: 13.95, basinOut: 15.05, cut: 15.75, drop: 17.25, spanOut: 14.95, potongOut: 18.7,
  dome: 19.1, tall: 19.45, tallLabel: 19.85, low: 21.05, lowLabel: 21.3, leaf: 22.75, cucukOut: 24.65,
  burst: 25.1, pills: 26.1, save: 27.2, cuba: 27.85, follow: 28.5,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Ada cawan lama tak guna?', 0.24, 1.55]],
  [['Jom jadikan gubahan bunga yang comel.', 1.91, 4.07]],
  [['Sediakan cawan,', 5.23, 6.31], ['span bunga,', 6.55, 7.4]],
  [['ros mini,', 7.7, 8.48], ['kekwa', 8.77, 9.3], ['dan daun hijau.', 9.49, 10.55]],
  [['Biarkan span tenggelam sendiri dalam air,', 11.3, 13.71]],
  [['jangan ditekan.', 13.92, 14.88]],
  [['Potong ikut saiz cawan,', 15.39, 16.93], ['kemudian masukkan.', 17.16, 18.27]],
  [['Cucuk bunga tinggi di tengah,', 19.2, 20.75]],
  [['bunga rendah di tepi,', 21.0, 22.2], ['kemudian isi daun.', 22.48, 23.81]],
  [['Comel kan?', 25.2, 26.07]],
  [['Tag kawan yang simpan banyak cawan.', 26.48, 28.68]],
];
