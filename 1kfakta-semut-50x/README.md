# 1000 Fakta: Semut Angkat 50 Kali Berat Badannya (30s)

Video 1 siri 1000 Fakta: 1080x1920, 30fps, 900 frame. Semua grafik ialah SVG yang dilukis oleh kod, kecuali logo asal (`assets/logo.jpg`). Babak bertukar dengan helaian buku emas.

| Masa | Babak |
|---|---|
| 00:00-00:04.1 | Hook: batu makin besar, kiraan 1× ke 50× |
| 00:04.1-00:09.8 | Manusia 70 kg = 3,500 kg, lebih dua buah kereta |
| 00:09.8-00:14.9 | Rahsia: badan kecil, otot kuat berbanding berat |
| 00:14.9-00:21.0 | Sendi leher dan ujian makmal, lebih 3,000× |
| 00:21.0-00:25.5 | Semut sebesar manusia, kekuatan hilang |
| 00:25.5-00:30.0 | Logo dan CTA |

## Skrip VO

> Semut boleh angkat beban, sehingga lima puluh kali berat badannya!
> Kalau manusia tujuh puluh kilo, itu macam angkat tiga setengah tan. Lebih dua buah kereta!
> Rahsianya? Badan yang kecil. Makin kecil badan, makin kuat ototnya berbanding berat.
> Lehernya pun luar biasa. Dalam ujian makmal, ia tahan lebih tiga ribu kali berat badan.
> Tapi kalau semut sebesar manusia, kekuatan itu hilang.
> Satu fakta, tiga puluh saat. Ikuti, Seribu Fakta!

## Sumber fakta

- Sehingga 50 kali berat badan: https://www.mcgill.ca/bioengineering-hyperbook/article/physics-superorganisms-2024/ants (angka berbeza ikut spesies)
- Leher putus pada 3,400-5,000 kali berat badan dalam emparan, satu spesies (Allegheny mound ant). Ini kekuatan sendi, bukan beban yang diangkat: https://news.osu.edu/with-their-amazing-necks-ants-dont-need-high-hopes-to-do-heavy-lifting/
- Kekuatan otot ikut luas, berat ikut isi padu: https://desis.osu.edu/seniorthesis/?p=15529
- 70 kg x 50 = 3,500 kg. "Lebih dua buah kereta" menganggap kereta sekitar 1.2-1.5 tan.
- Bar gajah, manusia dan semut ialah ilustrasi, bukan ikut skala.

## Guna

```bash
pip install playwright numpy pillow            # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/timing.py                        # words.json + potongan VO -> assets/timing.js
python3 tools/render.py stills 0 5 10 20       # semak frame -> out/sheet.jpg
python3 tools/build_audio.py                   # out/audio.wav
python3 tools/render.py video                  # out/video.mp4 (tambah 0-5 untuk satu babak sahaja)
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k 1kfakta-semut-50x-final.mp4
```

`engine.js` (latar, logo, kapsyen, peralihan, semut, orang, kereta, batu) diguna semula untuk setiap video. `video.js` mengandungi babak video ini.

Suara: Shahrul, ElevenLabs `1uDSnuWUOvbosqTWAzfW`, eleven_v4. Muzik dan SFX disintesis. Semak lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Anton dan Montserrat (OFL).
