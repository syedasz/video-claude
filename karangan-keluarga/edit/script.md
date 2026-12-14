# Karangan: "Keluarga Saya"

Sumber: `VID_20260810_192144.mp4` (1080×2520 potret, 13.8 s, HEVC).

## Transkrip audio asal

Video ini **tiada dialog**. Audionya hanya bunyi bilik pada tahap -47 hingga -55 dB, jadi bunyi asal dimatikan dan diganti dengan voiceover.

Isi visual mengikut masa sumber:

| Masa | Apa berlaku |
|---|---|
| 0.0–4.2 | Anak menulis jawapan dengan pensel. Gambar keluarga dan karangan "Keluarga Saya" kelihatan di muka surat atas. |
| 4.2–8.0 | **Jeda:** pensel diletak, dia capai dan tengok telefon. Bahagian ini dipotong, dan hanya ekornya diambil semula jika VO perlukan masa. |
| 8.0–13.8 | Sambung menulis. |

## Skrip voiceover (ElevenLabs, suara **Ijam**, model eleven_v4, "Versi 2")

Take yang digunakan ialah `assets/vo.mp3`, sepanjang 21.4 s. Takenya ada 11 bahagian ucapan, dan setiap satu sepadan dengan satu frasa (lihat `edit/vo_timing.json`).

```
[curious] Cuba teka apa ayat terakhir dalam karangan anak aku...
[warmly] Tajuk dia, "Keluarga Saya." Siap tampal gambar keluarga.
Nama ibu, nama ayah... satu-satu dia eja, tak tertinggal seorang pun.
[pause] Dan ayat terakhir dia...
[softly] "Saya sayang keluarga saya."
[long pause] [emotional] Penat kerja seharian... terus hilang.
```

| Masa (output) | Baris | Visual / grafik | SFX |
|---|---|---|---|
| 0.0–3.9 | Cuba teka apa ayat terakhir dalam karangan anak aku... | **HOOK:** halaman karangan siap, ayat terakhir disorok bawah kaca kabur "? ? ?", chip "Ayat terakhir dia… 🥹" | riser, whoosh |
| 4.0 | Tajuk dia, | Kilat putih → rakaman menulis | – |
| 5.0 | "Keluarga Saya." | Label kertas bergaris | pop |
| 6.3 | Siap tampal gambar keluarga. | Polaroid gambar keluarga (dari buku) + kilat | shutter |
| 8.1 | Nama ibu, nama ayah... | Chip "ibu ✓", "ayah ✓" | pop ×2 |
| 10.1 | satu-satu dia eja, | (chip kekal) | – |
| 11.5 | tak tertinggal seorang pun. | 6 figura muncul satu-satu + ❤️ | sparkle |
| 13.3 | Dan ayat terakhir dia... | Kembali ke halaman, kamera tolak masuk | whoosh |
| 15.4 | "Saya sayang keluarga saya." | **PENDEDAHAN:** highlighter atas tulisan sebenar + quote besar | sparkle, chime |
| 18.8–22.8 | Penat kerja seharian... terus hilang. | ❤️ berdenyut, fade ke hitam | – |

Muzik latar: piano dan pad lembut (C–Am–F–G) yang disintesis. Ia hanya pengganti sementara; tukar `assets/music_bed.wav` dengan muzik berlesen jika ada.

## Hook & potongan

- Hook menggunakan teknik *flash-forward*: video dibuka dengan halaman karangan yang dah siap, dan ayat terakhirnya dikaburkan. Penonton perlu tunggu sampai saat ke-15 untuk lihat ayat itu didedahkan.
- Jeda menyentuh telefon (src 4.2–8.0) dibuang. Hanya ekor jeda itu diambil semula jika VO lebih panjang daripada rakaman menulis.
- Klimaks menggunakan tulisan sebenar anak dalam buku, bukan teks taip, supaya lebih menyentuh.

## Timing

Timing VO disimpan dalam `edit/vo_timing.json` dan dijana daripada `assets/vo.mp3` oleh `tools/vo_align.py`.
