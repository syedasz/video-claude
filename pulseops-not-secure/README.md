# PulseOps: Kenapa Website Keluar Not Secure? (37.5s)

Video 2 siri PulseOps (pulseops.asia): 1080x1920, 30fps, 1125 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan garis nadi yang membelah skrin.

| Masa | Babak |
|---|---|
| 00:00-00:04.5 | Hook: bar alamat bertukar Not secure, pelanggan lari |
| 00:04.5-00:08.6 | Salah satu punca: tempoh sijil habis, dicop TAMAT |
| 00:08.6-00:13.4 | Fungsi sijil: lindungi data antara pelanggan dan website |
| 00:13.4-00:22.7 | Tempoh maksimum: 398, 200, kemudian 100 hari |
| 00:22.7-00:28.4 | PulseOps ingatkan 30, 14 dan 7 hari sebelum tamat |
| 00:28.4-00:31.7 | Sijil diperbaharui, pelanggan kembali |
| 00:31.7-00:37.5 | CTA: jangan tunggu pelanggan beritahu, pulseops.asia |

## Fakta (disemak 29 Disember 2026)

- Tempoh maksimum sijil TLS awam: 398 hari sebelum 15 Mac 2026, 200 hari mulai 15 Mac 2026, 100 hari mulai 15 Mac 2027, 47 hari mulai 15 Mac 2029 (CA/Browser Forum SC-081v3). Rujukan: https://www.digicert.com/faq/tls-ssl-certificate-validity
- Peringatan 30, 14 dan 7 hari sebelum tamat: pulseops.asia. Ciri ini disenaraikan di bawah pelan Pro Ops, jadi video tidak menyebutnya sebagai percuma.
- Sijil tamat ialah salah satu punca sahaja. Website tanpa HTTPS juga boleh dilabel Not secure.
- Skrin, sijil dan notifikasi ialah ilustrasi.

## Skrip VO

> Website tiba-tiba keluar, Not Secure? Pelanggan terus takut nak masuk.
> Salah satu puncanya, sijil SSL dah tamat tempoh.
> Sijil inilah yang melindungi data, antara pelanggan dan website anda.
> Masalahnya, tempoh sijil makin pendek. Sekarang, paling lama dua ratus hari. Mulai Mac dua ribu dua puluh tujuh, seratus hari sahaja.
> PulseOps ingatkan anda awal. Tiga puluh, empat belas, dan tujuh hari sebelum tamat.
> Anda sempat perbaharui. Pelanggan pun yakin.
> Jangan tunggu pelanggan yang beritahu. Layari pulseops dot asia.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k pulseops-not-secure-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri PulseOps (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1VYimQUuuLR91qSCR2hz96zMw7LAcSAoNW6RwZH5gBHk
