/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05  f0–149    Boke senget dalam tangan                  │
 * │ bahan  00:05–00:11  f150–329  Flat-lay bahan dari atas                  │
 * │ susun  00:11–00:19  f330–569  Tangan menambah tangkai secara lingkaran  │
 * │ ikat   00:19–00:25  f570–749  Pusing boke dan ikat tali                 │
 * │ siap   00:25–00:30  f750–899  Tunjuk boke dari atas                     │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'susun' | 'ikat' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], susun: [11, 19], ikat: [19, 25], siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, bahan: null, susun: null, ikat: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  upright: 2.45, badge: 2.95, hookOut: 4.72,
  slots: 4.95, ingredients: [5.65, 6.8, 7.95, 9.2], bahanOut: 10.65,
  straight: 11.0, straightLabel: 11.9, slant: 13.4, slantGap: 0.42, arrow: 15.65, arrowLabel: 16.5, susunOut: 18.7,
  turn: 19.4, turnGap: 0.27, cross: 21.85, twine: 22.1, crossLabel: 22.6, bow: 22.95, ikatOut: 24.65,
  top: 24.85, burst: 25.15, ring: 25.85, pills: 26.3, save: 27.24, cuba: 28.05, follow: 28.7,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Boke awak selalu nampak senget?', 0.1, 1.94]],
  [['Rahsianya', 2.41, 3.22], ['pada cara susun tangkai.', 3.48, 4.94]],
  [['Ambil bunga utama,', 5.25, 6.49], ['bunga kecil,', 6.76, 7.6]],
  [['filler hijau', 7.93, 8.74], ['dan seutas tali.', 8.89, 10.17]],
  [['Pegang satu tangkai lurus.', 11.35, 12.99]],
  [['Tambah tangkai lain secara condong,', 13.39, 15.33]],
  [['semuanya ikut arah yang sama.', 15.6, 17.55]],
  [['Pusing sedikit setiap kali tambah bunga,', 19.25, 21.55]],
  [['kemudian ikat', 21.82, 22.4], ['di titik silang.', 22.5, 23.75]],
  [['Siap,', 25.2, 25.58], ['bulat dan kemas.', 25.8, 26.89]],
  [['Save untuk projek seterusnya.', 27.24, 29.05]],
];
