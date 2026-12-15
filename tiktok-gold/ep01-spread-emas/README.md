# TikTok Gold Education · EP01 · Spread Emas

"KENAPA BELI EMAS RM400, TAPI JUAL BALIK RM360?" untuk @syedashadi.

- Skrip, storyboard, prompt, caption: [`script.md`](script.md)
- Aset dijana dalam ElevenLabs flow **TikTok Gold EP01 - Spread Emas**
  (flow id `SVXOVdXcmoFLy56HkShk`)

## Aset ElevenLabs (15 Dis 2026)

| Aset | Model | Generation ID |
|---|---|---|
| Babak 1 (hook) | bytedance-seedance-v2-fast | `BJDeWa9IFxO88b1BSgDa` |
| Babak 2 (spread) | bytedance-seedance-v2-fast | `V7fWLOrTlWjkX1P81xJU` |
| Babak 3 (kesimpulan) | bytedance-seedance-v2-fast | `a0oLCHLZxeRpRbp65oVG` |
| Voice-over take 1 | eleven_v4, Adli Halim | `YJVcfXRoSHhgFvgJgH3V` |
| Voice-over take 2 | eleven_v4, Adli Halim | `tgzDktEMVBleSICpny8t` |

**Perhatian:** klip video dijana dengan tetapan lalai node, iaitu 16:9, 720p, 5 saat
(bukan 9:16, 10 saat seperti dalam prompt). Perlu crop ke 9:16 semasa edit,
atau jana semula dengan tetapan 9:16 / 10s.

## Fail video

- `assets/scene1.mp4`, `scene2.mp4`, `scene3.mp4`: klip asal ElevenLabs (16:9, 720p, 5s)
- `assets/vo.mp3`: voice-over take 3 (Adli Halim, eleven_v4), 29.5s
- `out/ep01_spread_emas_9x16.mp4`: video akhir 1080×1920, 30 saat, teks atas skrin + VO
- `tools/build.sh`: bina semula video akhir (ffmpeg + font Inter)

Potongan babak diselaraskan dengan VO: 0–8.3s / 8.3–17.3s / 17.3–30s.
Senyap awal VO (~3s) dibuang (`VO_SHIFT=2.8`). Setiap klip 5s diperlahankan
dengan frame blending supaya cukup panjang, dan di-crop ke 9:16 dengan pan perlahan.
