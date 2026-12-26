/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook     00:00–00:03.2    f0–95     Deretan bunga di kedai              │
 * │ utama    00:03.2–00:08.3  f96–248   Close-up mawar, lily dan orkid      │
 * │ filler   00:08.3–00:12.5  f249–374  Baby's breath diselit dalam boke    │
 * │ greenery 00:12.5–00:16.4  f375–490  Eucalyptus dan daun atas meja       │
 * │ beza     00:16.4–00:21.9  f491–656  Boke segar di sebelah boke kering   │
 * │ musim    00:21.9–00:26.9  f657–806  Kotak bunga import dibuka           │
 * │ siap     00:26.9–00:30    f807–899  Boke siap di tangan florist         │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'utama' | 'filler' | 'greenery' | 'beza' | 'musim' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 3.2], utama: [3.2, 8.3], filler: [8.3, 12.5], greenery: [12.5, 16.36], beza: [16.36, 21.9], musim: [21.9, 26.9], siap: [26.9, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {
  hook: null, utama: null, filler: null, greenery: null, beza: null, musim: null, siap: null,
};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  badge: 2.2,
  mawar: 5.15, lily: 5.89, orkid: 6.6,
  babys: 9.9,
  segar: 17.02, hari: 18.05, kering: 19.96, bulan: 20.72,
  tahun: 22.7, tulip: 25.3,
  burst: 26.95, pills: 27.0, save: 27.12, share: 28.0, follow: 28.35,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak kenal bunga di Malaysia?', 0.12, 1.53]],
  [['Ini lima asasnya.', 1.64, 2.99]],
  [['Satu,', 3.37, 4.0], ['bunga utama.', 4.11, 5.04]],
  [['Mawar,', 5.15, 5.78], ['lily dan orkid jadi tarikan.', 5.89, 8.09]],
  [['Dua,', 8.47, 8.93], ['bunga filler,', 9.04, 9.79]],
  [["macam baby's breath,", 9.9, 10.93], ['untuk penuhkan ruang.', 11.04, 12.29]],
  [['Tiga,', 12.67, 13.11], ['greenery.', 13.22, 13.92]],
  [['Daun hiasan yang beri keseimbangan.', 14.03, 16.15]],
  [['Empat,', 16.53, 16.91], ['bunga segar tahan lima hingga empat belas hari.', 17.02, 19.85]],
  [['Bunga kering,', 19.96, 20.61], ['berbulan-bulan.', 20.72, 21.67]],
  [['Lima,', 22.05, 22.59], ['mawar mudah didapati sepanjang tahun,', 22.7, 25.19]],
  [['tulip', 25.3, 25.65], ['ikut musim import.', 25.76, 26.71]],
  [['Save panduan ni,', 27.09, 28.08], ['dan follow T Florist!', 28.19, 29.5]],
];
