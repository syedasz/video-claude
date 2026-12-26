# 3 Posisi Letak Gambar dalam Boke (30s)

Video motion Remotion untuk TFlorist, topik 5 dalam siri 10 Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [diy-mini-bouquet](../diy-mini-bouquet/) dan [formula-boke-123](../formula-boke-123/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | NAK SELIT GAMBAR DALAM BOKE? | Foto kecil terbang keliling boke, tiga posisi bernombor muncul |
| 00:05–00:11 | Sediakan 4 ni | Kad boke, foto kecil, lidi, klip kayu |
| 00:11–00:14.6 | POSISI 1: Di tengah | Foto berlidi masuk ke tengah boke |
| 00:14.6–00:19 | POSISI 2: Di tepi | Foto beralih ke tepi, bunga kelihatan penuh |
| 00:19–00:25 | POSISI 3: Klip pada reben | Klip mengapit foto pada reben, kemudian foto ditanggalkan untuk simpanan |
| 00:25–00:30 | Pilih 1, 2 atau 3? SAVE, KOMEN, FOLLOW | Tiga versi boke melompat bila nombornya disebut |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Photo.tsx`: foto polaroid (ilustrasi pantai), klip kayu, lidi
- `src/Bouquet.tsx`: boke berbalut dengan slot foto `front` dan `behind`
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Aisyah – Warm, Relaxed Lifestyle Creator", ElevenLabs eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
