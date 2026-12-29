# BelajarTakaful: Apa Itu TBE? (37s)

Video 2 siri BelajarTakaful (belajartakaful.com): 1080x1920, 30fps, 1110 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`, dengan logo strok dan peralihan garisan daripada video 1.

| Masa | Babak |
|---|---|
| 00:00-00:03.5 | Hook: Nak jadi ejen takaful? Blok T, B, E muncul |
| 00:03.5-00:09.4 | Huruf mengembang menjadi Takaful Basic Examination |
| 00:09.4-00:15.1 | Tangga: lulus TBE, daftar, ejen |
| 00:15.1-00:20.9 | Part A: asas takaful, perubatan dan kesihatan |
| 00:20.9-00:28.4 | Jalan bercabang: Part B takaful am, Part C takaful keluarga |
| 00:28.4-00:30.1 | Laluan mana? A + B atau A + C |
| 00:30.1-00:37.0 | CTA: belajartakaful.com |

## Sumber fakta (disemak 29 Disember 2026)

- TBE wajib untuk pemohon baharu yang mahu didaftarkan sebagai ejen, dengan pengecualian tertentu: https://www.malaysiantakaful.com.my/consumers/guidelines/guidelines-takaful-basic-examination-tbe-exemption
- Kandungan Part A, B dan C: https://takaful4all.org/wp-content/uploads/2023/02/rules-on-registration-of-takaful-intermediaries.pdf
- Laluan A+B atau A+C: https://takaful4all.org/frequently-asked-questions/faq1/

Yuran, markah lulus dan bilangan soalan tidak disebut. Video ini tidak menjanjikan kelulusan.

## Skrip VO

> Nak jadi ejen takaful? Kenal TBE dulu.
> TBE ialah Takaful Basic Examination. Peperiksaan asas takaful.
> Calon ejen baharu perlu lulus TBE dulu, baru boleh daftar sebagai ejen.
> Semua bermula dengan Part A. Asas takaful, dan takaful perubatan.
> Lepas tu, pilih laluan anda. Part B, untuk takaful am. Atau Part C, untuk takaful keluarga.
> Dah tahu laluan mana? Jom, mula buat persediaan, di belajartakaful dot com.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k belajartakaful-apa-itu-tbe-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri BelajarTakaful (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1fw_-onNLiolqPWHptD0DOwok2WgoRxCUzb7CWiHyeq0
