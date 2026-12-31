# SA Print: Hadiah Gambar untuk Ibu Ayah (31s)

Video 3 siri motion @saprintmy (saprint.my): 1080x1920, 30fps, 930 frame. Motion dan suara sahaja: semua watak, gambar dan objek dilukis dengan SVG dalam kod, tiada imej dijana. Latar marun ikut saprint.my, logo rasmi navy dan emas.

| Masa | Babak |
|---|---|
| 00:00-00:03.8 | Hook: hadiah apa yang buat ibu menangis gembira? |
| 00:03.8-00:07.6 | Bukan beg mahal, bukan telefon baru |
| 00:07.6-00:11.5 | Gambar lama yang ibu rindu |
| 00:11.5-00:16.7 | Pilih, muat naik, cetak dengan SA Print |
| 00:16.7-00:19.9 | Masuk kotak, tulis kad |
| 00:19.9-00:25.0 | Ibu dan ayah buka hadiah |
| 00:25.0-00:31.0 | CTA: siapa yang anda nak hadiahkan? saprint.my |

Tiada harga, tempoh siap, penghantaran atau testimoni didakwa. Kotak hadiah dan kad ialah sebahagian cerita, bukan produk SA Print.

## Skrip VO

> Hadiah apa... yang boleh buat ibu menangis gembira?
> Bukan beg mahal. Bukan telefon baru.
> Tapi gambar lama... yang ibu rindu.
> Pilih gambar di telefon, muat naik, dan cetak dengan SA Print!
> Masukkan dalam kotak, tulis satu ayat. Terima kasih, ibu. Terima kasih, ayah.
> Siapa yang anda nak hadiahkan? Cipta di saprint dot my!

## Fail

- `assets/keluarga.js`: watak `ibu`, `ayah`, `anak`, `adik`, `bayi` dengan `{m, w}` (m = senyum, gembira, haru, kagum, tenang; w = air mata 0..1), `lengan`, `tangan`, empat adegan `ADEGAN`, `foto(n, x, y, w, h, sepia)`, `pf(n, w, h)` cetakan bersempadan, kotak hadiah `kotakB`, `kotakD`, `tutup`, `reben`.
- `assets/saprint.js`: `web` latar marun, `strip`, `printer(t, p, isi, h)`, `logo`, `lines`, `IT`, `SR`, `sapu`, `burst`, `hati` dan lain-lain.
- `assets/img/logo.png`: satu-satunya fail imej (logo rasmi).
- `video.js`: `S` mula peralihan, `Q` masa sebutan, babak `A`, `BB`, `CC`, `DD`, `E`, `GG`, `F`.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k saprint-hadiah-ibu-ayah-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri SA Print (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1-11aTCuve85J3NcthyylRO1hvCy0HR_f9Yx5J2J0j5k/edit
