# GadgetOnTheGoMY: Cara pilih powerbank (34s)

Video 3 siri motion @GadgetOnTheGoMY: 1080x1920, 30fps, 1020 frame. Semua gadget ialah ilustrasi generik SVG yang dilukis oleh `video.js`.

| Masa | Babak |
|---|---|
| 00:00-00:03.7 | Hook: lagi besar, lagi bagus? Belum tentu |
| 00:03.7-00:07.3 | Logo, tiga kad: Kapasiti, Watt, Port |
| 00:07.3-00:14.0 | 1: 10,000 mAh pada kotak, 60-70% sampai, cari rated capacity |
| 00:14.0-00:18.4 | 2: watt padan dengan telefon dan kabel |
| 00:18.4-00:23.2 | 3: port, bilangan peranti, saiz |
| 00:23.2-00:27.8 | Kembung atau terlalu panas: berhenti guna |
| 00:27.8-00:34.0 | CTA: follow, link bio |

## Sumber (disemak 31 Dis 2026)

- Output sebenar kira-kira 60-70% daripada kapasiti sel: [Anker](https://anker.com/ca/blogs/power-banks/20000mah-power-bank-how-many-charges), [UGREEN](https://us.ugreen.com/blogs/power-bank/how-many-charges-is-10-000mah)
- Cari "rated capacity" pada label: [Anker](https://www.anker.com/blogs/power-banks/why-10000mah-power-bank-not-actually-10000mah)
- 6,000 mAh dan 20W pada skrin ialah contoh, bukan spesifikasi produk tertentu.
- Status wajib SIRIM tidak disebut kerana sumber yang ditemui sudah lama.

## Skrip VO

> Powerbank lagi besar, lagi bagus? Belum tentu!
> Gadget On The Go MY kongsi, cara pilih powerbank.
> Satu, kapasiti. Sepuluh ribu pada kotak, tak semua masuk ke telefon. Cari kapasiti output.
> Dua, watt. Kena padan dengan telefon, dan kabel anda.
> Tiga, port dan saiz. Berapa peranti nak cas? Selesa dibawa tak?
> Satu lagi. Kalau kembung, atau terlalu panas, berhenti guna.
> Jom follow Gadget On The Go MY! Gadget pilihan, ada di link bio.

## Guna

Aset baharu dalam `assets/powerbank.js`: `brick(w, h, lv, warna)`, `swell(k, panas)`, `carton`, `watch`, `gauge(k)`, `USBC`, `USBA`.

```bash
python3 tools/render.py stills 0 5 10 20   # out/sheet.jpg (CHROME=/usr/bin/google-chrome)
python3 tools/render.py video              # out/video.mp4
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k gadgetotg-pilih-powerbank-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri GadgetOnTheGoMY (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1Z8kZqlS3jcXrTrPG9DENGH6DOlY06h4QHKHs741B4bw/edit
