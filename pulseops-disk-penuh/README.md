# PulseOps: Disk Server Penuh, Apa Jadi? (33.5s)

Video 4 siri PulseOps (pulseops.asia): 1080x1920, 30fps, 1005 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan garis nadi yang membelah skrin.

| Masa | Babak |
|---|---|
| 00:00-00:03.2 | Hook: balang disk melimpah, website mati |
| 00:03.2-00:08.2 | Database penuh, pesanan melantun keluar |
| 00:08.2-00:11.8 | Upload gambar dan backup gagal |
| 00:11.8-00:16.8 | Tiga raksasa memakan ruang: fail log, backup lama, cache |
| 00:16.8-00:21.4 | Disk penuh setitik demi setitik, pemilik tidur |
| 00:21.4-00:27.5 | PulseOps pantau disk, CPU dan memori |
| 00:27.5-00:33.5 | CTA: bila kali terakhir semak disk, pulseops.asia |

## Fakta (disemak 29 Disember 2026)

- Bila disk penuh, MySQL tidak dapat menulis data baru sehingga ada ruang. Kesan sebenar bergantung pada enjin dan tetapan, jadi video guna "boleh". https://dev.mysql.com/doc/refman/8.4/en/full-disk.html
- Punca biasa: fail log, backup lama dan cache. https://www.inmotionhosting.com/support/product-guides/vps-hosting/running-out-of-disk-space-on-vps.md
- pulseops.asia menyebut pemantauan CPU, memori dan disk (live). Laman itu tidak menyatakan sama ada metrik server mencetuskan amaran, dan pelan percuma hanya menyenaraikan CPU/RAM. Jadi video tidak menyebut "amaran disk" atau "percuma".
- Meter, disk dan watak ialah ilustrasi.

## Skrip VO

> Disk server penuh. Website pun boleh down!
> Bila tak ada ruang, database tak dapat simpan data. Pesanan baru boleh gagal.
> Upload gambar gagal. Backup pun boleh gagal.
> Siapa yang makan ruang? Selalunya fail log, backup lama, dan cache.
> Masalahnya, disk penuh sikit demi sikit. Kita tak perasan.
> PulseOps pantau disk, CPU, dan memori server anda. Nampak lebih awal, sempat bertindak.
> Bila kali terakhir anda semak disk server? Layari pulseops dot asia.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k pulseops-disk-penuh-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri PulseOps (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1VYimQUuuLR91qSCR2hz96zMw7LAcSAoNW6RwZH5gBHk
