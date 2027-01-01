/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook   00:00.00–00:04.50  f0–134    Bunga segar dan bunga kain bersebelahan
 * │ segar  00:04.50–00:11.00  f135–329  Close-up kelopak segar, siram bunga
 * │ kain   00:11.00–00:18.35  f330–550  Bunga kain atas rak, sapu habuk
 * │ pilih  00:18.35–00:24.60  f551–737  Dua boke atas meja
 * │ siap   00:24.60–00:30.00  f738–899  Pegang dua jenis bunga
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'segar' | 'kain' | 'pilih' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.5], segar: [4.5, 11], kain: [11, 18.35], pilih: [18.35, 24.6], siap: [24.6, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, segar: null, kain: null, pilih: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  hSegar: 0.87, hKain: 2.3, banding: 3.35, hookOut: 4.2,
  segar: 4.25, wangi: 6.12, tekstur: 6.92, tapi: 8.35, air: 9.15, jaga: 9.75, segarOut: 10.7,
  kain: 10.75, takAir: 12.5, simpan: 14.0, habuk: 15.55, bersih: 16.95, kainOut: 18.05,
  pilih: 18.1, istimewa: 19.35, pSegar: 20.8, hiasan: 22.3, pKain: 23.45, pilihOut: 24.3,
  siap: 24.35, burst: 25.05, tSegar: 25.6, tKain: 26.7, pills: 26.5, cuba: 27.48, save: 28.1, follow: 28.6,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak bagi bunga segar,', 0.2, 1.5], ['atau bunga kain?', 1.65, 2.8]],
  [['Jom bandingkan.', 3.1, 4.05]],
  [['Bunga segar ada wangi', 4.98, 6.68], ['dan tekstur asli.', 6.72, 7.95]],
  [['Tapi perlu air', 8.35, 9.56], ['dan penjagaan.', 9.58, 10.55]],
  [['Bunga kain pula', 11.45, 12.4], ['tak perlu air,', 12.45, 13.45]],
  [['dan boleh disimpan lama.', 13.55, 14.9]],
  [['Tapi habuknya', 15.4, 16.65], ['kena dibersihkan.', 16.72, 17.95]],
  [['Untuk detik istimewa', 18.85, 19.9], ['hari ini,', 19.95, 20.6]],
  [['pilih segar.', 20.8, 21.65]],
  [['Untuk hiasan lama,', 22.1, 23.2], ['pilih kain.', 23.45, 24.2]],
  [['Awak team segar,', 25.04, 26.2], ['atau team kain?', 26.3, 27.4]],
  [['Komen di bawah!', 27.48, 28.5]],
];
