# KaitOpah: Tulip yang Tak Akan Layu (34.9s)

Video 8 siri motion @kaitopah: 1080x1920, 30fps, 1047 frame. Tulip segar layu dalam balang, kemudian tulip kait dibuat kelopak demi kelopak sampai jadi sejambak hadiah berbalut. Semua tulip dilukis dengan SVG, tiada imej dijana dan tiada foto produk.

| Masa | Babak |
|---|---|
| 00:00-00:04.8 | Hook: bunga yang tak akan layu? Tulip segar layu, esok dan lusa berlalu |
| 00:04.8-00:08.1 | Kalau yang ini? Ini bunga KaitOpah |
| 00:08.1-00:12.5 | Kelopak dikait satu demi satu, kemudian dicantum |
| 00:12.5-00:15.9 | Batang hijau dan dua helai daun |
| 00:15.9-00:20.3 | Satu tangkai, tiga tangkai, jadi sejambak |
| 00:20.3-00:24.2 | Bungkus, ikat reben, siap untuk hadiah |
| 00:24.2-00:30.0 | Tak perlu air, tak perlu matahari. Kasih sayangnya tetap mekar |
| 00:30.0-00:34.9 | CTA: anda suka tulip warna apa? |

Langkah ialah gambaran umum, bukan corak lengkap. Lima warna ialah contoh ilustrasi, bukan senarai stok. Tiada harga, saiz, tempoh siap atau cara tempahan didakwa.

## Skrip VO

> Bunga ni cantik... tapi esok lusa, layu.
> Kalau yang ini? Ini bunga Kait Opah!
> Kelopak dikait satu demi satu, kemudian dicantum.
> Tambah batang hijau, dan dua helai daun.
> Satu tangkai... tiga tangkai... eh, jadi sejambak!
> Bungkus, ikat reben. Siap untuk hadiah.
> Tak perlu air. Tak perlu matahari. Kasih sayangnya, tetap mekar.
> Anda suka tulip warna apa? Komen di bawah, dan follow Kait Opah!

## Fail

- `assets/tulip.js`: `kelopak(warna, k)` kelopak dikait, `tulip(warna, x, y, skala, putar)`, `asli(k, t)` tulip segar ke layu, `pasu(warna, skala)`, `jambak(t, {kn, kb_, kl, kr, rb, bo})` jambak berbalut, `bow`. Warna dalam `WT` dan `NW`.
- `video.js`: babak `A`, `B8`, `C8`, `D8`, `E8`, `F8`, `G8`, `H8`.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-tulip-hadiah-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
