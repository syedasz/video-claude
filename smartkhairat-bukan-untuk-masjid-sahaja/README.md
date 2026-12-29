# Khairat Bukan Untuk Masjid Sahaja (35.5s)

Video 5 siri SmartKhairat: 1080x1920, 30fps, 1065 frame. Satu jalan bandar yang bergerak dari masjid ke enam jenis organisasi lain. Semua grafik ialah SVG yang dilukis oleh `video.js`. Senarai organisasi daripada poster "Apa itu Khairat?".

| Masa | Babak |
|---|---|
| 00:00-00:03 | Hook: khairat untuk masjid sahaja? |
| 00:03-00:06.5 | Banyak organisasi boleh guna, kamera menyapu seluruh jalan |
| 00:06.5-00:16 | Persatuan, NGO, syarikat, keluarga besar, alumni, kelab |
| 00:16-00:24 | Ahli, kutipan dan kebajikan diurus dalam SmartKhairat |
| 00:24-00:28.5 | Kumpulan kecil: percuma sehingga 100 individu |
| 00:28.5-00:35.5 | CTA: kumpulan anda yang mana satu? www.smartkhairat.org |

## Skrip VO

> Ingat khairat ni untuk masjid sahaja?
> Sebenarnya, banyak organisasi boleh guna.
> Persatuan. NGO. Syarikat. Keluarga besar. Alumni. Dan kelab.
> Ada ahli, ada kutipan, ada kebajikan. Urus semuanya dalam SmartKhairat, dengan lebih mudah dan sistematik.
> Kumpulan kecil? Percuma, sehingga seratus individu.
> Kumpulan anda yang mana satu? Layari smartkhairat dot org.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chromium dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 2            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k bukan-untuk-masjid-sahaja-final.mp4
```

Boleh diguna semula: `jalan()` dan `kamera()`, bangunan `bPersatuan`, `bNgo`, `bSyarikat`, `bKeluarga`, `bAlumni`, `bKelab`, `kereta()`, orang ramai `RAMAI`.

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Latar: `bg_nasyid.mp3`. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.
