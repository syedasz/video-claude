# Pak Tani dan Cobra (EP9)

Kisah teladan 30 saat tentang budi yang dibalas dengan bisa, 5 babak x 6 saat, 1080x1920. Dibina dengan gaya [kisah-lidi-motion](../templates/kisah-lidi-motion/).

Mesej: teruslah berbuat baik, tetapi berhati-hatilah.

- `page.html`: animasi lengkap (edit babak terus di sini)
- `scenes.js`: salinan kod babak, watak cobra, Pak Tani, sawah dan pondok
- `suara/adli.mp3`: narator Adli Halim, ElevenLabs eleven_v4
- `music.py`: muzik dan SFX (hujan, desis, hentakan), hasilkan `music.wav`
- `pak-tani-dan-cobra-final.mp4`: video akhir

## Bina semula

```bash
T=../templates/kisah-lidi-motion/scripts
mkdir -p out
python3 $T/render.py page.html out/v.mp4 5 6
python3 $T/align_voice.py mux out/v.mp4 suara/adli.mp3 out/vo.mp4 "0:3.05@0.8" "3.6:6.55@6.8" "6.88:10.45@13" "10.75:13.4@20.9" "13.62:17.0@25.2"
python3 music.py
bash $T/mix.sh out/vo.mp4 music.wav out/final.mp4
```
