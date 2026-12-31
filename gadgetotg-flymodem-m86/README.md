# GadgetOnTheGoMY: Flymodem M86 (33.5s)

Video 2 siri motion @GadgetOnTheGoMY: 1080x1920, 30fps, 1005 frame. Peranti dan kotak ialah foto produk sebenar yang diberi pengguna, dipotong oleh `tools/cut.py`; selebihnya SVG yang dilukis oleh `video.js`.

| Masa | Babak |
|---|---|
| 00:00-00:03.8 | Hook: hotspot telefon, bateri 62% ke 4% |
| 00:03.8-00:08.3 | Logo, kotak mendarat, M86 keluar |
| 00:08.3-00:11.9 | Muat dalam poket, tak perlu kad SIM |
| 00:11.9-00:16.5 | Tukar rangkaian: Maxis, CelcomDigi, U Mobile, Yes |
| 00:16.5-00:21.1 | Sampai 10 peranti, bateri sehingga 8 jam |
| 00:21.1-00:27.2 | Percubaan percuma, pelan data, semak harga dan liputan |
| 00:27.2-00:33.5 | CTA: link di bio, follow |

## Sumber dakwaan (disemak 31 Dis 2026)

- Tanpa kad SIM, empat rangkaian, 10 peranti, bateri 2500mAh sehingga 8 jam: [halaman rasmi M86](https://flymodem.my/products/flymodem-m86-mini-pocket-wifi-hotspot-4g-lte-unlimited-data-portable-travel-wifi-wireless-router). Ini spesifikasi pengeluar, bukan hasil ujian sendiri.
- "3 hari percuma" datang daripada gambar produk penjual. Halaman rasmi menyebut 5GB untuk 5 hari, jadi skrin menulis "ikut tawaran penjual" dan suara tidak menyebut tempoh.

## Skrip VO

> Asyik guna hotspot telefon... bateri pun cepat habis?
> Gadget On The Go MY jumpa yang ini. Flymodem M86!
> Kecil, muat dalam poket. Tak perlu masukkan kad SIM.
> Boleh tukar rangkaian. Maxis, CelcomDigi, U Mobile, dan Yes.
> Sambung sampai sepuluh peranti. Bateri pula, sehingga lapan jam.
> Ada percubaan percuma. Lepas tu, kena beli pelan data. Jadi, semak harga dan liputan dulu.
> Berminat? Tekan link di bio. Dan follow, Gadget On The Go MY!

## Guna foto produk lain

1. Ubah koordinat dalam `tools/cut.py` dan jalankan dengan gambar baharu.
2. `assets/m86.js` menyimpan foto sekali dalam `<defs>`; babak memanggilnya dengan `dev(t, on)` dan `box`. Cara ini mengelakkan foto berkelip semasa render.

```bash
python3 tools/render.py stills 0 5 10 20   # out/sheet.jpg (CHROME=/usr/bin/google-chrome)
python3 tools/render.py video              # out/video.mp4
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k gadgetotg-flymodem-m86-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Nama dan foto produk milik pemilik masing-masing.

Google Sheet siri GadgetOnTheGoMY (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1Z8kZqlS3jcXrTrPG9DENGH6DOlY06h4QHKHs741B4bw/edit
