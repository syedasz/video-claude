# Suara Ayah (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 49.5s. Teks dan imej ikut masa sebutan voiceover ElevenLabs tentang kelembutan suara suami di rumah dan apa yang anak-anak belajar daripadanya. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `suara-ayah-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan 1.5s senyap ditambah di hujung.
- Motif: **gelombang suara emas**. Bentuknya ikut kekuatan voiceover sebenar (`envelope.json`). Ia keluar dari mulut ayah, dan pada babak akhir dibawa anak-anak ke rumah masing-masing.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Pernah perhatikan bagaimana wajah seorang isteri berubah | Potret isteri: penat, kemudian senyum bila gelombang sampai |
| 0:03.8 | apabila mendengar suaminya memberi salam dengan suara yang ceria? | Pintu dibuka, "Assalamualaikum", anak berlari |
| 0:07.7 | Kadang-kadang, daripada nada suara di muka pintu pun, | Pintu rumah waktu malam, gelombang memenuhi rumah |
| 0:11.3 | sudah terasa betapa indahnya petang itu nanti. | Matahari petang, tikar, wau |
| 0:15.2 | Seorang suami yang baik juga ada hari yang berat. | Batu KERJA, BIL, PENAT jatuh ke bahu, hujan |
| 0:18.5 | Sebelum melangkah masuk, dia mengambil sedikit masa untuk menenangkan hati. | Batu diletak di luar pintu, hati kusut terurai |
| 0:23.2 | Apabila isterinya bercerita, dia duduk dan mendengar. | Telefon diletak, suami duduk di sofa |
| 0:27.1 | Kalau ada perkara yang perlu ditegur, | Susu tumpah, tanda "!" jadi "..." |
| 0:29.2 | dia memilih waktu yang sesuai dan menjaga air muka isterinya. | Jam siang ke malam, mata yang memandang tertutup |
| 0:33.4 | Anak-anak yang melihat semua itu | Dua anak memandang dari pintu |
| 0:35.4 | sedang belajar cara melayan orang yang mereka sayang. | Anak beri bunga, bayangnya ialah ayah dan ibu |
| 0:38.7 | Barangkali bertahun-tahun nanti, | Kalendar, pokok dan anak membesar |
| 0:41.1 | apabila mereka membina keluarga sendiri, | Rumah dibina bata demi bata |
| 0:43.7 | Kelembutan suara ayah | Potret ayah dan gelombang emas |
| 0:45.0 | itulah yang akan mereka bawa pulang ke rumah masing-masing. | Tiga rumah menyala, anak pula memberi salam |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, gelombang di `suara()`. `draw.py` ialah alat lukisan.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render penuh -> out/final.mp4
```
