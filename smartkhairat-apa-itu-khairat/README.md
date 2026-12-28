# Apa Itu Khairat? (42s)

Video 3 siri SmartKhairat: 1080x1920, 30fps, 1260 frame. Penerangan makna khairat daripada poster dalam `assets/poster.jpg`. Semua grafik ialah SVG yang dilukis oleh `video.js`.

| Masa | Babak |
|---|---|
| 00:00-00:03 | Hook: khairat untuk kematian sahaja ke? |
| 00:03-00:11.4 | Makna: kebajikan, kebaikan, sumbangan |
| 00:11.4-00:18 | Di Malaysia: khairat kematian, tabung bersama |
| 00:18-00:29 | Makna lebih luas, 6 kad bantuan |
| 00:29-00:34 | Nilai: tolong-menolong, kasih sayang, kebersamaan |
| 00:34-00:42 | CTA: www.smartkhairat.org |

## Skrip VO

> Khairat, untuk kematian sahaja ke?
> Khairat berasal daripada bahasa Arab. Maksudnya kebajikan, kebaikan, atau sumbangan untuk manfaat orang lain.
> Di Malaysia, kita biasa dengar khairat kematian. Tabung bersama, untuk membantu keluarga ahli.
> Tapi, maknanya lebih luas. Bantuan perubatan. Bantuan pendidikan. Kebajikan keluarga. Dana kecemasan. Dan tabung komuniti.
> Khairat ialah nilai tolong-menolong, kasih sayang, dan kebersamaan.
> Urus khairat dengan lebih mudah dan sistematik. Layari smartkhairat dot org.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 2            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k apa-itu-khairat-final.mp4
```

Boleh diguna semula: `orang()` (atuk, ayah, ibu, budak, adik), `bendera()`, `tabung()`, `KAD` (6 kad ikon).

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Latar: `bg_nasyid.mp3`. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree, Nothing You Could Do, Amiri.
