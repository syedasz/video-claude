/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL ───────────────────────────────────────────────────────────┐
 * │ Letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL.   │
 * │                                                                         │
 * │ hook   00:00–00:05.3   f0–158    Tangan memilih ros                     │
 * │ satu   00:05.3–00:10.6 f159–319  Sekuntum ros dalam balutan             │
 * │ tiga   00:10.6–00:18.7 f320–560  Susun tiga ros, kemudian enam          │
 * │ dozen  00:18.7–00:24.2 f561–725  Boke dua belas ros                     │
 * │ siap   00:24.2–00:30   f726–899  Empat susunan ros                      │
 * └─────────────────────────────────────────────────────────────────────────┘
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'satu' | 'tiga' | 'dozen' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.3], satu: [5.3, 10.65], tiga: [10.65, 18.7], dozen: [18.7, 24.2], siap: [24.2, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, satu: null, tiga: null, dozen: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  shrink: 0.3, three: 1.0, six: 1.5, twelve: 2.0, tanya: 2.55, cerita: 4.1, hookOut: 5.0,
  satu: 5.2, bloom: 5.7, satuMaksud: 8.8, satuOut: 10.35,
  tiga: 10.6, kata: [13.53, 13.92, 14.4], tigaOut: 15.0, enam: 15.2, rindu: 17.75, enamOut: 18.35,
  dozen: 18.6, gather: 20.95, istimewa: 22.95, dozenOut: 23.9,
  empat: 24.1, votes: [24.75, 25.1, 25.45, 25.8], burst: 24.6, pills: 26.0, cuba: 26.62, save: 27.75, follow: 28.4,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Nak bagi ros,', 0.16, 1.1], ['tapi berapa kuntum?', 1.34, 2.81]],
  [['Setiap bilangan ada cerita.', 3.2, 5.06]],
  [['Satu kuntum selalu dikaitkan dengan maksud,', 5.63, 8.43]],
  [['awak satu-satunya.', 8.75, 10.34]],
  [['Tiga kuntum untuk tiga perkataan,', 10.92, 13.2]],
  [['saya sayang awak.', 13.53, 14.84]],
  [['Enam kuntum pula,', 15.42, 16.46], ['ada yang kaitkan dengan rindu.', 16.78, 18.46]],
  [['Dua belas kuntum pula popular,', 19.02, 20.93]],
  [['untuk orang yang benar-benar istimewa.', 21.15, 23.67]],
  [['Awak akan pilih berapa kuntum?', 24.52, 26.27]],
  [['Komen nombor pilihan awak!', 26.6, 28.0]],
];
