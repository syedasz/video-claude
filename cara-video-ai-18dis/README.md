# Cara Buat Video AI (Gemini + Claude Motion): 18 Dis 2026

Video TikTok @aijanaincome, 30s, 1080×1920, 3 babak × 10s.

**Video siap:** [`cara-video-ai-18dis-final.mp4`](cara-video-ai-18dis-final.mp4)

| Babak | Masa | Sumber | Teks |
|---|---|---|---|
| 1 | 0–10s | `assets/img/1.jpg` + HyperFrames | AI JANA INCOME · Buat video AI tanpa edit manual? |
| 2 | 10–20s | `assets/clip/scene2-motion.mp4` (klip Claude Motion) | STEP 1 · Jana gambar guna Gemini |
| 3 | 20–30s | `assets/img/2.jpg` + HyperFrames | STEP 2 · Upload ke Claude, minta Motion · CTA komen "NAK" |

VO: ElevenLabs, suara Shahrul - Energetic Social Media Creator (`1uDSnuWUOvbosqTWAzfW`), `eleven_v4`, dipecah kepada 3 bahagian ikut babak dalam `build.sh`.

```bash
./build.sh   # render index.html (babak 1 + 3), sambung klip babak 2, campur VO + pad + chime
```
