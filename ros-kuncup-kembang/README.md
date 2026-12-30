# Ros masih kuncup? Cara bagi kembang (TFlorist topik 29)

Video motion 1080x1920, 30fps, 30 saat (900 frame), 5 babak, Bahasa Melayu.

1. Hook: ROS TAK KEMBANG? (kuncup tidur, kalendar majlis)
2. Bahan: gunting tajam, vas bersih, air suam-suam kuku
3. Step 1: potong serong. Step 2: air suam, bukan panas
4. Step 3: tempat terang, jauh dari matahari terus (kelopak membuka lapis demi lapis)
5. Siap: kuncup atau kembang?

## Fail

- `src/timeline.ts`: masa babak, CUE, kapsyen dan peta B-roll
- `src/RosMekar.tsx`: ros dari sisi, `buka` 0 (kuncup tidur) hingga 1 (kembang penuh)
- `src/Vase.tsx`: vas, titis air, gunting
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 217 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan.
