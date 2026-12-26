# 4 Rahsia Kotak Bunga Nampak Mewah (60s)

Video motion Remotion untuk TFlorist, topik 13: 1080x1920, 30fps, 1800 frame. Isi dan gambar daripada 5 poster "Tips Florist: Gubahan Kotak Premium" (`slides/`).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:04.7 | KOTAK BUNGA NAMPAK MEWAH | Kotak bunga, belon bergoyang, tag "4 RAHSIA" |
| 00:04.7–00:18.7 | 1. Segarkan mawar | Kelopak dilipat keluar, batang dipotong 45° dalam air, daun bawah dibuang |
| 00:18.7–00:29.8 | 2. Ruffle kembang | Zum pada tulle, empat kad langkah |
| 00:29.8–00:40.7 | 3. Imbangkan berat | Batu hiasan jatuh, span masuk ketat, belon jadi tegak |
| 00:40.7–00:52.4 | 4. Sentuhan akhir | Semburan pada tulle, zum pada logo dan kad |
| 00:52.4–01:00 | Sentuhan kecil, kesan yang besar! | Logo T Florist, SAVE, SHARE, FOLLOW |

## Guna

```bash
npm install
python3 tools/build_images.py isnet-general-use.onnx   # pilihan: potong semula gambar (model daripada rembg)
npm run audio                   # VO + muzik + SFX
npm run studio                  # preview dan edit
npm run render                  # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen yang dikongsi

Voiceover: "Aisyah – Warm, Relaxed Lifestyle Creator", ElevenLabs eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
