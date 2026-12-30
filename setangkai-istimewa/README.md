# Satu tangkai pun nampak istimewa (TFlorist topik 30)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu.

1. Hook: SATU TANGKAI JE? (dompet kecil, setangkai gerbera)
2. Bahan: 1 bunga, filler, kertas, reben
3. Step 1: pilih paling segar. Step 2: tambah daun dan filler di belakang
4. Step 3: balut kertas bentuk kon, kepala bunga keluar, ikat reben
5. Siap: Ringkas tapi bermakna! Mak? Isteri? Kawan?

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/Setangkai.tsx`: gerbera, daun dan filler, kon kertas (`p` 0 hingga 1), lilitan reben
- `src/Reben.tsx`: simpulan satin
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 224 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan.
