# EP08: Maaf yang Terlihat pada Perbuatan (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 48.7s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP07](../benang-usaha/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (suara Ijam). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `bulatan-biru-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan senyap pendek ditambah di hujung.
- Motif: **bulatan pen biru**. Janji ditanda dengan pen, kemudian ditepati setiap Rabu sampai tak perlu diingatkan.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Pada pintu peti sejuk sebuah keluarga, ada sekeping kalendar kecil. | Peti sejuk dengan kalendar kecil |
| 0:04.3 | Setiap hari Rabu dibulatkan dengan pen biru. | Empat hari Rabu dibulatkan pen biru |
| 0:07.4 | Itulah hari seorang ayah menjemput anaknya pulang dari kelas mengaji. | Ayah menjemput anak dari kelas mengaji |
| 0:11.7 | Pernah sekali dia terlupa | Ayah di meja kerja, anak menunggu dalam hujan |
| 0:13.4 | sehingga isterinya terpaksa bergegas keluar dari tempat kerja. | Isteri bergegas dari pejabat |
| 0:17.0 | Malam itu dia meminta maaf, | "Maaf, sayang", hati retak dijahit semula |
| 0:19.1 | menanda kalendar dan memasang peringatan di telefon. | Kalendar ditanda, peringatan RABU 5.20 |
| 0:22.6 | Sejak hari itu, setiap Rabu dia tiba sepuluh minit lebih awal. | Jam 5.30 ke 5.20, ayah sudah menunggu |
| 0:26.9 | Lama-kelamaan, isterinya sudah boleh menyelesaikan kerja pada petang Rabu dengan hati yang tenang. | Isteri bekerja tenang, ayah dan anak di luar tingkap |
| 0:32.8 | Begitulah caranya kepercayaan tumbuh semula. | Pasu retak dijahit, pokok hati tumbuh |
| 0:36.1 | Selepas memohon maaf, fikirkan satu perkara yang boleh kita ubah. | Lima pilihan, satu dibulatkan |
| 0:40.6 | Kemudian, tunaikanlah dengan setia, | Berjalan di atas bulatan RABU satu demi satu |
| 0:43.0 | termasuk pada hari pasangan kita sudah tidak mengingatkan kita lagi. | Telefon senyap, ayah tetap menjemput |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, bulatan di `bulat()` dan kalendar di `kalendar()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
