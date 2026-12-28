# SmartKhairat Free (38s)

Video motion promo daripada poster "SmartKhairat Free": 1080x1920, 30fps, 1140 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`; logo dijejak daripada `assets/poster.jpg`.

| Masa | Babak |
|---|---|
| 00:00-00:03 | Hook: masih urus khairat guna buku & kertas? |
| 00:03-00:10.3 | Logo, FREE SELAMANYA, kiraan sehingga 100 individu |
| 00:10.3-00:15 | Sesuai untuk surau, masjid, persatuan, komuniti kecil |
| 00:15-00:23 | Ciri dalam telefon: urus ahli, rekod sumbangan, QR & kad ahli, laporan asas |
| 00:23-00:30.5 | Sumbangan sokongan sukarela: kos server, keselamatan, penyelenggaraan |
| 00:30.5-00:38 | CTA: www.smartkhairat.org |

Skrin telefon ialah ilustrasi, bukan tangkap layar sistem sebenar. Kod QR membuka www.smartkhairat.org.

## Skrip VO

> Masih urus khairat guna buku dan kertas?
> Guna SmartKhairat Free. Kekal percuma selamanya, untuk organisasi kecil sehingga seratus individu.
> Sesuai untuk surau, masjid, persatuan, dan komuniti kecil.
> Urus ahli dengan lebih teratur. Rekod sumbangan dengan mudah. Ada QR dan kad ahli. Laporan asas pun ada.
> Sumbangan sokongan adalah sukarela, untuk membantu kos server, keselamatan, dan penyelenggaraan platform.
> Layari smartkhairat dot org. SmartKhairat. Urus khairat, lebih mudah.

## Guna

```bash
pip install playwright numpy pillow potracer qrcode   # perlu Chromium dan ffmpeg
# buka index.html dalam browser untuk pratonton (tanpa bunyi)
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # out/video.mp4
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k smartkhairat-free-final.mp4
```

Masa babak dan sebutan ada dalam `S` dan `Q` di bahagian atas `video.js`.

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Latar: `bg_nasyid.mp3` daripada templates/motion-scenes. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree, Nothing You Could Do.
