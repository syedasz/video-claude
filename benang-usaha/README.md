# EP07: Bila Isteri Percaya pada Usaha Suami (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 51.0s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP06](../rambutan-ibu-mentua/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (suara Ijam). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `benang-usaha-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan senyap pendek ditambah di hujung.
- Motif: **benang jahit emas**. Kepercayaan isteri ialah benang yang menyambung usaha suami sampai mesin itu berfungsi.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Ada seorang suami yang setiap hujung minggu belajar membaiki mesin jahit. | Suami belajar di meja kerja, Sabtu dan Ahad |
| 0:04.6 | Pada mulanya, sebuah mesin pun mengambil masa berhari-hari untuk dibaiki. | Mesin terbongkar, hari 1 hingga 5 |
| 0:09.5 | Isterinya menyediakan satu sudut kecil di rumah supaya segala peralatan mudah dicari. | Isteri siapkan "Sudut Abang", alatan tergantung |
| 0:15.2 | Pada hari pelanggan pertama datang mengambil mesin, | Pelanggan pertama di pintu |
| 0:18.0 | isterinya tersenyum panjang. | Potret isteri tersenyum |
| 0:20.2 | Dia tahu berapa kali suaminya membuka dan memasang semula bahagian yang sama | Mesin dibuka dan dipasang, kiraan di dinding |
| 0:25.0 | sehingga akhirnya berjaya. | Mesin menjahit hati emas |
| 0:27.0 | Begitulah besarnya makna apabila ada seseorang yang percaya pada usaha kita sejak kita masih belajar. | Tangan isteri mengangkat suami berlencana L |
| 0:33.9 | Kadang-kadang kita boleh membantu dengan menjaga anak seketika, | Isteri mendukung bayi, suami di bengkel |
| 0:37.5 | memberi pandangan yang jujur | Jahitan senget diluruskan |
| 0:39.2 | atau sekadar bertanya apa yang dipelajari hari ini. | Minum teh, "Belajar apa hari ni?" |
| 0:42.6 | Semoga rumah kita menjadi tempat pasangan berasa berani untuk mencuba lagi, | Suami jatuh ke tilam, kemudian naik semula ke bintang |
| 0:47.1 | walaupun semalam belum berjaya. | Malam gagal bertukar pagi, mesin berfungsi |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, mesin di `mesin()` dan jahitan di `jahitan()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
