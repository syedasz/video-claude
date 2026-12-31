# Petua Murah Rezeki (EP10)

Kisah keluarga 30 saat tentang silaturahim dan rezeki, 5 babak x 6 saat, 1080x1920. Dibina dengan gaya [kisah-lidi-motion](../templates/kisah-lidi-motion/).

Mesej: eratkan silaturahim, mulakan dengan menghubungi ibu. Rujukan: maksud hadis riwayat al-Bukhari (5986) dan Muslim (2557).

- `page.html`: animasi lengkap (dijana daripada `src/` dengan `build.sh`)
- `src/ep10.js`: babak dan prop baharu (bil, kalkulator, telefon, mangkuk tingkat, halaman rumah kampung)
- `suara/adli.mp3`: narator Adli Halim, ElevenLabs eleven_v4
- `music.py`: petikan gambus, rebana perlahan dan SFX, hasilkan `music.wav`
- `petua-murah-rezeki-final.mp4`: video akhir

## Bina semula

```bash
T=../templates/kisah-lidi-motion/scripts
mkdir -p out && bash build.sh
python3 $T/render.py page.html out/v.mp4 5 6
python3 $T/align_voice.py mux out/v.mp4 suara/adli.mp3 out/vo.mp4 "0:2.25@0.4" "2.98:6.2@6.96" "6.62:9.85@12.96" "10.31:13.52@18.96" "13.87:17.8@24.76"
python3 music.py
bash $T/mix.sh out/vo.mp4 music.wav out/final.mp4
```
