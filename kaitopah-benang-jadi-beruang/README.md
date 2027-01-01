# KaitOpah: Dari Benang Jadi Beruang (36.5s)

Video 2 siri motion @kaitopah: 1080x1920, 30fps, 1095 frame. Beruang kait terurai jadi benang, kemudian dikait semula bahagian demi bahagian. Semua watak ialah ilustrasi; tiada imej dijana.

| Masa | Babak |
|---|---|
| 00:00-00:02.9 | Hook: beruang ini asalnya apa? Beruang terurai jadi bola benang |
| 00:02.9-00:06.3 | Cuma segulung benang, di tangan KaitOpah |
| 00:06.3-00:13.3 | Satu bulatan kecil dikait berpusar sampai jadi kepala |
| 00:13.3-00:19.4 | Badan, tangan, kaki, telinga |
| 00:19.4-00:25.5 | Isi kapas, cantum, pasang mata, senyum |
| 00:25.5-00:30.5 | Satu beruang, banyak kaitan, penuh kasih sayang |
| 00:30.5-00:36.5 | CTA: nak bagi nama apa? Komen dan follow @kaitopah |

Langkah ialah gambaran umum proses amigurumi. Tiada harga, tempoh siap, saiz atau jenis benang didakwa.

## Skrip VO

> Beruang ini... asalnya apa?
> Cuma segulung benang, di tangan Kait Opah!
> Mula dengan satu bulatan kecil. Kait lagi, dan lagi... sampai jadi kepala.
> Badan. Tangan. Kaki. Telinga. Semua dikait satu demi satu.
> Isi kapas, bagi gebu. Cantumkan semua, pasang mata... eh, dia senyum!
> Satu beruang. Banyak kaitan. Penuh kasih sayang.
> Kalau dia milik anda, nak bagi nama apa? Komen, dan follow Kait Opah!

## Fail

- `video.js`: `DUR`, `S`, `Q`, babak `A`, `BB`, `CDE`, `F`, `G_`; `bhg(nama, x, y, skala, putar)` satu bahagian beruang, `beruangKosong` beruang tanpa hati dan tangan, `kapas`.
- `assets/bahagian.js` dan `assets/img/b-*.webp`: kepala (tanpa muka), telinga, badan, tangan, kaki, hati, mata dan mulut, dihasilkan oleh `tools/potong_beruang.py`. Bahagian yang terlindung diisi dengan tekstur kait yang sama.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow opencv-python-headless   # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-benang-jadi-beruang-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
