# Maafkan Ayah

Kisah keluarga 45 saat tentang meminta maaf kepada anak, 5 babak x 9 saat, 1080x1920. Dibina dengan gaya [kisah-lidi-motion](../templates/kisah-lidi-motion/).

Mesej: turun separas mata anak dan ucapkan maaf dengan lembut.

- `page.html`: animasi lengkap (dijana daripada `src/`)
- `src/`: enjin asas, watak dan prop, serta babak (`ep5.js`)
- `suara/imran.mp3`: narator Imran, ElevenLabs eleven_v4
- `audio.py`: letak suara pada babak, `music45.py`: muzik dan SFX, `mix45.sh`: campuran akhir
- `maafkan-ayah-final.mp4`: video akhir

## Bina semula

```bash
mkdir -p out
{ cat src/head.html; echo '<script>'; cat src/engine.js src/ext.js src/ep5.js src/seek.js; echo '</script></body></html>'; } > page.html
python3 ../templates/kisah-lidi-motion/scripts/render.py page.html out/v.mp4 5 9
python3 audio.py && python3 music45.py 5
bash mix45.sh out/v.mp4 out/vo5.wav out/m5.wav out/final.mp4
```

## Lesen suara

Suara dijana dengan ElevenLabs pelan percuma: bukan untuk kegunaan komersial, dan perlu kredit elevenlabs.io semasa diterbitkan.
