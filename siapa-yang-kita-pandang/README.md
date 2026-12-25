# Siapa Yang Kita Pandang?

Kisah keluarga 30 saat, 5 babak, 1080x1920. Dibina dengan template [kisah-lidi-motion](../templates/kisah-lidi-motion/).

- `page.html`: sumber animasi (SVG, `seek(t)`)
- `vo.mp3`: suara Adli Halim (ElevenLabs, eleven_v4)
- `music.py`: muzik piano dan SFX yang disintesis
- `siapa-yang-kita-pandang-final.mp4`: video akhir

## Bina semula

```bash
S=../templates/kisah-lidi-motion/scripts
python3 $S/render.py page.html out/v.mp4 5 6
python3 music.py
python3 $S/align_voice.py mux out/v.mp4 vo.mp3 out/vo.mp4 "0:1.3@1.0" "1.5:2.4@2.75" "2.55:4.5@6.5" "4.75:6.55@9.0" "6.8:7.8@12.6" "7.85:9.4@13.9" "9.55:10.6@18.5" "10.65:12.4@20.9" "12.5:13.6@25.6" "13.62:15.0@26.9"
bash $S/mix.sh out/vo.mp4 music.wav out/final.mp4
```

Cipta folder `out/` dahulu jika belum ada.

## Caption

Malam ini, siapa yang kita pandang dahulu? ❤️ #keluarga #parenting #ayah #anak #fyp
