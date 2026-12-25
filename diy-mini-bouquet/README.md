# DIY Mini Bouquet Bawah RM20 (30s)

Video motion Remotion untuk tutorial florist: 1080x1920, 30fps, 900 frame. Semua bunga, kertas dan tali ialah SVG yang dilukis dalam kod.

- Video siap: `diy-mini-bouquet-final.mp4`
- Masa, kapsyen dan slot B-roll: `src/timeline.ts`

## Cadangan text motion dan image motion

| Masa | Teks | Text motion | Image motion |
|---|---|---|---|
| 00:00–00:05 | DIY MINI BOUQUET, MODAL BAWAH RM20 | Huruf melantun satu per satu | Bunga mekar dari ikatan, tanda harga berayun |
| 00:05–00:11 | 5 bahan utama | Tajuk naik dari sebalik garisan | Kad kosong 1–5 diisi bunga tepat bila namanya disebut |
| 00:11–00:19 | STEP 1: Susun ikut layer | Label Depan, Tengah, Belakang dengan garis penunjuk | Gerbera terbang dari kad ke depan, bunga lain menyelit di belakang |
| 00:19–00:25 | STEP 2: Balut & ikat | Tajuk bertukar, bar langkah terisi | Dua helai kertas naik, dua lipatan menutup, tali jut dililit dan diikat reben |
| 00:25–00:30 | Siap!, SAVE, CUBA BUAT, FOLLOW | Butang berdenyut ikut suara | Letupan sparkle, boke akhir, tanda RM20 kembali |

Kapsyen menyerlahkan setiap perkataan ikut voiceover. Masa dalam satu frasa dianggar daripada panjang perkataan.

## Guna

```bash
npm install
npm run studio      # preview dan edit
npm run render      # semua babak + audio
./render.sh 3       # render semula babak 3 sahaja (perlu segmen lain dalam out/)
```

Perlu Node, ffmpeg dan, untuk bina semula audio, Python dengan numpy.

## Masukkan B-roll sebenar

1. Letak klip menegak dalam `public/broll/`, contoh `public/broll/susun.mp4`.
2. Dalam `src/timeline.ts`, isi `BROLL`:

```ts
susun: {src: 'broll/susun.mp4', trimSec: 1.5, hideArt: true},
```

`hideArt: true` menyorokkan ilustrasi; tajuk, bar langkah dan kapsyen kekal. Untuk hook dan siap, ia turut menyorokkan tanda harga.

| Slot | Frame | Cadangan shot |
|---|---|---|
| `hook` | 0–149 | Reveal boke siap, pusing perlahan |
| `bahan` | 150–329 | Flat-lay bunga atas meja, dari atas |
| `susun` | 330–569 | Tangan susun gerbera, selit bunga kecil |
| `balut` | 570–749 | Lipat kertas vintage, ikat tali jut |
| `siap` | 750–899 | Hero shot dekat tingkap |

## Struktur

```
src/timeline.ts   masa, cue, kapsyen, B-roll
src/theme.ts      warna dan fon
src/anim.ts       spring dan easing
src/flowers.tsx   gerbera, mawar, carnation, kekwa, eucalyptus
src/Bouquet.tsx   susunan bunga, lipatan kertas, reben jut
src/Scenes.tsx    lima babak
src/Captions.tsx  kapsyen ikut perkataan
src/Video.tsx     gabungan semua lapisan + audio
tools/            build_audio.py, stills.mjs (semak frame terpilih)
```

## Audio

- Voiceover: "Aisyah – Warm, Relaxed Lifestyle Creator", ElevenLabs eleven_v4 (`audio/vo_raw.mp3`). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.
- Muzik dan SFX disintesis oleh `tools/build_audio.py`.
- Fon: Fraunces dan DM Sans (SIL Open Font License).

## Caption post

> Nak hadiah bunga tapi bajet ciput? 🌸 Mini boke ni modal bawah RM20 je. Susun ikut layer, balut kertas vintage, ikat tali jut, siap!
> Save dulu, nanti boleh cuba buat 💐
>
> #DIYBouquet #MiniBouquet #BokeBunga #DIYMalaysia #FloristMalaysia #HadiahBajet
