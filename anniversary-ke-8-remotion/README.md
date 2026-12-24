# Happy Anniversary ke-8 (Remotion)

Video 9:16, 1080×1920, 30 fps, 15s, tanpa bunyi. Semua grafik dijana dengan kod (Canvas, SVG dan fizik spring): tiada gambar, footage atau imej AI. Hitam, emas champagne dan rose gold.

| Masa | Babak | Teks |
|---|---|---|
| 0–3s | Zarah emas membentuk angka 8, kilauan cahaya melintas | Happy Anniversary, Sayang |
| 3–7s | Kamera terbang menembusi gelung 8, reben emas mengalir | 8 tahun bersama / Dalam suka dan duka / Dalam susah dan senang |
| 7–11s | Dua cincin bertaut, zarah mengorbit | Terima kasih kerana / Sentiasa di sisi abang |
| 11–15s | Zarah menjadi hati yang berdegup, kamera berundur | Semoga cinta kita / Kekal hingga ke Jannah / I Love You, Sayang ❤️ |

## Guna

```bash
npm install
npm run studio    # preview
npm run render    # out/happy-anniversary-8-sayang.mp4
```

## Fail

- `src/engine.ts`: enjin grafik. Tiub dan reben 3D dengan cahaya studio, 1,900 zarah yang sama bertukar bentuk sepanjang video, kamera, bloom, depth of field dan motion blur.
- `src/Type.tsx`: animasi teks (huruf spring, mask, tulisan tangan) dan lukisan garisan SVG.
- `src/Anniversary.tsx`: susunan babak, **tukar ucapan di sini**.
- `public/fonts`: Cormorant Garamond dan Pinyon Script (SIL Open Font License).
