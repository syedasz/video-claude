# EP05: Rezeki Pertama Selepas Bernikah (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 54.4s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP04](../nama-dalam-doa/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (versi V2). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `dua-cawan-lama-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan 1.7s senyap ditambah di hujung.
- Motif: **dua cawan lama**. Hijau cawan suami, merah jambu cawan isteri yang sumbing. Pada babak akhir sumbingnya ditampal emas.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Ada pasangan yang masih menyimpan dua biji cawan lama | Almari dibuka, dua cawan di dalamnya |
| 0:03.7 | walaupun sudah mampu membeli satu set yang baharu. | Rak set baharu, isteri tetap pegang cawan lama |
| 0:07.1 | Pada cawan yang sedikit sumbing itu, | Dekat: bahagian sumbing |
| 0:09.3 | tersimpan kenangan gaji pertama selepas bernikah. | Wap cawan menjadi kenangan |
| 0:13.5 | Dahulu, setiap kali menerima gaji, | Hari gaji 25, sampul dibuka |
| 0:16.3 | mereka akan membancuh teh dan duduk mengira belanja sebulan. | Teh dituang, buku kira-kira |
| 0:20.2 | Ada masa cukup-cukup sahaja. | Dompet kosong, empat kotak penuh |
| 0:22.4 | Namun sebelum menutup buku kira-kira, | Buku hampir ditutup, tangan isteri menahan |
| 0:24.8 | mereka cuba asingkan sedikit wang | Balang "Ibu & Ayah" |
| 0:26.6 | untuk menziarahi ibu bapa. | Rumah kampung, bersalaman |
| 0:29.5 | Hari ini, rezeki mereka sudah lebih lapang. | Rumah kecil membesar |
| 0:32.8 | Dua cawan itu masih digunakan setiap kali mereka berbincang tentang wang. | Cawan lama di meja, set baharu di rak |
| 0:37.3 | Sambil menikmati teh, mereka mengingat kembali | Sofa waktu malam, awan kenangan |
| 0:40.4 | siapa yang pernah berkongsi sedikit ketika hidup masih sempit. | Nasi lemak dibahagi dua, dinding merapat |
| 0:44.8 | Apabila Allah meluaskan rezeki kita, | Cahaya turun, cawan melimpah |
| 0:47.5 | semoga bertambah juga kemurahan hati kita | Cawan suami menuang ke cawan isteri |
| 0:49.6 | terhadap pasangan yang menemani sejak awal. | Matahari petang, sumbing ditampal emas |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, cawan di `cawan()` dan `dua()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
