/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.10  f0–152  Ros kuncup dalam vas
 * │ bahan   00:05.10–00:10.05  f153–301  Gunting, vas dan air atas meja
 * │ air     00:10.05–00:17.70  f302–530  Potong tangkai, masuk air suam
 * │ terang  00:17.70–00:23.10  f531–692  Vas ros dekat tingkap
 * │ siap    00:23.10–00:30.00  f693–899  Banding ros kuncup dan kembang
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'air' | 'terang' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.1], bahan: [5.1, 10.05], air: [10.05, 17.7], terang: [17.7, 23.1], siap: [23.1, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, air: null, terang: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  kuncup: 2.95, cuba1: 3.91, hookOut: 4.8,
  bahan: 4.85, barang: [6.05, 7.0, 8.35], bahanOut: 9.75,
  potong: 9.8, gunting: 10.3, snip: 12.2, potongOut: 13.1, vas: 13.15, masuk: 13.55, suam: 14.65, panas: 16.2, airOut: 17.4,
  terang: 17.45, cahaya: 19.2, jauh: 20.0, matahari: 21.1, mekar: 20.6, terangOut: 22.8,
  siap: 22.85, burst: 25.65, kuncup2: 24.55, kembang: 25.65, pills: 26.1, cuba: 26.85, save: 27.7, follow: 28.4,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Majlis dah dekat,', 0.15, 1.44]],
  [['tapi ros masih kuncup?', 1.85, 3.38]],
  [['Cuba cara ni!', 3.91, 4.7]],
  [['Sediakan gunting tajam,', 5.37, 6.76]],
  [['vas bersih,', 7.01, 7.83], ['dan air suam-suam kuku.', 8.05, 9.6]],
  [['Potong hujung', 10.4, 11.26], ['tangkai secara serong.', 11.33, 12.46]],
  [['Masukkan ke dalam', 13.54, 14.55], ['air suam-suam kuku,', 14.58, 15.62]],
  [['bukan air panas.', 15.89, 17.02]],
  [['Letak di tempat', 18.14, 18.8], ['yang terang,', 18.85, 19.57]],
  [['tapi jauh daripada', 19.76, 21.08], ['matahari terus.', 21.12, 22.07]],
  [['Awak suka ros', 23.54, 24.3], ['yang kuncup,', 24.35, 25.02]],
  [['atau yang', 25.29, 25.62], ['kembang penuh?', 25.65, 26.44]],
  [['Komen!', 26.8, 27.42]],
];
