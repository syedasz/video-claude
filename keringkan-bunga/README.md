# Keringkan Bunga Hadiah Jadi Kenangan (30s)

Video motion Remotion untuk TFlorist, topik 9 dalam siri 10 Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [maksud-bilangan-ros](../maksud-bilangan-ros/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | JANGAN BUANG BUNGA TU! | Boke hampir masuk tong sampah, dihalang, kemudian berpatah balik |
| 00:05–00:11 | Sediakan 4 ni | Kad bunga, gelang getah, tali, penyangkut baju |
| 00:11–00:18.3 | STEP 1: Ikat & gantung | Daun tertanggal, getah menjerut, ikatan berpusing 180° dan tergantung |
| 00:18.3–00:24.4 | STEP 2: Gelap & kering, 2–3 minggu | Bilik gelap, angin bertiup, kalendar menyelak, warna bunga jadi vintage |
| 00:24.4–00:30 | Jadi kenangan! SAVE, CUBA BUAT, FOLLOW | Bunga kering masuk ke bingkai dengan sparkle |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Props.tsx`: ikatan bunga (segar hingga kering), penyangkut, getah, tali, tong, bingkai
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
