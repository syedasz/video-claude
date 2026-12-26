/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00–00:05.3  f0–158  Ros pelbagai warna di kedai
 * │ merah   00:05.3–00:10.9  f159–327  Close-up ros merah
 * │ lembut  00:10.9–00:18.1  f328–541  Ros pink dan ros putih bersebelahan
 * │ kuning  00:18.1–00:24.1  f542–722  Beri ros kuning kepada kawan
 * │ siap    00:24.1–00:30  f723–899  Empat ros warna berbeza
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'merah' | 'lembut' | 'kuning' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.3], merah: [5.3, 10.95], lembut: [10.95, 18.05], kuning: [18.05, 24.1], siap: [24.1, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, merah: null, lembut: null, kuning: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  tukar: [0.95, 1.7, 2.45, 3.3], maksud: 4.2, hookOut: 5.0,
  merah: 5.0, bloom: 5.6, cinta: 6.72, istimewa: 9.3, merahOut: 10.65,
  lembut: 10.6, pink: 11.2, kasih: 12.1, kagum: 13.45, pinkOut: 14.15, putih: 14.5, tulus: 15.85, baharu: 16.75, lembutOut: 17.75,
  kuning: 17.7, mekar: 18.4, sahabat: 20.45, kawan: 22.3, kuningOut: 23.8,
  empat: 23.75, burst: 24.5, pills: 25.6, votes: [26.15, 26.4, 26.65, 26.9], cuba: 27.55, save: 28.3, follow: 28.75,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak bagi ros,', 0.17, 1.13], ['tapi warna apa?', 1.41, 2.7]],
  [['Setiap warna ada maksudnya.', 3.15, 5.04]],
  [['Ros merah untuk cinta.', 5.56, 7.3]],
  [['Pilihan klasik untuk orang', 7.75, 9.2], ['yang istimewa di hati.', 9.2, 10.58]],
  [['Ros pink untuk terima kasih', 11.16, 12.9], ['dan rasa kagum.', 12.9, 13.97]],
  [['Ros putih pula untuk tulus', 14.5, 16.35], ['dan permulaan baharu.', 16.35, 17.64]],
  [['Ros kuning selalu dikaitkan', 18.38, 19.95], ['dengan persahabatan.', 19.95, 21.19]],
  [['Sesuai untuk kawan yang selalu ada.', 21.52, 23.72]],
  [['Kalau untuk awak sendiri,', 24.59, 25.8]],
  [['awak pilih warna apa?', 26.12, 27.14]],
  [['Komen di bawah!', 27.55, 28.25]],
];
