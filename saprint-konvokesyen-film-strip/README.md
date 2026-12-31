# SA Print: Empat Tahun dalam Satu Film Strip (34.5s)

Video 4 siri motion @saprintmy (saprint.my): 1080x1920, 30fps, 1035 frame. Tema konvokesyen: empat tahun belajar sebagai empat petak filem. Kamera menyusur satu gulungan filem, kemudian gulungan itu menjadi produk Film Strip. Motion SVG sahaja, tiada imej dijana. Latar marun ikut saprint.my, logo rasmi navy dan emas.

| Masa | Babak |
|---|---|
| 00:00-00:04.0 | Hook: 4 tahun boleh muat dalam 4 gambar? |
| 00:04.0-00:07.8 | Tahun 1: hari pertama, beg lagi besar dari badan |
| 00:07.8-00:12.5 | Tahun 2: malam siapkan assignment, kopi jadi kawan baik |
| 00:12.5-00:15.9 | Tahun 3: kawan yang jadi macam keluarga |
| 00:15.9-00:19.7 | Tahun 4: topi dilambung |
| 00:19.7-00:23.8 | Susun semuanya jadi film strip |
| 00:23.8-00:29.0 | Satu untuk anda, ibu ayah dan sahabat |
| 00:29.0-00:34.5 | CTA: tahniah, graduan! saprint.my |

Film Strip 4 petak ialah produk yang disenaraikan di saprint.my (semakan 31 Disember 2026). Tiada harga, tempoh siap, penghantaran atau testimoni didakwa. Teks SA PRINT pada strip ialah ilustrasi.

## Skrip VO

> Empat tahun belajar... boleh muat dalam empat gambar?
> Hari pertama, beg lagi besar dari badan!
> Malam siapkan assignment, kopi jadi kawan baik.
> Kawan-kawan, yang jadi macam keluarga.
> Dan akhirnya... topi dilambung!
> Susun semuanya jadi film strip, di SA Print!
> Satu untuk anda, satu untuk ibu ayah, satu untuk sahabat.
> Tahniah, graduan! Cipta di saprint dot my!

## Fail

- `assets/graduan.js`: `siswa(t, {k, r, b, g, m, jb, tp})` watak pelajar (g = 0 rambut pendek, 1 panjang, 2 tudung; jb jubah; tp topi; m termasuk `ngantuk`), `GENG` empat sahabat, `topi`, `cawan`, `buku`, empat adegan `AD` (960 x 1100), `petak`, `filem` produk Film Strip.
- `assets/keluarga.js`: `ibu`, `ayah`, `lengan`, `tangan` dan lain-lain.
- `assets/saprint.js`: `web` latar marun, `logo`, `lines`, `IT`, `SR`, `sapu`, `burst`, `flash`, `hati`.
- `assets/img/logo.png`: satu-satunya fail imej (logo rasmi).
- `video.js`: `S` pergerakan kamera, `Q` masa sebutan, `kamera`, `gulung`, babak `A` (hook dan petak 1-4), `DD`, `E`, `F`.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-7, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k saprint-konvokesyen-film-strip-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri SA Print (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1-11aTCuve85J3NcthyylRO1hvCy0HR_f9Yx5J2J0j5k/edit
