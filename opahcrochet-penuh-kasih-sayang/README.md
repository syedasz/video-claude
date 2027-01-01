# Opahcrochet: Setiap Kaitan Penuh Kasih Sayang (32.5s)

Video 1 siri motion @opahcrochet: 1080x1920, 30fps, 975 frame. Watak dipotong daripada enam lencana Opahcrochet dan dihidupkan; benang, jarum, rantai kait, bunga, hati dan pasu dilukis dengan SVG. Tiada imej dijana.

| Masa | Babak |
|---|---|
| 00:00-00:06.3 | Hook: segulung benang, satu jarum kait, sepasang tangan yang sabar |
| 00:06.3-00:08.9 | Inilah Opahcrochet |
| 00:08.9-00:14.9 | Beruang peluk hati, arnab bawa bunga, si comel main benang |
| 00:14.9-00:20.0 | Jambangan tulip kait yang tak akan layu |
| 00:20.0-00:24.9 | Setiap kaitan penuh kasih sayang (foto hasil kait) |
| 00:24.9-00:32.5 | CTA: Handmade with love, follow @opahcrochet |

Tiada harga, tempoh siap, saiz atau testimoni didakwa.

## Skrip VO

> Segulung benang. Satu jarum kait. Dan sepasang tangan yang sabar.
> Inilah Opah Crochet!
> Ada beruang peluk hati, arnab bawa bunga, dan si comel yang suka main benang.
> Jambangan tulip pun boleh dikait... cantik, dan tak akan layu.
> Sebab bagi kami, setiap kaitan, penuh kasih sayang.
> Opah Crochet. Handmade with love. Jom follow, tengok apa Opah kait seterusnya!

## Fail

- `video.js`: `DUR`, `S` mula peralihan, `Q` masa sebutan, babak `A`, `BB`, `C1`, `C2`, `C3`, `DD`, `E`, `F`.
- `assets/kait.js`: `spr(nama, lebar)` watak (opah, beruang, tulip, hati, arnab, kucing), `kb(warna, t)` latar kait, `tali` benang terurai, `rantai` jahitan rantai, `bola`, `jarum`, `bunga`, `hati`, `lencana`, `jenama` tulisan logo huruf demi huruf, `baris` tajuk, `sapu` peralihan renda.
- `assets/jenama.js`: laluan vektor setiap huruf, disurih daripada logo asal.
- `assets/img/`: watak lutsinar, tekstur kait dan foto. `assets/asal/lencana.png`: gambar asal enam lencana.
- `tools/potong_watak.py`, `tools/tekstur.py`: cara watak dan tekstur dihasilkan.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k opahcrochet-penuh-kasih-sayang-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri Opahcrochet (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
