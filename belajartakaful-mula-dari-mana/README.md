# BelajarTakaful: Mula Dari Mana? (38s)

Video 1 siri BelajarTakaful (belajartakaful.com): 1080x1920, 30fps, 1140 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Logo dalam `assets/logo-paths.js` ialah strok yang dipadankan dengan `assets/logo.png`, jadi ia boleh dilukis garisan demi garisan. Babak bertukar dengan garisan logo yang bertemu di tengah, kemudian skrin terbuka ke atas dan bawah.

| Masa | Babak |
|---|---|
| 00:00-00:04.2 | Hook: calon di meja, buku bertimbun, fikiran berselirat |
| 00:04.2-00:09.4 | Logo ditulis, tempat bakal ejen takaful buat persediaan |
| 00:09.4-00:13.4 | Soalan latihan Part A dan Part C |
| 00:13.4-00:18.3 | Rakaman video: Ta'awun, Tabarru', Wakalah |
| 00:18.3-00:23.7 | Kuiz: salah, cuba lagi, betul |
| 00:23.7-00:30.0 | Dalam talian, ikut masa sendiri: rumah, tren, waktu rehat |
| 00:30.0-00:32.4 | Masuk dewan dengan lebih yakin |
| 00:32.4-00:38.0 | CTA: belajartakaful.com |

Skrin kuiz, pelayar video dan kertas soalan ialah ilustrasi, bukan rakaman platform atau soalan peperiksaan sebenar. Video ini tidak menjanjikan kelulusan TBE dan tidak menyebut harga. Ciri diambil daripada belajartakaful.com (29 Disember 2026).

## Skrip VO

> Nak ambil peperiksaan TBE, tapi tak tahu nak mula dari mana?
> Jom, Belajar Takaful! Tempat bakal ejen takaful buat persediaan.
> Cuba soalan latihan, untuk Part A, dan Part C.
> Tonton rakaman video, dan faham konsep penting, satu demi satu.
> Lepas tu, uji diri dengan kuiz. Salah? Cuba lagi, sampai faham.
> Belajar dalam talian, ikut masa anda sendiri. Di rumah, dalam tren, atau waktu rehat.
> Masuk dewan dengan lebih yakin. Mula sekarang, di belajartakaful dot com.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-6, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k belajartakaful-mula-dari-mana-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri BelajarTakaful (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1fw_-onNLiolqPWHptD0DOwok2WgoRxCUzb7CWiHyeq0
