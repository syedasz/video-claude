# Yang Besar Itu Nafsu (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 71s. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `yang-besar-itu-nafsu-final.mp4`
- Rentak: ~137 BPM, 20 babak × 8 beat (3.506s setiap babak, mula 0.07s)
- Babak: Nafsu, Dunia, Waktu, Ikhlas, Akhirat, Syukur, Amanah, Gugur, Lidah, Senyum, Ghibah, Hati, Menilai, Jiwa, Menuding, Cermin, Hakim, Cahaya, Suci, Tulus

## Ubah

Dalam `generate.py`: teks di `S`, warna di `BG`, imej di `art()`, gerakan huruf di `words()`.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font Anton dan Crimson Text
python3 generate.py sheet 6        # satu still setiap babak pada beat ke-6 -> st/
./build.sh lagu.mp3                # render penuh -> out/final.mp4
```

Fail lagu asal tidak disimpan berasingan dalam repo.
