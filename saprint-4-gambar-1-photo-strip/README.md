# SA Print: 4 Gambar, 1 Photo Strip (34s)

Video 2 siri motion @saprintmy (saprint.my): 1080x1920, 30fps, 1020 frame. Latar marun ikut laman saprint.my dengan logo rasmi navy dan emas. Cerita hari jadi dirakam sebagai empat tangkapan kamera, dan setiap gambar masuk ke dalam photo strip.

| Masa | Babak |
|---|---|
| 00:00-00:03.4 | Hook: 4 gambar boleh jadi 1 cerita, strip kosong bernombor |
| 00:03.4-00:13.4 | Pemidang kamera: belon, tiup lilin, krim di hidung, peluk ibu |
| 00:13.4-00:17.2 | Strip membesar, dua strip yang sama, logo |
| 00:17.2-00:22.5 | Pilih gambar, pilih template, tengok hasil, tempah |
| 00:22.5-00:28.0 | Dompet, peti ais, hadiah |
| 00:28.0-00:34.0 | CTA: cerita anda pula? saprint.my |

Tiada harga, tempoh siap, penghantaran atau testimoni didakwa. Paparan template dan butang Tempah ialah ilustrasi, bukan tangkapan skrin sebenar.

## Skrip VO

> Empat gambar... boleh jadi satu cerita.
> Satu, belon dah siap! Dua, tiup lilin! Tiga, alamak... krim di hidung! Empat... peluk ibu.
> Semuanya, dalam satu photo strip SA Print!
> Pilih empat gambar, pilih template, tengok dulu hasilnya, baru tempah.
> Simpan dalam dompet, lekat di peti ais, atau hadiahkan pada yang tersayang.
> Cerita anda pula? Cipta di saprint dot my!

## Fail

- `assets/img/hj1-hj4`: gambar hari jadi dijana AI (Seedream 5.5, ElevenLabs). `*-b.jpg` ialah versi kabur.
- `assets/logo-asal.png`: logo rasmi. `assets/img/logo.png` ialah versi 892x892.
- `assets/saprint.js`: `web(t, id)` latar marun saprint.my, `strip(f, warna, teks)` guna `hj1-4`, `FY` titik fokus potongan, `pemidang` pemidang kamera, `bilah` pengatup, `hati`, `penyepit`, `IM`, `pr`, `logo`, `lines`, `IT`, `SR`, `sapu`, `flash`, `burst`.
- `video.js`: `S` mula peralihan, `Q` masa sebutan, babak `A` hingga `F`, `TP` empat template, `SHOT` empat tangkapan.
- Warna: `M1` #800020, `M2` #560016, `M3` #2E000C, emas #E8BB42.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k saprint-4-gambar-1-photo-strip-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Tandakan video sebagai kandungan AI semasa memuat naik ke TikTok.

Google Sheet siri SA Print (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1-11aTCuve85J3NcthyylRO1hvCy0HR_f9Yx5J2J0j5k/edit
