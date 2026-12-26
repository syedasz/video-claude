# Maksud Bilangan Ros (30s)

Video motion Remotion untuk TFlorist, topik 8 dalam siri 10 Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [gerbera-tunduk](../gerbera-tunduk/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05.3 | BERAPA KUNTUM ROS? | Kaunter berpusing, ros berganda 1, 3, 6, 12 dalam balutan |
| 00:05.3–00:10.6 | 1 kuntum: Awak satu-satunya | Sekuntum ros mekar perlahan di depan angka 1 |
| 00:10.6–00:18.7 | 3 kuntum: Saya sayang awak. 6 kuntum: Saya rindu | Satu perkataan pada setiap kuntum, kemudian berkumpul menjadi enam |
| 00:18.7–00:24.2 | 12 kuntum: Paling istimewa | Dua belas ros membentuk bulatan, kemudian menjadi boke |
| 00:24.2–00:30 | Awak pilih berapa? SAVE, KOMEN, FOLLOW | Empat susunan melompat bergilir |

Maksud bilangan ros ikut tradisi dan boleh berbeza, jadi tag "IKUT TRADISI" dikekalkan pada skrin.

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Roses.tsx`: ros merah (kuncup hingga kembang), susunan 1/3/6/12, balutan dan reben
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
