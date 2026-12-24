# EP02: Kebaikan Isteri (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 54.9s. Sambungan kepada [Suara Ayah](../suara-ayah/). Teks dan imej ikut masa sebutan voiceover ElevenLabs tentang kebaikan isteri yang hanya Allah tahu. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `kebaikan-isteri-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan 1.5s senyap ditambah di hujung.
- Motif: **bintang kebaikan**. Setiap kebaikan yang tak dilihat orang naik menjadi bintang, dan pada babak akhir semuanya membentuk hati di atas isteri.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Ada kebaikan seorang isteri yang hanya Allah tahu. | Malam, isteri menyelimutkan yang tidur, bintang pertama naik |
| 0:04.0 | Saat suaminya keluar mencari rezeki, | Suami berjalan ke arah matahari, isteri melambai |
| 0:06.5 | dia menjaga amanah yang mereka sepakati. | Rumah dalam sfera cahaya, kunci, anak, rahsia, makanan |
| 0:09.2 | Ketika berjauhan, dia memelihara kepercayaan. | Benang emas dan mangga hati, tanda "?" terpantul |
| 0:12.8 | Dalam doanya, dia memohon agar Allah menjaga suaminya | Isteri bertelekung menadah tangan |
| 0:16.5 | di mana sahaja dia berada. | Suami dalam lingkaran cahaya: bandar, bukit, hujan, pulang |
| 0:20.2 | Seorang isteri yang solehah taat kepada suaminya dalam perkara yang baik. | Berjalan bersama, papan tanda BAIK |
| 0:25.0 | Jika suami tersilap, dia juga berani menasihati dengan penuh kasih. | Papan tanda SILAP, isteri datang dengan lentera |
| 0:29.5 | Indahnya apabila suami sudi mendengar | Potret isteri bercakap, suami mendengar |
| 0:32.3 | lalu mengucapkan terima kasih kerana diingatkan. | Bunga, "Terima kasih", anak melompat |
| 0:36.7 | Buat para isteri, | Sampul surat dibuka |
| 0:38.2 | ada hari pengorbananmu mungkin terlepas daripada pandangan manusia. | Lima tugas serentak, orang lalu dengan telefon |
| 0:42.4 | Teruslah mengharap reda Allah. | Tangga dan cahaya |
| 0:44.5 | Semoga setiap amanah, nasihat dan doa | Tiga bintang besar naik satu demi satu |
| 0:50.7 | mendapat sebaik-baik balasan di sisi-Nya. | Bintang membentuk hati, taman berbunga |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, bintang di `bintang()` dan `naik()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render penuh -> out/final.mp4
```
