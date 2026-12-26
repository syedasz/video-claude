# Rise of the Fallen Empire

Motion cinematic 1080x1920, 30 fps, 60s, ikut struktur lagu "Rise of the Fallen Empire" (DawnOnset7). 100 BPM, setiap seksyen 9.6s. Semua visual dilukis dengan kod (Python + cairo + enjin C), kecuali gendang yang diambil daripada cover lagu.

Motif: gendang perang yang retak. Retakannya menyala setiap kali gendang dipalu, sehingga empayar bangkit semula.

| Mula | Lagu | Babak | Teks |
|---|---|---|---|
| 0:00 | Gendang pembukaan | Gendang retak di medan perang | DENGAR GENDANG ITU |
| 0:05 | | Runtuhan kota | SEBUAH EMPAYAR TELAH TUMBANG |
| 0:10 | Melodi masuk | Pahlawan berlutut lalu bangkit | NAMUN GENDANGNYA BELUM MATI |
| 0:14 | | Mata tentera menyala sebaris demi sebaris ikut rentak | SATU DEMI SATU MEREKA BANGUN |
| 0:19 | Senyap | Satu bara, kemudian mata topi besi menyala | |
| 0:22 | Drop | Tentera mara | BANGKIT |
| 0:26 | | Serbuan kuda | |
| 0:31 | Seksyen kedua | Hujan panah api | |
| 0:36 | | Dua tentera bertembung, pedang bersilang | |
| 0:41 | Klimaks | Naga muncul | LEGENDA BERPERANG |
| 0:46 | | Kilat menyambar pedang, naga berkecai (0:48) | |
| 0:50 | Seksyen akhir | Kota bangkit semula | DARI ABU KITA KEMBALI |
| 0:55 | | Gendang bersinar, tajuk lagu | RISE OF THE FALLEN EMPIRE |

## Fail

- `rise-of-the-fallen-empire-final.mp4`: video siap
- `generate.py`: babak dan masa, `rig.py`: watak, naga dan kota, `engine.c`: langit, kabus, zarah dan cahaya
- `analisis.py` menghasilkan `env.json` (masa hentakan gendang)
- `build.sh`: render semula. Perlu `pip install cairocffi opencv-python-headless numpy scipy`, gcc dan ffmpeg. Padam `out/s<babak>.mp4` untuk render satu babak sahaja (0 hingga 12).

Fon Cinzel (SIL Open Font License).
