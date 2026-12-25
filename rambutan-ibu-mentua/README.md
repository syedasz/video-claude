# Rambutan Ibu Mentua (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 48s. Teks dan imej ikut masa sebutan voiceover tentang suami yang mengambil berat tentang ibu bapa mentua. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `rambutan-ibu-mentua-final.mp4`
- Suara: `audio/voiceover.mp3` (ElevenLabs). 0.6s senyap di awal dipotong, aras dinaikkan kepada kira-kira -16 LUFS, tanpa muzik latar.
- Motif: **rambutan**. Bagi suami cuma sebungkus buah, bagi isteri tanda kasih; muncul semula pada babak penutup.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Setiap kali hendak pulang ke kampung isterinya, | Kereta menuju rumah kampung |
| 0:02.8 | seorang suami akan singgah di gerai buah. | Gerai buah, suami singgah |
| 0:05.6 | Dia sudah hafal buah kegemaran ibu mentuanya. | Buih fikiran: rambutan ditanda, ibu mentua muncul |
| 0:08.6 | Kalau musim rambutan, | Pokok rambutan sarat, buah gugur |
| 0:10.1 | dialah yang paling awal | Subuh, jam loceng, pingat nombor 1 |
| 0:11.4 | mencari rambutan lekang | Rambutan terbelah, isi tertanggal dari biji |
| 0:12.6 | untuk dibawa pulang. | Berjalan ke rumah kampung dengan bungkusan |
| 0:13.9 | Bagi suami, mungkin itu cuma sebungkus buah. | Beg plastik berisi rambutan, tanda 1 kg |
| 0:17.2 | Bagi isteri, ada rasa bahagia yang sukar digambarkan | Wajah isteri bertukar menjadi senyuman, hati dan rambutan |
| 0:21.1 | apabila melihat orang yang dicintainya | Dari tingkap, isteri melihat suami menyalami ibunya |
| 0:23.5 | begitu mengambil berat | Suami menghulur rambutan yang sudah dibuka |
| 0:24.9 | tentang ibu yang membesarkannya. | Ibu mendukung bayi, memimpin anak, memeluk anak dewasa |
| 0:26.9 | Kita juga boleh bermula dengan bertanya khabar. | Telefon: "Mak sihat?" "Alhamdulillah, sihat!" |
| 0:29.8 | Ingat tarikh temu janji | Kalendar ditanda, loceng peringatan |
| 0:31.1 | ayah mentua di klinik. | Memimpin ayah mentua ke klinik |
| 0:32.8 | Luangkan masa mendengar cerita ibu | Duduk di sofa mendengar cerita ibu |
| 0:35.0 | walaupun kita pernah mendengarnya dahulu. | Cerita yang sama 1x, 2x, 3x, masih didengar |
| 0:37.7 | Antara hadiah terindah dalam perkahwinan | Kotak hadiah terbuka, hati dan cincin |
| 0:40.3 | ialah apabila ibu bapa kita | Ibu dan ayah berpegangan tangan |
| 0:42.4 | terasa seolah-olah mendapat seorang lagi anak | Bingkai keluarga, ruang kosong diisi menantu |
| 0:45.1 | yang menyayangi mereka. | Sekeluarga di bawah pokok rambutan |

## Ubah

Dalam `generate.py`: teks di `S` (`*` = perkataan ditekankan), masa setiap perkataan di `TW` (ikut susunan perkataan dalam `S`), warna di `PAL`, imej di `art()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render penuh -> out/final.mp4
```
