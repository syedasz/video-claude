# Ikhlas, Semut Hitam (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 47.7s. Teks dan imej ikut masa sebutan voiceover tentang keikhlasan: jangan ukur keikhlasan orang, ukur usahanya. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `ikhlas-semut-hitam-final.mp4`
- Suara: `audio/voiceover.mp3`. **Muzik latar dibuang** dengan model pemisah vokal UVR-MDX-NET Voc_FT; dalam jeda, sisa muzik turun daripada kira-kira -34 dB kepada bawah -56 dB. Aras kira-kira -16 LUFS dan 1.5s senyap ditambah di hujung.
- Motif: **semut hitam dan hati emas**. Semut hilang dalam gua gelap pada awal video, dan pada babak akhir hanya cahaya dari atas yang menampakkannya.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Orang yang betul-betul ikhlas, dia tak tahu pun bila dia ikhlas. | Hadiah ditinggalkan di pintu, hati emas menyala di belakangnya |
| 0:02.9 | Dan itulah keikhlasan yang sebenar. | Hati emas besar |
| 0:04.2 | Pernah dengar tak? | Telinga dan gelombang suara |
| 0:05.1 | Ikhlas ni seperti semut hitam | Semut besar berjalan |
| 0:07.0 | berjalan di atas batu hitam | Semut menjadi sewarna dengan batu |
| 0:08.7 | di dalam gua yang kelam. | Gua gelap, semut hampir hilang |
| 0:10.0 | Apa-apa dia buat, antara dia dengan Tuhan je. | Lelaki menadah tangan dalam cahaya |
| 0:12.3 | Jangan terlampau taksub nak tengok keikhlasan seseorang, nak menilai keikhlasan seseorang. | Kanta pembesar pada hati berkunci, kad markah |
| 0:16.2 | Tak perlu. | Kanta dipangkah |
| 0:17.0 | Itu bukan tanggungjawab kita. | Batu "NILAI HATI ORANG" dilepaskan |
| 0:18.6 | Itu bukan role kita. | Tanda nama "HAKIM HATI ORANG" jatuh |
| 0:20.1 | Itu bukan tugas kita. | Senarai tugas, "Baca hati" dipotong |
| 0:21.1 | Itu tugas Allah. | Hati-hati naik ke cahaya |
| 0:22.3 | So, apa perlu kita buat? | Lelaki angkat bahu |
| 0:23.2 | Kita buat yang terbaik kepada seseorang. Seseorang itu buat yang terbaik kepada kita. | Hadiah dan makanan bertukar tangan |
| 0:26.8 | Kita tak perlu ukur keikhlasan dia. | Pita ukur patah, hati berkunci |
| 0:28.8 | Kita kena ukur usaha dia. | Bata MASA, TENAGA, SABAR, HADIR di sebelah pembaris |
| 0:30.3 | Kalau kau rasa usaha lelaki tu bagi dekat kau, | Payung dalam hujan |
| 0:32.7 | kau rasa kau happy, kau rasa macam cukup lah. | Potret senyum, gelas penuh |
| 0:35.2 | Kau rasa sempurna. | Keping terakhir hati |
| 0:36.4 | Dan benda tu boleh buat kau tenang. Teruskan je lah. | Berjalan bersama |
| 0:38.6 | Tapi kalau usaha pun tak ada, lebih kepada kata-kata, | Pinggan kosong, buih janji |
| 0:41.2 | maka tinggalkan je lah. | Dia berlalu, buih pecah |
| 0:42.1 | Dan kita takkan tahu keikhlasan dan kejujuran seseorang, | Dua peti berkunci |
| 0:44.3 | melainkan hanya Allah yang Maha Esa. | Cahaya menampakkan semut dalam gua |

## Ubah

Dalam `generate.py`: teks di `S` (`*` = perkataan ditekankan), masa setiap perkataan di `TW` (ikut susunan perkataan dalam `S`), warna di `PAL`, imej di `art()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render penuh -> out/final.mp4
```
