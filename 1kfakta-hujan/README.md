# 1000 Fakta: Hujan Jatuh Hanya 11 KM/J? (30s)

Video 4 siri 1000 Fakta: 1080x1920, 30fps, 900 frame. Semua grafik ialah SVG yang dilukis oleh kod, kecuali logo asal (`assets/logo.jpg`). Babak bertukar dengan helaian buku emas.

| Masa | Babak |
|---|---|
| 00:00-00:04.2 | Hook: budak berpayung, meter 11 km/j (7 batu sejam), kanta titisan 0.8 mm |
| 00:04.2-00:10.4 | Pelari 11 km/j lawan basikal lumba lebih 30 km/j |
| 00:10.4-00:14.6 | Graviti lawan rintangan udara, meter berhenti naik |
| 00:14.6-00:20.3 | Tanpa udara: jatuh bebas dari 1 km, sekitar 500 km/j |
| 00:20.3-00:25.6 | Bukan bentuk air mata, tapi leper macam roti burger |
| 00:25.6-00:30.0 | Logo dan CTA |

## Skrip VO

> Hujan jatuh hanya sebelas kilometer sejam? Itu baru titisan kecil!
> Itu selaju orang berlari. Titisan besar? Lebih tiga puluh kilometer sejam, selaju basikal lumba!
> Kenapa tak makin laju? Udara menolak dari bawah, sampai lajunya tetap.
> Tanpa udara, hujan dari satu kilometer, boleh mencecah lima ratus kilometer sejam!
> Bentuknya pun, bukan macam air mata. Titisan besar leper, macam roti burger!
> Satu fakta, tiga puluh saat. Ikuti, Seribu Fakta!

## Sumber fakta

- Topik asal "purata 7 batu sejam" (11 km/j) tidak dipakai sebagai purata semua hujan, kerana laju bergantung pada saiz titisan.
- Titisan besar sekitar 10 m/s (lebih kurang 20 batu sejam), dan bentuk roti burger: https://wxguys.ssec.wisc.edu/2018/07/16/raindrop-speed (University of Wisconsin-Madison)
- Laju maksimum sekitar 10 m/s dalam udara tenang: https://gpm.nasa.gov/resources/faq/how-fast-do-raindrops-fall (NASA)
- Titisan 5 mm sekitar 9 m/s (20 batu sejam): https://www.bnl.gov/envsci/cloud/campaigns/magic/docs/updates/magic%20update%202012-08-10.pdf (Brookhaven)
- 11 km/j untuk titisan sekitar 0.75-0.8 mm ialah kiraan daripada formula Atlas dkk. 1973 yang dipadankan pada ukuran Gunn dan Kinzer 1949, V = 9.65 - 10.3 e^(-0.6D) m/s: https://par.nsf.gov/servlets/purl/10413442
- 500 km/j ialah kiraan jatuh bebas tanpa udara: v = √(2 × 9.81 × 1000) = 140 m/s = 504 km/j.
- Saiz titisan, meter dan pelari ialah ilustrasi, bukan ikut skala.

## Guna

```bash
pip install playwright numpy pillow            # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/timing.py                        # words.json + potongan VO -> assets/timing.js
python3 tools/render.py stills 0 5 10 20       # semak frame -> out/sheet.jpg
python3 tools/build_audio.py                   # out/audio.wav
python3 tools/render.py video                  # out/video.mp4 (tambah 0-5 untuk satu babak sahaja)
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k 1kfakta-hujan-final.mp4
```

Ilustrasi baharu dalam `video.js`: hujan, awan, titisan (tirus ke leper), budak berpayung, meter laju, pelari, pelumba basikal.

Suara: Shahrul, ElevenLabs `1uDSnuWUOvbosqTWAzfW`, eleven_v4. Muzik dan SFX disintesis. Semak lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Anton dan Montserrat (OFL).
