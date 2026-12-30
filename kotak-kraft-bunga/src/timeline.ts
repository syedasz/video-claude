/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:04.50  f0–134    Kotak kraft berisi kopi dan bunga
 * │ bahan   00:04.50–00:09.60  f135–287  Flat-lay kotak, plastik, span, bunga
 * │ buka    00:09.60–00:17.95  f288–538  Buka lipatan kotak, lapik plastik, masuk span
 * │ susun   00:17.95–00:22.90  f539–686  Susun bunga, letak kopi di sebelah
 * │ siap    00:22.90–00:30.00  f687–899  Jinjing kotak siap
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'buka' | 'susun' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.5], bahan: [4.5, 9.6], buka: [9.6, 17.95], susun: [17.95, 22.9], siap: [22.9, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, buka: null, susun: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  kopi: 0.75, pusing1: 1.55, bunga: 2.45, dua: 3.19, hookOut: 4.2,
  bahan: 4.25, barang: [5.65, 6.33, 7.13, 8.25], bahanOut: 9.3,
  buka: 9.35, lipatan: 10.2, klik: 12.05, plastik: 13.75, lembap: 15.25, span: 16.55, bukaOut: 17.65,
  susun: 17.7, tangkai: 18.6, pusing2: 20.45, letak: 21.7, susunOut: 22.6,
  siap: 22.65, burst: 23.45, pilih: [25.62, 26.1, 27.06], pusing3: 25.85, pills: 27.0, cuba: 27.86, save: 28.4, follow: 28.8,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Ini kotak kopi,', 0.15, 1.35], ['atau kotak bunga?', 1.59, 2.85]],
  [['Dua-dua boleh!', 3.15, 4.1]],
  [['Sediakan kotak kraft,', 4.95, 6.15]],
  [['plastik,', 6.33, 6.98], ['span basah', 7.1, 7.93], ['dan bunga pilihan awak.', 7.98, 9.2]],
  [['Buka lipatan,', 10.05, 11.0], ['dan kunci pada slotnya.', 11.03, 12.5]],
  [['Lapik dengan plastik', 13.25, 14.38], ['supaya kotak tak lembap,', 14.45, 15.75]],
  [['kemudian masukkan span.', 15.97, 17.45]],
  [['Susun bunga', 18.6, 19.2], ['di sebelah pemegang.', 19.26, 20.25]],
  [['Sebelah lagi,', 20.8, 21.55], ['letak kopi!', 21.68, 22.4]],
  [['Terus boleh jinjing!', 23.4, 24.75]],
  [['Awak nak isi', 24.8, 25.5], ['bunga, kopi,', 25.6, 26.55], ['atau dua-dua?', 26.6, 27.8]],
  [['Komen!', 27.86, 28.5]],
];
