# Ayah, Rindu (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 53.7s, ikut rentak lagu *Ayah.. Aku Rindu Padamu* (Mawi). Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `ayah-rindu-senyap.mp4` (**tanpa audio**; lagu berhak cipta tidak disimpan dalam repo awam ini)
- Potongan lagu: 1:13.6 hingga 2:07.3
- Rentak: ~130 BPM (0.4614s setiap beat), babak 8 atau 16 beat, beat pertama 0.6s
- Teks skrin ditulis baharu ikut tema, bukan lirik.

| Mula | Tajuk | Teks | Imej | Gerakan |
|---|---|---|---|---|
| 0:00.6 | AYAH | Tangan pertama yang ajar aku melangkah. | Ayah memimpin anak ke arah senja | Selangkah setiap 2 beat, matahari berdenyut |
| 0:08.0 | BASIKAL | Dunia paling luas, dari tempat duduk belakang. | Anak membonceng basikal ayah | Roda, kayuhan dan pokok bergerak |
| 0:11.7 | BAHU | Dari atas sini, langit nampak dekat. | Anak di bahu ayah, main wau | Wau melayang, badan berayun |
| 0:15.4 | RINDU | Aku duduk seorang. Air ingat kita berdua. | Seorang di jeti, dua pantulan di air | Pantulan ayah timbul selepas beat ke-4 |
| 0:22.7 | SELIPAR | Masih di tangga. Tiada siapa sampai hati alihkan. | Selipar ayah waktu hujan | Selipar kecil jatuh pada beat 3 dan 4 |
| 0:26.4 | KOPI | Aku bancuh dua. Satu sejuk sendiri. | Dua cawan, satu kerusi kosong | Wap cawan kedua hilang perlahan |
| 0:30.1 | CERMIN | Makin aku berusia, makin nampak wajah ayah. | Anak bercermin | Pantulan bertukar jadi ayah |
| 0:37.5 | KERUSI | Berayun perlahan, macam baru ditinggalkan. | Kerusi malas, songkok, radio lama | Kerusi berayun ikut beat |
| 0:41.2 | GILIRAN | Kini aku yang memimpin. Ayah masih mengiringi. | Dua orang berjalan, tiga bayang | Bayang ketiga (bersongkok) muncul |
| 0:44.9 | DOA | Yang tak sempat dipeluk, aku peluk dalam doa. | Menadah tangan di bawah bintang | Cahaya naik satu demi satu jadi buruj ayah dan anak |

## Ubah

Dalam `generate.py`: teks, warna, panjang babak dan peralihan di `SC`, imej di `art()`, mula potongan lagu di `CLIP`. Enjin lukisan dan gerakan huruf dikongsi dari `../rumah-mak/generate.py`.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font TeX Gyre Bonum dan Lora
python3 generate.py sheet 0.7      # satu still setiap babak pada 70% babak -> st/
./build.sh lagu.m4a                # out/final.mp4 (dengan lagu) dan out/senyap.mp4
```

## Muat naik ke TikTok

Guna versi senyap dan tambah lagu dari pustaka bunyi TikTok, mula pada 1:13.6, supaya lagu berlesen dan rentak kena.
