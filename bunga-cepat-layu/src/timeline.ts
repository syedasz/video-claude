/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05  f0–149    Bunga terkulai dalam vas                  │
 * │ bahan  00:05–00:11  f150–329  Gunting, vas dan air atas meja            │
 * │ potong 00:11–00:15.5 f330–464 Close-up potong tangkai serong            │
 * │ daun   00:15.5–00:19 f465–569 Cabut daun bawah, masuk ke dalam vas      │
 * │ air    00:19–00:25  f570–749  Tuang air baharu ke dalam vas             │
 * │ siap   00:25–00:30  f750–899  Vas segar di tepi tingkap                 │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'potong' | 'daun' | 'air' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], potong: [11, 15.5], daun: [15.5, 19], air: [19, 25], siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, bahan: null, potong: null, daun: null, air: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  wilt: 0.45, revive: 2.35, badge: 2.75, hookOut: 4.65,
  slots: 4.9, ingredients: [5.7, 6.95, 8.05], bahanOut: 10.65,
  stem: 11.0, scissorsIn: 11.35, snip: 12.75, measure: 13.75, potongOut: 15.2,
  vase: 15.4, leafOff: 16.0, daunOut: 18.7,
  others: 18.95, murk: 19.3, drain: 19.95, refill: 20.6, days: 20.1,
  sun: 21.75, ban: 22.9, airOut: 24.7,
  burst: 25.1, pills: 25.9, save: 26.36, cuba: 27.9, follow: 28.75,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Bunga baru dua hari dah layu?', 0.15, 2.02]],
  [['Cuba tiga langkah mudah ni.', 2.39, 3.97]],
  [['Sediakan gunting tajam,', 5.2, 6.66]],
  [['vas yang bersih', 6.89, 7.85], ['dan air bersih.', 7.95, 9.07]],
  [['Potong hujung tangkai secara serong,', 11.35, 13.4]],
  [['lebih kurang dua sentimeter.', 13.5, 15.16]],
  [['Buang daun yang tenggelam dalam air.', 15.7, 17.65]],
  [['Tukar air setiap dua hari', 19.25, 21.1]],
  [['dan jauhkan daripada cahaya matahari terus.', 21.2, 23.84]],
  [['Senang kan?', 25.2, 26.06]],
  [['Save dulu,', 26.36, 27.01], ['nanti boleh terus cuba.', 27.22, 28.82]],
];
