# SA Print: Photobooth Percuma dalam Telefon (30s)

Video 5 siri motion @saprintmy (saprint.my): 1080x1920, 30fps, 900 frame. Kabin photobooth masuk ke dalam telefon, dua sahabat bergaya empat kali, dan hasilnya terus menjadi photo strip. Motion SVG sahaja, tiada imej dijana. Latar marun ikut saprint.my, logo rasmi navy dan emas.

| Masa | Babak |
|---|---|
| 00:00-00:03.7 | Hook: photobooth dalam telefon? Boleh! |
| 00:03.7-00:07.0 | Tak perlu beratur, tak perlu daftar untuk cuba |
| 00:07.0-00:13.1 | Pilih template, buka kamera, 3, 2, 1 |
| 00:13.1-00:17.1 | Empat gambar, empat gaya |
| 00:17.1-00:20.6 | Terus nampak hasilnya, cuba percuma |
| 00:20.6-00:25.0 | Suka? Daftar percuma dan simpan kenangan |
| 00:25.0-00:30.0 | CTA: cuba sekarang di saprint.my |

## Fakta yang disemak (31 Disember 2026, https://saprint.my/express?lang=ms)

- Ambil gambar dan lihat hasil tanpa mendaftar; empat gambar; pilihan template, latar belakang dan filter.
- Pratonton mempunyai tera air. Simpan, muat turun dan tempahan memerlukan akaun (daftar percuma).
- HD tanpa tera air dikenakan caj, bermula MYR 2.90. Video menyebut ada caj tetapi tidak menyebut harga.
- Skrin dalam video ialah ilustrasi. Prop (telinga arnab, topi, cermin mata) dipakai watak, bukan ciri penapis di laman web.

## Skrip VO

> Photobooth... dalam telefon? Boleh!
> Tak perlu beratur. Tak perlu daftar.
> Pilih template, buka kamera, dan... tiga... dua... satu... senyum!
> Empat gambar, empat gaya!
> Terus nampak hasilnya, percuma!
> Suka? Daftar percuma, dan simpan kenangan anda.
> Cuba sekarang, di saprint dot my!

## Fail

- `assets/photobooth.js`: `GAYA` empat gaya (960 x 1100), `gaya(n, x, y, w, h, t)`, `jalur(t, warna, teks, k, wm)` photo strip dengan pilihan tera air, `kabin(t, buka)`, prop (`spekBintang`, `spekHitam`, `telinga`, `topiParti`, `misaiKayu`), `jari`, `jempol`.
- `assets/graduan.js`: `siswa`, `GENG`. `assets/keluarga.js`: `ibu`, `ayah`, `lengan`, `tangan`.
- `assets/saprint.js`: `web`, `logo`, `lines`, `IT`, `SR`, `sapu`, `bilah`, `burst`, `flash`, `hati`.
- `assets/img/logo.png`: satu-satunya fail imej (logo rasmi).
- `video.js`: `S` mula peralihan, `Q` masa sebutan, `KLIK` empat tangkapan, babak `A`, `BB`, `CC`, `DD`, `E`, `F`, `G2`.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k saprint-photobooth-percuma-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri SA Print (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1-11aTCuve85J3NcthyylRO1hvCy0HR_f9Yx5J2J0j5k/edit
