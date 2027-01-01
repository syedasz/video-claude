# KaitOpah: Dari Simbol Jadi Beg (36s)

Video 3 siri motion @kaitopah: 1080x1920, 30fps, 1080 frame. Kertas carta simbol crochet bertukar jadi jahitan benang, corak shell dan akhirnya beg hobo. Gaya gelap berkilau dengan label, bingkai dan tulisan neon.

| Masa | Babak |
|---|---|
| 00:00-00:03.4 | Hook: kertas penuh simbol boleh jadi beg? |
| 00:03.4-00:06.0 | Inilah bahasa KaitOpah |
| 00:06.0-00:12.4 | Bulat = chain, pangkah = single crochet, T berpalang = double crochet |
| 00:12.4-00:17.9 | Lima double crochet dalam satu tempat jadi shell |
| 00:17.9-00:24.4 | Tapak, pusing dan naik, tali, siap |
| 00:24.4-00:30.5 | Setiap simbol satu kaitan, penuh kasih sayang |
| 00:30.5-00:36.0 | CTA: nak Opah kait apa lepas ni? Komen dan follow |

Nama jahitan ikut istilah US. Carta ialah ilustrasi simbol kait standard, bukan corak lengkap untuk diikut. Beg ialah ilustrasi, bukan foto produk. Tiada harga, saiz atau tempoh siap didakwa.

Gaya (latar gelap, kertas simbol, tema beg hobo shell) diilhamkan oleh satu video TikTok @zelhamohdnoor. Tiada foto, carta, tulisan atau audio daripada video itu digunakan.

## Skrip VO

> Kertas penuh simbol ni... boleh jadi beg?
> Inilah bahasa Kait Opah!
> Bulat, chain. Pangkah, single crochet. T berpalang, double crochet.
> Lima double crochet dalam satu tempat... jadi kipas. Itulah shell!
> Mula dari tapak. Pusing, dan naik. Pasang tali... siap, beg hobo!
> Setiap simbol, satu kaitan. Setiap kaitan, penuh kasih sayang.
> Nak Opah kait apa lepas ni? Komen, dan follow Kait Opah!

## Fail

- `video.js`: `malam` latar gelap dengan bokeh, `cip` label, `neonL` dan `neonT` neon, `bingkai` bingkai rantai kait, `carta` kertas simbol, `sO` `sX` `sT` `sS` simbol, `tiang` jahitan double crochet, `begHobo(k, h, c, t)` beg (baris siap, tali, hati hiasan), `bungaApi`, `geser` peralihan. Babak `A`, `BB`, `CC`, `DD`, `E`, `F`, `G_`.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-simbol-jadi-beg-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
