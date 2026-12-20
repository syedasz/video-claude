# Template: video harian "motion-scenes" (6 gambar, ~50s)

Aliran kerja untuk kandungan harian (Rejab, Syaaban, Ramadan dan seterusnya). Contoh lengkap: [`jumaat-18dis/`](../../jumaat-18dis/).

## 1. Gambar di Gemini (6 imej, 9:16)

Upload satu gambar lama sebagai rujukan watak, kemudian tampal blok gaya ini sekali:

```
Use the uploaded image as the style and character reference. Keep the SAME man in every image: Malay man in his 30s, short neat black beard, black songkok, cream baju Melayu. Flat warm editorial illustration, soft grain texture, palette of cream, beige, sage green, deep green and warm gold. Vertical 9:16. Keep the TOP 40% of the frame as calm empty cream space (plain wall or sky) for text later. No text, no letters, no logos, no watermark.
```

Lepas itu satu prompt untuk setiap babak: `[Masa/suasana]. The man [aksi]. [Latar + objek]. [Mood]. Same style and character, empty cream space at top.`

Susunan babak: 1 hook, 2–6 lima amalan/poin. Penutup guna semula gambar 1 atau 6.

## 2. Suara ElevenLabs

- Suara: **Imran - Malay Calm Narrator** (`3jxi1CZwNEucz07D3nOw`), model `eleven_v4`, 1 take.
- Skrip ~25–30s: hook (1–2 ayat), satu ayat untuk setiap poin, ayat penutup. Guna `...` untuk jeda.
- Ayat Arab: paparkan sebagai teks sahaja, VO baca maksud Melayu.
- Simpan sebagai `assets/vo_raw.mp3`, kemudian:

```bash
python3 ../templates/motion-scenes/vo_chunks.py assets/vo_raw.mp3   # senarai segmen ucapan
```

### Muzik latar

Lalai: `bg_nasyid.mp3`, alunan humming gaya nasyid (suara sahaja, tanpa alat muzik, tanpa lirik), dijana dengan ElevenLabs Music. `build_audio.py` potong ikut panjang video, fade masuk/keluar dan normalkan ke -20 LUFS menjadi `assets/pad.wav`. Untuk tukar, letak fail lain di `<projek>/assets/bg_nasyid.mp3`. Tambah `--synth` untuk guna pad synth lama.

## 3. spec.json

Salin `jumaat-18dis/spec.json`, tukar gambar, tajuk, sub dan julat `vo` (masa dalam vo_raw.mp3) untuk setiap babak. Setiap babak ~8s; VO setiap babak mula 0.35s selepas babak bermula.

## 4. Render

```bash
mkdir -p <projek>/assets/img && cd <projek>
python3 ../templates/motion-scenes/build_audio.py . 56    # pad.wav + chime.wav, panjang 56s
python3 ../templates/motion-scenes/generate.py .           # spec.json -> index.html
npx hyperframes render --output out/final.mp4
```

Semak frame (ffmpeg -ss), salin `out/final.mp4` ke `<projek>/<projek>-final.mp4`, commit dan push.

## 5. Caption TikTok

Ambil caption dan hashtag dari Google Sheet "Kalendar Kandungan Rejab Syaaban Ramadan 1448H" untuk tarikh itu. Post malam 9–11.

## Nota

- Tajuk dengan sengkang (Al-Kahfi): balut dengan `<span style="white-space:nowrap">` supaya tak patah baris.
- Elak simbol ﷺ (fon tak sokong), guna "SAW".
- Teks Arab: tambah `extra_css` dalam spec.json dengan @font-face Amiri dan kelas `.ar` (contoh: `doa-rejab-19dis/spec.json`).

## Babak klip video

Dalam spec.json, `img` boleh jadi fail `.mp4` (1080×1920). Tambah `amb` (wav bunyi klip) dan `amb_vol` untuk kekalkan bunyi asal. `extra_html` / `extra_js` untuk elemen tambahan (contoh ikon beg kuning), `"dots": false` untuk buang titik progres. Contoh: `tarbiyah-journey-20dis/spec.json`.
