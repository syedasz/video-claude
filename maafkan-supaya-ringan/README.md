# Maafkan, Supaya Hati Ringan (motion teks + imej)

Video SuaraJiwaAI 9:16, 1080×1920, 30 fps, 46s. Teks dan imej ikut masa sebutan voiceover. 17 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `maafkan-supaya-ringan-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -17 LUFS.
- Motif: **burung dalam sangkar**. Burung merah ialah hati, sangkar ialah dendam yang disimpan. Memaafkan ialah membuka pintunya. Di hujung, burung hinggap di bahu dan sangkar kosong ditumbuhi bunga.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Ada luka... | Sangkar berisi burung di dalam dada |
| 0:01.3 | yang orang lain sudah lupa, | Orang yang melukai berlalu dengan senang hati |
| 0:03.2 | tapi kita masih simpan. | Memeluk sangkar pada waktu malam |
| 0:05.1 | Kita ulang kata-katanya. | Kata-kata tajam berputar di kepala |
| 0:07.0 | Kita ingat wajahnya. | Wajahnya dalam gelembung fikiran |
| 0:08.7 | Dan setiap malam, hati kita terkurung di tempat yang sama. | Burung berulang-alik dalam sangkar, bulan bergerak |
| 0:12.9 | Memaafkan bukan bermakna apa yang dia buat itu betul. | Pasu pecah, tanda betul bertukar menjadi pangkah |
| 0:16.3 | Bukan juga bermakna kita mesti kembali seperti dulu. | Jambatan putus yang tidak disambung semula |
| 0:19.3 | Kita boleh memaafkan... dan masih menjaga jarak. | Mengangkat tangan dari sebalik pagar berbunga |
| 0:22.9 | Memaafkan ialah membuka pintu sangkar, | Tangan membuka pintu sangkar |
| 0:26.0 | supaya hati kita sendiri yang bebas. | Burung terbang ke arah cahaya |
| 0:28.7 | Kalau hari ini belum mampu, tak apa. | Pintu terbuka, burung belum keluar, dia duduk menemani |
| 0:31.1 | Mulakan dengan satu doa. | Menadah tangan di atas sejadah |
| 0:33.0 | Ya Allah, lapangkanlah hatiku. | Awan terbuka, cahaya turun |
| 0:35.6 | Perlahan-lahan, yang berat menjadi ringan. | Sangkar di tangan menjadi sehelai bulu |
| 0:38.8 | Maafkan... bukan kerana dia layak. | Orang itu berlalu, burung di bahu |
| 0:41.5 | Tapi kerana hati kita layak tenang. | Duduk di bawah pokok, sangkar kosong berbunga |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
