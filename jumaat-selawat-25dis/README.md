# Peringatan Jumaat "Perbanyakkan Selawat": 25 Dis 2026 (15 Rejab 1448H), 30s

- Gambar: 6 ilustrasi Gemini
- Muzik: `bg_nasyid.mp3` (humming, tanpa alat muzik)
- Output: `jumaat-selawat-25dis-tanpa-vo.mp4` (**belum ada VO**, kredit ElevenLabs habis)
- Kelantangan nasyid dinaikkan ke 0.8 terus dalam `index.html`; `generate.py` akan kembalikan ke 0.3, sesuai bila VO dimasukkan
- Rujukan (perlu semakan sebelum post): Al-Ahzab: 56, HR Muslim, HR Abu Dawud

## Skrip VO (Imran `3jxi1CZwNEucz07D3nOw`, `eleven_v4`)

[warm, calm] Jumaat dah tiba... Dah selawat hari ini? ... Dalam Al-Quran, Allah menyuruh kita berselawat ke atas Nabi. ... Sekali kita berselawat, Allah balas sepuluh kali. ... Dan pada hari Jumaat, Nabi pesan, perbanyakkanlah selawat. ... Ucapan yang ringkas, tapi besar ganjarannya. ... Mulakan dengan sepuluh kali, sekarang.

Lepas VO dijana: simpan ke `assets/vo_raw.mp3`, jalankan `vo_chunks.py`, tambah `vo` pada setiap babak dalam `spec.json`, kemudian generate dan render semula.
