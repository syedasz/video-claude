# Rumah Mak (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 36s, ikut rentak lagu tentang mak, abang dan rumah keluarga. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `rumah-mak-final.mp4`
- Rentak: ~136 BPM (0.4412s setiap beat), 10 babak × 8 beat (3.53s setiap babak, hentakan pertama 1.0s)
- Teks skrin ditulis baharu ikut tema lagu, bukan lirik.

| Mula | Tajuk | Imej | Gerakan ikut beat |
|---|---|---|---|
| 0:00.0 | MAK | Mak di muka pintu | Pelita berayun, cahaya pintu menyala pada hentakan pertama |
| 0:04.5 | TANGAN | Mak membuai bayi | Buaian dan huruf berayun |
| 0:08.1 | PINDAH | Mak dan adik bawa beg | Satu langkah setiap beat, rumah makin jauh |
| 0:11.6 | SEWA | Flat waktu hujan | Tingkap padam satu demi satu, tinggal satu |
| 0:15.1 | ABANG | Telefon, Mak memanggil | 3 deringan, kemudian skrin gelap |
| 0:18.6 | RUMAH | Rumah kampung | Dibina sebahagian setiap beat, lampu menyala |
| 0:22.2 | KENANGAN | 6 gambar di dinding | Satu bingkai jatuh setiap beat |
| 0:25.7 | JEJAK | Tanda tinggi di tiang | Satu tanda setiap beat, anak membesar |
| 0:29.2 | WANG | Duit terbang, tinggal kunci | Not terbang satu demi satu |
| 0:32.8 | DOA | Mak bertelekung menadah tangan | Titis air mata setiap beat, gelap pada hentakan akhir |

## Ubah

Dalam `generate.py`: teks dan warna di `S`, imej di `art()`, gerakan huruf di `words()`, peralihan di `TR`.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font TeX Gyre Bonum dan Lora
python3 generate.py sheet 6        # satu still setiap babak pada beat ke-6 -> st/
./build.sh lagu.mp3                # render penuh -> out/final.mp4
```

Fail lagu asal tidak disimpan berasingan dalam repo.
