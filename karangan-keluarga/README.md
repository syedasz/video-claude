# Karangan "Keluarga Saya": HyperFrames edit

Video menulis karangan + voiceover ElevenLabs (suara Ijam), 1080×1920. Skrip dan keputusan suntingan ada dalam [`edit/script.md`](edit/script.md).

## Langkah

```bash
cd karangan-keluarga
# 1. letak take VO pilihan sebagai assets/vo.mp3, kemudian:
python3 tools/vo_align.py assets/vo.mp3   # timing frasa -> edit/vo_timing.json
python3 tools/generate.py                 # -> index.html
# 2. preview
npx hyperframes preview                   # HyperFrames sebenar
python3 ../tools/preview.py --root .      # atau preview kasar 540x960 -> out/preview.mp4
# 3. render final hanya selepas preview diluluskan
npx hyperframes render --output out/final.mp4
```

`tools/script.py` menyimpan teks setiap frasa caption. Kalau skrip diubah, jana semula VO di ElevenLabs dan ulang langkah 1.
