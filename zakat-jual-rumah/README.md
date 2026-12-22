# Jual Rumah, Kena Zakat? (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 55.4s. Audio ialah klip ceramah, jadi teks dan imej ikut masa sebutan setiap perkataan, bukan BPM. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `zakat-jual-rumah-final.mp4`
- Kod warna: hijau = tak kena zakat, jingga = kena zakat, ungu = soalan, biru gelap = terpaksa jual

| Mula | Teks | Imej | Gerakan |
|---|---|---|---|
| 0:00.0 | JUAL RUMAH, KENA ZAKAT? | Rumah dan papan DIJUAL | Tanda soal muncul pada "kena" |
| 0:02.3 | TAK KENA. / MANA ADA ZAKAT JUAL RUMAH. | Rumah dalam perisai | Syiling melantun keluar |
| 0:06.1 | YANG KENA: PENIAGA RUMAH | Peniaga menjunjung dulang rumah | Satu rumah setiap kata kunci |
| 0:09.0 | DIA BERNIAGA / JUAL BELI RUMAH / DIKENAKAN ZAKAT | Kedai rumah | TUTUP jadi BUKA, rak terisi, syiling jatuh |
| 0:15.7 | SETAHUN / JUAL, BELI, JUAL, BELI | Kitaran 12 bulan | Rumah dan duit bertukar pada setiap "jual" dan "beli" |
| 0:22.4 | KENA ZAKAT. / ZAKAT APA? / ZAKAT PERNIAGAAN | Timbunan syiling | Sebahagian kecil terangkat keluar |
| 0:25.0 | KITA BUKAN BERNIAGA. / KITA ADA RUMAH. | Bapa dan anak di rumah | Lampu menyala pada "rumah" |
| 0:29.6 | TERPAKSA JUAL RUMAH / TAK ADA DUIT. | Dompet kosong | Rama-rama keluar, syiling terakhir jatuh |
| 0:35.0 | JUAL RUMAH SENDIRI, / PINDAH BALIK JOHOR. | Lori pindah | Papan tanda naik pada "balik" |
| 0:39.1 | TIDAK KENA ZAKAT. / ITU BUKAN PENIAGA RUMAH. | Kunci bertukar tangan | Tanda ✕ pada syiling dan kedai |
| 0:43.6 | TAPI KALAU... SETAHUN / JADI PENDAPATAN / SUMBER CARI MAKAN | Rumah bertimbun, mangkuk nasi | Rumah bertambah, syiling masuk mangkuk |
| 0:52.4 | RUMAH SENDIRI: TAK KENA / BERNIAGA RUMAH: KENA ZAKAT | Skrin belah dua | Rumusan |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S`, warna di `PAL`, imej di `art()`, babak akhir di `final()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font Archivo Black dan Poppins
python3 generate.py sheet          # still setiap babak -> st/ (atau: sheet 12.8 24.3)
./build.sh audio.mp3               # render penuh -> out/final.mp4
```

Fail audio asal tidak disimpan berasingan dalam repo.
