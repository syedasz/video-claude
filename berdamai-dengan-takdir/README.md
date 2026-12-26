# Berdamai Dengan Takdir (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 82s. Teks dan imej ikut masa sebutan voiceover. 22 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `berdamai-dengan-takdir-final.mp4`
- Suara: `audio/voiceover.mp3`. Audio asal dikekalkan, termasuk muzik latar perlahan yang memang ada dalam rakaman. Aras kira-kira -16 LUFS dan 1.5s senyap ditambah di hujung.
- Motif: **perahu kecil**. Laut ialah takdir, "dua elemen" ialah dua dayung (terima, sangka baik), dan laut menjadi tenang di hujung.
- 1:02.6 hingga 1:04.1: sebutan "menamatkan riwayat kau sendiri" sengaja tidak dipaparkan sebagai teks atau gambar.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Apa pun jadi dalam hidup kau, semua orang akan melalui kesakitan, bukan kau sorang saja. | Perahu kecil dalam hujan, kemudian banyak perahu lain muncul |
| 0:04.2 | Yang penting, jangan berputus asa dengan setiap nikmat yang Allah bagi. | Tunas tumbuh di tanah merekah, titisan cahaya |
| 0:08.6 | Itu saya cakap, ramai orang dia tulis kat Threads: berdamai dengan takdir, berdamai dengan takdir. | Telefon penuh hantaran "berdamai dengan takdir" |
| 0:13.8 | Tapi tak ramai orang yang mempraktikkan. | Ramai memegang telefon, seorang sahaja menyalakan tanglung |
| 0:16.6 | Apakah itu berdamai dengan takdir? | Perahu dalam kabus, tanda soal |
| 0:18.5 | Kalau kita nak sembang tentang berdamai dengan takdir ni, ada dua elemen yang kita kena praktikkan. | Dua dayung: 1 TERIMA, 2 SANGKA BAIK |
| 0:23.5 | Satu, belajar menerima takdir yang terjadi dengan hati yang terbuka. | Hati berkunci dibuka, cahaya keluar |
| 0:28.3 | Yang kedua, kena belajar bersangka baik dengan takdir seterusnya. | Awan beralih, matahari di hadapan perahu |
| 0:32.0 | Kalau kau ditinggalkan ataupun kau dikhianati oleh jantan tak guna, | Dia ditinggalkan, hati terbelah |
| 0:36.7 | bukannya kau kena minta doa dekat Allah, "Ya Allah, matikan rasa dalam hati aku ni." Bukan. | Api rasa dalam hati dipadamkan, dipangkah |
| 0:40.9 | Cara dia, kau kena belajar terima. | Dua tangan menyambut hati yang retak |
| 0:42.7 | walaupun dalam keadaan sedih, walaupun dalam keadaan sakit, walaupun dalam keadaan kecewa. | Potret dalam hujan: sedih, sakit, kecewa |
| 0:47.4 | Dan kau kena bersangka baik dengan takdir Allah seterusnya. | Mendayung ke arah matahari |
| 0:50.8 | Kalaupun Allah dah pisahkan kau daripada jantan tak guna tu, | Tali dua perahu terputus, perahu lelaki hanyut ke ribut |
| 0:54.5 | itu satu bentuk rahmat, kasih sayang Allah. | Hujan cahaya, bunga berkembang |
| 0:56.8 | Sebab Allah nampak dan Allah tahu. | Peta dari atas: jalan ribut dan jalan cahaya |
| 0:58.3 | Kalau kau teruskan lagi hubungan ni, silap-silap kau akan hilang kewarasan akal. | Fikiran makin kusut |
| 1:04.1 | So Allah nampak dah. Jadi Allah nak selamatkan kau. | Rumah api menyuluh perahu dalam ribut |
| 1:06.3 | Dan itulah maksud saya bersangka baik. | Awan gelap beralih, matahari muncul |
| 1:08.3 | Bersangka baik dengan takdir seterusnya. Pasti Allah akan aturkan | Bintang berselerak disusun menjadi laluan |
| 1:12.6 | orang yang jauh lebih baik daripada orang yang kau bertemu tu. | Perahu lain datang dengan tanglung menyala |
| 1:15.8 | Satu hari nanti, barulah betul kita berdamai dengan takdir. Amin. | Laut tenang, matahari terbit |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL` dan `LAUT`, imej di `art()`, perahu di `perahu()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
