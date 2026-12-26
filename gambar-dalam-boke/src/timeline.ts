/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │ Guna foto contoh sendiri atau foto yang berizin.                        │
 * │                                                                         │
 * │ hook   00:00–00:05    f0–149    Pegang foto kecil di sisi boke          │
 * │ bahan  00:05–00:11    f150–329  Flat-lay foto contoh, lidi dan klip     │
 * │ satu   00:11–00:14.6  f330–437  Cucuk foto berlidi di tengah boke       │
 * │ dua    00:14.6–00:19  f438–569  Alih foto ke tepi boke                  │
 * │ tiga   00:19–00:25    f570–749  Klip foto pada reben, tanggalkan        │
 * │ siap   00:25–00:30    f750–899  Banding tiga boke                       │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'satu' | 'dua' | 'tiga' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], satu: [11, 14.6], dua: [14.6, 19], tiga: [19, 25], siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, bahan: null, satu: null, dua: null, tiga: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  frame: 0.45, fly: 0.3, spots: [3.6, 3.95, 4.25], hookOut: 4.74,
  slots: 4.95, ingredients: [5.8, 6.65, 7.6, 8.45], bahanOut: 10.65,
  bouquet: 10.95, ring1: 11.7, pos1: 12.55, tag1: 13.05, out1: 14.45,
  lift: 14.6, ring2: 15.0, pos2: 15.9, tag2: 16.4, out2: 18.65,
  leave2: 18.75, ring3: 19.5, pos3: 20.5, clip: 20.95, tag3: 21.05, take: 21.9, keep: 22.55, out3: 24.6,
  trio: 24.85, burst: 25.15, pills: 26.1, komen: 26.9, votes: [27.42, 28.02, 28.72], save: 29.1, cuba: 26.9, follow: 29.35,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak letak gambar dalam boke', 0.1, 1.84]],
  [['tapi tak tahu mana?', 2.03, 3.22]],
  [['Ini tiga posisi.', 3.59, 4.87]],
  [['Sediakan boke,', 5.24, 6.3], ['foto kecil,', 6.65, 7.38]],
  [['lidi', 7.66, 8.2], ['dan klip kayu.', 8.37, 9.37]],
  [['Posisi pertama,', 11.35, 12.39], ['di tengah sebagai tumpuan.', 12.62, 14.32]],
  [['Posisi kedua,', 14.81, 15.71], ['di tepi', 15.94, 16.51]],
  [['supaya bunga tetap jelas.', 16.71, 18.49]],
  [['Posisi ketiga,', 19.26, 20.23], ['klip pada reben.', 20.54, 21.5]],
  [['Gambar mudah ditanggalkan untuk simpanan.', 21.87, 24.44]],
  [['Awak pilih posisi mana?', 25.2, 26.5]],
  [['Komen', 26.89, 27.36], ['satu,', 27.42, 27.77], ['dua', 28.02, 28.42], ['atau tiga.', 28.6, 29.22]],
];
