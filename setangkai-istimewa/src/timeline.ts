/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:04.65  f0–139  Setangkai bunga atas meja
 * │ bahan   00:04.65–00:09.65  f140–289  Flat-lay bahan setangkai bunga
 * │ pilih   00:09.65–00:16.40  f290–491  Susun filler di belakang bunga
 * │ balut   00:16.40–00:22.50  f492–674  Balut setangkai bunga
 * │ siap    00:22.50–00:30.00  f675–899  Hulur setangkai bunga
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'bahan' | 'pilih' | 'balut' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.65], bahan: [4.65, 9.65], pilih: [9.65, 16.4], balut: [16.4, 22.5], siap: [22.5, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, bahan: null, pilih: null, balut: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  satu: 1.49, istimewa: 3.05, hookOut: 4.35,
  bahan: 4.4, barang: [5.65, 6.75, 7.75, 8.55], bahanOut: 9.35,
  pilih: 9.4, segar: 11.0, tinggal: 11.85, daun: 13.0, filler: 13.75, penuh: 15.35, pilihOut: 16.1,
  balut: 16.15, kertas: 16.95, kon: 18.0, keluar: 19.2, ikat: 21.2, reben: 21.47, balutOut: 22.2,
  siap: 22.25, burst: 22.95, siapa: [25.1, 25.45, 25.8], pills: 26.1, cuba: 26.57, save: 27.5, follow: 28.2,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Bajet kecil?', 0.15, 1.08]],
  [['Satu tangkai pun', 1.49, 2.51], ['boleh nampak istimewa!', 2.51, 3.86]],
  [['Sediakan satu bunga,', 4.94, 6.22]],
  [['sedikit filler,', 6.46, 7.42], ['kertas', 7.75, 8.34], ['dan reben.', 8.45, 9.15]],
  [['Pilih bunga yang', 9.99, 10.87], ['paling segar.', 10.9, 11.76]],
  [['Letak sedikit daun', 12.19, 13.4], ['atau filler di belakang,', 13.45, 14.72]],
  [['supaya nampak penuh.', 14.8, 15.9]],
  [['Balut kertas jadi', 16.74, 17.9], ['bentuk kon,', 17.9, 18.56]],
  [['biar kepala bunga terkeluar,', 18.74, 20.3]],
  [['kemudian ikat reben.', 20.63, 22.09]],
  [['Ringkas tapi bermakna.', 22.94, 24.79]],
  [['Siapa yang awak nak bagi?', 25.08, 26.22]],
  [['Tag dia!', 26.57, 27.22]],
];
