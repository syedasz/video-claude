# Rejab Bulan Haram – 21 Dis 2026 (11 Rejab 1448H)

Video motion 9:16, 55s. 6 ilustrasi Gemini, VO ElevenLabs (Imran - Malay Calm Narrator, eleven_v4), latar humming gaya nasyid tanpa alat muzik (`assets/bg_nasyid.mp3`, ElevenLabs Music).

Babak: hook (Rejab bulan haram) → 4 bulan haram → At-Taubah: 36 → bulan dimuliakan → jangan zalimi diri → pahala lebih besar, dosa lebih berat → penutup.

Rujukan: Mufti WP, Al-Kafi #1656.

Bina semula:
```bash
python3 ../templates/motion-scenes/build_audio.py . 56
python3 ../templates/motion-scenes/generate.py .
npx hyperframes render --output out/final.mp4
```
