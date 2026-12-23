# Rezeki Bukan Duit Semata-mata (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 95s. Teks dan imej ikut masa sebutan voiceover untuk isteri: bersangka baik dengan takdir Allah dan rasa cukup dengan apa yang ada. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `rezeki-bukan-duit-final.mp4`
- Motif: **cahaya emas** = rezeki. Ia turun dari langit, masuk ke dalam balang satu demi satu, dan balang itu penuh pada "rasa cukup".
- Kod warna: ungu = resah, biru = ketentuan Allah, hijau = tenang dan usaha, merah jambu = suami isteri, kuning = rumah dan anak, merah = dunia luar, senja = syukur

| Mula | Teks | Imej | Gerakan |
|---|---|---|---|
| 0:00.0 | Suami baik, tapi belum luck bab rezeki, dah makan tahun. | Suami, isteri, dompet, kalendar | Dompet kosong ditonggeng, helaian tahun terbang |
| 0:05.0 | Kena belajar faham. Rezeki tu yang tentukan Allah. | Isteri dan buku | Buku terbuka, cahaya turun |
| 0:08.0 | Bukan awak, bukan anak awak, bukan orang lain. | Tiga potret | Dipangkah satu demi satu, kemudian cahaya |
| 0:12.1 | Selagi kita bernyawa, rezeki belum lagi habis. | Garis nadi dan jantung | Berdenyut, cahaya turun tanpa henti |
| 0:16.8 | Bersangka baik dengan Allah. / Bukan bersangka buruk dengan suami. | Awan fikiran | Awan cerah, lalu awan ribut ditolak keluar |
| 0:20.4 | Cadangan saya, belajar untuk faham agama. | Isteri membaca, rehal | Cahaya naik dari buku |
| 0:23.5 | Ramai orang fikir rezeki ni duit. / Tak! | Hujan duit, syiling RM | Syiling berpusing jadi hati, rumah, anak |
| 0:26.5 | Macam-macam cara Allah beri rezeki. | Payung terjun | Hati, rumah, makanan, anak, ilmu turun |
| 0:28.8 | Tak bagi duit, kesenangan... tapi ketenangan. | Dompet, rumah dan kereta, rumah malam | Duit terbang, impian pudar, lampu rumah menyala |
| 0:35.6 | Tak pernah mencapap. Dia pandang awak je. | Suami berjalan | Yang lain berlalu, garis pandangan ke isteri |
| 0:40.5 | Seorang lelaki bertanggungjawab. | Payung dalam hujan | Hujan tak kena keluarga |
| 0:42.1 | Rezeki dari segi anak. / cekadak / McDonald's | Anak, anak orang lain | Melompat, lalu awan burger dan kentang |
| 0:47.6 | Tak kisah, dia melantak je. | Meja makan | Nasi menyusut |
| 0:49.7 | Dapat kerja, walaupun pendapatan tak cukup. | Bandar pagi, balang syiling | Berjalan ke kerja, syiling separuh balang |
| 0:56.0 | Dalam rumah tangga awak, semuanya cukup. | Keratan rumah | Lampu menyala, tanda betul |
| 0:59.8 | Satu rezeki. / berusaha dan mencuba | Balang, tangga | Cahaya masuk, naik, tergelincir, cuba lagi |
| 1:05.8 | Suami narsis. / Biawak hidup. | Cermin dan mahkota, biawak atas sofa | Mahkota muncul, biawak muncul dari bawah selimut |
| 1:13.0 | Bukan buruk sangka. / Bersangka baik dengan takdir Allah. | Kanta pembesar | Bayang gelap jadi suami sebenar |
| 1:18.1 | Yang memberi rezeki, yang Maha Memberi adalah Allah. | Kampung waktu malam | Setiap rumah menyala |
| 1:20.9 | Sifat qanaah, sentiasa rasa cukup. | Isteri dan balang | Balang penuh |
| 1:26.8 | Jangan tengok yang tak ada. / Tengok yang ada. | Impian pudar, keluarga | Kamera beralih |
| 1:29.1 | Bersyukur. Takkan berkekalan. Amin. | Keluarga menghadap senja | Matahari terbenam, daun gugur |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`. Masa setiap perkataan dikira automatik dalam julat mula dan tamat kad. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet          # still setiap kad -> st/ (atau: sheet 26.2 72.6)
./build.sh audio.mp3               # render penuh -> out/final.mp4
```

Fail audio asal tidak disimpan berasingan dalam repo.
