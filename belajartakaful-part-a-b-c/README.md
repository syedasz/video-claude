# BelajarTakaful: Part A, B dan C, Apa Bezanya? (39s)

Video 3 siri BelajarTakaful (belajartakaful.com): 1080x1920, 30fps, 1170 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`, dengan logo strok dan peralihan garisan daripada video 1. Watak utama kali ini lelaki: `lelaki(t, mood, pose, baju, pandangan)` untuk separuh badan (pose `fikir`, `tunjuk`, `telefon`) dan `figL(t, langkah, baju, lambai)` untuk badan penuh.

| Masa | Babak |
|---|---|
| 00:00-00:04.9 | Hook: tiga pintu A, B dan C, mana satu? |
| 00:04.9-00:10.3 | Part A sebagai tapak: konsep takaful, perubatan, kesihatan |
| 00:10.3-00:15.0 | Part B: takaful am, contoh kereta dan rumah |
| 00:15.0-00:20.2 | Part C: takaful keluarga, termasuk takaful berkaitan pelaburan |
| 00:20.2-00:26.7 | Formula: am = A + B, keluarga = A + C |
| 00:26.7-00:31.9 | Nak dua-dua: lulus satu laluan, tambah satu part |
| 00:31.9-00:34.1 | Anda pilih yang mana? |
| 00:34.1-00:39.0 | CTA: belajartakaful.com |

## Sumber fakta (29 Disember 2026)

- Kandungan Part A, B dan C (peraturan pendaftaran MTA): https://takaful4all.org/wp-content/uploads/2023/02/rules-on-registration-of-takaful-intermediaries.pdf
- Laluan A+B atau A+C, kemudian B atau C sahaja (Soalan Lazim MTA): https://takaful4all.org/frequently-asked-questions/faq1/

Yuran, markah lulus dan bilangan soalan tidak disebut. Video ini tidak menjanjikan kelulusan. Rumah, kereta dan carta ialah ilustrasi.

## Skrip VO

> TBE ada Part A, B, dan C. Mana satu anda perlu ambil?
> Part A ialah tapaknya. Konsep takaful, perubatan, dan kesihatan.
> Part B, takaful am. Contohnya, kereta dan rumah.
> Part C, takaful keluarga. Termasuk takaful berkaitan pelaburan.
> Senang nak ingat. Takaful am, A campur B. Takaful keluarga, A campur C.
> Nak dua-dua? Lulus satu laluan dulu, kemudian tambah satu part lagi.
> Jadi, anda pilih yang mana? Mula berlatih, di belajartakaful dot com.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k belajartakaful-part-a-b-c-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri BelajarTakaful (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1fw_-onNLiolqPWHptD0DOwok2WgoRxCUzb7CWiHyeq0
