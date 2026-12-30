/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA SYOT: gambar dalam public/img, gerakan kamera dalam src/Babak.tsx
 * │ hook    00:00.00–00:05.35  f0–159  Boke warna bercampur
 * │ utama   00:05.35–00:10.30  f160–308  Close-up bunga pic
 * │ sokong  00:10.30–00:18.10  f309–542  Tambah bunga putih
 * │ aksen   00:18.10–00:23.80  f543–713  Selit bunga ungu
 * │ siap    00:23.80–00:30.00  f714–899  Boke tiga warna siap
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'utama' | 'sokong' | 'aksen' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.35], utama: [5.35, 10.3], sokong: [10.3, 18.1], aksen: [18.1, 23.8], siap: [23.8, 30],
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  ngam: 2.5, punch: 1.85, kelabu: 3.45, titik: [3.84, 4.12, 4.4],
  utama: 7.26, banyak: 8.45, banyakTeks: 9.1,
  tambah: 11.5, lembut: 12.35, putih: 14.3, jelas: 15.72,
  aksen: 20.05, sikit: 20.72, ungu: 22.15,
  siap: 23.8, burst: 24.2, warna: [24.15, 24.4, 24.65], pills: 25.4, cuba: 25.75, save: 27.6, follow: 28.2,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Dah', 0.15, 0.40], ['pilih bunga cantik', 0.40, 1.55], ['tapi warna tak ngam?', 1.85, 3.12], ['Guna', 3.49, 3.81], ['tiga', 3.84, 4.20], ['warna je', 4.20, 5.12]],
  [['Pertama', 5.70, 6.32], ['pilih satu', 6.65, 7.26], ['warna utama', 7.26, 8.12], ['Ini yang', 8.47, 9.08], ['paling banyak', 9.10, 9.86]],
  [['Kedua', 10.55, 11.07], ['tambah satu', 11.46, 12.12], ['warna lembut', 12.12, 12.92], ['sebagai sokongan', 12.94, 13.95], ['Contohnya', 14.34, 14.95], ['putih', 14.97, 15.43], ['supaya', 15.75, 16.15], ['warna', 16.15, 16.43], ['utama', 16.43, 16.85], ['lebih', 16.85, 17.15], ['jelas', 17.15, 17.77]],
  [['Ketiga', 18.45, 19.02], ['satu', 19.35, 19.74], ['warna', 19.74, 20.09], ['aksen', 20.09, 20.54], ['sikit', 20.75, 21.14], ['sahaja', 21.14, 21.78], ['Contohnya', 22.18, 22.84], ['ungu', 22.88, 23.40]],
  [['Kombinasi', 24.15, 24.68], ['awak', 24.68, 25.01], ['apa?', 25.03, 25.38], ['Komen', 25.71, 26.05], ['tiga', 26.07, 26.38], ['warna', 26.38, 26.70], ['pilihan', 26.70, 27.03], ['awak', 27.03, 27.38]],
];
