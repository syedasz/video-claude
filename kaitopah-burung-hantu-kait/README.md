# KaitOpah: Burung Hantu di Celah Benang (34.8s)

Video 6 siri motion @kaitopah: 1080x1920, 30fps, 1044 frame. Sepasang mata mengintai di celah gulung benang, burung hantu melompat keluar, kemudian dikait semula satu bahagian demi satu bahagian sampai dia kelip mata. Idea daripada gambar hiasan burung hantu di celah benang yang diberi pengguna; gambar itu tidak dimasukkan. Semua dilukis dengan SVG, tiada imej dijana.

| Masa | Babak |
|---|---|
| 00:00-00:05.3 | Hook: ada apa di celah benang? Mata berpindah celah, burung hantu melompat keluar |
| 00:05.3-00:07.8 | Jom kait satu dengan KaitOpah |
| 00:07.8-00:11.2 | Badan dikait baris demi baris, bulat macam telur |
| 00:11.2-00:15.3 | Dua mata besar dikait berpusing, paruh kecil di tengah |
| 00:15.3-00:20.2 | Sayap kiri, sayap kanan, telinga runcing |
| 00:20.2-00:23.0 | Eh, dia kelip mata! |
| 00:23.0-00:29.4 | Malam, dia jaga rak benang Opah. Setiap kaitan penuh kasih sayang |
| 00:29.4-00:34.8 | CTA: nak bagi nama apa? |

Langkah ialah gambaran umum, bukan corak lengkap. Nombor baris dalam babak badan hanya kesan visual. Tiada harga, saiz atau tempoh siap didakwa.

## Skrip VO

> Cuba cari... ada apa di celah benang ni?
> Hah! Burung hantu! Jom, kait satu dengan Kait Opah.
> Mula dengan badan, bulat macam telur.
> Kemudian, dua mata besar. Paruh kecil di tengah.
> Sayap kiri, sayap kanan. Dan telinga runcing di atas.
> Eh... dia kelip mata!
> Malam ini, dia jaga rak benang Opah. Setiap kaitan, penuh kasih sayang.
> Nak bagi nama apa? Komen di bawah, dan follow Kait Opah!

## Fail

- `assets/hantu.js`: `hantu({bd, m1, m2, p, pr, sl, sr, tl, kk, b, lk, fl})` burung hantu kait (badan, mata, anak mata, paruh, sayap, telinga, kaki 0..1; `b` kelip, `lk` arah pandang, `fl` kepak), `gul(warna, x, y, skala, putar)` gulung benang, `mata`, `kelip(t, ...saat)`.
- `video.js`: babak `A`, `B6`, `C6`, `D6`, `E6`, `F6`, `G6`, `H6`, dinding benang `DW`, papan tajuk `PAPAN`.
- `assets/kait.js`, `assets/jenama.js`: sama seperti video 1 (`kaitopah-penuh-kasih-sayang/`).

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
mkdir -p out
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k kaitopah-burung-hantu-kait-final.mp4
```

Suara: Aisyah (Warm, Relaxed Lifestyle Creator), ElevenLabs `XHHq0T7TrxYsw8u6d5SL`, eleven_v4. Muzik dan SFX disintesis. Fon Caprasimo, Fredoka dan Pacifico (SIL OFL). Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri KaitOpah (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/10p6PHS209xXURhTpICNXdgl_lhX_58vfTV5OH9A-59A/edit
