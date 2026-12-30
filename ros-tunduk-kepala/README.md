# Ros tunduk kepala? Cuba selamatkan (TFlorist topik 28)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu.

1. Hook: KEPALA ROS TUNDUK? Jangan buang dulu
2. Punca: air tersekat, tak sampai ke kepala
3. Step 1: potong serong. Step 2: balut tegak dengan kertas
4. Step 3: rendam dalam air yang dalam, 1 hingga 2 jam
5. Siap: sebelum dan selepas (ros terlalu tua mungkin tak pulih)

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/RosSisi.tsx`: ros dari sisi yang boleh melentur (`bend`) dan layu, serta kertas pembalut (`p` 0 hingga 1)
- `src/Vase.tsx`: vas, titis air, gunting
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 224 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan.
