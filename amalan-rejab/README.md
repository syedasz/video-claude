# Amalan Rejab, Syaaban & Ramadan (HyperFrames motion)

Video 31s, 1080×1920, daripada 5 ilustrasi dengan gerakan kamera (Ken Burns) + voiceover ElevenLabs.

**Video siap:** [`amalan-rejab-final.mp4`](amalan-rejab-final.mp4)

## Struktur video

| Masa | Babak | Gambar |
|---|---|---|
| 0–3.8s | Hook: "Rejab dah tiba… Ramadan semakin hampir" | Berbuka (bulan sabit) |
| 3.9–12s | Kad doa (teks Arab + maksud) | Berbuka |
| 12–14.2s | "5 Amalan untuk Bersedia" | Berbuka |
| 14.2–26.7s | 1 Puasa Sunat · 2 Solat Sunat · 3 Baca Al-Quran · 4 Zikir · 5 Sedekah (2.5s setiap satu) | puasa, solat, quran, zikir, sedekah |
| 26.7–31.2s | "Mulakan hari ini" + CTA follow | Berbuka |

## Audio

- VO: ElevenLabs, suara **Imran - Malay Calm Narrator** (`3jxi1CZwNEucz07D3nOw`), `eleven_v4`. Satu take (`assets/vo_raw.mp3`) dipotong ikut babak guna `data-media-start`.
- Teks doa bahasa Arab dipaparkan sahaja. VO membaca maksudnya dalam bahasa Melayu.
- Pad lembut + loceng setiap kad amalan disintesis (`tools/build_audio.py`).

## Langkah

```bash
cd amalan-rejab
python3 tools/build_audio.py
python3 tools/generate.py
npx hyperframes preview
npx hyperframes render --output out/final.mp4
```

Tukar teks kad: senarai `AMALAN` dalam `tools/generate.py`. Tukar masa VO: senarai `VO`.
