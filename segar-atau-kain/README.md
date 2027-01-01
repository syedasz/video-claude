# Bunga segar atau bunga kain? (TFlorist topik 33)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu.

1. Hook: BUNGA SEGAR ATAU BUNGA KAIN? (dua boke bertembung, VS)
2. Segar: wangi, tekstur asli, tapi perlu air dan penjagaan
3. Kain: tak perlu air, simpan lama, tapi habuk kena dibersihkan
4. Pilih: neraca, hari istimewa pilih segar, hiasan lama pilih kain
5. Siap: Awak team mana?

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/Boke.tsx`: boke; `kain` menukar ros kepada ros felt berjahit dengan butang
- `src/Props.tsx`: kanta, bekas siram, berus, pasu, kalendar
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 442 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan.
