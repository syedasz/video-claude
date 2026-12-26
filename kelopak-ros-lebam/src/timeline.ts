/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook    00:00–00:05.2   f0–155    Close-up kelopak luar ros             │
 * │ lindung 00:05.2–00:10.5 f156–314  Ros baru dibuka dari kotak            │
 * │ satu    00:10.5–00:17.9 f315–536  Tanggalkan kelopak luar               │
 * │ dua     00:17.9–00:23.6 f537–707  Banding ros sebelum dan selepas       │
 * │ siap    00:23.6–00:30   f708–899  Ros siap dalam boke                   │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'lindung' | 'satu' | 'dua' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.2], lindung: [5.2, 10.5], satu: [10.5, 17.9], dua: [17.9, 23.6], siap: [23.6, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, lindung: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  zoom: 0.5, bruise: 1.45, tukar: 3.95, shield: 4.2, hookOut: 4.92,
  ladang: 5.35, gerak: 6.2, kedai: 9.2, jaga: 6.7, lindungOut: 10.2,
  ros: 10.45, pegang: 11.6, tolak: 13.1, lepas: [14.5, 15.3, 16.3], out1: 17.6,
  kira: [18.4, 18.85, 19.3], stop: 19.65, lebih: 20.3, kecil: 21.6, balik: 22.75, out2: 23.3,
  siap: 23.5, burst: 24.15, banding: 25.0, pills: 25.5, follow: 25.92, save: 27.0, cuba: 28.0,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Kelopak luar ros nampak lebam?', 0.23, 1.95]],
  [['Jangan risau dulu,', 2.38, 3.97], ['itu pelindungnya.', 4.11, 4.96]],
  [['Kelopak ni melindungi bunga semasa dihantar,', 5.52, 8.27]],
  [['dari ladang ke kedai.', 8.59, 9.9]],
  [['Pegang kelopak di bahagian bawah.', 10.92, 12.63]],
  [['Tolak perlahan ke tepi,', 13.09, 14.6]],
  [['satu demi satu,', 14.79, 16.1], ['sampai tertanggal.', 16.32, 17.38]],
  [['Buang yang rosak sahaja.', 18.32, 19.79]],
  [['Kalau terlalu banyak,', 20.24, 21.27], ['ros nampak kecil.', 21.51, 22.77]],
  [['Nampak baharu semula!', 24.02, 25.4]],
  [['Follow untuk tip bunga seterusnya.', 25.9, 27.91]],
];
