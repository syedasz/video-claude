# SmartHarta: Semua Pakej (39.3s)

Video 1 siri SmartHarta: 1080x1920, 30fps, 1179 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`; babak bertukar dengan pintu berkembar yang tertutup dan terbuka. Fakta dan harga daripada poster dalam `assets/poster.jpg`.

| Masa | Babak |
|---|---|
| 00:00-00:04.6 | Hook: rumah tiga tingkat, sewa lambat, resit hilang, paip bocor |
| 00:04.6-00:12.8 | Logo, Urus Harta. Lebih Mudah., pemilik / ejen / syarikat / organisasi |
| 00:12.8-00:18.7 | Lif empat tingkat: invois & resit, peringatan, tiket penyelenggaraan, laporan |
| 00:18.7-00:29.5 | Pakej: Starter RM19.90, Agent RM39, SME RM79, Bisnes RM149 (satu tingkap = satu hartanah) |
| 00:29.5-00:34.6 | Percuma untuk 1 hartanah, tanpa komitmen, tiada kad kredit |
| 00:34.6-00:39.3 | CTA: Daftar sekarang, smartharta.com |

Skrin, invois dan carta ialah ilustrasi, bukan tangkap layar atau data sebenar. Logo dilukis semula sebagai vektor (fungsi `logo`).

## Skrip VO

> Sewa lambat, resit hilang, penyewa pula mengadu paip bocor?
> Kenalkan, SmartHarta. Urus harta, lebih mudah. Satu sistem untuk pemilik, ejen, syarikat dan organisasi.
> Invois dan resit digital. Peringatan automatik. Tiket penyelenggaraan. Laporan pun ada.
> Pakej Starter, sembilan belas ringgit sembilan puluh sen sebulan, untuk sepuluh hartanah. Agent, tiga puluh. SME, lima puluh. Bisnes, sampai seratus hartanah.
> Nak cuba dulu? Percuma untuk satu hartanah. Tanpa komitmen, tiada kad kredit.
> Daftar sekarang, di smartharta dot com.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium/Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k smartharta-semua-pakej-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri SmartHarta: https://docs.google.com/spreadsheets/d/1UMoxEFPZ4WmcI15pvfXCvFfC_0NxnW08Ry5stO12Ggs
