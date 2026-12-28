# Bunga konvo: pilih warna ikut jubah (TFlorist topik 26)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu.

1. Hook: BUNGA KONVO TENGGELAM? (boke gelap di depan jubah gelap)
2. Jubah gelap: kuning, putih, pink cerah
3. Jubah terang (merah, biru): putih, krim, pastel
4. Petua florist: ulang satu warna jubah pada reben
5. Siap: Jubah awak warna apa? Save, komen, follow

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/Boke.tsx`: boke ros dengan warna boleh tukar (`SET`) dan warna reben
- `src/Watak.tsx`: watak berjubah (`JUBAH`), topi konvo, bingkai kamera
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 241 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan.
