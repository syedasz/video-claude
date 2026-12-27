# Cara Ikat Reben Kemas Macam Florist (30s)

Video motion Remotion untuk TFlorist, topik 22 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [paket-makanan-bunga](../paket-makanan-bunga/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | REBEN ASYIK SENGET? | Reben senget pada boke berayun, kemudian lurus bila titik tengah disebut |
| 00:05–00:10.3 | Sediakan 3 ni: Reben, Gunting, Boke | Tiga kad terisi ikut sebutan |
| 00:10.3–00:18 | STEP 1: Cari titik tengah. STEP 2: Dua gelung sama | Reben dilipat dua, dua gelung terbentuk, bersilang dan diikat |
| 00:18–00:24.5 | STEP 3: Tarik gelung, Potong serong | Gelung ditarik tiga kali sampai seimbang, gunting memotong dua ekor |
| 00:24.5–00:30 | Kemas macam florist! SAVE, CUBA BUAT, FOLLOW | Boke dengan simpulan kemas dan sparkle |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Reben.tsx`: jalur reben yang bertukar bentuk (`LURUS`, `TELINGA`, `SILANG`), simpulan satin `Simpul` dengan saiz gelung, senget dan potongan ekor boleh ubah
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
