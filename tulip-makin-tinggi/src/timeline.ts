/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:04.85  f0–145  Timelapse tulip dalam vas
 * │ panjang 00:04.85–00:11.00  f146–329  Tulip condong ke tingkap
 * │ jaga    00:11.00–00:18.40  f330–551  Potong tangkai tulip dan pusing vas
 * │ vas     00:18.40–00:24.10  f552–722  Tulip dalam vas tinggi
 * │ siap    00:24.10–00:30.00  f723–899  Tulip pelbagai warna
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'panjang' | 'jaga' | 'vas' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.85], panjang: [4.85, 11], jaga: [11, 18.4], vas: [18.4, 24.1], siap: [24.1, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, panjang: null, jaga: null, vas: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  naik: 0.7, hookOut: 4.55,
  panjang: 4.6, hari: [5.5, 6.3, 7.1], panjangOut: 8.2, tingkap: 8.7, condong: 9.3, condongOut: 10.7,
  jaga: 10.75, gunting: 11.4, snip: 12.45, potongOut: 14.1, vas: 14.15, pusing: 15.0, setiap: 15.9, tegak: 16.35, jagaOut: 18.1,
  lembik: 18.1, tinggi: 19.6, sokong: 22.1, vasOut: 23.8,
  siap: 23.8, burst: 24.5, pills: 25.5, cuba: 26.25, undi: 26.6, save: 28.0, follow: 28.6,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Eh,', 0.15, 0.43], ['kenapa tulip dalam vas ni makin tinggi?', 0.69, 2.87]],
  [['Awak tak silap tengok.', 3.2, 4.25]],
  [['Tulip terus memanjang', 5.35, 7.0], ['walaupun dah dipotong.', 7.0, 8.25]],
  [['Ia juga condong ke arah cahaya.', 8.64, 10.68]],
  [['Potong semula hujung tangkai', 11.5, 13.0], ['bila dah terlalu tinggi,', 13.0, 14.45]],
  [['dan pusing vas setiap hari', 14.76, 16.2], ['supaya tak condong sebelah.', 16.2, 17.97]],
  [['Guna vas yang tinggi', 19.06, 20.55]],
  [['supaya tangkai lembut dia ada sokongan.', 20.64, 22.97]],
  [['Sekarang dah tahu kan?', 24.68, 25.88]],
  [['Komen warna tulip pilihan awak!', 26.22, 27.74]],
];
