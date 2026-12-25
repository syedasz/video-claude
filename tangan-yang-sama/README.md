# EP10: Bila Rambut Kita Sama-Sama Memutih (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 50.6s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP09](../dua-sejadah/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (suara Ijam). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `tangan-yang-sama-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan senyap pendek ditambah di hujung.
- Motif: **tangan yang sama**. Tangan yang dulu mengangkat barang dan mendukung anak ialah tangan yang kini saling berpaut.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Setiap pagi, sepasang suami isteri yang sudah berusia, berjalan perlahan mengelilingi taman. | Pasangan warga emas berjalan di taman |
| 0:06.0 | Sampai di satu bangku, mereka akan berhenti sekejap. | Berhenti dan duduk di bangku |
| 0:09.6 | Si isteri membuka penutup botol air kerana jari suaminya sudah kurang kuat. | Tangan isteri membuka penutup, tangan suami menggeletar |
| 0:14.4 | Si suami pula menghulurkan sapu tangan untuk isterinya mengelap peluh. | Potret isteri berpeluh, sapu tangan dihulurkan |
| 0:18.8 | Empat puluh tahun dahulu, | Jam berpusing ke belakang, 40 tahun |
| 0:20.5 | tangan itulah yang mengangkat barang ketika mereka berpindah ke rumah pertama. | Suami mengangkat kotak ke rumah pertama |
| 0:25.1 | Tangan itu juga yang bergilir mendukung anak ketika demam. | Bayi demam didukung bergilir |
| 0:28.9 | Kini, kedua-duanya berpaut pada satu sama lain sewaktu menuruni anak tangga. | Berpaut menuruni anak tangga |
| 0:34.8 | Kalau kita berhajat untuk menua bersama dengan penuh kasih, | Musim bertukar, rambut memutih |
| 0:38.5 | mulakan hari ini. | Kalendar "HARI INI" |
| 0:40.0 | Perlahankan langkah apabila pasangan kita tertinggal di belakang. | Suami berhenti dan menunggu isteri |
| 0:44.0 | Hulurkan tangan sementara kita masih berpeluang menggenggam tangannya. | Dua tangan dihulur, bergenggam, kemudian berkedut |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, watak berusia di `lelaki()` dan `isteri()`, tangan di `genggam()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
