# Laburlah Duit Lebihan (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 40s. Teks dan imej ikut masa sebutan voiceover. 19 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `labur-duit-lebihan-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -16.7 LUFS.
- Motif: **sampul dan benih**. Sampul ialah duit ikut keperluan, syiling ialah benih, pokok ialah pelaburan. Pokok boleh tumbang, tetapi rumah tetap berdiri kerana hanya sampul LEBIHAN yang ditanam.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Duit beras... jangan dijadikan duit pelaburan. | Tangan mengambil syiling dari guni beras, kemudian syiling dipulangkan |
| 0:03.8 | Duit sewa. | Rumah dan sampul SEWA |
| 0:04.9 | Duit susu anak. | Botol susu terisi, bayi tidur, sampul SUSU |
| 0:06.2 | Duit belanja sekolah. | Anak berjalan, beg dan sampul SEKOLAH |
| 0:07.6 | Itu duit untuk hidup, | Keluarga makan bersama |
| 0:09.3 | bukan untuk diuji. | Tiga sampul di atas papan yang goyang |
| 0:11.1 | Pelaburan boleh naik dan boleh juga turun. | Syiling naik dan turun pada graf |
| 0:14.1 | Kalau ia jatuh hari ini, | Syiling jatuh dan retak |
| 0:15.9 | anak kita tetap perlu makan malam ini. | Mangkuk kosong pada waktu malam, kemudian terisi |
| 0:18.6 | Jadi, asingkan dulu. | Syiling masuk ke sampul BELANJA, KECEMASAN, LEBIHAN |
| 0:20.5 | Cukupkan keperluan rumah. | Beras, susu dan beg ditanda siap |
| 0:22.2 | Sediakan simpanan kecemasan. | Payung melindungi sampul KECEMASAN daripada hujan |
| 0:24.3 | Kalau masih ada lebihan, | Sampul LEBIHAN dibuka |
| 0:25.8 | barulah melabur... | Syiling ditanam dan bertunas |
| 0:27.0 | dengan jumlah yang kita sanggup rugi. | Sampul BELANJA dikunci, tiga syiling di tangan menjadi pudar |
| 0:29.6 | Supaya kalau pokok itu tumbang, | Pokok tumbang dalam ribut |
| 0:31.8 | rumah kita tetap berdiri. | Rumah dan keluarga selamat |
| 0:34.3 | Laburkan duit lebihan. | Syiling dari sampul LEBIHAN menjadi pokok |
| 0:36.0 | Bukan ketenangan keluarga. | Keluarga bersama |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
