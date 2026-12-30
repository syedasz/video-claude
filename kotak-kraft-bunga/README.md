# Kotak kopi jadi kotak bunga (TFlorist topik 32)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu. Kotak kraft berpemegang dengan dua petak: bunga sebelah, kopi sebelah.

1. Hook: KOTAK KOPI JADI KOTAK BUNGA?
2. Bahan: kotak kraft, plastik, span basah, bunga
3. Step 1: buka lipatan dan kunci slot. Step 2: lapik plastik, masuk span
4. Step 3: bunga di sebelah pemegang, kopi di sebelah lagi
5. Siap: Terus boleh jinjing!

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/Kotak.tsx`: kotak 3D dalam SVG. `yaw` pusingan, `pitch` pandangan atas, `buka` 0 (leper) hingga 1, `plastik`, `span`, `bunga`, `kopi`
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 228 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan. Kotak dilukis semula sebagai ilustrasi; tiada foto penjual digunakan.
