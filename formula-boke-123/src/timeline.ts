/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook     00:00–00:05  f0–149    Deretan bunga di kedai                  │
 * │ bahan    00:05–00:11  f150–329  Asingkan bunga kepada tiga kumpulan     │
 * │ utama    00:11–00:14  f330–407  Pegang sekuntum gerbera                 │
 * │ sokongan 00:14–00:19  f408–569  Susun mawar dan carnation kiri kanan    │
 * │ filler   00:19–00:25  f570–749  Selit eucalyptus                        │
 * │ siap     00:25–00:30  f750–899  Boke siap dipegang                      │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'utama' | 'sokongan' | 'filler' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], bahan: [5, 11], utama: [11, 13.6], sokongan: [13.6, 19], filler: [19, 25], siap: [25, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, bahan: null, utama: null, sokongan: null, filler: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  merge: 2.25, numbers: [3.4, 3.83, 4.28], hookOut: 4.78,
  slots: 4.98, rows: [5.3, 6.8, 8.6], bahanOut: 10.65,
  hero: 11.35, focus: 12.45, utamaOut: 13.45,
  support: [14.35, 14.95, 16.4, 17.0], supportLabel: 17.3, sokonganOut: 18.7,
  gaps: 19.35, filler: [20.6, 21.15, 21.7], full: 22.75, fillerOut: 24.65,
  wrap: 24.8, burst: 25.15, pills: 26.1, save: 26.79, cuba: 27.55, follow: 28.2,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Tak tahu nak gabung bunga apa?', 0.15, 1.83]],
  [['Guna formula', 2.19, 3.3], ['satu,', 3.42, 3.8], ['dua,', 3.84, 4.2], ['tiga.', 4.28, 4.67]],
  [['Satu bunga utama,', 5.22, 6.47]],
  [['dua jenis bunga sokongan', 6.76, 8.35]],
  [['dan tiga dahan filler.', 8.52, 9.94]],
  [['Letak bunga utama sebagai tumpuan.', 11.36, 13.44]],
  [['Susun bunga sokongan yang lebih kecil', 13.91, 16.0]],
  [['di kiri dan kanannya.', 16.19, 17.69]],
  [['Akhir sekali,', 19.28, 20.12], ['selit filler pada ruang kosong', 20.35, 22.15]],
  [['supaya boke nampak penuh.', 22.26, 23.77]],
  [['Senang nak ingat kan?', 25.22, 26.51]],
  [['Save formula ni dulu.', 26.79, 28.02]],
];
