"""Voiceover script (Bahasa Melayu), one entry per caption phrase.

The ElevenLabs prompt is these phrases joined with spaces, plus the audio tags
shown in edit/script.md. `hl` lists words drawn in the highlight colour in the
caption; `gap` is only used for the timing estimate before the audio exists.
"""
PHRASES = [
    dict(id="p1", text="Anak aku tulis karangan...", hl=["karangan"], gap=0.25),
    dict(id="p2", text="tajuk dia, “Keluarga Saya.”", hl=["Keluarga", "Saya."], gap=0.45),
    dict(id="p3", text="Siap tampal gambar keluarga.", hl=["gambar", "keluarga."], gap=0.3),
    dict(id="p4", text="Nama ibu, nama ayah...", hl=["ibu,", "ayah..."], gap=0.15),
    dict(id="p5", text="satu-satu dia eja.", hl=["eja."], gap=0.35),
    dict(id="p6", text="Perlahan-lahan, tapi tak tertinggal seorang pun.", hl=["seorang", "pun."], gap=0.45),
    dict(id="p7", text="Dan ayat terakhir dia...", hl=["terakhir"], gap=0.55),
    dict(id="p8", text="“Saya sayang keluarga saya.”", hl=[], gap=0.8),
    dict(id="p9", text="Penat kerja seharian...", hl=[], gap=0.25),
    dict(id="p10", text="terus hilang.", hl=["hilang."], gap=0.0),
]
