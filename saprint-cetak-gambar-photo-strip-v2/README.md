# SA Print: Cetak Gambar & Photo Strip Online v2, navy dan emas (33.5s)

Video 30 siri motion @saprintmy (saprint.my): 1080x1920, 30fps, 1005 frame, dibina daripada poster "Cetak Gambar & Photo Strip Online". Versi 2 menukar tema marun kepada navy dan emas ikut logo rasmi; suara, muzik dan masa sama seperti [v1](../saprint-cetak-gambar-photo-strip/). Budak pada photo strip, gambar keluarga dan gambar senja dipotong terus daripada poster. Babak emosi mengikut gaya sinematik video konvokesyen @saprintmy.

| Masa | Babak |
|---|---|
| 00:00-00:04.4 | Hook: berapa banyak kenangan hanya tersimpan dalam telefon? |
| 00:04.4-00:10.4 | Logo SA Print, kemudian poster dibina semula ikut sebutan |
| 00:10.4-00:17.8 | 3 langkah: muat naik gambar, pilih template, cetak atau muat turun HD |
| 00:17.8-00:23.9 | Konvokesyen, majlis, hadiah istimewa, Hari Raya, kenangan keluarga |
| 00:23.9-00:28.5 | Sinematik: kenangan lebih bermakna bila boleh dipegang |
| 00:28.5-00:33.5 | CTA: cuba sekarang di saprint.my |

Tiada harga, tempoh siap, penghantaran atau testimoni didakwa. Skrin telefon ialah ilustrasi, bukan tangkapan skrin sebenar saprint.my.

## Skrip VO

> Berapa banyak kenangan... yang hanya tersimpan dalam telefon?
> Jom cetak, dengan SA Print! Gambar, dan photo strip, semuanya online.
> Satu, muat naik gambar. Dua, pilih template. Tiga, cetak, atau muat turun HD.
> Untuk konvokesyen, majlis, hadiah istimewa, Hari Raya, dan kenangan keluarga.
> Sebab kenangan, lebih bermakna... bila boleh dipegang.
> Cuba sekarang, di saprint dot my!

## Fail

- `assets/poster.jpg` + `tools/crop.py`: potong gambar poster ke `assets/img/`.
- `assets/logo-asal.png`: logo rasmi navy-emas, lutsinar. `assets/img/logo.png` ialah versi 892x892.
- Warna: `M1` #14356B, `M2` #0A1F48, `M3` #040D26, emas #F5B51E (`assets/saprint.js`).
- `assets/img/konvo, majlis, hadiah, raya, pantai, tangan`: gambar dijana AI (Seedream 5.5, ElevenLabs). `*-b.jpg` ialah versi kabur untuk latar.
- `assets/helpers.js`: masa, bentuk, telefon, kursor.
- `assets/saprint.js`: `IM` gambar potong, `pr` cetakan bersempadan, `strip(f, warna, teks)`, `printer(t, p)`, `logo`, `biru` latar, `IT` tajuk condong, `SR` tajuk serif, `lines`, `sapu` peralihan jalur, `flash`, ikon poster.
- `video.js`: `S` mula peralihan, `Q` masa sebutan, babak `A` hingga `F`.

## Guna

```bash
pip install playwright numpy pillow opencv-python   # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k saprint-cetak-gambar-photo-strip-v2-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Montserrat, Lora, Yellowtail. Tandakan video sebagai kandungan AI semasa memuat naik ke TikTok.

Google Sheet siri SA Print (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1-11aTCuve85J3NcthyylRO1hvCy0HR_f9Yx5J2J0j5k/edit
