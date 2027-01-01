# KaitOpah: Baju Mini Botol Pewangi (35.8s)

Video 4 siri motion @kaitopah: 1080x1920, 30fps, 1074 frame. Satu gelang benang dikait jadi bulat, dilipat jadi baju, ditambah badan dan renda, kemudian dipakaikan pada botol pewangi kereta. Semua baju, botol dan kereta dilukis dengan SVG.

| Masa | Babak |
|---|---|
| 00:00-00:03.5 | Hook: baju sekecil ni, siapa yang pakai? |
| 00:03.5-00:05.7 | Jom tengok KaitOpah siapkan |
| 00:05.7-00:12.6 | Satu gelang, pusing lagi, jadi bulat macam donat |
| 00:12.6-00:18.8 | Tandakan depan, belakang dan dua lengan, lipat jadi baju |
| 00:18.8-00:21.7 | Sambung badan, tambah renda kembang |
| 00:21.7-00:25.3 | Yang pakai: botol pewangi kereta |
| 00:25.3-00:30.3 | Kecil saja bajunya, tapi penuh kasih sayang |
| 00:30.3-00:35.8 | CTA: nak warna apa untuk kereta anda? |

Langkah ialah gambaran umum, bukan corak dengan kiraan jahitan. Warna ialah contoh. Tiada harga, saiz atau tempoh siap didakwa.

Tema dan gaya (kertas nota atas latar gelap, baju mini untuk botol pewangi) diilhamkan oleh satu video TikTok @zelhamohdnoor. Tiada foto, nota tulisan tangan, kiraan jahitan atau audio daripada video itu digunakan.

## Skrip VO

> Baju sekecil ni... siapa yang pakai?
> Jom tengok Kait Opah siapkan!
> Mula dengan satu gelang. Pusing lagi, dan lagi... jadi bulat, macam donat.
> Tandakan depan, belakang, dan dua lengan. Lipat... eh, dah jadi baju!
> Sambung badan, tambah renda kembang.
> Dan yang pakai... botol pewangi kereta!
> Kecil saja bajunya. Tapi kaitannya, penuh kasih sayang.
> Nak warna apa untuk kereta anda? Komen, dan follow Kait Opah!

## Fail

- `video.js`: `bajuMini({gelang, lipat, badan, renda, reben}, warna)` baju berperingkat, `baju(warna)` baju siap (`pk`, `mn`, `ll`), `botol` dan `talib` botol pewangi, `kereta(t)` dalam kereta, `peniti` penanda jahitan, `nota` tulisan langkah, `gelembung`, `kupu`, `ramai`, `kelopak` kesan. Babak `A`, `BB`, `CDE`, `FG`, `H_`.
- Gaya gelap (`malam`, `cip`, `neonL`, `neonT`, `bingkai`, `geser`) sama seperti video 3 (`kaitopah-simbol-jadi-beg/`).
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-baju-mini-pewangi-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
