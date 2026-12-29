# PulseOps: Website Down Pukul 3 Pagi (35.5s)

Video 1 siri PulseOps (pulseops.asia): 1080x1920, 30fps, 1065 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan garis nadi yang melintas dan membelah skrin. Logo dijejak daripada `assets/logo.png` ke `assets/logo-paths.js`, lengkap dengan gradien.

| Masa | Babak |
|---|---|
| 00:00-00:05.2 | Hook: website tumbang pukul 3 pagi, anda tidur, pelanggan sudah nampak |
| 00:05.2-00:10.2 | Logo dilukis bermula dengan garis nadi. Pantau, beri amaran, lindungi |
| 00:10.2-00:13.9 | Website dipantau siang dan malam |
| 00:13.9-00:18.9 | Kesihatan server: CPU, memori, disk |
| 00:18.9-00:23.3 | SSL dan domain hampir tamat, diingatkan awal |
| 00:23.3-00:28.7 | Amaran ke Telegram, WhatsApp dan email |
| 00:28.7-00:35.5 | CTA: mula percuma dengan 5 monitor, pulseops.asia |

Skrin, meter dan notifikasi ialah ilustrasi, bukan paparan sebenar produk. Ciri diambil daripada pulseops.asia (29 Disember 2026), Phase 1 sahaja. BackupPulse masih dirancang, jadi tidak disebut.

## Skrip VO

> Website down, pukul tiga pagi. Siapa yang tahu dulu? Anda, atau pelanggan?
> Kenalkan, PulseOps. Pantau, beri amaran, dan lindungi.
> PulseOps pantau website anda, siang dan malam.
> Kesihatan server pun nampak jelas. CPU, memori, dan disk.
> SSL atau domain hampir tamat? Anda diingatkan awal.
> Bila ada masalah, amaran terus sampai. Telegram, WhatsApp, dan email.
> Mula percuma, dengan lima monitor. Layari pulseops dot asia.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k pulseops-website-down-final.mp4
```

`tools/trace.py` (perlu opencv, potracer) hanya untuk menjejak semula jika logo berubah.

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri PulseOps (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1VYimQUuuLR91qSCR2hz96zMw7LAcSAoNW6RwZH5gBHk
