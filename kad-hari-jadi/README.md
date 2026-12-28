# Kad Bunga Tulis Happy Birthday Je? (30s)

Video motion Remotion untuk TFlorist, topik 25 dalam siri Video Motion: 1080x1920, 30fps, 900 frame. Gaya sama seperti [air-vas-keruh](../air-vas-keruh/).

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | HAPPY BIRTHDAY JE? | Kad pada boke, dua baris kosong diisi "+ Nama" dan "+ Satu ayat pendek" |
| 00:05–00:11.3 | Untuk kawan: Happy Birthday, Aina! Semoga tahun ni lebih banyak senyum | Pensel menulis ikut suara, gerbera dan belon |
| 00:11.3–00:17.1 | Untuk mak: Happy Birthday, Mak. Terima kasih sebab selalu ada | Pensel menulis ikut suara, teluki pink |
| 00:17.1–00:23.7 | Untuk pasangan: Happy Birthday, sayang. Tahun depan kita sambut sama-sama lagi | Pensel menulis ikut suara, ros |
| 00:23.7–00:30 | Siapa birthday bulan ni? SAVE, TAG DIA, FOLLOW | Kek, lilin menyala dan tiga kad kecil |

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
```

- `src/timeline.ts`: masa, kapsyen, slot B-roll dan peta komen B-roll
- `src/Scenes.tsx`: babak; tukar ayat kad dalam `baris` (teks, saiz, mula dan tamat menulis)
- `src/Kad.tsx`: kad tulisan tangan, pensel, belon, kek; `src/Shared.tsx`: elemen dikongsi
- `tools/build_audio.py`: potong VO, muzik dan SFX

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces, DM Sans dan Caveat (OFL).
