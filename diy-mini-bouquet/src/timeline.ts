/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │ Klip dipaparkan penuh di belakang grafik; teks dan kapsyen kekal.       │
 * │                                                                         │
 * │ hook   00:00–00:05  f0–149    Reveal boke siap, pusing perlahan         │
 * │ bahan  00:05–00:11  f150–329  Flat-lay bunga atas meja, shot dari atas  │
 * │ susun  00:11–00:19  f330–569  Tangan susun gerbera, selit bunga kecil   │
 * │ balut  00:19–00:25  f570–749  Lipat kertas vintage, ikat tali jut       │
 * │ siap   00:25–00:30  f750–899  Hero shot boke siap, cahaya tingkap       │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'susun' | 'balut' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5],
  bahan: [5, 11],
  susun: [11, 19],
  balut: [19, 25],
  siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null,
  bahan: null,
  susun: null,
  balut: null,
  siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  badge: 2.1,
  hookOut: 4.72,
  slots: 4.88,
  ingredients: [6.2, 7.24, 8.05, 9.0, 9.82],
  bahanOut: 10.72,
  gerberaLift: 11.0,
  ghosts: 11.35,
  gerberaPlace: 12.95,
  middle: 13.75,
  small: 15.1,
  labels: [13.3, 14.7, 16.7], // depan, tengah, belakang
  susunOut: 18.7,
  sheetBack: 19.1,
  sheetInner: 19.7,
  foldLeft: 20.4,
  foldRight: 21.15,
  twine: 22.05,
  bow: 22.8,
  balutOut: 24.75,
  burst: 25.1,
  pills: 26.1,
  save: 27.26,
  cuba: 28.29,
  follow: 28.95,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak buat mini boke ala kedai bunga', 0.1, 1.95]],
  [['modal bawah RM20?', 2.13, 3.39]],
  [['Jom ikut step senang ni.', 3.72, 4.88]],
  [['Bahan utama:', 5.15, 5.95], ['gerbera pink,', 6.24, 7.04]],
  [['mawar,', 7.28, 7.81], ['kekwa mini,', 8.09, 8.8]],
  [['carnation', 9.04, 9.65], ['dan filler hijau.', 9.86, 10.77]],
  [['Susun ikut layer,', 11.4, 12.57]],
  [['letakkan bunga utama di depan,', 12.92, 14.6]],
  [['kemudian isi ruang dengan bunga kecil.', 14.85, 17.09]],
  [['Balut dengan kertas vintage secara bertingkat', 19.2, 21.73]],
  [['kemudian ikat kemas pada bahagian pemegang.', 22.04, 24.59]],
  [['Siap.', 25.2, 25.8], ['Cantik kan?', 26.08, 26.95]],
  [['Jangan lupa save', 27.26, 28.06], ['dan cuba buat nanti.', 28.29, 29.61]],
];
