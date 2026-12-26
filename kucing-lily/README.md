# Ada Kucing? Jangan Bawa Balik Lily (30s)

Video motion Remotion untuk TFlorist, topik 17 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [debunga-lily](../debunga-lily/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:04.3 | ADA KUCING? JANGAN LILY! | Kucing menghidu lily, tanda amaran muncul |
| 00:04.3–00:12.1 | Semua bahagian | Bunga, daun, debunga dan air vas ditunjuk satu demi satu |
| 00:12.1–00:19.7 | STEP 1: Pilih bunga lain, Jangan biar gigit | Lily keluar, ros, gerbera dan orkid masuk, kucing cuba gigit |
| 00:19.7–00:25.9 | STEP 2: Terkena lily? Terus ke vet | Kucing terkena debunga, jam dipangkah, sangkar bergerak ke klinik |
| 00:25.9–00:30 | Sayang si bulus! SAVE, SHARE, FOLLOW | Kucing gembira di sebelah vas selamat |

Fakta disemak dengan FDA (lily), PDSA (jangan tunggu simptom) dan senarai ASPCA (ros, gerbera, orkid Phalaenopsis tidak toksik). Vas "selamat" sengaja tiada kekwa atau eucalyptus, kerana kedua-duanya toksik kepada kucing menurut ASPCA.

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Kucing.tsx`: watak kucing, sangkar, klinik, amaran, orkid, meja; `src/Lily.tsx`: lily; `src/Vase.tsx`: kaca vas
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
