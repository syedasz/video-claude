# Rumah Pusaka Arwah Walid (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 106.4s. Teks dan imej ikut masa sebutan voiceover (Ijam V2, disambung penutup "Umi, di mana pun Umi tinggal lepas ni" daripada rakaman sebelumnya pada 1:35). 30 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `rumah-pusaka-ayah-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -18 LUFS dan senyap pendek ditambah di hujung.
- Motif: **lampu di rumah Walid**. Menyala ketika keluarga berkumpul, malap bila rumah dijual, dan menyala semula di bawah bumbung yang dibina bersama.

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), susunan lukisan dan padanan masanya di `SENI`, warna di `PAL`, imej di `art()`, rumah di `ayahrumah()`, kerusi roda di `kerusi()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
