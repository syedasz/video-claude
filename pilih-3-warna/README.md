# Cara pilih 3 warna boke (TFlorist topik 31, konsep foto)

Video 1080x1920, 30fps, 30 saat (900 frame), Bahasa Melayu. Berbeza daripada siri ilustrasi SVG: konsep ini guna gambar gaya foto sepenuh skrin, kamera bergerak perlahan, teks serif putih, kapsyen satu perkataan warna kuning dan logo TFlorist di sudut.

1. Hook: Warna boke tak ngam? 3 warna je
2. Warna utama, paling banyak (pic)
3. Warna sokongan, lembut (putih), bunga muncul satu demi satu
4. Warna aksen, sikit je (ungu)
5. Pic + Putih + Ungu: save, komen, follow

## Fail

- `src/timeline.ts`: masa babak, CUE dan kapsyen
- `src/Babak.tsx`: syot foto, gerakan kamera, titik bunga (`PUTIH`, `UNGU`), teks dan bar warna
- `src/Kapsyen.tsx`: kapsyen satu perkataan
- `gambar/`: gambar asal; `public/img/`: versi dibesarkan 1440x2560
- `tools/build_audio.py`: potongan suara, muzik dan SFX

## Render

    npm install
    python3 tools/build_audio.py
    export CHROME=/path/ke/chrome-headless-shell
    ./render.sh        # semua, atau ./render.sh 3 untuk satu babak

Gambar dijana AI (ElevenLabs, gpt-image-2.5-sunburst, 1,036 kredit). Hidupkan label "AI-generated" semasa post di TikTok. Suara: ElevenLabs Nurin (`INmScOFtmeMGA4p0XRr1`, eleven_v4), 216 kredit. Semak syarat lesen ElevenLabs sebelum guna untuk jualan. Fon: Lora dan Archivo Black (OFL).
