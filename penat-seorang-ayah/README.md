# Penat Seorang Ayah (motion teks + imej)

Video SuaraJiwaAI 9:16, 1080×1920, 30 fps, 45s. Teks dan imej ikut masa sebutan voiceover. 18 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `penat-seorang-ayah-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -17 LUFS.
- Motif: **kasut ayah**. Tapaknya nipis kerana dia mendahulukan kasut sekolah anak. Kasut itu tinggal apabila ayah sudah tiada, dan di hujung anak melangkah mengikut jejaknya.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Ayah jarang kata dia penat. | Ayah duduk di tangga, kasut di sebelah |
| 0:02.3 | Dia cuma duduk lama sedikit... sebelum buka kasut. | Jam berputar, sebelah kasut ditanggalkan |
| 0:05.5 | Kasut itu sudah nipis tapaknya. | Tapak kasut yang berlubang |
| 0:07.9 | Bila ditanya, dia kata... masih elok lagi. | Anak bertanya, ayah mengangkat tangan |
| 0:11.2 | Tapi kasut sekolah anak, tak pernah dia tangguhkan. | Kasut sekolah baharu, anak melompat |
| 0:14.5 | Pagi, dia keluar sebelum kita bangun. | Ayah keluar ketika matahari baru terbit |
| 0:17.2 | Malam, dia pulang selepas kita tidur. | Ayah menjenguk anak yang tidur |
| 0:20.1 | Ada risau yang dia simpan sendiri... | Bil dan keperluan disimpan ke dalam dada |
| 0:22.4 | supaya kita boleh ketawa di meja makan. | Keluarga ketawa di meja makan |
| 0:25.1 | Jadi malam ini, bila ayah pulang, | Ayah berjalan pulang pada waktu malam |
| 0:27.6 | sambut dia di pintu. | Anak berlari ke pintu |
| 0:29.0 | Ambil begnya. | Beg kerja bertukar tangan |
| 0:30.1 | Hulurkan segelas air. | Gelas terisi, dihulurkan kepada ayah |
| 0:31.6 | Dan cakap... terima kasih, ayah. | Anak memeluk ayah |
| 0:33.9 | Kalau ayah sudah tiada, | Kasut ayah yang tinggal, di bawah cahaya |
| 0:35.6 | sedekahkan Al-Fatihah. | Anak dewasa menadah tangan |
| 0:37.4 | Kerana setiap langkah kita hari ini... | Anak dewasa berjalan di atas jejak |
| 0:39.8 | bermula daripada langkah ayah. | Ayah memimpin anak kecil |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
