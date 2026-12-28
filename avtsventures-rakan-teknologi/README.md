# AVTS Ventures: Rakan Teknologi (39s)

Video 1 siri AVTS Ventures (avts.com.my): 1080x1920, 30fps, 1170 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`; babak bertukar dengan gelang logo yang membesar menutup skrin. Logo dijejak daripada `assets/logo.png` ke `assets/logo-paths.js`.

| Masa | Babak |
|---|---|
| 00:00-00:04.3 | Hook: kedai membesar, laman web lama jatuh di hadapannya |
| 00:04.3-00:09.4 | Logo dilukis, Rakan teknologi untuk bisnes anda |
| 00:09.4-00:15.6 | Website & E-commerce: laman jadi telefon, carian, checkout berkunci |
| 00:15.6-00:20.4 | Mobile App & LMS: pelanggan, pelajar, pengajar |
| 00:20.4-00:25.6 | Cloud: tambah server, migrasi, simpanan data |
| 00:25.6-00:31.1 | Idea, design, cloud, satu pasukan |
| 00:31.1-00:39.0 | CTA: avts.com.my, minta quotation |

Skrin, kedai, kedudukan carian dan data ialah ilustrasi, bukan projek pelanggan atau janji keputusan. Senarai servis diambil daripada avts.com.my (28 Disember 2026).

## Skrip VO

> Bisnes dah maju, tapi website masih macam sepuluh tahun lepas?
> Kenalkan, AVTS Ventures. Rakan teknologi untuk bisnes anda.
> Website dan e-commerce. Cantik di telefon, mesra SEO, dan checkout yang selamat.
> Mobile app dan LMS. Untuk pelanggan, pelajar, dan pengajar.
> Cloud. Tambah kapasiti server, migrasi yang selamat, dan simpanan data.
> Dari idea, ke design, sampai ke cloud. Semuanya dengan satu pasukan.
> Ada projek dalam fikiran? Layari avts dot com dot my, dan minta quotation anda.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k avtsventures-rakan-teknologi-final.mp4
```

`tools/trace.py` (perlu opencv, potracer) hanya untuk menjejak semula jika logo berubah.

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri AVTS Ventures (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1p80SNsPiM8VCGR5AGr9APuwUb2XkEcHcAPIXmx8ymC4
