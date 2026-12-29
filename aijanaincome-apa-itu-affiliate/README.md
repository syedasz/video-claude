# AI Jana Income: Apa Itu Affiliate? (33.5s)

Video 2 siri motion @aijanaincome: 1080x1920, 30fps, 1005 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Guna semula logo, maskot robot dan peralihan anak panah daripada `aijanaincome-3-langkah`.

| Masa | Babak |
|---|---|
| 00:00-00:03.8 | Hook: gerai kosong tanpa produk, robot muncul dengan link |
| 00:03.8-00:07.9 | Apa itu affiliate? Tanda soal bertukar jadi logo |
| 00:07.9-00:13.0 | Analogi: syorkan kedai makan pada kawan, bezanya boleh dapat komisen |
| 00:13.0-00:18.4 | Tiga pihak: penjual, anda, pembeli |
| 00:18.4-00:21.7 | Tak perlu simpan stok atau bungkus barang |
| 00:21.7-00:27.8 | Tak ada jualan, tak ada komisen. Syorkan barang yang anda percaya |
| 00:27.8-00:33.5 | CTA: follow @aijanaincome |

Produk, kedai dan syiling ialah ilustrasi. Tiada kadar komisen atau jumlah pendapatan disebut, kerana kadar ditetapkan oleh penjual dan berbeza mengikut platform.

## Skrip VO

> Tak ada produk sendiri? Tak apa. Cuba affiliate.
> Apa itu affiliate? Ini AI Jana Income.
> Macam syorkan kedai makan pada kawan. Bezanya, anda boleh dapat komisen.
> Penjual ada produk. Anda kongsi link. Pembeli beli melalui link itu.
> Tak perlu simpan stok. Tak perlu bungkus barang.
> Tapi ingat. Tak ada jualan, tak ada komisen. Jadi, syorkan barang yang anda percaya.
> Nak belajar lagi? Follow, AI Jana Income!

## Pembantu baharu dalam video.js

`box` kotak, `awn` kanopi kedai, `bowl` dan `steam` mangkuk mi, `heart`, `cart` troli, `strike` pangkah, `lab` label.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k aijanaincome-apa-itu-affiliate-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri AI Jana Income (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1McjCEjiA-OlKsfZjXlVNm2ChUgcO3I_uaQvQVHbopk8/edit
