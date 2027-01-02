# KaitOpah: Kenapa Kait Tangan Ambil Masa (34.6s)

Video 5 siri motion @kaitopah: 1080x1920, 30fps, 1038 frame. Jam dengan jarum kait, satu kaitan pada satu masa, silap yang dibuka balik, bilik Opah dari pagi ke malam, dan kenapa tiada dua hasil kait yang sama. Gaya cerah bertekstur kait. Tiada imej dijana.

| Masa | Babak |
|---|---|
| 00:00-00:02.5 | Hook: kenapa kait tangan ambil masa? |
| 00:02.5-00:04.9 | Ini cerita KaitOpah |
| 00:04.9-00:08.5 | Satu kaitan pada satu masa |
| 00:08.5-00:12.7 | Tersilap satu, buka balik, kait semula |
| 00:12.7-00:18.6 | Pagi jadi petang, petang jadi malam, Opah masih mengait |
| 00:18.6-00:22.2 | Tiada dua yang betul-betul sama |
| 00:22.2-00:29.2 | Bukan sekadar benang: masa, sabar, kasih sayang |
| 00:29.2-00:34.6 | CTA: siapa yang anda nak hadiahkan? |

Babak pagi ke malam ialah gambaran, bukan tempoh siap sebenar. Tiada harga, saiz atau tempoh didakwa.

## Skrip VO

> Kenapa kait tangan ambil masa?
> Ini cerita Kait Opah.
> Ia dibuat satu kaitan, pada satu masa.
> Tersilap satu? Alamak... buka balik, kait semula.
> Pagi jadi petang. Petang jadi malam. Opah masih mengait.
> Sebab itu, tiada dua yang betul-betul sama.
> Yang anda pegang, bukan sekadar benang. Tapi masa, sabar, dan kasih sayang.
> Siapa yang anda nak hadiahkan? Tag dia, dan follow Kait Opah!

## Fail

- `video.js`: `jam(r, sudutJam, sudutMinit)` jam kait, `bilik(t, f, n, putar)` bilik Opah (f: 0 pagi, 1 petang, 2 malam; n: panjang selendang), `HTM` corak hati dan `jht` jahitan V, `pil` label. Babak `A`, `BB`, `CD`, `E`, `F`, `G_`, `H_`.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-kenapa-ambil-masa-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
