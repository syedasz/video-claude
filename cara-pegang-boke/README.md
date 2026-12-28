# Cara Pegang Boke Masa Bergambar (30s)

Video motion Remotion untuk TFlorist, topik 27 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [kad-hari-jadi](../kad-hari-jadi/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05.3 | BOKE TUTUP MUKA? | Boke menutup muka dalam paparan kamera, watak mengintai dari sisi |
| 00:05.3–00:10.4 | STEP 1: Paras pinggang | Boke turun dari dada ke pinggang, kotak fokus muka jadi hijau |
| 00:10.4–00:17.8 | STEP 2: Condong ke depan | Boke dekat bertukar daripada nampak kertas kepada nampak kelopak, dengan pandangan sisi |
| 00:17.8–00:22.9 | STEP 3: Siku rapat, Bahu santai | Siku merapat, bahu turun, watak tersenyum |
| 00:22.9–00:30 | Senyum! SAVE, CUBA BUAT, FOLLOW | Kilat kamera, foto siap jatuh dengan sparkle |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Watak.tsx`: watak bertudung (tinggi boke, siku, bahu, senyum dan intai boleh ubah), paparan kamera, boke dekat
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
