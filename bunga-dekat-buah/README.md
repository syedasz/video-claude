# Jangan Letak Bunga Dekat Buah (30s)

Video motion Remotion untuk TFlorist, topik 14 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [kelopak-ros-lebam](../kelopak-ros-lebam/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:04.5 | JANGAN LETAK BUNGA DEKAT BUAH! | Gas dari mangkuk buah sampai ke vas, bunga terkulai |
| 00:04.5–00:10.7 | Gas etilena | Buih huruf ETILENA jadi halimun, kemudian jatuh ke atas bunga |
| 00:10.7–00:18.5 | STEP 1: Asingkan bunga | Jam laju, meja terpisah dua, vas dan buah menjauh |
| 00:18.5–00:24.7 | STEP 2: Buang yang layu | Ros layu keluarkan gas, ditarik keluar dan masuk tong |
| 00:24.7–00:30 | Segar lebih lama! SAVE, KOMEN, FOLLOW | Vas segar dan buah di meja berasingan |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Buah.tsx`: pisang, epal, mangga, mangkuk, meja, titik gas, ros layu, tong; `src/Vase.tsx`: vas segar/layu
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
