# Paket Kecil Dalam Boke Tu Untuk Apa? (30s)

Video motion Remotion untuk TFlorist, topik 20 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [bunga-cepat-layu](../bunga-cepat-layu/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:04.9 | JANGAN BUANG PAKET NI! | Paket hampir masuk tong, kemudian berpatah balik |
| 00:04.9–00:12.5 | Makanan bunga: Gula, Asid, Kurang bakteria | Paket dikoyak, tiga kad keluar |
| 00:12.5–00:18.4 | STEP 1: Basuh vas dulu, Ikut sukatan paket | Vas dibasuh, serbuk larut dalam jag bersukat |
| 00:18.4–00:24.8 | STEP 2: Tukar setiap 2 hari | Air bertukar, hujung tangkai dipotong, air bersih jika paket habis |
| 00:24.8–00:30 | Bunga pun nak makan! SAVE, CUBA BUAT, FOLLOW | Vas mekar di sebelah paket tersenyum |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Paket.tsx`: paket, tong, jag bersukat, ikon gula, asid dan kuman; `src/Vase.tsx` dan `src/Bouquet.tsx`: vas dan boke
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi (termasuk `Tag` dan `Cop`)
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
