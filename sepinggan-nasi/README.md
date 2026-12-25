# EP03: Sepinggan Nasi, Dua Tangan yang Memberi (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 53.5s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP01](../suara-ayah/) dan [EP02](../kebaikan-isteri/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (versi V2). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `sepinggan-nasi-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan 2s senyap ditambah di hujung.
- Motif: **dua tangan yang memberi**. Lengan hijau ialah suami, lengan ungu ialah isteri.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Di sebuah meja makan, | Keluarga di meja makan |
| 0:01.8 | seekor ikan goreng sudah pun terbahagi dua. | Ikan dari atas, terbelah dua |
| 0:04.9 | Bahagian yang kurang tulang diletakkan di pinggan isteri. | Tulang kelihatan, bahagian elok ke pinggan isteri |
| 0:08.2 | Di sebelahnya, si isteri pula sedang mengasingkan sambal kegemaran suami | Sambal disudu ke mangkuk kecil |
| 0:12.6 | sebelum anak-anak menghabiskannya. | Mangkuk besar kosong, mangkuk kecil di bawah tudung saji |
| 0:16.0 | Begitulah indahnya apabila kedua-duanya terbiasa memikirkan keselesaan pasangan. | Dua tangan bertukar pemberian |
| 0:21.8 | Selesai makan, seorang membasuh pinggan, seorang lagi mengelap meja. | Dapur, suami di sinki, isteri di meja |
| 0:26.5 | Kerja cepat selesai dan masih ada masa | Jam dengan sektor masa emas |
| 0:28.8 | untuk duduk bersama menikmati secawan teh. | Teh waktu petang, anak-anak datang |
| 0:32.8 | Cuba perhatikan satu perkara kecil yang selalu dilakukan pasangan kita setiap hari. | Kanta pembesar pada empat tugas, tujuh hari ditanda |
| 0:38.0 | Malam ini, ambil alih tugas itu sebelum dia sempat bangun. | Suami angkat pinggan, "Biar abang buat" |
| 0:41.9 | Mungkin dengan membasuh beberapa biji pinggan sahaja, | Dekat: tangan membasuh, kiraan 1, 2, 3 |
| 0:45.1 | kita sudah menghadiahkan kepadanya sesuatu yang sangat dia perlukan hari ini. | Kotak hadiah berisi masa |
| 0:49.6 | Sedikit masa untuk berehat. | Isteri tidur di sofa, suami di dapur |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
