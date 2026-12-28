/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:04.95  f0–147  Kad kosong di celah bunga
 * │ kawan   00:04.95–00:11.30  f148–338  Tulis kad untuk kawan
 * │ mak     00:11.30–00:17.10  f339–512  Kad di sebelah teluki
 * │ pasangan00:17.10–00:23.70  f513–710  Kad di sebelah ros
 * │ siap    00:23.70–00:30.00  f711–899  Boke dengan kad dan kek
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'kawan' | 'mak' | 'pasangan' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 4.95], kawan: [4.95, 11.3], mak: [11.3, 17.1], pasangan: [17.1, 23.7], siap: [23.7, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, kawan: null, mak: null, pasangan: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  nama: 2.45, ayat: 3.6, hookOut: 4.65,
  siap: 23.4, burst: 24.0, pills: 23.95, save: 24.35, lilin: 25.5, cuba: 27.4, follow: 28.4,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Kad bunga tulis Happy Birthday je?', 0.2, 2.06]],
  [['Tambah nama,', 2.43, 3.2], ['dan satu ayat pendek.', 3.4, 4.64]],
  [['Untuk kawan,', 5.36, 6.18], ['tulis,', 6.36, 6.8]],
  [['“Happy Birthday, Aina!', 7.15, 8.4]],
  [['Semoga tahun ni lebih banyak senyum.”', 8.59, 10.97]],
  [['Untuk mak,', 11.7, 12.34], ['tulis,', 12.58, 13.02]],
  [['“Happy Birthday, Mak.', 13.37, 14.4]],
  [['Terima kasih sebab selalu ada.”', 14.71, 16.73]],
  [['Untuk pasangan,', 17.55, 18.44], ['tulis,', 18.66, 19.06]],
  [['“Happy Birthday, sayang.', 19.47, 20.7]],
  [['Tahun depan kita sambut sama-sama lagi.”', 21.0, 23.36]],
  [['Save senarai ni.', 24.1, 25.1]],
  [['Siapa sambut hari jadi bulan ni?', 25.43, 27.04]],
  [['Tag dia!', 27.38, 28.05]],
];
