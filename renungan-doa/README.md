# Renungan: "Kembalilah kepada-Nya" (HyperFrames edit)

Klip AI 10s (malam termenung, sujud, baca Al-Quran, doa waktu subuh) + voiceover ElevenLabs, 1080×1920, 13.6s.

**Video siap:** [`renungan-doa-final.mp4`](renungan-doa-final.mp4)

## Skrip VO

> Bila hati terasa jauh... kembalilah kepada-Nya.
> Dalam sujud, ada ketenangan. Dalam Al-Quran, ada jawapan.
> Dan dalam doa... ada harapan.

- Suara: **Imran - Malay Calm Narrator** (`3jxi1CZwNEucz07D3nOw`), model `eleven_v4`
- VO dipercepat 1.10x supaya setiap ayat jatuh pada babaknya (sujud → Quran → doa)

## Suntingan

- Fade in dari hitam, tag "Renungan Malam" 0.3–3.6s
- Sari kata 2 baris, perkataan kunci warna emas, muncul ikut VO
- Color grade ringan + slow push-in; cahaya subuh hangat bermula 7.9s
- Footage berhenti 9.5s (asal fade ke hitam), frame akhir ditahan dengan end card "Kembalilah kepada-Nya / Semoga hati kita sentiasa tenang"
- Audio: VO + bunyi asal klip (ambience) + pad lembut (disintesis)

## Langkah

```bash
cd renungan-doa
python3 tools/build_audio.py      # vo.mp3 (dari vo_raw.mp3), ambience.wav, pad.wav
python3 tools/generate.py         # -> index.html + edit/edl.json
npx hyperframes preview           # preview dalam browser
npx hyperframes render --output out/final.mp4
```

Tukar teks atau masa: edit `PHRASES` dalam `tools/generate.py`. Kalau skrip VO berubah, jana semula di ElevenLabs, simpan sebagai `assets/vo_raw.mp3`, kemaskini masa frasa, dan ulang langkah di atas.
