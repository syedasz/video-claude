# @syedashadi Episod 2: Baru Simpan Emas, Dah Turun? (44.5s)

Sambungan [Episod 1](../syedashadi-simpan-emas-rm100/): Syed buka aplikasi dan nampak nilai emasnya turun. 1080x1920, 30fps, 1335 frame. Watak, emas dan pembantu sama dengan Episod 1.

| Masa | Babak |
|---|---|
| 00:00-00:05.5 | Hook: baru simpan emas, dah turun? |
| 00:05.5-00:15.2 | Dua sebab: spread, dan harga pasaran bergerak setiap hari |
| 00:15.2-00:21.3 | Roller coaster harga emas 2026 |
| 00:21.3-00:29.0 | Tiga soalan sebelum panik |
| 00:29.0-00:36.5 | RM100 yang sama dapat gram lebih, tetapi tiada jaminan harga naik semula |
| 00:36.5-00:44.5 | Simpan sebab faham, follow @syedashadi, umpan Episod 3 |

## Skrip VO

> Ingat tak, saya dah mula simpan emas, seratus ringgit? Eh! Kenapa nilai dia dah turun?!
> Rupanya, ada dua sebab. Satu, spread. Beza harga beli, dengan harga jual balik. Dua, harga pasaran memang bergerak setiap hari.
> Tahun ni pun, emas pernah cecah hampir tujuh ratus ringgit segram.
> Jadi sebelum panik, tanya tiga soalan. Duit ni nak pakai bila? Simpanan kecemasan dah ada? Faham tak risikonya?
> Kalau simpan seratus sebulan, bila harga turun, dapat gram lebih. Tapi, tiada siapa boleh jamin harga naik semula.
> Simpan sebab faham, bukan sebab ikut orang. Follow Syed Ashadi, tunggu sambungan cerita ni!

Ayat "Sekarang, sekitar lima ratus" ada dalam `vo_raw.mp3` tetapi dipotong daripada video, kerana harga penutup 30 Dis 2026 ialah RM472.

## Fakta

- Harga emas 24K segram 2026 (disemak 31 Dis 2026): 9 Jan RM583 (FXStreet), 29 Jan RM692 (MeltValue, rekod penutup), 24 Ogos RM603 (FXStreet), 11 Nov RM522, 20 Nov RM468, 9 Dis RM512 (eCentral), 30 Dis RM472 (MeltValue). Jarak mendatar trek tidak ikut skala masa.
- RM100, RM94 dan beza RM6 ialah contoh yang dilabel, bukan kadar mana-mana syarikat.
- RM100 / RM600 = 0.17 g dan RM100 / RM500 = 0.20 g, belum tolak spread.

## Guna

```bash
python3 tools/build_audio.py mulut         # assets/mulut.js, ulang bila VO bertukar
python3 tools/render.py stills 0 5 10 20   # semak frame -> out/sheet.jpg
python3 tools/render.py video              # semua babak -> out/video.mp4 (tambah nombor 0-5 untuk satu segmen)
python3 tools/build_audio.py               # out/audio.wav
ffmpeg -i out/video.mp4 -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k syedashadi-ep2-emas-turun-final.mp4
```

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.

Google Sheet siri @syedashadi (akses pemilik sahaja): https://docs.google.com/spreadsheets/d/1SXpE8JC64SHa8nzTsaSaHdvrWqqZAuMEL112sok_Uz0/edit
