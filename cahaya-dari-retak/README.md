# Cahaya Dari Retak (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 68.1s, ikut rentak lagu tentang mencari cahaya dan diterima seadanya. Semua ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `cahaya-dari-retak-final.mp4` (TikTok, 68.1s) dan `cahaya-dari-retak-shorts.mp4` (YouTube Shorts, 57.7s)
- Lagu: Jalan Pulang, Rabbani (cover)
- Rentak: ~152 BPM (0.395s setiap beat), 19 babak × 8 beat (3.16s), hentakan pertama 0.84s. Babak petikan dan babak akhir lebih panjang.
- Motif: **balang tanah yang retak**. Cahaya disorok kerana malu pada retak, kemudian retak itu yang menerangi jalan orang lain.
- Teks skrin ditulis baharu ikut tema lagu, bukan lirik.
- Bunyi outro aplikasi selepas 68s dibuang. Aras -14 LUFS.

| Mula | Tajuk | Teks | Imej | Gerakan ikut beat |
|---|---|---|---|---|
| 0:00.0 | GELAP | Malam ini aku berjalan tanpa lampu. | Balang retak berjalan di padang gelap | Satu langkah setiap beat |
| 0:04.0 | CARI | Satu cahaya kecil pun sudah cukup. | Cahaya kecil di langit, balang menunjuk | Cahaya berdenyut ikut beat |
| 0:07.2 | FAJAR | Malam paling panjang pun ada hujungnya. | Matahari terbit di belakang bukit | Matahari naik sepanjang 6 beat |
| 0:10.3 | DAKAP | Hangatnya sampai, walau tak kupinta. | Jalur cahaya melingkari balang | Jalur melilit satu demi satu |
| 0:13.5 | IKUT | Selangkah dahulu. Lepas itu, selangkah lagi. | Mengikut kelip-kelip, jejak bercahaya | Satu tapak bercahaya setiap beat |
| 0:16.6 | KOSONG | Datang pun dengan tangan kosong. | Dua tangan dibuka, kosong | Tangan terbuka pada beat 1 |
| 0:19.8 | BEZA | Yang lain semua elok. Aku tidak. | Rak balang elok, satu yang retak | Balang melompat masuk, semua menoleh pada beat 4 |
| 0:23.0 | PECAH | Ada hari yang pernah jatuh. | Retak dari dekat, serpihan jatuh | Satu retakan dan gegaran setiap beat |
| 0:26.1 | TUTUP | Kubalut kemas, supaya tiada siapa tahu. | Balang dibalut kain | 3 balutan dalam 5 beat |
| 0:29.3 | SEGAN | Cahaya itu ada. Aku yang menyorok. | Bersembunyi di bawah kotak, cahaya terlepas keluar | Kotak diangkat, kemudian ditutup semula |
| 0:32.4 | SEPI | Bangku ini muat untuk dua. | Duduk seorang di bangku dalam hujan | Kaki berayun, hujan turun |
| 0:35.6 | PINTU | Dari jauh kunampak: ia tak berkunci. | Pintu di atas tangga, sedikit terbuka | Pintu dan cahaya berdenyut |
| 0:38.8 | MASUK | Belum sempat mengetuk, sudah dibuka. | Pintu terbuka luas, cahaya keluar | Pintu dibuka pada beat 0.5, balang melompat |
| 0:41.9 | JALAN | Sejauh mana pun, ada jalan balik. | Jalan berliku menuju rumah | Satu lampu menyala setiap beat |
| 0:45.1 | SAMPAI | Lambat pun, tetap disambut. | Balang lain menyambut di rumah | Berjalan masuk, konfeti pada beat 4.5 |
| 0:48.2 | TUMBUH | Di tempat yang retak, ada yang bercambah. | Pokok dan bunga tumbuh dari retak | Batang naik 5 beat, bunga kembang pada beat 5 |
| 0:51.4 | (petikan) | Rupa-rupanya... dari retak itulah cahaya keluar. | Bilik gelap, cahaya retak jadi bintang | Sinar memancar, bintang muncul dari beat 7 |
| 0:57.7 | KITA | Semua orang ada retaknya. | Enam balang, semua ada retak | Satu balang menyala setiap beat |
| 1:00.9 | TERANG | Kongsikan dengan dia yang masih mencari. | Ramai balang bercahaya menuju rumah | Balang muncul satu demi satu, pudar di hujung |

## Ubah

Dalam `generate.py`: teks di `S`, warna di `PAL`, rentak di `T0` dan `BT`, imej di `art()`.

```bash
pip install cairocffi numpy        # perlu juga ffmpeg, font Lora dan Poppins
python3 generate.py sheet 6.5      # satu still setiap babak pada beat ke-6.5 -> st/
./build.sh lagu.mp3                # render penuh -> out/final.mp4
```

Fail lagu asal tidak disimpan berasingan dalam repo.
