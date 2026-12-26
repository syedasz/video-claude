/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook  00:00–00:05.4   f0–161    Tangan menaip mesej kepada florist      │
 * │ satu  00:05.4–00:12.2 f162–365  Kalendar bertanda tarikh majlis         │
 * │ tiga  00:12.2–00:17.5 f366–524  Tiga saiz boke berjajar                 │
 * │ empat 00:17.5–00:25.1 f525–752  Banding gambar contoh dan boke siap     │
 * │ siap  00:25.1–00:30   f753–899  Serah boke kepada pelanggan             │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'satu' | 'tiga' | 'empat' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.4], satu: [5.4, 12.2], tiga: [12.2, 17.5], empat: [17.5, 25.05], siap: [25.05, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, satu: null, tiga: null, empat: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  taip: 0.5, buntu: 1.7, senarai: 3.7, empat: 4.25, hookOut: 5.1,
  siapa: 5.6, orang: 6.5, sempena: 7.45, out1: 8.6,
  dua: 8.9, tarikh: 9.75, masa: 10.3, ambil: 11.0, hantar: 11.5, out2: 11.95,
  tiga: 12.4, bajet: 13.0, malu: 14.1, saiz: 16.2, out3: 17.25,
  warna4: 17.7, warna: 18.5, gambar: 19.45, beza: 20.7, sama: 22.9, out4: 24.8,
  siap: 25.05, burst: 25.45, pills: 26.5, save: 26.9, copy: 27.75, komen: 28.3, follow: 28.75,
};
/** Empat perkara, untuk bar kemajuan dan senarai semak */
export const PERKARA: [number, number][] = [[5.4, 8.75], [8.75, 12.2], [12.2, 17.5], [17.5, 25.05]];

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak tempah boke tapi tak tahu nak cakap apa?', 0.2, 3.22]],
  [['Beritahu empat perkara ni.', 3.72, 5.21]],
  [['Satu,', 5.6, 6.17], ['untuk siapa dan sempena apa.', 6.52, 8.44]],
  [['Dua,', 8.95, 9.41], ['tarikh dan masa nak ambil atau hantar.', 9.78, 12.01]],
  [['Tiga,', 12.41, 12.81], ['bajet awak.', 13.0, 13.73]],
  [['Tak perlu malu,', 14.11, 14.77]],
  [['senang florist cadangkan saiz yang sesuai.', 15.02, 17.28]],
  [['Empat,', 17.7, 18.11], ['warna kegemaran dan gambar contoh.', 18.49, 20.45]],
  [['Bunga mungkin berbeza ikut stok,', 20.69, 22.57]],
  [['tapi gaya boleh hampir sama.', 22.88, 24.83]],
  [['Save senarai ni.', 25.25, 26.27]],
  [['Nanti nak tempah,', 26.54, 27.4], ['terus copy je!', 27.55, 28.7]],
];
