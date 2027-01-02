# KaitOpah: Berapa Gulung Benang Milk Cotton (34.9s)

Video 7 siri motion @kaitopah: 1080x1920, 30fps, 1047 frame. Anggaran gulung benang milk cotton untuk topi, skarf dan baju sejuk, serta saiz jarum kait. Gulung benang, topi, skarf dan baju dilukis dengan SVG; gambar penjual dan jenama pengeluar tidak digunakan.

| Masa | Babak |
|---|---|
| 00:00-00:03.9 | Hook: sehelai baju, berapa gulung? |
| 00:03.9-00:07.8 | Jom kira dengan KaitOpah. Ini benang milk cotton |
| 00:07.8-00:11.0 | Topi: 2-3 gulung |
| 00:11.0-00:14.4 | Skarf: 4-5 gulung |
| 00:14.4-00:19.4 | Baju sejuk: 10-12 gulung |
| 00:19.4-00:23.0 | Jarum kait 2-3 mm |
| 00:23.0-00:30.3 | Anggaran saja: ikut saiz dan cara mengait. Selebihnya kasih sayang |
| 00:30.3-00:34.9 | CTA: nak kait apa dulu? |

Angka diambil daripada carta rujukan penjual benang yang diberi pengguna ("for reference only"). Carta itu tidak menyebut berat segulung, jadi kiraan berubah mengikut berat gulung, saiz dan cara mengait. Tiada harga, berat, kandungan gentian atau jenama didakwa.

## Skrip VO

> Nak kait sehelai baju... perlu berapa gulung benang?
> Jom kira dengan Kait Opah! Ini benang milk cotton.
> Topi? Dua hingga tiga gulung.
> Skarf? Empat hingga lima gulung.
> Baju sejuk? Wah... sepuluh hingga dua belas gulung!
> Jarum kait pula, dua hingga tiga milimeter.
> Ini anggaran saja, ya. Ikut saiz, dan cara anda mengait. Selebihnya... kasih sayang.
> Anda nak kait apa dulu? Komen di bawah, dan follow Kait Opah!

## Fail

- `assets/benang.js`: `gulung(warna, x, y, skala, putar)` gulung benang (12 warna dalam `WB`), `barang(nama, k)` topi, skarf atau baju dikait baris demi baris, `isi(laluan, kotak, ...)` isi sebarang bentuk dengan jahitan.
- `video.js`: babak `A`, `B7`, `C7`, `D7`, `E7`, `F7`, `G7`, `H7`; `kira(t, {...})` babak barang dan bilangan gulung.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-benang-milk-cotton-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
