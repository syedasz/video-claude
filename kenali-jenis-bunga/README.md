# Kenali Jenis-Jenis Bunga di Malaysia (30s)

Video motion Remotion untuk TFlorist, topik 11: 1080x1920, 30fps, 900 frame. Isi dan gambar bunga daripada 7 slide poster TFlorist (`slides/`), gaya sama seperti siri 10 Video Motion.

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:03.2 | KENALI JENIS BUNGA di Malaysia | Gelang bunga berpusing, tag "5 ASAS" berayun |
| 00:03.2–00:08.3 | 1. Bunga utama | 8 kad bunga; mawar, lily dan orkid menyala ikut sebutan |
| 00:08.3–00:12.5 | 2. Bunga filler | 7 kad; baby's breath menyala |
| 00:12.5–00:16.4 | 3. Greenery | 6 kad daun hiasan |
| 00:16.4–00:21.9 | 4. Segar vs kering | Dua panel, tempoh tahan muncul ikut sebutan |
| 00:21.9–00:26.9 | 5. Bunga ikut musim | Sepanjang tahun, kemudian musim import |
| 00:26.9–00:30 | Save panduan ni! SAVE, SHARE, FOLLOW | Logo dalam gelang bunga, sparkle |

## Guna

```bash
npm install
python3 tools/build_images.py   # potong bunga daripada slides/ -> public/img
npm run audio                   # VO + muzik + SFX
npm run studio                  # preview dan edit
npm run render                  # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen yang dikongsi

Voiceover: "Aisyah – Warm, Relaxed Lifestyle Creator", ElevenLabs eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
