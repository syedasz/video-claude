# Tarbiyah Journey: buku Rejab, Syaaban, Ramadan (beg kuning), 20 Dis 2026

Video 40.5s, 1080×1920, ikut storyboard "Tarbiyah Journey" (POV tanpa muka) + montaj 5 amalan Rejab (tema Google Sheet 20/12, ilustrasi dari [`amalan-rejab/`](../amalan-rejab/)). Dibina dengan template [`templates/motion-scenes`](../templates/motion-scenes/), yang kini sokong babak klip video.

**Video siap:** [`tarbiyah-journey-20dis-final.mp4`](tarbiyah-journey-20dis-final.mp4)

| Masa | Babak | Sumber |
|---|---|---|
| 0–10s | Tarbiyah Journey · Rejab, Syaaban, Ramadan | klip 1 (buku dibuka dari meja) |
| 10–17.5s | Topik penting & hikmah puasa | klip 2 (menulis dalam buku, Bab 7) |
| 17.5–28s | 1 Puasa · 2 Solat sunat · 3 Al-Quran · 4 Zikir · 5 Sedekah | ilustrasi kartun |
| 28–35.5s | Panduan berguna | klip 3 (selak muka surat) |
| 35.5–40.5s | Dapatkan Sekarang + ikon beg kuning | frame kulit buku dari klip 1 |

- Klip asal 360×640 dibesarkan ke 1080×1920 (lanczos + unsharp). Bunyi asal klip dikekalkan perlahan (ambience).
- VO lelaki: ElevenLabs Imran (`3jxi1CZwNEucz07D3nOw`), `eleven_v4`.
- Klip buku sebenar jadi teras video (versi beg kuning lama kena violation sebab gambar statik).

```bash
python3 ../templates/motion-scenes/build_audio.py . 42
python3 ../templates/motion-scenes/generate.py .
npx hyperframes render --output out/final.mp4
```
