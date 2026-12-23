# Block Dengan Kasih Sayang (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 85s. Teks dan imej ikut masa sebutan voiceover tentang menjauhi hubungan yang melukakan dan mengecilkan circle. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `block-dengan-kasih-sayang-final.mp4`
- Motif: **benang merah** = hubungan. Ia kusut, tegang, terurai, dilepaskan, lalu menjadi circle kecil.
- Kod warna: ungu = resah, biru = Tuhan tahu / doa, merah jambu = kasih sayang, hijau = lindungi diri dan tenang, merah = marah, jingga = keluarga

| Mula | Teks | Imej | Gerakan |
|---|---|---|---|
| 0:00.0 | Ada orang... nak delete, jauhi, block / dia fikir pula. | Telefon dan jari | Butang menyala bila disebut, jari berundur |
| 0:04.8 | "Nanti Tuhan murka saya." / "Tak masuk syurga... putuskan silaturahim." | Awan fikiran, dua orang memegang benang | Kilat pada kata kunci, benang tegang |
| 0:10.2 | Tak boleh macam tu. / Kita fikir satu benda. | Benang kusut di kepala | Terurai jadi satu garis dan cahaya |
| 0:13.0 | Tuhan tu Maha Adil, Maha Saksama. | Neraca | Berayun sampai seimbang |
| 0:16.0 | Tuhan tahu apa dalam hati kita. | Pintu pada hati | Pintu terbuka pada "hati" |
| 0:18.4 | Trauma / sakitnya hati / mimpi ngeri | Bayang besar, hati luka, katil | Cahaya turun, plaster dilekat, bayang muncul satu demi satu |
| 0:25.2 | Betapa peritnya kita tempuh kehidupan. / Tuhan tahu. | Mendaki memikul batu dalam hujan | Hujan berhenti, batu diletakkan |
| 0:29.5 | Jadi, block dia. / Delete dia. / Dengan niat kasih sayang. | Telefon | Butang ditekan, hati mekar dari skrin |
| 0:32.7 | Ya Allah... delete, block, jauhkan diri. | Lelaki berdoa | Satu tanglung dilepaskan setiap ayat |
| 0:36.8 | Bukan sebab benci, tapi kasih sayang. | Hati terbakar | Api padam, hati didakap |
| 0:40.9 | Aku sayang diri aku. / tercedera / emosi / psikologi | Kubah pelindung | Anak panah melantun, ribut dan kusut tertahan di luar |
| 0:48.7 | Dan juga, aku sayang dia. | Dua orang | Hati dihulurkan |
| 0:50.6 | kasar / mengamuk / negatif | Kata-kata berduri | Membesar pada setiap kata kunci |
| 0:56.0 | Nanti konflik makin teruk. | Bola kusut di cerun | Bergolek dan membesar |
| 0:58.5 | Sayang diri kita, diri dia, block, jauhkan diri. / I love myself. | Dua pulau | Benang dilepaskan, pulau menjauh |
| 1:05.9 | Hidup tenang / konflik / benda buruk | Bot di laut | Awan pergi, laut tenang |
| 1:12.7 | Masuklah gua kita. Tenanglah. Damailah. | Gua dan unggun api | Masuk, duduk, bernafas |
| 1:17.5 | Kecilkan circle kita. / Happy dengan anak isteri. | Circle dan keluarga | Circle mengecil, keluarga muncul |
| 1:21.9 | Jangan besar sangat circle. Nanti banyak luka. | Circle ramai orang | Circle membesar, hati terkena panah |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`. Masa setiap perkataan dikira automatik dalam julat mula dan tamat kad. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet          # still setiap kad -> st/ (atau: sheet 12.8 24.3)
./build.sh audio.mp3               # render penuh -> out/final.mp4
```

Fail audio asal tidak disimpan berasingan dalam repo.
