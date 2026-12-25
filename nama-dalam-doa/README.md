# EP04: Nama Pasangan dalam Doa Kita (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 53.7s. Siri SuaraJiwaAI "Indahnya Rumah Tangga", selepas [EP03](../sepinggan-nasi/). Teks dan imej ikut masa sebutan voiceover ElevenLabs (versi V1). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI dan tanpa HyperFrames.

- Hasil: `nama-dalam-doa-final.mp4`
- Suara: `audio/voiceover.mp3`. Suara sahaja, **tiada muzik latar**. Aras dinaikkan kepada kira-kira -16 LUFS dan 1.7s senyap ditambah di hujung.
- Motif: **benang kusut**. Kerisauan pasangan ialah simpulan, doa ialah benang cahaya yang menguraikannya menjadi hati.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Bilakah kali terakhir kita menyebut nama pasangan dalam doa, | Suami berdoa, kad "nama dia" |
| 0:04.0 | sambil mengingati sesuatu yang sedang merisaukan hatinya? | Potret isteri dengan benang kusut dalam fikiran |
| 0:08.8 | Mungkin esok suami akan menghadiri temu duga | Suami berdebar di depan pintu temu duga |
| 0:11.5 | setelah berbulan-bulan mencari kerja. | Kalendar dipangkah, surat ditolak |
| 0:14.1 | Mungkin isteri pula akan menerima keputusan peperiksaan yang diusahakannya sambil menguruskan anak-anak. | Buku, sampul keputusan, bayi dan anak |
| 0:20.2 | Kita tahu berapa malam dia berjaga. | Satu tingkap menyala, tujuh malam dikira |
| 0:22.7 | Kita juga tahu betapa besarnya harapan yang disimpan. | Bintang besar keluar dari balang kecil |
| 0:26.7 | Seusai solat nanti, luangkan sedikit masa. | Selepas solat, tasbih, jam |
| 0:30.0 | Mohonlah agar Allah melapangkan dadanya, | Simpulan di dada menjadi langit lapang |
| 0:32.7 | memudahkan urusannya dan mengurniakan apa yang terbaik buatnya. | Jalan berbelit menjadi lurus ke pintu bercahaya |
| 0:37.3 | Kemudian, bantulah dia bersedia. | Isteri hulur fail, senarai semak |
| 0:39.7 | Sediakan sarapan | Pinggan sarapan tersenyum |
| 0:40.8 | atau ambil giliran menghantar anak ke sekolah. | Ayah menghantar dua anak |
| 0:43.8 | Alangkah indahnya apabila orang yang paling tahu tentang kerisauan kita, | Suami isteri menguraikan simpulan bersama |
| 0:48.6 | juga orang yang bersungguh-sungguh mendoakan kita dalam diam. | Dua bilik, dua doa, bertemu di satu hati |

## Ubah

Dalam `generate.py`: teks dan masa sebutan di `S` (`*` = perkataan ditekankan), warna di `PAL`, imej di `art()`, simpulan di `kusut()` dan benang doa di `benang()`. `draw.py` ialah alat lukisan, `envelope.json` ialah kekuatan suara setiap frame.

```bash
pip install cairocffi numpy             # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet               # still setiap kad -> st/ (atau: sheet 9.5 43.2)
./build.sh audio/voiceover.mp3          # render -> out/final.mp4 (segmen sedia ada digunakan semula)
```
