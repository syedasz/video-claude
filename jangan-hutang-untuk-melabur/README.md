# Jangan Berhutang Untuk Melabur (motion teks + imej)

Video 9:16, 1080×1920, 30 fps, 42s. Teks dan imej ikut masa sebutan voiceover. 17 babak ilustrasi vektor dilukis dengan kod (Python + cairo), tanpa imej AI.

- Hasil: `jangan-hutang-untuk-melabur-final.mp4`
- Suara: `audio/voiceover.mp3`, suara AI ElevenLabs "Imran - Malay Calm Narrator" (eleven_v4), dicampur dengan muzik latar yang disintesis oleh `muzik.py`. Aras kira-kira -16.7 LUFS.
- Motif: **batu dalam beg pendaki**. Batu ialah hutang dan ansuran, bukit ialah perjalanan kewangan. Batu dipecahkan di tengah cerita, dan di hujung keluarga mendaki bersama dengan beg yang ringan.

| Mula | Teks | Imej |
|---|---|---|
| 0:00.0 | Untung belum pasti... tapi hutang, sudah pasti. | Syiling samar bertanda soal, batu HUTANG jatuh |
| 0:04.4 | Bila kita berhutang untuk melabur, | Ayah menerima duit pinjaman, batu masuk ke dalam beg |
| 0:06.5 | kita mula mendaki... dengan batu di bahu. | Mendaki, batu bertambah dalam beg |
| 0:09.5 | Kalau pelaburan naik, ansuran tetap perlu dibayar. | Anak panah naik, kalendar dicap ANSURAN |
| 0:12.9 | Kalau pelaburan turun, ansuran tetap datang. | Anak panah turun, kalendar tetap dicap ANSURAN |
| 0:15.8 | Bulan depan... dan bulan seterusnya. | Kalendar bertambah, batu bertimbun |
| 0:18.5 | Yang menanggung bukan kita seorang. | Seluruh keluarga menjunjung batu HUTANG |
| 0:20.7 | Pasangan turut risau. | Isteri menghadap bil pada waktu malam |
| 0:22.3 | Anak turut terasa. | Anak dengan bola kempis, ayah berlalu dengan beban |
| 0:23.8 | Jadi, jangan terburu-buru. | Ayah berhenti di papan tanda, pilih PERLAHAN |
| 0:26.1 | Langsaikan hutang yang membebankan. | Batu HUTANG dipecahkan sedikit demi sedikit |
| 0:28.2 | Kumpul sedikit demi sedikit. | Timbunan syiling meninggi |
| 0:30.1 | Faham dulu, baru melabur. | Buku dibuka, pokok tumbuh daripadanya |
| 0:32.4 | Biar lambat... asalkan ringan. | Mendaki dengan beg yang ringan |
| 0:34.8 | Kerana sampai ke puncak tak bermakna... | Seorang diri di puncak pada waktu malam |
| 0:37.4 | kalau keluarga tertinggal di belakang. | Isteri dan anak melambai dari kaki gunung |
| 0:39.8 | (tiada teks) | Keluarga mendaki bersama |

## Ubah

Teks dan masa di `S`, warna di `PAL`, imej di `art()` dalam `generate.py`.

```bash
pip install cairocffi numpy soundfile   # perlu juga ffmpeg dan font Poppins
python3 generate.py sheet 9 18.9        # still pada saat tertentu -> st/
./build.sh audio/voiceover.mp3          # render -> out/final.mp4
```
