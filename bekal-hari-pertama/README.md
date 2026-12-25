# Bekal Hari Pertama

Kisah keluarga 45 saat, 5 babak x 9 saat, 1080x1920. Dibina dengan gaya [kisah-lidi-motion](../templates/kisah-lidi-motion/).

Mesej: dengar cerita anak dahulu apabila dia pulang dari sekolah.

- `page.html`: animasi lengkap (dijana daripada `src/`)
- `src/engine.js`: enjin asas, `src/ext.js`: watak Ayah, Ibu, Nenek, Alia, Alia beruniform dan prop, `src/ep6.js`: babak, dapur, pagar sekolah, bilik darjah
- `suara/`: Imran (narator) dan Endun (Ibu), ElevenLabs eleven_v4
- `audio.sh`: letak dua suara pada babak, `music45.py`: muzik dan SFX, `mix45.sh`: campuran akhir
- `bekal-hari-pertama-final.mp4`: video akhir

## Bina semula

```bash
mkdir -p out
{ cat src/head.html; echo '<script>'; cat src/engine.js src/ext.js src/ep6.js src/seek.js; echo '</script></body></html>'; } > page.html
python3 ../templates/kisah-lidi-motion/scripts/render.py page.html out/v.mp4 5 9
bash audio.sh && python3 music45.py 6
bash mix45.sh out/v.mp4 out/vo6.wav out/m6.wav out/final.mp4
```

## Lesen suara

Suara dijana dengan ElevenLabs pelan percuma: bukan untuk kegunaan komersial, dan perlu kredit elevenlabs.io semasa diterbitkan.
