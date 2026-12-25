---
name: kisah-lidi-motion
description: Buat video motion kartun 2D 9:16 (30s, 5 babak) bertema keluarga, adab atau kehidupan, dengan anak panah pandangan mata, suara Melayu ElevenLabs dan muzik piano. Bukan untuk video promo produk.
---

# Kisah Lidi Motion

Video cerita pendek 30 saat, 1080x1920, 5 babak x 6 saat. Watak kartun kepala bulat, garisan hitam tebal, latar berwarna penuh, gerakan kamera dan anak panah pandangan mata. Semua dilukis dengan SVG dan `seek(t)`, bukan klip AI.

Contoh lengkap yang berfungsi: `assets/contoh_keluarga.html` ("Siapa Yang Kita Pandang?"). Salin dan ubah babak, jangan tulis enjin dari kosong.

## Bahasa (wajib)

- Bahasa Melayu yang sopan dan berbudi bahasa dalam skrip, caption, teks skrin dan balasan.
- **Jangan guna "kau", "aku" atau nada menyindir.** Guna "kita", "anda", "mereka", "anak kita".
- Mengajak, bukan menyalahkan: "Malam ini, pandanglah mata anak kita."

## 1. Skrip

Lima baris VO, satu setiap babak, 5 hingga 9 patah kata:

1. Situasi: dialog pendek dalam buih kata.
2. Masalah yang dilihat: dua garis pandangan bertentangan.
3. Akibat: babak paling perlahan dan sedih.
4. Ajakan: satu tindakan kecil malam ini.
5. Penutup yang hangat dan mudah diingati.

Pesan tambahan yang tidak dibaca diletakkan sebagai `Note` (label di atas skrin).

## 2. Suara (ElevenLabs)

1. `account_get_usage` dahulu, kemudian `creative_generate_speech` dengan `estimate_only: true`. Lebih kurang 0.5 kredit setiap aksara. Jika baki tidak cukup, pendekkan skrip dan beritahu pengguna.
2. Suara lalai: Adli Halim `tU0GyEckane0XuHHCxUb`, model `eleven_v4`, `generations_count: 1`. Akhiri setiap baris dengan `...` dan baris baharu supaya ada jeda.
3. Jangan panggil dua kali untuk cuba semula, kerana kredit ditolak setiap kali.
4. `creative_get_generations`, kemudian `curl -o vo.mp3 "<preview_url>"`.
5. `python3 scripts/align_voice.py pauses vo.mp3` untuk masa setiap frasa.

## 3. Lukis babak

Salin `assets/contoh_keluarga.html` ke `page.html` dan folder `assets/fonts` ke `fonts/` di sebelahnya. Teks caption guna fon Poppins yang dipasang pada sistem.

- `CAP`: caption setiap babak `[teks, mula, tamat]` dalam masa babak (0 hingga 6), 2 hingga 3 patah kata, ikut masa VO sebenar.
- `mk((W,G,shade)=>{...; return t=>{...}})`: satu babak. `W` ikut kamera, `G` tetap pada skrin.
- `cam(W,x,y,zoom)`: titik fokus dan zum.
- `Room(W)`, `Sofa(W)`, `Table(W)`, `Paper(W)`, `Phone(...)`: latar dan prop. Tambah prop baharu ikut gaya sama (`...O(10)` untuk garisan).
- `Person(W,'ayah'|'alia',pose)`: pose `'sofa'`, `'floor'` atau kosong untuk berdiri. `set({x,y,look:[x,y],tilt,mouth:'flat|smile|open|sad|o',brow,lid,happy,cheek,blue,hl,hr,bend,walk,dir})`. `brow:-1` = sedih/risau. `hl` dan `hr` ialah sasaran tangan relatif kepada pinggul; siku keluar secara lalai.
- `Gaze(W,warna)(dari,ke,p,t,[rx,ry])`: anak panah pandangan. Merah = teralih, kuning = menanti, hijau = bertemu. `[1,1]` sembunyikan bulatan.
- `Bubble`, `Note`, `Cap`: teks. Caption pada y=1500, label pada y=290.

Watak dan jalan cerita mesti asli. Jangan tiru watak saluran lain. Jika topik tidak sesuai dengan ruang tamu, lukis latar baharu.

## 4. Semak, kemudian render sekali

```
bash scripts/preview.sh page.html out "0.4 2 3.5 7 10 13.5 16.5 19 20 22.5 25.5 29"
```

Lihat `out/sheet.jpg`: tangan melintang badan, prop terapung, teks terpotong, kening nampak marah. Baiki dahulu, kemudian:

```
python3 scripts/render.py page.html out/v.mp4 5 6
```

## 5. Audio

1. Ubah akor dan masa SFX (loceng, tapak kaki, detik jam) dalam salinan `scripts/music.py` ikut babak, kemudian jalankan untuk dapat `music.wav`. Jika kandungan Islamik, guna muzik latar yang sesuai dengan klip Islamik.
2. Letak VO pada babak: `python3 scripts/align_voice.py mux out/v.mp4 vo.mp3 out/vo.mp4 "0:1.3@1.0" ...` (mula:tamat@letak). Setiap baris mesti tamat sebelum babak seterusnya.
3. `bash scripts/mix.sh out/vo.mp4 music.wav out/<Nama>_30s.mp4`. Skrip ini juga buat salinan `_drive.mp4` yang kecil.

## 6. Simpan dan rekod

- **Chat:** hantar MP4 penuh dengan SendUserFile, bersama caption TikTok dan hashtag.
- **Google Drive:** folder **Kisah Lidi Motion**. Muat naik salinan `_drive.mp4` jika fail penuh melebihi 7 MB.
- **Google Sheet:** `Monitor Posting - Kisah Lidi Motion` dalam folder sama. Tambah baris baharu dalam tab Posting (B hingga F, status TikTok dan Shorts "Belum post"). Jangan ganti formula lajur A dan S.
- **GitHub:** repo `syedasz/video-claude`. Buat folder `<nama-video>/` berisi `page.html`, `vo.mp3`, video akhir dan README, tambah satu baris dalam README utama, commit dan push jika pengguna minta.
- Beritahu kredit ElevenLabs yang digunakan.
