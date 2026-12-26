/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:04.3   f0–128    Kucing di sebelah vas bunga           │
 * │ bahaya 00:04.3–00:12.1 f129–361  Close-up lily dan air vas             │
 * │ satu   00:12.1–00:19.7 f362–590  Ros, gerbera dan orkid dalam vas      │
 * │ dua    00:19.7–00:25.9 f591–775  Sangkar kucing di klinik haiwan       │
 * │ siap   00:25.9–00:30   f776–899  Kucing dekat vas ros                  │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahaya' | 'satu' | 'dua' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.3], bahaya: [4.3, 12.05], satu: [12.05, 19.7], dua: [19.7, 25.85], siap: [25.85, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahaya: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  hidu: 0.55, amaran: 1.9, pangkah: 3.75, hookOut: 4.05,
  bulat: 5.6, pergi: 7.0, bunga: 7.75, daun: 8.6, debunga: 9.35, air: 10.65, bahayaOut: 11.8,
  angkat: 12.75, ros: 14.25, gerbera: 14.8, orkid: 15.6, datang: 16.5, gigit: 17.5, out1: 19.45,
  jilat: 21.2, tunggu: 22.6, silang: 23.1, gerak: 23.8, vet: 24.1, out2: 25.6,
  siap: 25.85, burst: 26.1, pills: 26.6, share: 26.95, save: 28.0, follow: 28.6,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Ada kucing kat rumah?', 0.25, 1.4]],
  [['Fikir dulu sebelum bawa balik lily.', 1.85, 4.13]],
  [['Semua bahagian lily bahaya untuk kucing.', 4.54, 7.34]],
  [['Bunga,', 7.74, 8.39], ['daun,', 8.58, 9.15], ['debunga,', 9.32, 9.94]],
  [['termasuk air dalam vas.', 10.24, 11.8]],
  [['Kalau nak bunga di rumah,', 12.24, 13.56]],
  [['pilih ros,', 13.81, 14.59], ['gerbera,', 14.79, 15.4], ['atau orkid.', 15.5, 16.12]],
  [['Tapi jangan biar kucing gigit bunga tu.', 16.44, 19.43]],
  [['Kalau kucing termakan atau terjilat lily,', 19.89, 22.36]],
  [['jangan tunggu simptom.', 22.56, 23.8]],
  [['Terus bawa ke veterinar.', 24.19, 25.6]],
  [['Kongsi dengan kawan yang ada kucing.', 26.04, 27.7]],
  [['Mungkin dia belum tahu.', 27.99, 29.19]],
];
