# Maksud Warna Ros (30s)

Video motion Remotion untuk TFlorist, topik 19 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [maksud-bilangan-ros](../maksud-bilangan-ros/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05.3 | SALAH WARNA ROS, LAIN MAKSUD? | Sekuntum ros bertukar merah, pink, putih dan kuning |
| 00:05.3–00:10.9 | Ros merah: CINTA | Ros mekar di depan hati, cop CINTA |
| 00:10.9–00:18 | Ros pink: Terima kasih, Rasa kagum. Ros putih: Tulus, Permulaan baharu | Dua ros mekar bergilir |
| 00:18–00:24.1 | Ros kuning: Persahabatan | Ros mekar, dua penumbuk bertemu |
| 00:24.1–00:30 | Awak pilih warna apa? SAVE, KOMEN, FOLLOW | Empat ros melompat bergilir |

Maksud warna ros ikut tradisi dan boleh berbeza, jadi tag "IKUT TRADISI" dikekalkan pada skrin.

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Roses.tsx`: ros empat warna (kuncup hingga kembang); tambah warna dalam `WARNA`
- `src/Scenes.tsx`: babak; `src/Shared.tsx`: elemen dikongsi (termasuk `Tag` dan `Cop`)
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces dan DM Sans (OFL).
