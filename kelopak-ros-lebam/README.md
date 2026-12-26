# Kelopak Luar Ros Lebam, Rosak Ke? (30s)

Video motion Remotion untuk TFlorist, topik 10 dalam siri 10 Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [keringkan-bunga](../keringkan-bunga/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05.2 | KELOPAK LUAR ROS LEBAM? → PELINDUNG | Zum ke kelopak lebam, tanda soal, kemudian perisai muncul |
| 00:05.2–00:10.5 | Lindungi bunga | Ros bergerak dari ladang ke kedai, hentakan ditahan kelopak luar |
| 00:10.5–00:17.9 | STEP 1: Tolak perlahan | Jari memegang pangkal kelopak, tiga kelopak tertanggal satu demi satu |
| 00:17.9–00:23.6 | STEP 2: Buang 2–3 sahaja | Kaunter 1, 2, 3, tanda BERHENTI, ros mengecil bila terlebih buang |
| 00:23.6–00:30 | Cantik semula! SAVE, CUBA BUAT, FOLLOW | Ros bersih mekar, banding sebelum dan selepas |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Ros.tsx`: ros dengan kelopak pelindung boleh tanggal, jari, perisai, ladang, kedai
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
