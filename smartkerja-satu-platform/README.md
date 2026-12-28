# SmartKerja: Satu Platform (39s)

Video 1 siri SmartKerja: 1080x1920, 30fps, 1170 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`; babak bertukar dengan cakera logo yang membesar menutup skrin. Fakta daripada poster dalam `assets/poster.jpg`, logo asal dalam `assets/logo.png`.

| Masa | Babak |
|---|---|
| 00:00-00:04.3 | Hook: kertas pelanggan, staf dan projek berselerak |
| 00:04.3-00:10.0 | Kertas disedut menjadi logo, Bina & Urus Bisnes dalam Satu Platform |
| 00:10.0-00:16.1 | CRM: corong pelanggan, paip jualan, quotation dicop DEAL |
| 00:16.1-00:21.8 | HR: enam kad pekerja, kehadiran, cuti, bintang prestasi, payroll |
| 00:21.8-00:26.6 | PROJECT: carta garis masa, pasukan, penanda kemajuan |
| 00:26.6-00:30.9 | Semua dalam SATU platform, kertas tadi tersusun |
| 00:30.9-00:39.0 | CTA: smartkerja.org dan app.smartkerja.org |

Nama pekerja, tugasan, quotation dan carta ialah ilustrasi, bukan tangkap layar atau data sebenar. Logo dan tulisan ialah vektor daripada logo asal (`LS`, `LW`, fungsi `logo` dan `word`).

## Skrip VO

> Urus pelanggan, urus staf, urus projek, semuanya berselerak?
> Kenalkan, SmartKerja. Bina dan urus bisnes, dalam satu platform.
> CRM. Urus client dan lead, pantau sales pipeline, sampai quotation dan deal.
> HR. Database pekerja, attendance dan cuti, prestasi dan payroll.
> Project. Task dan timeline, kerjasama team, dan project tracking.
> Semua dalam satu platform. Lebih efisien, dan teratur.
> Ketahui lebih lanjut di smartkerja dot org. Daftar terus di app dot smartkerja dot org.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium/Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k smartkerja-satu-platform-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri SmartKerja (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/18o_sftp0pcCzZKWGNziXFcVZZQzvY_wgPLhcWtCkR9w
