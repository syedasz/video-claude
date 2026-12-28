/**
 * SEMUA MASA VIDEO DI SINI. Ubah saat (s) di bawah, animasi akan ikut.
 *
 * ┌─ PETA B-ROLL: letak klip menegak 1080x1920 dalam public/broll/, kemudian isi BROLL
 * │ hook    00:00.00–00:05.30  f0–158  Orang memegang boke terlalu tinggi
 * │ pinggang00:05.30–00:10.35  f159–309  Pegang boke di pinggang
 * │ condong 00:10.35–00:17.80  f310–533  Banding boke tegak dan condong
 * │ santai  00:17.80–00:22.90  f534–686  Tunjuk posisi siku
 * │ siap    00:22.90–00:30.00  f687–899  Foto siap bersama boke
 * └─
 */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900;
export const f = (s: number) => Math.round(s * FPS);

export type SceneId = 'hook' | 'pinggang' | 'condong' | 'santai' | 'siap';

/** [mula, tamat] dalam saat */
export const SCENES: Record<SceneId, [number, number]> = {
  hook: [0, 5.3], pinggang: [5.3, 10.35], condong: [10.35, 17.8], santai: [17.8, 22.9], siap: [22.9, 30],
};

/** Contoh: hook: {src: 'broll/hook.mp4', trimSec: 1.5, hideArt: true} */
export type Broll = {src: string; trimSec?: number; hideArt?: boolean} | null;
export const BROLL: Record<SceneId, Broll> = {hook: null, pinggang: null, condong: null, santai: null, siap: null};

/** Saat setiap gerakan bermula, dipadankan dengan sebutan voiceover */
export const CUE = {
  tutup: 2.75, intai: 3.85, hookOut: 5.0,
  pinggang: 5.05, turun: 7.0, garis: 7.75, dada: 8.95, pinggangOut: 10.05,
  condong: 10.1, senget: 12.1, kelopak: 14.6, kertas: 16.1, condongOut: 17.5,
  santai: 17.5, siku: 19.75, sikuOut: 20.65, bahu: 21.2, relaks: 21.9, santaiOut: 22.65,
  siap: 22.7, senyum: 24.05, kilat: 24.72, burst: 24.85, pills: 24.8, save: 25.05, cuba: 27.2, follow: 28.0,
};

/** Kapsyen: setiap halaman = beberapa potongan [teks, mula, tamat] ikut VO */
export type Chunk = [string, number, number];
export const CAPTIONS: Chunk[][] = [
  [['Gambar dah cantik,', 0.2, 1.5], ['tapi boke tutup muka?', 1.88, 3.47]],
  [['Cuba cara pegang ni.', 3.9, 4.97]],
  [['Pertama,', 5.8, 6.45], ['pegang boke di paras pinggang,', 6.79, 8.48]],
  [['bukan di dada.', 8.69, 9.76]],
  [['Kedua,', 10.85, 11.37], ['condongkan bunga sedikit ke arah kamera,', 11.71, 13.97]],
  [['supaya kelopak nampak', 14.24, 15.35], ['dan bukan kertas pembalut.', 15.4, 17.28]],
  [['Ketiga,', 18.36, 18.96], ['rapatkan siku ke badan', 19.32, 20.78]],
  [['dan biar bahu santai.', 20.94, 22.31]],
  [['Sekarang senyum!', 23.66, 24.68]],
  [['Save sebelum hari besar awak!', 24.97, 27.04]],
];
