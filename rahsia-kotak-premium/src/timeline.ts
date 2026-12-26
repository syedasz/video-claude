/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:04.7   Kotak bunga siap, belon bergoyang                │
 * │ segar  00:04.7–00:18.7 Lipat kelopak, potong batang dalam air           │
 * │ ruffle 00:18.7–00:29.8 Potong, pinkan dan susun kain tulle              │
 * │ berat  00:29.8–00:40.7 Batu hiasan, span dan batang belon               │
 * │ akhir  00:40.7–00:52.4 Sembur wangian, kemaskan pita dan kad            │
 * │ siap   00:52.4–01:00   Serah kotak bunga kepada pelanggan               │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1800;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'segar' | 'ruffle' | 'berat' | 'akhir' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.7], segar: [4.7, 18.7], ruffle: [18.7, 29.8], berat: [29.8, 40.7], akhir: [40.7, 52.4], siap: [52.4, 60],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, segar: null, ruffle: null, berat: null, akhir: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  badge: 2.55,
  fold: 7.5, bloom: 10.6, potong: 12.85, scissors: 13.3, snip: 14.55, angle: 14.0, dalamAir: 15.35, daun: 16.3, leafOff: 16.75,
  volume: 19.8, cards: 21.35, step: [21.75, 23.1, 25.1, 26.95], keliling: 28.75,
  wobble: 30.1, cutaway: 32.05, batu: 32.95, span: 34.65, ketat: 35.75, belon: 36.95, tegak: 39.3,
  spray: 43.25, tulle: 44.6, noBunga: 46.35, noCoklat: 46.95, pita: 47.75, logo: 48.5, kad: 50.55,
  burst: 53.85, pills: 54.9, save: 55.18, share: 57.6, follow: 56.3,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak hadiah kotak bunga nampak mewah?', 0.15, 2.1]],
  [['Ini empat rahsia florist!', 2.47, 4.3]],
  [['Satu,', 4.99, 5.56], ['segarkan mawar.', 5.8, 6.91]],
  [['Lipat kelopak luar perlahan-lahan dengan ibu jari,', 7.41, 10.26]],
  [['supaya bunga nampak lebih kembang.', 10.55, 12.54]],
  [['Potong batang serong 45° di dalam air,', 13.03, 16.06]],
  [['dan buang daun di bawah paras air.', 16.38, 18.45]],
  [['Dua,', 19.0, 19.46], ['buat ruffle yang kembang.', 19.76, 21.32]],
  [['Potong kain tulle,', 21.72, 22.74]],
  [['pinkan beralun dengan stapler,', 23.08, 24.73]],
  [['susun berlapis-lapis,', 25.07, 26.47]],
  [['kemudian cucuk pada span bunga,', 26.74, 28.7], ['keliling kotak.', 28.75, 29.5]],
  [['Tiga,', 30.05, 30.44], ['seimbangkan berat.', 30.79, 31.91]],
  [['Letak batu hiasan di dasar kotak,', 32.43, 34.4]],
  [['dan pasang span dengan ketat.', 34.7, 36.42]],
  [['Selit batang belon di bahagian belakang,', 36.9, 38.9]],
  [['supaya sentiasa tegak.', 39.09, 40.43]],
  [['Empat,', 40.98, 41.35], ['sentuhan akhir.', 41.75, 42.72]],
  [['Sembur wangian pada kain tulle sahaja,', 43.24, 45.39]],
  [['bukan pada bunga atau coklat.', 45.65, 47.46]],
  [['Pastikan logo pada pita menghadap ke depan,', 47.91, 50.47]],
  [['dan gantung kad ucapan.', 50.71, 52.12]],
  [['Sentuhan kecil,', 52.69, 53.61], ['kesan yang besar!', 53.84, 54.79]],
  [['Save tips ni,', 55.18, 56.03]],
  [['dan follow T Florist', 56.17, 57.3], ['untuk lebih banyak idea.', 57.35, 58.95]],
];
