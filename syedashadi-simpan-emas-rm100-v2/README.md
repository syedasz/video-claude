# @syedashadi: Simpan Emas Serendah RM100, versi 2 (42.5s)

Sama seperti [versi 1](../syedashadi-simpan-emas-rm100/), tetapi watak Syed dilukis semula daripada foto: rambut pendek bertekstur, cermin mata hitam tebal, janggut kemas, kemeja putih dan tali leher maroon. Skrip, suara dan masa tidak berubah. Versi ini hanya alternatif. Projek asas video seterusnya ialah versi 1.

Video 1 siri motion @syedashadi: 1080x1920, 30fps, 1275 frame, dibina daripada poster komik 6 panel. Semua grafik ialah SVG yang dilukis oleh `video.js`. Babak bertukar dengan panel komik condong. Mulut watak bergerak ikut kekuatan suara.

| Masa | Babak |
|---|---|
| 00:00-00:05.7 | Hook: harga naik, duit simpanan makin susut |
| 00:05.7-00:10.2 | Boleh mula simpan emas serendah RM100 |
| 00:10.2-00:17.3 | Kenapa emas: pelbagaikan aset, bantu lindung nilai, boleh mula kecil |
| 00:17.3-00:24.4 | 4 langkah: daftar, masukkan RM100, beli, tambah |
| 00:24.4-00:34.9 | RM100 sebulan: modal terkumpul, kemudian harga ada naik ada turun |
| 00:34.9-00:42.5 | CTA: follow @syedashadi, klik link di bio |

## Skrip VO

> Aduh... harga barang makin naik, duit simpanan pula, rasa makin susut?
> Eh, rupanya boleh mula simpan emas, serendah seratus ringgit je!
> Kenapa emas? Satu, pelbagaikan aset. Dua, bantu lindung nilai duit. Tiga, boleh mula kecil.
> Macam mana nak mula? Daftar akaun. Masukkan seratus ringgit. Beli emas digital. Lepas tu, tambah sikit-sikit.
> Seratus sebulan, lima tahun dah enam ribu. Sepuluh tahun, dua belas ribu ringgit modal terkumpul. Tapi ingat, harga emas ada naik, ada turun.
> Jangan tunggu kaya, baru nak simpan emas. Follow Syed Ashadi, dan klik link di bio!

## Fakta dan perubahan daripada poster

- RM1,200, RM6,000 dan RM12,000 ialah jumlah modal (RM100 x bulan), bukan nilai emas atau untung.
- Graf harga emas segram (MeltValue, disemak 31 Dis 2026): purata 2006 RM71, purata 2016 RM166, purata 2021 RM240, purata 2025 RM472, tertinggi harian Jan 2026 RM692, Dis 2026 sekitar RM500.
- Ayat "keuntungan besar", "kaya di masa depan", "masa depan terjamin", "nilainya kekal" dan "100% patuh Syariah" tidak digunakan kerana berbunyi seperti janji.

## Fail

- `assets/helpers.js`: warna, masa, bentuk, telefon, kursor.
- `assets/syed.js`: tajuk `IT`/`lines`, watak `syed(t, x, y, s, {md, talk, look, dy, tilt, al, ar, hop})` (md: happy, sad, think, wow; al/ar = [siku, [x, y, pose, putaran]]; pose: fist, point, thumb, open, chin, phone), `coin`, `stack`, `coinF`, `bar`, `ingot`, `note`, `burst`, `tone`, `ribbon`, `bubble`, `cloud`, `spark`.
- `assets/mulut.js`: bukaan mulut setiap frame, dijana oleh `tools/build_audio.py mulut`.
- `video.js`: `S` mula peralihan, `Q` masa sebutan, babak `A`, `BB`, `CC`, `DD`, `E`, `F`.

## Guna

```bash
pip install playwright numpy pillow        # perlu Chrome (CHROME=/usr/bin/google-chrome) dan ffmpeg
python3 tools/build_audio.py mulut         # assets/mulut.js, ulang bila VO bertukar
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4
python3 tools/render.py video 3            # satu segmen sahaja (0-5, lihat CUT)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k syedashadi-simpan-emas-rm100-v2-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial. Fon: Figtree.

Google Sheet siri @syedashadi (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1SXpE8JC64SHa8nzTsaSaHdvrWqqZAuMEL112sok_Uz0/edit
