/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.45  f0–163  Graduan pegang boke gelap
 * │ gelap   00:05.45–00:11.20  f164–335  Boke cerah di depan jubah gelap
 * │ terang  00:11.20–00:18.10  f336–542  Boke pastel dengan jubah terang
 * │ reben   00:18.10–00:23.40  f543–701  Close-up reben sepadan jubah
 * │ siap    00:23.40–00:30.00  f702–899  Geng konvo bergambar
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'gelap' | 'terang' | 'reben' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.45], gelap: [5.45, 11.2], terang: [11.2, 18.1], reben: [18.1, 23.4], siap: [23.4, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, gelap: null, terang: null, reben: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  tenggelam: 0.9, mana: 1.6, sama: 3.9, hookOut: 5.15,
  gelap: 5.2, pilih: [7.3, 8.05, 8.95], jelas: 10.0, gelapOut: 10.9,
  terang: 10.95, biru: 13.5, lembut: [14.65, 15.35, 16.05], damai: 17.1, terangOut: 17.8,
  reben: 17.85, jubah: 20.35, ikat: 21.3, tukar: 22.0, sepadan: 22.55, rebenOut: 23.1,
  siap: 23.15, burst: 23.75, lambung: 24.0, pills: 24.7, cuba: 25.3, save: 27.6, follow: 28.2,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Bunga konvo tenggelam dalam gambar?', 0.15, 2.14]],
  [['Mungkin sebab warna dia', 2.66, 3.95], ['sama dengan jubah.', 3.95, 5.13]],
  [['Kalau jubah gelap,', 5.65, 6.74]],
  [['pilih kuning, putih', 7.03, 8.5], ['atau pink cerah', 8.5, 9.55]],
  [['supaya bunga jelas.', 9.59, 10.89]],
  [['Kalau jubah terang', 11.55, 12.6], ['macam merah atau biru,', 12.6, 14.0]],
  [['pilih putih,', 14.36, 15.14], ['krim atau pastel', 15.36, 16.72]],
  [['supaya tak bersaing.', 16.77, 17.81]],
  [['Petua florist,', 18.45, 19.28]],
  [['ulang satu warna jubah', 19.6, 21.0], ['pada reben', 21.0, 21.83]],
  [['supaya nampak sepadan.', 21.87, 23.12]],
  [['Jubah awak warna apa?', 23.7, 24.94]],
  [['Komen,', 25.27, 25.67], ['dan hantar pada geng konvo!', 25.78, 27.63]],
];
