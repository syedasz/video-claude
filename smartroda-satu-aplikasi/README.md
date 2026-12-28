# SmartRoda: Satu Aplikasi (36.5s)

Video 1 siri SmartRoda: 1080x1920, 30fps, 1095 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`; babak bertukar dengan roda gergasi yang bergolek. Fakta dan harga daripada poster dalam `assets/poster.jpg`.

| Masa | Babak |
|---|---|
| 00:00-00:03.5 | Hook: Road tax bila mati? Servis bila lagi? |
| 00:03.5-00:07.9 | Logo, Semua Kenderaan Anda. Satu Aplikasi. |
| 00:07.9-00:11.1 | Dari Motor ke Kereta Keluarga, lebuh raya |
| 00:11.1-00:18.2 | Rekod servis, Pantau mileage, Peringatan, RM0 untuk 1 kenderaan |
| 00:18.2-00:29.5 | Pelan Plus RM29, Family RM59, Founder Lifetime RM99 / RM199 |
| 00:29.5-00:36.5 | CTA: Mula Percuma, smartroda.com |

Skrin aplikasi ialah ilustrasi, bukan tangkap layar sebenar.

## Skrip VO

> Road tax bila mati? Servis bila lagi?
> SmartRoda. Semua kenderaan anda, satu aplikasi.
> Dari motor, ke kereta keluarga.
> Rekod servis. Pantau mileage. Dan terima peringatan. Percuma, untuk satu kenderaan.
> Pelan Plus, tiga kenderaan, dua puluh sembilan ringgit setahun. Pelan Family, lapan kenderaan, lima puluh sembilan ringgit setahun. Atau bayar sekali sahaja, dengan Founder Lifetime.
> Urus kenderaan, lebih mudah. Mula percuma, di smartroda dot com.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 2            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k smartroda-satu-aplikasi-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.
