# Panduan: Buku Rejab, Syaaban & Ramadan (20 Dis 2026)

Video panduan 49.9s (tanpa beg kuning, penutup "Boleh didapati di TikTok Shop"), 1080×1920, untuk buku *Rahsia Keajaiban & Kelebihan Bulan Rejab, Syaaban & Ramadan* (Abu Ahmad Yaasin, Pustaka Azhar, edisi kemas kini). Disambung dengan video "5 amalan Rejab" (tema Google Sheet 20/12) guna semula ilustrasi kartun dari [`amalan-rejab/`](../amalan-rejab/).

**Video siap:** [`buku-rejab-20dis-final.mp4`](buku-rejab-20dis-final.mp4)

| Babak | Kad | Gambar |
|---|---|---|
| Hook | Dah Tahu 5 Amalan Rejab? | kartun berbuka |
| Buku | Rejab, Syaaban & Ramadan | kulit depan + kartun Al-Quran |
| 1 | Sejarah & Keutamaan Rejab | isi kandungan + kartun solat |
| 2 | Hadis Sahih, Bukan Palsu | muka surat puasa sunat + kartun zikir |
| 3 | Kisah Israk Mikraj | muka surat 64–65 + kartun Al-Quran |
| 4 | Hikmah Ramadan | isi kandungan Ramadan + kartun berbuka |
| Penutup | Bacaan Sebelum Ramadan · Boleh didapati di TikTok Shop | kartun sedekah |

- Gambar 2–7: gambar buku diletak sebagai kad atas ilustrasi kartun (`compose.py`, baca gambar dari folder upload).
- VO: ElevenLabs Imran (`3jxi1CZwNEucz07D3nOw`), `eleven_v4`, dipercepat `atempo=1.07`.
- Render: `python3 ../templates/motion-scenes/generate.py . && npx hyperframes render --output out/final.mp4`

**Nota:** versi beg kuning asal (`buku-rejab-20dis-begkuning-v1.mp4`) kena violation TikTok Shop kerana bergantung pada gambar statik. Versi beg kuning perlu rakaman sebenar buku (atau klip Omni di Flow).
