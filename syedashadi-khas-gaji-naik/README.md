# @syedashadi Khas: Gaji Naik Tapi Masih Tak Cukup (49s)

Video khas, bukan sebahagian siri Episod. Dibina daripada 3 klip AI (10s setiap satu, 360x640), panel 1 poster komik dan motion HyperFrames. 1080x1920, 30fps, 1470 frame.

| Masa | Babak | Sumber gambar |
|---|---|---|
| 00:00-00:04.8 | Hook: gaji naik RM1,000, masih tak cukup? | `clips/c2.mp4` 7.7-10s |
| 00:04.8-00:06.9 | Ini cerita saya | panel 1 poster |
| 00:06.9-00:09.9 | Dulu, slip gaji RM2,500 | motion HyperFrames |
| 00:09.9-00:20.3 | Gaji RM3,500, belanja ikut naik, dompet kosong | `c2` 0-8.6s |
| 00:20.3-00:26.0 | Harga naik, inflasi, RM100 jadi kira-kira RM98 | `c3` 0-6s |
| 00:26.0-00:33.9 | Gaji naik, simpanan pun naik, sebahagian dalam emas | `c3` 6-10s + motion |
| 00:33.9-00:40.5 | Dana kecemasan dulu, harga emas ada naik ada turun | `c1` 0-5.4s |
| 00:40.5-00:49.0 | Pengajaran, follow, link di bio | `c1` 5.4-10s |

## Skrip VO

> Gaji naik seribu ringgit. Tapi hujung bulan, masih tak cukup?
> Ini cerita saya.
> Dulu, gaji dua ribu lima ratus. Naik jadi tiga ribu lima ratus, gembira sangat! Kereta tukar. Telefon tukar. Belanja harian pun naik. Tengok dompet... kosong.
> Harga barang pun naik. Inflasi buat nilai duit kita susut, sikit demi sikit.
> Jadi sekarang, bila gaji naik, simpanan pun saya naikkan. Sebahagiannya dalam emas, walau seratus ringgit sebulan.
> Tapi, simpanan kecemasan dulu. Dan ingat, harga emas ada naik, ada turun.
> Bukan besar gaji yang penting, tapi berapa yang kita simpan. Follow Syed Ashadi, dan klik link di bio!

## Fakta (disemak 31 Dis 2026)

- Inflasi Malaysia 1.9% pada November 2026 (DOSM). Poster asal menulis 2-3%.
- RM100 / 1.019 = RM98.1, kuasa beli selepas setahun pada kadar itu.
- Harga emas 24K segram: 29 Jan 2026 RM692 dan 30 Dis 2026 RM472 (MeltValue). Titik lain daripada FXStreet dan eCentral, garis tidak ikut skala masa.

## Guna

```bash
bash tools/build_base.sh          # 3 klip -> assets/base.mp4 (tidak disimpan dalam Git)
python3 tools/build_audio.py      # VO + muzik + SFX -> assets/audio.wav (tidak disimpan dalam Git)
npx hyperframes lint
npx hyperframes snapshot --at 0,3.2,18.3
npx hyperframes render -o out/final.mp4 -q delivery
```

Teks dan motion ada dalam `index.html`. Potongan klip ada dalam `tools/build_base.sh`. Bunyi asal klip tidak digunakan.

Suara: Adli Halim, ElevenLabs `tU0GyEckane0XuHHCxUb`, eleven_v4. Muzik dan SFX disintesis. Semak syarat lesen pelan ElevenLabs sebelum guna secara komersial.
