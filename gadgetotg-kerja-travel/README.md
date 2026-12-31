# GadgetOnTheGoMY: Gadget Kerja & Travel (35s)

Video 1 siri motion @GadgetOnTheGoMY: 1080x1920, 30fps, 1050 frame, dibina daripada poster "Gadget Wajib Ada untuk Kerja & Travel 2026". Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan gelang logo yang membesar. Maskot Gogo ialah powerbank dengan muka pada skrin.

| Masa | Babak |
|---|---|
| 00:00-00:03.5 | Hook: bateri nak habis, internet perlahan |
| 00:03.5-00:08.9 | Logo dibina ikut sebutan, kad Kerja dan Travel |
| 00:08.9-00:13.5 | 1: modem WiFi portable, buka laptop, terus kerja |
| 00:13.5-00:17.8 | 2: powerbank dan aksesori, cas telefon sambil bergerak |
| 00:17.8-00:23.3 | 3: gadget bajet dan produk viral, cari yang berbaloi |
| 00:23.3-00:28.5 | Sebelum beli, semak spesifikasi, harga dan keperluan |
| 00:28.5-00:35.0 | CTA: follow @GadgetOnTheGoMY, gadget di link bio |

Semua gadget ialah ilustrasi generik tanpa jenama. Tiada harga, rating atau hasil ujian didakwa.

## Skrip VO

> Bateri nak habis... internet pula perlahan?
> Kenalkan, Gadget On The Go MY! Gadget untuk kerja, dan travel.
> Satu, modem WiFi portable. Buka laptop, terus boleh kerja.
> Dua, powerbank dan aksesori. Cas telefon, sambil bergerak.
> Tiga, gadget bajet, dan produk viral. Kita cari, mana yang betul-betul berbaloi.
> Tapi sebelum beli, semak dulu spesifikasi, harga, dan keperluan anda.
> Jom follow Gadget On The Go MY! Gadget pilihan, ada di link bio.

## Fail

- `assets/helpers.js`: warna, masa, bentuk, watak `av`, telefon, kursor.
- `assets/gotg.js`: tajuk condong `IT`/`lines`, `logo(t, a, tx, bt, wv)` (gelang, huruf, kilat, gelombang), maskot `gogo(t, x, y, s, {look, dy, la, ra, run, hop, lvl, sad})`, gadget `gP` powerbank, `gE` earbud, `gC` pengecas, `gK` kabel, `gM(t, bar)` modem, `suit`, `plane`, `heart`, `wifi`, `bolt`.
- `video.js`: `S` mula peralihan, `Q` masa sebutan, `A`-`H` babak.

Logo dilukis semula daripada tangkapan skrin profil TikTok kerana fail asal tiada.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k gadgetotg-kerja-travel-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri GadgetOnTheGoMY (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1Z8kZqlS3jcXrTrPG9DENGH6DOlY06h4QHKHs741B4bw/edit
