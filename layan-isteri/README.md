# Cara Layan Isteri (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 33s. Teks dan imej ikut masa sebutan voiceover tentang rezeki suami yang tersekat dan cara dia melayan isteri. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `layan-isteri-final.mp4`
- Suara: `audio/voiceover-bersih.mp3`. Muzik, nyanyian latar dan bunyi penutup dalam audio asal sudah dibuang. Tiada muzik baharu ditambah.
- Kredit voiceover: TikTok Firdaus Shurkan (dipaparkan di bahagian atas sepanjang video, ubah di `KREDIT` dalam `generate.py`).
- Motif: **paip rezeki**. Syiling tersangkut di belakang batu, kanta pembesar mencari puncanya, dan pada babak akhir batu tercabut lalu rezeki mengalir semula.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.5 | Pernah tak kita dengar ada suami yang rajin bekerja setiap hari | Suami berjalan, siang malam bertukar, kalendar berterbangan |
| 0:04.6 | tetapi hidup dia tidak berubah. | Roda hamster, tahun bertukar 2022 hingga 2026 |
| 0:06.9 | Rezeki dia stuck. Tersekat di situ. | Paip tersumbat batu, mangkuk kosong |
| 0:10.5 | Nak tahu puncanya? | Kanta pembesar |
| 0:12.1 | Cuba tengok balik cara dia layan isterinya. | Bumbung rumah dibuka, suami leka dengan telefon |
| 0:15.5 | Adakah dia sering berbohong? | Hidung memanjang, hati retak |
| 0:18.0 | Adakah dia berkira? | Syiling bertali ditarik balik, kalkulator |
| 0:20.0 | Adakah dia sering menyakiti isterinya? | Kata-kata jadi panah |
| 0:21.7 | Adakah dia anggap isterinya beban? | Dalam fikirannya batu timbang, padahal isteri yang memikul semuanya |
| 0:23.9 | Pasti ada salah satu daripada sebab-sebab ini. | Empat kad punca |
| 0:26.1 | Cuba kita lihat cara kita layan isteri. | Cermin: telefon bertukar jadi hati |
| 0:28.3 | Share video ini kepada semua suami. | Telefon, kapal terbang kertas, avatar |
| 0:30.3 | Dah ucap terima kasih hari ini? (teks sahaja, tiada dalam voiceover) | Batu tercabut, rezeki mengalir |

Nota: pada 0:26 sebutan audio ialah "Cuba kita lihat kita layan isteri". Perkataan "cara" ditambah dalam teks supaya maksudnya jelas.

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame, `bersih_suara.py` membuang muzik latar.

```bash
pip install cairocffi numpy                  # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet                    # still setiap kad -> st/ (atau: sheet 9.5 17.6)
./build.sh audio/voiceover-bersih.mp3        # render penuh -> out/final.mp4
```
