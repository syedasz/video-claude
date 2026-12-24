# Suami Yang Tidak Dihargai (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 61s. Teks dan imej ikut masa sebutan voiceover tentang suami yang tidak dihormati dan tidak dihargai. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `suami-tidak-dihargai-final.mp4`
- Motif: **pelita hati** = rasa dihargai. Apinya mengecil sepanjang video, retak pada "menyakitkan", dan padam pada "tidak lagi dihargai". Dalam 3 saat senyap di hujung audio, isteri menyalakannya semula.
- Kod warna: ungu = beban, merah jambu = hormat, kuning = rumah dan banding, merah = tuntutan dan sakit, biru = sudut pandang dan sisi manusia, hijau = keperluan dan keluarga, senja = setiap hari, malam = perasaan suami

| Mula | Teks | Imej | Gerakan |
|---|---|---|---|
| 0:00.0 | Lelaki yang paling malang... hormat dan menghargai. | Suami, pelita hati, isteri | Hujan, angin meniup api |
| 0:05.0 | Tidak tahu bagaimana untuk menghormati suaminya. | Buih kata berisi hati | Melantun, retak, jatuh |
| 0:07.4 | Apa sahaja yang dilakukan... tidak pernah cukup. | Balang bocor | Semua yang dimasukkan jatuh keluar, garis "CUKUP" tak tercapai |
| 0:11.6 | Merasakan dirinya benar / tidak mahu memahami. | Takhta, mahkota, tembok bata | Takhta naik, tembok menghalang hati |
| 0:15.3 | Melihat daripada sudut dirinya sendiri. | Cermin besar | Cermin membesar, suami pudar |
| 0:17.4 | Keperluan dan keinginan suaminya. | Makanan, rehat, kopi, hati | Muncul satu demi satu, lalu pudar |
| 0:20.1 | Tidak peduli dengan apa yang dirasakan. | Dinding: bilik hangat dan malam hujan | Hati retak |
| 0:23.5 | Banyak perkara yang dituntut / tak nak faham. | Senarai tuntutan, dompet kosong | Senarai memanjang, rama-rama keluar dari dompet |
| 0:27.4 | Kemampuan dan beban... tidak penting. | Memikul batu | Beban bertambah, kemudian suami mengecil |
| 0:30.8 | Membanding-bandingkan / lelaki lain lebih baik. | Neraca, telefon | Neraca senget, lelaki dalam skrin bermahkota |
| 0:37.3 | Paling menyakitkan / pengorbanan suaminya. | Pelita besar, kotak hadiah | Panah mengena, hadiah jatuh dan terbuka |
| 0:42.3 | Setiap hari... sesuatu yang biasa. | Bandar siang dan malam | Berjalan tanpa henti, semuanya jadi kelabu |
| 0:47.1 | Manusia / hati / perasaan / batas kesabaran. | Potret suami, meter sabar | Air mata, meter naik ke garis merah |
| 0:52.3 | Lelaki yang bersusah demi keluarganya. | Payung | Keluarga kering, dia basah |
| 0:55.2 | Merasa dirinya tidak lagi dihargai. | Suami dan pelita waktu malam | Api padam, isteri menyalakannya semula |

Nota: pada 0:53 sebutan audio kedengaran seperti "bersusahankan keluarganya". Teks ditulis "bersusah demi keluarganya" supaya maksudnya jelas.

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, tahap api di `LV`, imej di `art()`. Masa setiap perkataan dikira automatik dalam julat mula dan tamat kad. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet          # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio.mp3               # render penuh -> out/final.mp4
```

Fail audio asal tidak disimpan berasingan dalam repo.
