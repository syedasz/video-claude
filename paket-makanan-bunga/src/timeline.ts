/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00–00:04.8  f0–145  Paket makanan bunga di sebelah boke
 * │ isi     00:04.8–00:12.4  f146–373  Close-up serbuk makanan bunga
 * │ larut   00:12.4–00:18.4  f374–549  Larutkan serbuk dalam jag bersukat
 * │ tukar   00:18.4–00:24.8  f550–743  Tukar air vas
 * │ siap    00:24.8–00:30  f744–899  Vas bunga segar atas meja
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'isi' | 'larut' | 'tukar' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.85], isi: [4.85, 12.45], larut: [12.45, 18.35], tukar: [18.35, 24.8], siap: [24.8, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, isi: null, larut: null, tukar: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  buang: 1.5, jangan: 3.6, hookOut: 4.55,
  isi: 4.55, koyak: 5.5, isian: [6.95, 8.45, 10.55], isiOut: 12.15,
  larut: 12.15, basuh: 12.7, basuhOut: 13.7, jag: 13.75, serbuk: 14.6, sukatan: 15.6, agak: 17.1, larutOut: 18.05,
  tukar: 18.0, surut: 18.7, naik: 19.35, hari: 19.3, potong: 20.35, snip: 20.95, habis: 22.3, bersih: 23.4, tukarOut: 24.5,
  siap: 24.5, burst: 25.0, pills: 25.8, save: 26.53, cuba: 27.6, follow: 28.5,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Paket kecil yang datang dengan boke tu,', 0.15, 2.21]],
  [['awak buang ke?', 2.46, 3.26]],
  [['Jangan!', 3.61, 4.49]],
  [['Itu makanan bunga.', 5.0, 6.41]],
  [['Ada gula untuk tenaga,', 6.7, 8.09]],
  [['asid untuk bantu serap air,', 8.44, 10.03]],
  [['dan bahan untuk kurangkan bakteria.', 10.3, 12.19]],
  [['Basuh vas dulu,', 12.65, 13.67]],
  [['kemudian larutkan serbuk', 13.8, 15.35], ['ikut sukatan air pada paket.', 15.35, 16.73]],
  [['Jangan agak-agak.', 17.1, 18.11]],
  [['Tukar air setiap dua hari', 18.56, 20.05], ['dan potong sedikit hujung tangkai.', 20.05, 21.87]],
  [['Paket dah habis?', 22.3, 23.02]],
  [['Air bersih pun boleh.', 23.41, 24.54]],
  [['Bunga pun nak makan.', 25.0, 26.28]],
  [['Save,', 26.53, 27.02], ['dan jangan buang paket tu lagi!', 27.18, 28.74]],
];
