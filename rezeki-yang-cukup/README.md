# Rezeki Yang Cukup (motion teks + imej)

Video SuaraJiwaAI 9:16, 1080×1920, 30 fps, 45s. Teks dan imej ikut masa sebutan voiceover. 18 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `rezeki-yang-cukup-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -17 LUFS.
- Motif: **tingkap**. Mula-mula kita memandang rezeki orang melalui tingkap (dan telefon), kemudian menoleh ke dalam rumah sendiri. Babak akhir ialah tingkap rumah kita, dengan keluarga di dalamnya.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Kita selalu nampak rumah orang lebih terang... | Ayah memandang rumah jiran yang terang |
| 0:02.8 | sampai terlupa, lampu rumah kita pun menyala. | Lampu rumah sendiri menyala di belakangnya |
| 0:06.2 | Kawan tukar kereta baharu. | Kereta berkilat dilihat melalui tingkap |
| 0:08.0 | Jiran ubah suai rumah. | Tingkat dua dipasang, dilihat melalui tingkap |
| 0:09.8 | Kita belek telefon... | Skrin telefon penuh dengan rezeki orang |
| 0:11.2 | lalu rasa diri ketinggalan. | Ayah duduk, tingkap orang lain menjauh |
| 0:13.2 | Tapi cuba toleh ke belakang. | Ayah berpaling, cahaya dari dalam rumah |
| 0:15.4 | Ada nasi di atas meja. | Nasi panas di bawah lampu |
| 0:17.1 | Ada anak yang berlari ke pintu. | Anak berlari kepada ayah di pintu |
| 0:19.1 | Ada pasangan yang menunggu kita pulang. | Isteri melambai dari tingkap |
| 0:21.6 | Dahulu, semua ini pernah kita minta dalam doa. | Berdoa di atas sejadah, tiga nikmat muncul |
| 0:25.4 | Cukup bukan bermakna berhenti berusaha. | Ayah terus melangkah pergi bekerja |
| 0:28.4 | Cukup ialah... kita berusaha, tanpa lupa bersyukur. | Menyiram pokok sehingga berbuah hati |
| 0:32.3 | Malam ini, sebelum tidur, | Ayah berbaring, bulan di tingkap |
| 0:34.2 | sebut tiga nikmat yang kita ada. | Tiga tingkap menyala: nasi, anak, isteri |
| 0:36.4 | Alhamdulillah. | Menadah tangan dalam cahaya |
| 0:37.9 | Rezeki orang, kita doakan. | Doa menjadi hati yang terbang ke rumah jiran |
| 0:40.2 | Rezeki kita... kita syukuri. | Keluarga di tingkap rumah sendiri |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
