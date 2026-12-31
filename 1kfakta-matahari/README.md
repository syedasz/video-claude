# 1000 Fakta: Berat Matahari = 333,000 Bumi (30s)

Video 5 siri 1000 Fakta: 1080x1920, 30fps, 900 frame. Semua grafik ialah SVG yang dilukis oleh kod, kecuali logo asal (`assets/logo.jpg`). Babak bertukar dengan helaian buku emas.

| Masa | Babak |
|---|---|
| 00:00-00:04.1 | Hook: neraca, Matahari lawan timbunan Bumi, seimbang pada 333,000 |
| 00:04.1-00:08.9 | Lebar: 109 Bumi sebaris merentas Matahari (ikut skala) |
| 00:08.9-00:13.6 | Matahari kosong diisi 1.3 juta Bumi (isi padu) |
| 00:13.6-00:19.6 | Semua planet dicampur pun kalah, gelang 99.8% jisim |
| 00:19.6-00:25.6 | Kamera undur: Betelgeuse sekitar 700 kali lebar Matahari (ikut skala) |
| 00:25.6-00:30.0 | Logo dan CTA |

## Skrip VO

> Nak samakan berat Matahari? Perlu tiga ratus tiga puluh tiga ribu Bumi!
> Itu baru jisim. Lebarnya pula, seratus sembilan Bumi sebaris!
> Kalau Matahari kosong, ia boleh diisi satu perpuluhan tiga juta Bumi!
> Semua planet dicampur pun kalah. Matahari pegang lebih sembilan puluh sembilan peratus jisim sistem suria!
> Tapi bintang Betelgeuse lagi gergasi! Lebarnya, kira-kira tujuh ratus Matahari!
> Satu fakta, tiga puluh saat. Ikuti, Seribu Fakta!

## Sumber fakta

- Topik asal menyebut "330,330 kali jisim/saiz". Angka sekitar 333,000 ialah jisim sahaja. Saiz diukur berasingan: 109 kali lebar dan 1.3 juta kali isi padu.
- Jisim 333,000 kali, diameter 109 kali, isi padu 1.3 juta kali Bumi: https://solar-center.stanford.edu/vitalstats.html (Stanford)
- Lebih 330,000 Bumi untuk menyamai jisim, 1.3 juta Bumi untuk isi padu, 99.8% jisim sistem suria: https://science.nasa.gov/sun/facts (NASA)
- 1.3 juta ialah nisbah isi padu. Jika Bumi kekal bulat, ruang kosong di antaranya bermakna kurang yang muat.
- Betelgeuse sekitar 700 kali saiz Matahari: https://science.nasa.gov/?p=194984 (NASA). Anggaran lain 724 kali (NASA) dan 764 kali (Joyce dkk. 2020), jadi video guna "kira-kira".
- Neraca, barisan planet dan bilangan Bumi dalam Matahari kosong ialah ilustrasi, bukan ikut skala.

## Guna

```bash
pip install playwright numpy pillow            # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/timing.py                        # words.json + potongan VO -> assets/timing.js
python3 tools/render.py stills 0 5 10 20       # semak frame -> out/sheet.jpg
python3 tools/build_audio.py                   # out/audio.wav
python3 tools/render.py video                  # out/video.mp4 (tambah 0-5 untuk satu babak sahaja)
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k 1kfakta-matahari-final.mp4
```

Ilustrasi baharu dalam `video.js`: matahari dan bintang merah, Bumi, planet, neraca, langit berbintang.

Suara: Shahrul, ElevenLabs `1uDSnuWUOvbosqTWAzfW`, eleven_v4. Muzik dan SFX disintesis. Semak lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Anton dan Montserrat (OFL).
