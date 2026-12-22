# Arah Pulang (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 25.4s, ikut rentak lagu tentang hilang arah, melepaskan beban dan mencari jalan. Warna bergerak dari malam ke fajar. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `arah-pulang-final.mp4`
- Rentak: 150 BPM (0.4s setiap beat), 8 babak × 8 beat (3.2s setiap babak, hentakan pertama 0.93s)
- Hentakan dalam setiap babak: kick pada beat 0, 3.5, 5 dan snare pada beat 2, 6. Semua gerakan utama jatuh pada hentakan ini.
- Teks skrin ditulis baharu ikut tema lagu, bukan lirik.

| Mula | Tajuk | Subtajuk | Imej | Gerakan ikut beat |
|---|---|---|---|---|
| 0:00.0 | SESAT | Semua arah nampak sama. | Lelaki di simpang jalan | Papan tanda berpusing setiap hentakan |
| 0:04.1 | ARUS | Dayung ada, tujuan tiada. | Bot kertas hanyut | Ombak menolak bot, huruf ikut beralun |
| 0:07.3 | DALAM | Di permukaan, nampak tenang. | Bot di atas, sauh di bawah | Sauh turun setiap kick, huruf tenggelam |
| 0:10.5 | BISING | Kepala penuh, mulut diam. | Siluet kepala berserabut | Serabut bertambah, huruf bergetar |
| 0:13.7 | LEPAS | Pintunya dah terbuka. | Sangkar burung | Pintu buka pada snare, burung keluar satu demi satu |
| 0:16.9 | RINGAN | Letakkan yang bukan milik kita. | Lelaki menjunjung batu | Satu batu terapung pergi setiap hentakan |
| 0:20.1 | LANGKAH | Cukup nampak satu langkah. | Lelaki bawa lentera | Satu langkah menyalakan satu lampu |
| 0:23.3 | FAJAR | Sampai juga. | Bot kertas dan matahari terbit | Matahari naik, sinar ikut kick |

## Ubah

Dalam `generate.py`: teks dan warna di `S`, imej di `art()`, gerakan huruf di `words()`, peralihan di `TR`, hentakan di `HITS`.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font TeX Gyre Adventor dan Poppins
python3 generate.py sheet 6        # satu still setiap babak pada beat ke-6 -> st/
./build.sh lagu.mp3                # render penuh -> out/final.mp4
```

Fail lagu asal tidak disimpan berasingan dalam repo.
