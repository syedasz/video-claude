# Mula Semula, Tak Pernah Terlambat (motion teks + imej)

Video SuaraJiwaAI 9:16, 1080×1920, 30 fps, 44s. Teks dan imej ikut masa sebutan voiceover. 18 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `mula-semula-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -16.7 LUFS.
- Motif: **buku dan garisan pensel**. Buku ialah diri kita, halaman comot ialah kegagalan lama, dan satu garisan kecil menjadi jalan yang dilalui sehingga ke matahari terbit.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Tahun lepas, ada rancangan yang tak jadi. | Duduk di antara kertas yang dironyok |
| 0:03.1 | Ada janji pada diri... yang tak sempat kita tunaikan. | Senarai janji yang belum ditanda, menjadi lusuh |
| 0:06.9 | Tak apa. Satu halaman yang comot, | Halaman buku diconteng |
| 0:09.3 | tak merosakkan seluruh buku. | Halaman diselak, yang berikutnya bersih |
| 0:11.3 | Kita tak perlu tunggu hari Isnin. | Kalendar ISNIN dipangkah |
| 0:13.1 | Tak perlu tunggu semangat datang dulu. | Menunggu di hentian SEMANGAT, kemudian bangun berjalan |
| 0:15.3 | Ambil pensel. | Tangan mengambil pensel |
| 0:16.3 | Lukis satu garisan kecil. | Pensel melukis garisan pertama |
| 0:18.2 | Hari ini, jalan sepuluh minit. | Berjalan di atas garisan, jam bergerak 10 minit |
| 0:20.2 | Esok, baca satu muka surat. | Duduk membaca, satu halaman ditanda |
| 0:22.2 | Lusa, simpan satu ringgit. | RM1 masuk ke dalam tabung |
| 0:24.3 | Kalau terlepas sehari, jangan koyakkan buku. | Satu hari kosong, tangan hampir mengoyak, dipangkah |
| 0:27.2 | Sambung sahaja... di baris yang seterusnya. | Garisan baharu disambung di baris bawah |
| 0:30.2 | Ada orang mula pada usia dua puluh. | Anak muda melangkah dari papan 20 |
| 0:32.7 | Ada yang mula pada usia lima puluh. | Lelaki bersongkok melangkah dari papan 50 |
| 0:34.9 | Allah tetap nampak setiap usaha. | Melukis seorang diri pada waktu malam, di bawah cahaya langit |
| 0:37.5 | Mula perlahan. Mula takut-takut. | Mengimbang badan di atas garisan |
| 0:39.8 | Asalkan... kita mula. | Garisan menaik ke arah matahari terbit |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
