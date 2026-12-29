# 1000 Fakta: Unta Ada 3 Kelopak Mata (30s)

Video 2 siri 1000 Fakta: 1080x1920, 30fps, 900 frame. Semua grafik ialah SVG yang dilukis oleh kod, kecuali logo asal (`assets/logo.jpg`).

| Masa | Babak |
|---|---|
| 00:00-00:04.3 | Hook: bukan 2, tapi 3 kelopak mata |
| 00:04.3-00:08.7 | Dua kelopak luar, bulu mata panjang menapis pasir |
| 00:08.7-00:14.6 | Kelopak ketiga nipis menyapu mata macam wiper kereta |
| 00:14.6-00:19.7 | Ribut pasir, lubang hidung ditutup rapat |
| 00:19.7-00:24.8 | Kucing pun ada, manusia tinggal sisa di sudut mata |
| 00:24.8-00:30.0 | Logo dan CTA |

## Skrip VO

> Unta ada tiga kelopak mata! Bukan dua, tapi tiga!
> Dua kelopak luar ada bulu mata panjang, untuk menapis pasir gurun.
> Kelopak ketiga pula sangat nipis. Ia menyapu mata dari sisi ke sisi, macam wiper kereta!
> Jadi, unta masih nampak dalam ribut pasir. Hidungnya pun boleh ditutup rapat!
> Kucing pun ada kelopak ketiga. Manusia? Tinggal sisanya, di sudut mata!
> Satu fakta, tiga puluh saat. Ikuti, Seribu Fakta!

## Sumber fakta

- Kelopak ketiga (nictitating membrane), fungsi seperti wiper, lubang hidung ditutup, kucing juga ada: Natural History Museum, https://www.nhm.ac.uk/discover/how-do-camels-survive-in-deserts.html
- Tiga kelopak, dua dengan bulu mata: Washington State University, https://askdruniverse.wsu.edu/2018/09/27/why-do-we-have-eyelashes/
- Nipis, bergerak dari sisi ke sisi, unta boleh nampak melaluinya: Ranger Rick, https://rangerrick.org/zoobooks/the-body-of-a-dromedary-is-a-little-strange-looking/ dan EarthSky, https://earthsky.org/earth/camels-lifeform-of-the-week/
- Kajian anatomi unta satu bonggol: Al-Ramadan & Ali 2012, https://journals.ekb.eg/article_44875.html
- Sisa pada manusia (plica semilunaris): https://pmc.ncbi.nlm.nih.gov/articles/PMC5426135

Lukisan mata ialah ilustrasi, bukan ikut skala anatomi.

## Guna

```bash
pip install playwright numpy pillow            # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/timing.py                        # words.json + potongan VO -> assets/timing.js
python3 tools/render.py stills 0 5 10 20       # semak frame -> out/sheet.jpg
python3 tools/build_audio.py                   # out/audio.wav
python3 tools/render.py video                  # out/video.mp4 (tambah 0-5 untuk satu babak sahaja)
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k 1kfakta-unta-3-kelopak-final.mp4
```

Ilustrasi baharu dalam `video.js`: `camelHead`, `camel`, `eye` (mata dekat unta atau manusia), `cat`, `dunes`, `sand`, `screen` (cermin kereta).

Suara: Shahrul, ElevenLabs `1uDSnuWUOvbosqTWAzfW`, eleven_v4. Muzik dan SFX disintesis. Semak lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Anton dan Montserrat (OFL).
