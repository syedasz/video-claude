# TFlorist: Tips Gubah Bunga (54s)

Video motion HyperFrames 1080x1920, 30fps, dibina daripada 5 slide infografik TFlorist.

- Video siap: `tflorist-tips-gubah-final.mp4`
- Slide asal: `assets/slides/`

## Teks, suara dan image motion

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | Tips GUBAH BUNGA, 4 langkah mudah | Jambangan dalam bingkai lengkung, zum keluar perlahan |
| 00:05–00:15 | Langkah Pertama: Persediaan | Kilauan pada gunting, garis serong 45°, air naik hingga paras daun |
| 00:15–00:27 | Langkah Kedua: Bekas & Susunan | Pasu rendah/tinggi bergilir, gubahan mekar 1, 2, 3 |
| 00:27–00:38 | Langkah Ketiga: Reka Bentuk | Kad 3, 5, 7 melonjak ikut sebutan, label ketinggian, banding warna |
| 00:38–00:46 | Langkah Akhir: Penjagaan | Ikon tukar air berpusing, matahari berputar, gas etilena dari buah |
| 00:46–00:54 | Senang, kan? Simpan, Follow TFLORIST | Logo berpusing masuk, butang berdenyut |

Sepanjang video: bunga sudut beralun, kelopak gugur, kapsyen muncul perkataan demi perkataan.

## Skrip VO

> Nak gubah bunga cantik macam florist? Ikut empat langkah mudah ni!
> Langkah pertama, persediaan. Guna gunting atau pisau yang tajam. Potong batang serong empat puluh lima darjah... dan buang daun yang akan terendam dalam air.
> Langkah kedua, bekas dan susunan. Pasu rendah untuk gubahan lebar, pasu tinggi untuk gaya tegak. Mula dengan daun besar, tambah bunga fokus, dan akhiri dengan bunga pengisi.
> Langkah ketiga, reka bentuk. Guna nombor ganjil. Tiga, lima, atau tujuh tangkai. Pelbagaikan ketinggian, dan pilih satu warna dominan.
> Langkah akhir, penjagaan. Tukar air setiap dua hari... dan jauhkan daripada cahaya matahari dan buah-buahan.
> Senang, kan? Simpan video ni, dan jemput follow T Florist untuk lebih banyak tip gubahan bunga!

Suara: Aisyah, Warm, Relaxed Lifestyle Creator (ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Muzik dan SFX disintesis oleh `tools/build_audio.py`.

## Bina semula

```bash
python3 tools/build_images.py     # potong gambar daripada slide
python3 tools/generate.py         # masa, teks, motion -> index.html
python3 tools/build_audio.py      # VO + muzik + SFX
python3 tools/stills.py out/sheet.jpg 0 5 10 20   # semak frame
npx hyperframes render --output out/raw.mp4
ffmpeg -i out/raw.mp4 -c:v copy -af volume=-3.5dB -c:a aac -b:a 192k -movflags +faststart out/final.mp4
```
