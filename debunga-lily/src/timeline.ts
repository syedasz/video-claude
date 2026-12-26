/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook  00:00–00:04.9   f0–146    Close-up debunga lily, baju putih       │
 * │ debu  00:04.9–00:10.9 f147–325  Close-up stamen lily                    │
 * │ satu  00:10.9–00:18.7 f326–560  Tarik stamen lily dengan tisu           │
 * │ dua   00:18.7–00:25.1 f561–752  Angkat debunga dengan pita pelekat      │
 * │ siap  00:25.1–00:30   f753–899  Lily dalam vas tanpa debunga            │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'debu' | 'satu' | 'dua' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.9], debu: [4.9, 10.85], satu: [10.85, 18.7], dua: [18.7, 25.05], siap: [25.05, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, debu: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  gugur: 1.9, kotor: 3.4, hookOut: 4.6,
  serbuk: 5.6, debunga: 7.45, kain: 8.45, susah: 9.5, debuOut: 10.55,
  mekar: 11.05, jari: 12.4, tisu: 13.2, tarik: [15.0, 15.6, 16.2, 16.8, 17.35, 17.9], out1: 18.45,
  gosok: 20.45, basah: 21.75, pita: 23.1, tekan: [23.6, 24.4], out2: 24.8,
  siap: 25.05, burst: 25.35, pills: 26.7, save: 27.55, cuba: 28.1, follow: 28.65,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Bunga lily cantik,', 0.23, 1.58]],
  [['tapi debunganya boleh kotorkan baju.', 1.93, 4.68]],
  [['Nampak serbuk oren di tengah ni?', 5.09, 6.59]],
  [['Itulah debunga.', 6.99, 8.09]],
  [['Bila kena kain,', 8.47, 9.33], ['susah nak hilang.', 9.53, 10.64]],
  [['Bila lily baru mekar,', 11.04, 12.35], ['balut jari dengan tisu,', 12.55, 13.95]],
  [['kemudian tarik hujung stamen', 14.2, 16.0], ['perlahan-lahan,', 16.06, 16.88]],
  [['satu demi satu.', 17.14, 18.5]],
  [['Kalau dah terkena baju,', 18.94, 20.27]],
  [['jangan gosok,', 20.44, 21.2], ['dan jangan basahkan.', 21.45, 22.71]],
  [['Angkat serbuk dengan pita pelekat.', 23.14, 24.88]],
  [['Lily bersih,', 25.29, 26.08], ['baju pun selamat.', 26.3, 27.27]],
  [['Save sebelum beli lily!', 27.53, 28.91]],
];
