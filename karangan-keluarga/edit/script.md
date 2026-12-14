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

## Skrip voiceover (ElevenLabs, suara **Ijam**, model eleven_v4)

Prompt yang dihantar ke ElevenLabs:

> [warmly] Anak aku tulis karangan... tajuk dia, "Keluarga Saya." Siap tampal gambar keluarga. Nama ibu, nama ayah... satu-satu dia eja. Perlahan-lahan, tapi tak tertinggal seorang pun. Dan ayat terakhir dia... [softly] "Saya sayang keluarga saya." [pause] Penat kerja seharian... terus hilang.

| # | Baris | Visual / grafik | SFX |
|---|---|---|---|
| hook | (teks atas skrin) *Tunggu ayat terakhir dia… 🥹* | Chip berdenyut di atas | – |
| p1 | Anak aku tulis karangan... | Rakaman menulis, zoom perlahan | – |
| p2 | tajuk dia, "Keluarga Saya." | Label kertas bergaris "Keluarga Saya" | pop |
| p3 | Siap tampal gambar keluarga. | Polaroid gambar keluarga (dari buku) jatuh masuk + kilat | shutter |
| p4 | Nama ibu, nama ayah... | Chip "ibu ✓" dan "ayah ✓" ikut perkataan | pop ×2 |
| p5 | satu-satu dia eja. | (chip kekal) | – |
| p6 | Perlahan-lahan, tapi tak tertinggal seorang pun. | 6 figura muncul satu-satu + ❤️ | sparkle |
| p7 | Dan ayat terakhir dia... | Potong ke still karangan; kamera tolak masuk ke baris terakhir | whoosh |
| p8 | "Saya sayang keluarga saya." | Highlighter kuning dilukis atas tulisan sebenar + quote besar | sparkle, chime |
| p9–10 | Penat kerja seharian... terus hilang. | ❤️ berdenyut, fade ke hitam | – |

Muzik latar: piano dan pad lembut (C–Am–F–G) yang disintesis. Ia hanya pengganti sementara; tukar `assets/music_bed.wav` dengan muzik berlesen jika ada.

## Hook & potongan

- Hook digerakkan oleh rasa ingin tahu: teks *"Tunggu ayat terakhir dia…"* muncul pada saat pertama, dan VO terus masuk tanpa intro.
- Jeda menyentuh telefon (src 4.2–8.0) dibuang. Hanya ekor jeda itu diambil semula jika VO lebih panjang daripada rakaman menulis.
- Klimaks menggunakan tulisan sebenar anak dalam buku, bukan teks taip, supaya lebih menyentuh.

## Timing

Timing VO disimpan dalam `edit/vo_timing.json`. Ia dijana oleh `tools/vo_align.py`. Selagi `assets/vo.mp3` belum ada, fail itu hanya mengandungi **anggaran**.
