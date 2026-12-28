# SmartKhairat: 4 Ciri (33s)

Video 2 siri SmartKhairat: 1080x1920, 30fps, 990 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Fakta daripada poster dalam `assets/poster.jpg`.

| Masa | Babak |
|---|---|
| 00:00-00:05 | Hook: nak urus khairat lebih mudah? 4 jubin terbuka |
| 00:05-00:09.4 | 1: Urus ahli, kad bersepah jadi tersusun |
| 00:09.4-00:13.3 | 2: Rekod sumbangan, tabung dan rekod |
| 00:13.3-00:18 | 3: QR & kad ahli |
| 00:18-00:22.2 | 4: Laporan asas |
| 00:22.2-00:27.8 | Kekal percuma sehingga 100 individu |
| 00:27.8-00:33 | CTA: www.smartkhairat.org |

Kad, tabung dan laporan ialah ilustrasi, bukan tangkap layar sistem sebenar. Kod QR membuka www.smartkhairat.org.

## Skrip VO

> Nak urus khairat lebih mudah? Ini empat ciri dalam SmartKhairat Free.
> Satu. Urus ahli, dengan lebih teratur.
> Dua. Rekod sumbangan, dengan mudah.
> Tiga. QR dan kad ahli. Dua-dua ada.
> Empat. Laporan asas, untuk organisasi anda.
> Dan ia kekal percuma, untuk organisasi kecil sehingga seratus individu.
> Jom, layari smartkhairat dot org.

## Guna

```bash
pip install playwright numpy pillow potracer qrcode   # perlu Chromium dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 2            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k smartkhairat-4-ciri-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Latar: `bg_nasyid.mp3`. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree, Nothing You Could Do.
