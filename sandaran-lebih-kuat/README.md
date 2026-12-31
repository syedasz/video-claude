# Sandaran Yang Lebih Kuat (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 58s. Teks dan imej ikut masa sebutan voiceover. 16 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `sandaran-lebih-kuat-final.mp4`
- Suara: `audio/voiceover.mp3`, rakaman asal pengguna (muzik latar asal dikekalkan), aras kira-kira -16 LUFS, 2.5s senyap di hujung dibuang.
- Motif: **tali**. Tiang AYAH ialah sandaran dunia, tanglung ialah ilmu, tali ialah apa yang kita tahu tetapi tidak dipegang. Di hujung, tali menjadi tanda soal dan tanglung menjadi titiknya.
- Tiada teks pada 0:10.9–0:12.3 dan 0:13.7–0:15.0 kerana sebutan kurang jelas. Tambah dalam `S` babak ke-4 selepas disahkan.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Kalau ayah kita kaya, dia millionaire. | Ayah dan anak di hadapan rumah, syiling bertimbun |
| 0:04.7 | Dan... kita rebah, | Anak berjalan di titian, kemudian rebah |
| 0:08.4 | kita goyang. | Titian bergoyang |
| 0:10.8 | (tiada teks) | Anak jatuh ke belakang, ayah menyambut |
| 0:15.5 | Sebab apa? Sandaran kita kuat. | Anak bersandar pada tiang AYAH, kamera menjauh |
| 0:21.0 | Kenapa kita tak yakin bahawa Allah itu lebih kuat? | Tiang menjadi kecil di bawah langit luas dan cahaya |
| 0:24.4 | Sandaran yang lebih kuat. | Tali turun dari cahaya |
| 0:27.3 | Kenapa kita tak boleh pegang macam tu? | Tangan teragak-agak di hadapan tali |
| 0:30.2 | Dan yang saya katakan, | Berjalan dalam kabus dengan tanglung |
| 0:34.9 | kita tahu | Tanglung menyala |
| 0:36.6 | kenapa kita tak mampu berpegang dengan apa yang kita tahu. | Genggaman terlucut pada tali |
| 0:41.3 | Dan kita tahu | Buku bercahaya |
| 0:43.0 | kenapa kita tidak boleh yakin dengan apa yang kita tahu. | Teragak-agak di tepi tebing |
| 0:47.4 | Dan kita tahu | Banyak tanglung menyala |
| 0:49.0 | kenapa kita tak nak grab apa yang kita tahu. | Leka dengan telefon, tali di sebelah |
| 0:53.8 | Dan ini yang menjadi persoalan saya. | Tali menjadi tanda soal |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
