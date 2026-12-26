# 4 Perkara Nak Beritahu Florist Sebelum Tempah (30s)

Video motion Remotion untuk TFlorist, topik 18 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [kucing-lily](../kucing-lily/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05.4 | NAK TEMPAH BOKE? BERITAHU 4 INI | Chat kosong dan buntu, kemudian senarai 1 hingga 4 muncul |
| 00:05.4–00:12.2 | 1: Untuk siapa? 2: Tarikh dan masa | Tiga penerima dan majlis, kalendar, jam, ambil atau hantar |
| 00:12.2–00:17.5 | 3: Bajet awak | Slaid kecil, sederhana, besar mengubah saiz boke |
| 00:17.5–00:25.1 | 4: Warna dan gaya | Palet warna, gambar contoh dibanding dengan boke sebenar |
| 00:25.1–00:30 | Senang tempah! SAVE, KOMEN, FOLLOW | Senarai tempahan lengkap, butang Copy ditekan |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Props.tsx`: telefon, chat, watak, kalendar, jam, van, ikon majlis; `src/Bouquet.tsx`: boke dengan prop `tukar` untuk jenis bunga lain
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
