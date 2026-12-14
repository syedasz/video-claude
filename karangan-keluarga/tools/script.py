"""Voiceover script (Bahasa Melayu), one entry per caption phrase.

Matches the chosen ElevenLabs take (voice Ijam, eleven_v4, "Versi 2" prompt in
edit/script.md): 11 phrases = 11 speech chunks, so tools/vo_align.py maps them
one-to-one. `hl` = words drawn in the highlight colour; `gap` is only used for
the estimate when no audio file is given.
"""
PHRASES = [
    dict(id="p1", text="Cuba teka apa ayat terakhir dalam karangan anak aku...", hl=["ayat", "terakhir"], gap=0.4),
    dict(id="p2", text="Tajuk dia,", hl=[], gap=0.2),
    dict(id="p3", text="“Keluarga Saya.”", hl=["“Keluarga", "Saya.”"], gap=0.3),
    dict(id="p4", text="Siap tampal gambar keluarga.", hl=["gambar", "keluarga."], gap=0.3),
    dict(id="p5", text="Nama ibu, nama ayah...", hl=["ibu,", "ayah..."], gap=0.3),
    dict(id="p6", text="satu-satu dia eja,", hl=["eja,"], gap=0.2),
    dict(id="p7", text="tak tertinggal seorang pun.", hl=["seorang", "pun."], gap=0.5),
    dict(id="p8", text="Dan ayat terakhir dia...", hl=["terakhir"], gap=0.5),
    dict(id="p9", text="“Saya sayang keluarga saya.”", hl=[], gap=1.7),
    dict(id="p10", text="Penat kerja seharian...", hl=[], gap=0.5),
    dict(id="p11", text="terus hilang.", hl=["hilang."], gap=0.0),
]
