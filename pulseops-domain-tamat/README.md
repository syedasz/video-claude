# PulseOps: Domain Tamat, Website Hilang (35.5s)

Video 3 siri PulseOps (pulseops.asia): 1080x1920, 30fps, 1065 frame. Semua grafik ialah SVG yang dilukis oleh `video.js`. Kedai mewakili website, papan nama mewakili domain. Babak bertukar dengan garis nadi yang membelah skrin.

| Masa | Babak |
|---|---|
| 00:00-00:04.7 | Hook: papan nama jatuh, kedai hilang, email melantun |
| 00:04.7-00:11.5 | Domain ialah alamat bisnes, ada tempohnya, kena perbaharui |
| 00:11.5-00:18.7 | Lampu isyarat: masih boleh perbaharui, kemudian bayar lebih |
| 00:18.7-00:24.5 | Domain dilepaskan, orang lain mengambil nama itu |
| 00:24.5-00:29.9 | PulseOps ingatkan 30, 14 dan 7 hari sebelumnya |
| 00:29.9-00:35.5 | CTA: jaga nama bisnes, pulseops.asia |

## Fakta (disemak 29 Disember 2026)

- Selepas tamat, website dan email yang bergantung pada domain itu boleh berhenti. Masanya bergantung pada registrar, jadi video guna "boleh".
- Domain .my (MYNIC): Auto Renew Grace Period sehingga 45 hari ikut registrar, kemudian Redemption 30 hari dengan fi tambahan, kemudian Pending Delete 5 hari. https://mynic.my/managing-a-domain/my-domain-name-lifecycle-overview
- Domain gTLD seperti .com (ICANN): tempoh tangguh pilihan 0 hingga 45 hari, Redemption 30 hari, Pending Delete 5 hari. Tempoh tangguh tidak dijamin, jadi video guna "biasanya".
- Peringatan 30, 14 dan 7 hari: pulseops.asia, disenaraikan di bawah pelan Pro Ops, jadi video tidak menyebutnya sebagai percuma.
- Kedai, papan nama dan watak ialah ilustrasi.

## Skrip VO

> Domain tamat, website boleh hilang. Email bisnes pun boleh berhenti.
> Domain ialah alamat bisnes anda di internet. Tapi ia bukan milik selamanya. Kena perbaharui.
> Kalau terlepas tarikh, biasanya masih ada tempoh untuk perbaharui. Lepas itu, nak dapat balik, kena bayar lebih.
> Kalau masih dibiarkan, domain dilepaskan. Sesiapa pun boleh daftar nama anda.
> PulseOps ingatkan anda awal. Tiga puluh, empat belas, dan tujuh hari sebelumnya.
> Jaga nama bisnes anda. Layari pulseops dot asia.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k pulseops-domain-tamat-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri PulseOps (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1VYimQUuuLR91qSCR2hz96zMw7LAcSAoNW6RwZH5gBHk
