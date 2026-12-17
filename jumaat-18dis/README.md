# Peringatan Jumaat: 18 Dis 2026 (8 Rejab 1448H)

Video 52s, 1080×1920, dibina dengan template [`templates/motion-scenes`](../templates/motion-scenes/).

**Video siap:** [`jumaat-18dis-final.mp4`](jumaat-18dis-final.mp4)

| Babak | Gambar | Kad |
|---|---|---|
| 1 | Berdiri di tingkap, masjid di luar | Peringatan Jumaat · Hari ini Jumaat |
| 2 | Betulkan songkok di cermin | 1 · Mandi Sunat & Berwangi |
| 3 | Baca Al-Quran di sejadah | 2 · Baca Surah Al-Kahfi |
| 4 | Berzikir dengan tasbih | 3 · Perbanyak Selawat |
| 5 | Berjalan ke masjid | 4 · Solat Jumaat |
| 6 | Berdoa di beranda | 5 · Doa Akhir Petang |
| Penutup | Berdoa di beranda | Jumaat Penuh Berkat + CTA follow |

VO: ElevenLabs, suara Imran (`3jxi1CZwNEucz07D3nOw`), `eleven_v4`.

```bash
python3 ../templates/motion-scenes/build_audio.py . 56
python3 ../templates/motion-scenes/generate.py .
npx hyperframes render --output out/final.mp4
```
