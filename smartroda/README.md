# SmartRoda reel: HyperFrames edit

Iklan 9:16 SmartRoda, 1080×1920, 17 saat. Dibina daripada tiga klip AI (pemandu dalam kereta, telefon dengan app SmartRoda, logo) dalam folder Drive projek, dengan voiceover ElevenLabs.

- Senarai potongan (EDL): [`edit/edl.json`](edit/edl.json) dan komen di atas `index.html`
- Klip sumber tiada percakapan. Potongan, animasi dan SFX diselaraskan dengan masa perkataan VO ElevenLabs (suara *Zain – Smooth Malay Commercial Ads*, `eleven_v4`, take 1, 16.08 s).

## Struktur

```
index.html              komposisi HyperFrames (GSAP, 1080x1920, 17 s)
assets/video/*.mp4      klip sumber 360x640 (audio dibuang; audio ada dalam bed.mp3)
assets/audio/bed.mp3    muzik + ambien asal dari ketiga-tiga klip (chime notifikasi & hit logo dikekalkan)
assets/audio/vo.mp3     VO ElevenLabs, take 1 (Zain, eleven_v4)
assets/sfx/*.mp3        boom, tick, whoosh, ding, pop, riser (disintesis)
tools/render.py         render tempatan frame-demi-frame (Chrome + ffmpeg) bila `npx hyperframes render` tak boleh guna
tools/preview-runtime.js pemain preview ringan untuk artifact / browser biasa
```

## Skrip VO

> Roadtax dah tamat... dan anda langsung tak perasan? Dengan SmartRoda, anda diingatkan sebelum terlambat. Servis, dokumen, perbelanjaan dan peringatan kenderaan, semuanya dalam satu aplikasi. SmartRoda. Urus kenderaan, lebih mudah.

## Render

```bash
cd smartroda
npx hyperframes preview
npx hyperframes render --output out/final.mp4
# atau, tanpa HyperFrames:
python3 tools/render.py --gsap /path/ke/gsap.min.js --out out/final.mp4
```

`render.py` akan naikkan volume `bed.mp3` ke 0.9 kalau `vo.mp3` tiada. Dengan VO, bed kekal 0.3 (~10 dB di bawah suara).

Nota: elemen yang dianimasi dengan GSAP (`.chip`, `.wipe`) tak boleh ada `transform` dalam CSS, sebab GSAP akan gabungkan dan kedudukan lari.
