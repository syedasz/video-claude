/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.00  f0–149  Air vas yang keruh
 * │ punca   00:05.00–00:11.05  f150–331  Close-up daun dalam air vas
 * │ basuh   00:11.05–00:18.45  f332–553  Basuh vas dengan sabun
 * │ isi     00:18.45–00:23.60  f554–707  Tuang air jernih ke dalam vas
 * │ siap    00:23.60–00:30.00  f708–899  Vas jernih atas meja
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'punca' | 'basuh' | 'isi' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5], punca: [5, 11.05], basuh: [11.05, 18.45], isi: [18.45, 23.6], siap: [23.6, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, punca: null, basuh: null, isi: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  keruh: 0.35, bukan: 2.2, hookOut: 4.7,
  punca: 4.75, reput: 6.75, daunOut: 7.6, kuman: [8.35, 8.75, 9.15, 9.55, 9.95], puncaOut: 10.75,
  daun: 10.8, buang: [11.95, 12.3, 12.65, 13.0], paras: 12.9, buangOut: 13.8, basuh: 13.9, gosok: 14.7, sabun: 15.45, bilas: 16.45, kilat: 17.3, basuhOut: 18.15,
  potong: 18.2, gunting: 19.1, snip: 19.95, potongOut: 20.55, vas: 20.65, tuang: 21.4, isiOut: 23.3,
  siap: 23.35, burst: 24.0, pills: 24.9, pilihan: [25.9, 26.35, 26.8], cuba: 27.75, save: 28.35, follow: 28.8,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Air vas keruh dan berbau?', 0.2, 1.72]],
  [['Bukan salah bunga,', 2.15, 3.21], ['ini puncanya.', 3.58, 4.58]],
  [['Daun yang terendam akan mereput,', 5.6, 7.51]],
  [['kemudian bakteria membiak dalam air.', 7.9, 10.26]],
  [['Buang semua daun di bawah paras air.', 11.5, 13.73]],
  [['Kemudian basuh vas dengan sabun', 14.18, 16.18]],
  [['dan bilas sampai bersih.', 16.34, 17.61]],
  [['Potong sedikit hujung tangkai,', 19.0, 20.6]],
  [['kemudian isi dengan air baharu.', 20.83, 22.82]],
  [['Jernih semula.', 24.05, 25.1]],
  [['Bila kali terakhir awak basuh vas?', 25.5, 27.35]],
  [['Komen jujur ya!', 27.72, 28.65]],
];
