# AI Jana Income: 3 Langkah (35s)

Video 1 siri motion @aijanaincome: 1080x1920, 30fps, 1050 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan anak panah logo yang menyapu skrin. Robot pada logo menjadi maskot.

| Masa | Babak |
|---|---|
| 00:00-00:04.4 | Hook: skrol telefon hari-hari, dompet kosong |
| 00:04.4-00:08.4 | Logo dibina ikut sebutan: AI, Jana, Income |
| 00:08.4-00:13.0 | Langkah 1, belajar AI: skrip, gambar, video |
| 00:13.0-00:17.9 | Langkah 2, affiliate: pilih produk, buat video, letak link |
| 00:17.9-00:23.7 | Langkah 3, jana income: pembeli, link anda, komisen |
| 00:23.7-00:28.4 | Hasilnya tak segera: naik tangga bar, konsisten, terus belajar |
| 00:28.4-00:35.0 | CTA: follow @aijanaincome |

Produk, dompet, syiling dan skrin ialah ilustrasi, bukan bukti pendapatan. Tiada jumlah pendapatan dijanjikan.

## Skrip VO

> Hari-hari scroll telefon. Tapi satu sen pun tak masuk?
> Kenalkan, AI Jana Income.
> Satu. Belajar AI. Buat skrip, gambar, dan video.
> Dua. Affiliate. Pilih produk, buat video, letak link.
> Tiga. Jana income. Bila orang beli melalui link anda, anda dapat komisen.
> Hasilnya tak segera. Kena konsisten, dan terus belajar.
> Jom belajar sama-sama. Follow, AI Jana Income!

## Fail

- `assets/logo.js`: logo vektor dan kepala robot. `logo(t, {ring, circ, a, i, bot, bars, arrow, let, let2, tag, book, look})`, setiap nilai masa ialah masa mula bahagian itu. `head(t, look, lid, dy)` untuk robot sahaja.
- `assets/logo-paths.js`: huruf, tagline dan buku yang dijejak daripada `assets/logo.jpg` oleh `tools/trace.py`.
- `video.js`: `S` mula peralihan, `Q` masa sebutan, `A`-`H` babak, `mas()` maskot.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k aijanaincome-3-langkah-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri AI Jana Income (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1McjCEjiA-OlKsfZjXlVNm2ChUgcO3I_uaQvQVHbopk8/edit
