# Panggilan Untuk Nenek

Kisah keluarga 45 saat tentang menghubungi orang tua, 5 babak x 9 saat, 1080x1920. Dibina dengan gaya [kisah-lidi-motion](../templates/kisah-lidi-motion/).

Mesej: hubungi ibu bapa atau datuk dan nenek hari ini.

- `page.html`: animasi lengkap (dijana daripada `src/`)
- `src/`: enjin asas, watak dan prop, serta babak (`ep3.js`)
- `suara/imran.mp3`: narator Imran, ElevenLabs eleven_v4
- `audio.py`: letak suara pada babak, `music45.py`: muzik dan SFX, `mix45.sh`: campuran akhir
- `panggilan-untuk-nenek-final.mp4`: video akhir

## Bina semula

```bash
mkdir -p out
{ cat src/head.html; echo '<script>'; cat src/engine.js src/ext.js src/ep3.js src/seek.js; echo '</script></body></html>'; } > page.html
python3 ../templates/kisah-lidi-motion/scripts/render.py page.html out/v.mp4 5 9
python3 audio.py && python3 music45.py 3
bash mix45.sh out/v.mp4 out/vo3.wav out/m3.wav out/final.mp4
```

## Lesen suara

Suara dijana dengan ElevenLabs pelan percuma: bukan untuk kegunaan komersial, dan perlu kredit elevenlabs.io semasa diterbitkan.
