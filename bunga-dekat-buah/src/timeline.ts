/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook  00:00–00:04.5   f0–134    Vas bunga dan mangkuk buah atas meja    │
 * │ gas   00:04.5–00:10.7 f135–320  Close-up pisang dan epal masak          │
 * │ satu  00:10.7–00:18.5 f321–554  Alihkan vas ke meja lain                │
 * │ dua   00:18.5–00:24.7 f555–740  Tarik keluar bunga layu dari vas        │
 * │ siap  00:24.7–00:30   f741–899  Meja makan kemas dengan vas bunga       │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'gas' | 'satu' | 'dua' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.5], gas: [4.5, 10.7], satu: [10.7, 18.5], dua: [18.5, 24.7], siap: [24.7, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, gas: null, satu: null, dua: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  goyang: 1.0, layu: 2.05, pangkah: 2.15, hookOut: 4.2,
  etilena: 5.95, halimun: 7.6, terasa: 8.75, gasOut: 10.4,
  tua: 12.3, asing: 13.95, pisang: 15.6, epal: 16.3, lain: 16.8, out1: 18.2,
  sama: 19.7, buang: 21.75, bin: 22.55, segar: 23.2, out2: 24.4,
  siap: 24.7, burst: 25.2, meja: 26.3, pills: 26.9, save: 27.7, komen: 28.3, follow: 28.8,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Letak bunga sebelah buah?', 0.28, 1.65]],
  [['Patutlah cepat layu.', 2.09, 3.59]],
  [['Buah yang masak keluarkan gas etilena.', 4.74, 7.24]],
  [['Kita tak nampak,', 7.64, 8.52], ['tapi bunga terasa.', 8.74, 10.27]],
  [['Gas ni buat bunga lebih cepat tua.', 10.94, 13.27]],
  [['Jadi,', 13.64, 14.05], ['asingkan vas daripada pisang,', 14.14, 16.1]],
  [['epal', 16.34, 16.75], ['dan buah masak lain.', 16.8, 18.07]],
  [['Bunga yang layu pun keluarkan gas yang sama.', 18.79, 21.42]],
  [['Buang cepat,', 21.78, 22.37], ['supaya yang lain kekal segar.', 22.55, 24.45]],
  [['Sekarang,', 25.14, 25.74], ['cuba tengok meja makan awak.', 25.99, 27.3]],
  [['Ada bunga sebelah buah tak?', 27.63, 29.06]],
];
