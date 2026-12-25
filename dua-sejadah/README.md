# EP09: Sejadah di Sebelahmu (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 50.6s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP08](../bulatan-biru/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (suara Ijam). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `dua-sejadah-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan senyap pendek ditambah di hujung.
- Motif: **dua sejadah**. Hijau untuk suami, ungu untuk isteri. Bila satu kosong, pasangannya sedang memudahkan urusan.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Di sudut sebuah bilik, ada dua helai sejadah yang selalu dibentangkan bersebelahan. | Dua sejadah dibentang bersebelahan |
| 0:05.3 | Sejak dikurniakan cahaya mata, | Bayi dalam buaian, ayah dan ibu di sisi |
| 0:07.4 | ada waktunya sehelai sahaja yang sempat digunakan dahulu. | Satu sejadah digulung, suami mendukung bayi |
| 0:11.1 | Ketika bayi mereka meragam, suami mendukung si kecil | Bayi menangis, suami mendukung |
| 0:14.8 | supaya isterinya dapat menunaikan solat dengan tenang. | Suami di luar, isteri solat dan sujud |
| 0:17.9 | Kemudian mereka bergilir. | Suami isteri bertukar giliran |
| 0:20.1 | Ada malamnya pula, ketika suami tertidur keletihan sebelum Isyak, | Suami tertidur, hampir Isyak |
| 0:24.3 | isteri mengejutkannya perlahan-lahan dan menyediakan kain pelikat di hujung katil. | "Abang, Isyak...", kain pelikat di hujung katil |
| 0:29.1 | Begitulah pasangan boleh saling membantu untuk mendekatkan diri kepada Allah. | Berpimpin tangan menaiki tangga cahaya |
| 0:33.7 | walaupun rutin kehidupan berubah selepas mendapat anak. | Rutin berputar, dua sejadah kekal di tengah |
| 0:37.2 | Malam ini, cuba lihat apa yang boleh kita mudahkan untuk pasangan. | Suami melihat tiga tugas, memilih bayi |
| 0:41.6 | Mungkin dengan mendukung anak selama beberapa minit, | Suami mendukung bayi, jam beberapa minit |
| 0:44.5 | kita memberi ruang kepadanya untuk bersujud dan berdoa dengan lebih tenang. | Isteri sujud dan berdoa, suami dan bayi duduk di sebelah |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, sejadah di `sejadah()` dan `bentang()`, sujud di `sujud()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
