# Kisah Pak Mat dan Buku Khairat (38.5s)

Video 4 siri SmartKhairat: 1080x1920, 30fps, 1155 frame. Cerita rekaan tentang AJK surau yang mencari rekod khairat pada waktu malam. Semua grafik ialah SVG yang dilukis oleh `video.js`.

| Masa | Babak |
|---|---|
| 00:00-00:04 | Hook: pukul 10 malam, Pak Mat masih cari buku khairat |
| 00:04-00:12 | Masalah: siapa dah bayar, siapa belum, resit entah di mana |
| 00:12-00:15.5 | Esoknya, anaknya tunjuk SmartKhairat |
| 00:15.5-00:23 | Bersepah jadi tersusun: senarai ahli, sumbangan, laporan asas |
| 00:23-00:28 | Malam ini, Pak Mat minum teh dengan cucu |
| 00:28-00:38.5 | CTA: percuma sehingga 100 individu, www.smartkhairat.org |

## Skrip VO

> Pukul sepuluh malam. Pak Mat masih mencari buku khairat.
> Siapa dah bayar? Siapa belum? Nama ada dalam buku lama. Resit pula, entah di mana.
> Esoknya, anaknya tunjuk SmartKhairat.
> Senarai ahli, tersusun. Sumbangan, direkod. Laporan asas pun ada.
> Malam ini, Pak Mat sempat minum teh dengan cucu.
> SmartKhairat Free. Percuma untuk organisasi kecil, sehingga seratus individu. Layari smartkhairat dot org.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 2            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kisah-pak-mat-final.mp4
```

Boleh diguna semula: `orang()` dengan pilihan `look`, `risau`, `kaca`, `pejam`; `jam()`, `tingkap()`, `meja()`, `panel()` (sebelum dan selepas).

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Latar: `bg_nasyid.mp3`. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree, Nothing You Could Do.
