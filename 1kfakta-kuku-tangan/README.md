# 1000 Fakta: Kuku Tangan Tumbuh Lebih 2 Kali Ganda (30s)

Video 3 siri 1000 Fakta: 1080x1920, 30fps, 900 frame. Hook bertanya tentang angka popular "4 kali", kemudian membetulkannya dengan kajian 2010.

| Masa | Babak |
|---|---|
| 00:00-00:04.0 | Hook: kuku tangan 4× lebih laju? |
| 00:04.0-00:09.1 | Anggaran lama dipangkah, kajian 2010 dapat lebih 2× |
| 00:09.1-00:14.7 | Pembaris: 3.5 mm lawan 1.6 mm sebulan |
| 00:14.7-00:19.5 | Punca belum pasti, satu teori ialah aliran darah |
| 00:19.5-00:25.3 | Kuku tercabut: 6 bulan lawan hingga 18 bulan |
| 00:25.3-00:30.0 | Logo dan CTA |

## Skrip VO

> Betul ke kuku tangan tumbuh empat kali lebih laju daripada kuku kaki?
> Itu anggaran lama. Kajian tahun dua ribu sepuluh dapat, lebih dua kali ganda!
> Kuku tangan, tiga setengah milimeter sebulan. Kuku kaki? Cuma satu perpuluhan enam!
> Puncanya belum pasti. Satu teori, darah lebih mudah sampai ke jari tangan.
> Kuku tangan tercabut? Enam bulan tumbuh semula. Kuku kaki? Boleh sampai setahun setengah!
> Satu fakta, tiga puluh saat. Ikuti, Seribu Fakta!

## Sumber fakta

- 3.47 mm lawan 1.62 mm sebulan (2.1 kali), 22 orang dewasa muda Amerika: Yaemsiri dkk. 2010, https://pubmed.ncbi.nlm.nih.gov/19744178/
- Angka 3 hingga 4 kali daripada kajian abad ke-20, dan punca belum jelas: https://gizmodo.com/why-do-fingernails-grow-so-much-faster-than-toenails-1695886809
- Teori bekalan darah: https://www.todayifoundout.com/index.php/2012/11/why-fingernails-grow-up-to-four-times-faster-than-your-toenails/
- Sekitar 3 mm dan 1.5 mm sebulan, tumbuh semula sekurang-kurangnya 6 bulan dan 12-18 bulan: Cleveland Clinic, https://my.clevelandclinic.org/health/body/nail-anatomy

Panjang kuku di sebelah pembaris (babak C) dan bar kajian ikut nisbah sebenar. Kuku dalam hook dan salur darah ialah ilustrasi.

## Guna

```bash
pip install playwright numpy pillow            # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/timing.py                        # words.json + potongan VO -> assets/timing.js
python3 tools/render.py stills 0 5 10 20       # semak frame -> out/sheet.jpg
python3 tools/build_audio.py                   # out/audio.wav
python3 tools/render.py video                  # out/video.mp4 (tambah 0-5 untuk satu babak sahaja)
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k 1kfakta-kuku-tangan-final.mp4
```

Ilustrasi baharu dalam `video.js`: `hand`, `foot`, `tip` (hujung jari dekat, kuku boleh tumbuh), `cal` (kalendar).

Suara: Shahrul, ElevenLabs `1uDSnuWUOvbosqTWAzfW`, eleven_v4. Muzik dan SFX disintesis. Semak lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Anton dan Montserrat (OFL).
