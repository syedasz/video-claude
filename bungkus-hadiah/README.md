# Bungkus Hadiah 4 Langkah (30s)

Video motion HyperFrames untuk TFlorist: 1080x1920, 30fps, 900 frame. Diadaptasi daripada footage bungkus hadiah @tflorist25, dibina semula sebagai kotak 3D (CSS 3D + GSAP) tanpa logo jenama lain.

| Masa | Teks | Image motion |
|---|---|---|
| 00:00–00:05 | TAK RETI BUNGKUS HADIAH? | Hadiah siap bergoyang, nombor 1 hingga 4 muncul, balutan terbuka semula |
| 00:05–00:09.3 | 1: Buka & Lapik | Penutup dibuka, kertas tisu turun dan melapik kotak |
| 00:09.3–00:14.6 | 2: Letak & Lipat | Botol hadiah mendarat di tengah, tisu dilipat kiri dan kanan |
| 00:14.6–00:20.2 | 3: Lilit & Ikat | Kotak ditutup, reben "Just for you" melilit, simpulan mengembang |
| 00:20.2–00:24.8 | 4: Sentuhan Akhir | Pelekat hati hijau, beg kertas T Florist, baby's breath |
| 00:24.8–00:30 | Siap! Follow @tflorist25 | Kotak berpusing perlahan, kilauan, butang CTA |

## Skrip VO

> Nak bagi hadiah, tapi tak reti bungkus? Tengok ni, empat langkah je!
> Langkah satu. Buka kotak, dan lapik dengan kertas tisu.
> Langkah dua. Letak hadiah di tengah, kemudian lipat tisu menutupinya.
> Langkah tiga. Tutup kotak, lilit reben, dan ikat jadi simpulan cantik.
> Langkah empat. Tambah pelekat hati, dan sediakan beg kertas.
> Siap! Nampak istimewa, kan? Follow T Florist untuk idea hadiah lain!

## Guna

```bash
npx hyperframes preview                          # buka studio
python3 tools/stills.py out/s.jpg 0 5 10 20      # semak frame
python3 tools/build_audio.py                     # VO + muzik + SFX
npx hyperframes render --output out/final.mp4
```

- `index.html`: `CUE` (masa) dan `CAPTIONS` (kapsyen) di bahagian atas skrip. Saiz kotak `W`, `D`, `H`; warna kotak, reben dan botol di bawahnya.
- `tools/build_audio.py`: potongan VO, muzik dan SFX (disintesis)
- `tools/build_satin.py`: latar kain satin (prosedural)

Voiceover: "Nurin – Young Female Social Media Voice", ElevenLabs `INmScOFtmeMGA4p0XRr1`, eleven_v4. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Fraunces, DM Sans dan Yellowtail.
