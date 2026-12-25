# Rahsia Boke Bulat dan Tak Senget (30s)

Video motion Remotion untuk TFlorist, topik 2 dalam siri 10 Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [diy-mini-bouquet](../diy-mini-bouquet/) dan [bunga-cepat-layu](../bunga-cepat-layu/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | BOKE ASYIK SENGET? | Boke dan huruf bergoyang senget, kemudian melantun tegak |
| 00:05–00:11 | Sediakan 4 ni | Kad bunga utama, bunga kecil, filler hijau, tali jut |
| 00:11–00:19 | STEP 1: Satu arah sahaja | Satu tangkai lurus, lima tangkai condong ikut arah sama, anak panah melingkar |
| 00:19–00:25 | STEP 2: Pusing & ikat | Boke berpusing 45 darjah bagi setiap tangkai baharu, titik silang diikat |
| 00:25–00:30 | Bulat & kemas! SAVE, CUBA BUAT, FOLLOW | Kamera naik ke pandangan atas, bulatan dilukis keliling boke |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Spiral.tsx`: boke lingkaran 3D (`yaw` = pusing, `pitch` = sudut kamera, 80 = dari atas)
- `src/Bouquet.tsx`: boke berbalut dan tali jut; `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Aisyah – Warm, Relaxed Lifestyle Creator", ElevenLabs eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
