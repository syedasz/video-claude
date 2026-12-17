"""Generate the HyperFrames composition "Amalan Rejab, Syaaban & Ramadan" (~30s, 1080x1920).

Five illustrations, each with slow camera motion (Ken Burns) and crossfades.
The ElevenLabs VO (voice "Imran - Malay Calm Narrator", eleven_v4) is placed
in chunks (data-media-start) so every amalan line lands on its own scene.

    python3 tools/build_audio.py
    python3 tools/generate.py
    npx hyperframes preview
    npx hyperframes render --output out/final.mp4
"""
import json
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
COMP_ID = "amalan-rejab"
W, H = 1080, 1920
XF = 0.5  # crossfade


def r(x):
    return round(x, 3)


# VO chunks: (id, media_in, media_out, place_at)
VO = [
    ("intro", 0.0, 11.70, 0.3),     # Rejab dah tiba ... doa ... bulan Ramadan.
    ("lima", 11.85, 13.90, 12.1),   # Lima amalan untuk bersedia.
    ("a1", 14.05, 15.10, 14.45),    # Puasa sunat.
    ("a2", 15.15, 16.25, 16.95),    # Solat sunat.
    ("a3", 16.30, 17.62, 19.45),    # Baca Al-Quran.
    ("a4", 17.64, 18.97, 21.95),    # Perbanyakkan zikir.
    ("a5", 18.98, 20.15, 24.45),    # Dan bersedekah.
    ("outro", 20.20, 23.64, 26.85), # Mulakan hari ini... semoga kita sampai ke Ramadan.
]
VOT = {v[0]: v[3] for v in VO}
TOTAL = r(VO[-1][3] + (VO[-1][2] - VO[-1][1]) + 0.9)

# Scenes: (id, image, start, end, origin, scale_from, scale_to, x_from, x_to)
STEP = 2.5
A0 = 14.2
SCENES = [
    ("s-intro", "puasa", 0.0, A0, "62% 70%", 1.0, 1.09, 0, -20),
    ("s-puasa", "puasa", A0, A0 + STEP, "50% 86%", 1.45, 1.55, 30, -10),
    ("s-solat", "solat", A0 + STEP, A0 + 2 * STEP, "50% 72%", 1.04, 1.14, -20, 10),
    ("s-quran", "quran", A0 + 2 * STEP, A0 + 3 * STEP, "55% 78%", 1.05, 1.16, 20, -10),
    ("s-zikir", "zikir", A0 + 3 * STEP, A0 + 4 * STEP, "62% 76%", 1.05, 1.15, -10, 15),
    ("s-sedekah", "sedekah", A0 + 4 * STEP, A0 + 5 * STEP, "50% 72%", 1.12, 1.03, 0, 0),
    ("s-outro", "puasa", A0 + 5 * STEP, TOTAL, "70% 62%", 1.2, 1.0, 0, 0),
]

AMALAN = [
    ("1", "Puasa Sunat", "Latih diri sebelum Ramadan", "s-puasa"),
    ("2", "Solat Sunat", "Dekatkan diri kepada-Nya", "s-solat"),
    ("3", "Baca Al-Quran", "Basahkan lidah, tenangkan hati", "s-quran"),
    ("4", "Perbanyakkan Zikir", "Hati yang mengingati-Nya, tenang", "s-zikir"),
    ("5", "Bersedekah", "Ringankan beban orang lain", "s-sedekah"),
]

items = []  # dict(id,start,end,html,js)


def clip(cid, start, end, html, js=""):
    items.append(dict(id=cid, start=r(start), end=r(end), html=html, js=js))


# Picture layers ---------------------------------------------------------------
for i, (sid, img, st, en, org, s0, s1, x0, x1) in enumerate(SCENES):
    st_ = st if i == 0 else st - XF / 2
    en_ = en if i == len(SCENES) - 1 else en + XF / 2
    js = f'tl.fromTo("#{sid} .kb", {{scale: {s0}, x: {x0}}}, {{scale: {s1}, x: {x1}, duration: {r(en_ - st_)}, ease: "none"}}, {{S}});\n'
    if i > 0:
        js += f'tl.from("#{sid}", {{opacity: 0, duration: {XF}, ease: "sine.inOut"}}, {{S}});\n'
    clip(sid, st_, en_, f'<div class="kb" style="transform-origin:{org}"><img src="assets/img/{img}.jpg" alt=""></div>', js)

# Intro texts ----------------------------------------------------------------------
clip("t-hook", 0.25, 3.75, """
<div class="layer" style="top:330px">
  <div id="hk1" class="kicker">&#x1F319; Rejab 1448H</div>
  <div id="hk2" class="big">Rejab dah tiba&#8230;</div>
  <div id="hk3" class="mid">Ramadan semakin hampir</div>
</div>""", f"""
tl.from("#hk1", {{y: -20, opacity: 0, duration: 0.5, ease: "power2.out"}}, {{S}});
tl.from("#hk2", {{y: 30, opacity: 0, duration: 0.6, ease: "power3.out"}}, {{S}} + 0.1);
tl.from("#hk3", {{y: 20, opacity: 0, duration: 0.5, ease: "power2.out"}}, {r(VOT['intro'] + 1.7)});
tl.to("#t-hook .layer", {{y: -30, opacity: 0, duration: 0.35, ease: "power1.in"}}, {{E}} - 0.35);
""")

clip("t-doa", 3.9, 12.0, """
<div class="layer" style="top:250px">
  <div id="dk" class="kicker">Doa memasuki bulan Rejab</div>
  <div id="dcard" class="doa">
    <div class="ar">&#x627;&#x644;&#x644;&#x651;&#x64E;&#x647;&#x64F;&#x645;&#x651;&#x64E; &#x628;&#x64E;&#x627;&#x631;&#x650;&#x643;&#x652; &#x644;&#x64E;&#x646;&#x64E;&#x627; &#x641;&#x650;&#x64A; &#x631;&#x64E;&#x62C;&#x64E;&#x628;&#x64D; &#x648;&#x64E;&#x634;&#x64E;&#x639;&#x652;&#x628;&#x64E;&#x627;&#x646;&#x64E;<br>&#x648;&#x64E;&#x628;&#x64E;&#x644;&#x651;&#x650;&#x63A;&#x652;&#x646;&#x64E;&#x627; &#x631;&#x64E;&#x645;&#x64E;&#x636;&#x64E;&#x627;&#x646;&#x64E;</div>
    <div class="rule"></div>
    <div id="dm" class="mean">&#8220;Ya Allah, berkatilah kami dalam bulan Rejab dan Syaaban, dan temukanlah kami dengan bulan Ramadan.&#8221;</div>
  </div>
</div>""", """
tl.from("#dk", {y: -20, opacity: 0, duration: 0.5, ease: "power2.out"}, {S});
tl.from("#dcard", {y: 40, opacity: 0, scale: 0.96, duration: 0.7, ease: "power3.out"}, {S} + 0.15);
tl.from("#t-doa .rule", {scaleX: 0, duration: 0.6, ease: "power2.inOut"}, {S} + 0.8);
tl.from("#dm", {opacity: 0, y: 12, duration: 0.6, ease: "power2.out"}, 5.4);
tl.to("#t-doa .layer", {y: -30, opacity: 0, duration: 0.4, ease: "power1.in"}, {E} - 0.4);
""")

clip("t-lima", 12.05, A0 + 0.1, """
<div class="layer" style="top:420px">
  <div id="l5" class="num5">5</div>
  <div id="lt" class="big" style="font-size:84px">Amalan untuk Bersedia</div>
  <div id="ls" class="mid">Rejab &#8226; Syaaban &#8226; Ramadan</div>
</div>""", """
tl.from("#l5", {scale: 0, rotation: -20, duration: 0.6, ease: "back.out(2)"}, {S});
tl.from("#lt", {y: 30, opacity: 0, duration: 0.5, ease: "power3.out"}, {S} + 0.2);
tl.from("#ls", {opacity: 0, duration: 0.5}, {S} + 0.5);
tl.to("#t-lima .layer", {opacity: 0, duration: 0.3}, {E} - 0.3);
""")

# Amalan cards ----------------------------------------------------------------------
sc = {s[0]: s for s in SCENES}
for n, title, sub, sid in AMALAN:
    st, en = sc[sid][2], sc[sid][3]
    clip(f"t-a{n}", st, en, f"""
<div class="layer" style="top:300px">
  <div class="badge">{n}<span>/5</span></div>
  <div class="atitle">{title}</div>
  <div class="arule"></div>
  <div class="asub">{sub}</div>
</div>""", f"""
tl.from("#t-a{n} .badge", {{scale: 0, duration: 0.45, ease: "back.out(2.2)"}}, {{S}} + 0.05);
tl.from("#t-a{n} .atitle", {{y: 30, opacity: 0, duration: 0.5, ease: "power3.out"}}, {{S}} + 0.15);
tl.from("#t-a{n} .arule", {{scaleX: 0, duration: 0.5, ease: "power2.inOut"}}, {{S}} + 0.4);
tl.from("#t-a{n} .asub", {{opacity: 0, y: 12, duration: 0.45, ease: "power2.out"}}, {{S}} + 0.6);
tl.to("#t-a{n} .layer", {{opacity: 0, y: -20, duration: 0.3, ease: "power1.in"}}, {{E}} - 0.3);
""")

# Progress dots during the amalan run
dots = "".join(f'<i id="dot{k}"></i>' for k in range(1, 6))
dot_js = "".join(f'tl.to("#dot{k}", {{background: "#b8893a", scale: 1.3, duration: 0.3}}, {r(A0 + (k - 1) * STEP)});\n' for k in range(1, 6))
clip("t-dots", A0, A0 + 5 * STEP, f'<div class="layer" style="top:1800px"><div class="dots">{dots}</div></div>',
     'tl.from("#t-dots .dots", {opacity: 0, duration: 0.4}, {S});\n' + dot_js)

# Outro ---------------------------------------------------------------------------
OS = A0 + 5 * STEP
clip("t-outro", OS, TOTAL, """
<div class="layer" style="top:330px">
  <div id="o1" class="big" style="font-size:88px">Mulakan hari ini</div>
  <div id="o2" class="mid">Semoga kita sampai ke Ramadan &#x1F932;</div>
  <div id="o3" class="chip">Follow untuk siri Rejab &#8594; Ramadan</div>
</div>""", f"""
tl.from("#o1", {{y: 30, opacity: 0, duration: 0.6, ease: "power3.out"}}, {{S}} + 0.2);
tl.from("#o2", {{y: 20, opacity: 0, duration: 0.6, ease: "power2.out"}}, {r(VOT['outro'] + 1.3)});
tl.from("#o3", {{scale: 0.6, opacity: 0, duration: 0.5, ease: "back.out(2)"}}, {r(VOT['outro'] + 2.6)});
""")

# Audio ---------------------------------------------------------------------------
AUDIO = [dict(id=f"vo-{cid}", file="assets/vo_raw.mp3", t=at, mstart=a, dur=r(b - a), volume=1.0, track=1)
         for cid, a, b, at in VO]
AUDIO.append(dict(id="pad", file="assets/pad.wav", t=0.0, mstart=0, dur=TOTAL, volume=0.32, track=2))
for k in range(5):
    AUDIO.append(dict(id=f"chime{k + 1}", file="assets/chime.wav", t=r(A0 + k * STEP), mstart=0, dur=1.5, volume=0.35, track=3))
AUDIO.append(dict(id="chime0", file="assets/chime.wav", t=12.05, mstart=0, dur=1.5, volume=0.35, track=3))

CSS = """
@font-face { font-family: "Amiri"; font-weight: 700; src: url("assets/fonts/amiri-700.woff2") format("woff2"); }
html, body { margin: 0; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #f3e6cc;
        font-family: "Poppins", "Montserrat", "Noto Color Emoji", sans-serif; color: #1f4d3f; }
.ov { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.kb { position: absolute; inset: 0; }
.kb img { width: 1080px; height: 1920px; display: block; }
.full { position: absolute; inset: 0; }
.layer { position: absolute; left: 0; width: 1080px; display: flex; flex-direction: column; align-items: center; text-align: center; }
.kicker { font-weight: 600; font-size: 38px; letter-spacing: 5px; text-transform: uppercase; color: #b8893a; margin-bottom: 18px; }
.big { font-weight: 700; font-size: 100px; line-height: 1.1; color: #1f4d3f; }
.mid { font-weight: 500; font-size: 52px; color: #2f5d4f; margin-top: 18px; }
.doa { width: 900px; background: rgba(255,250,238,.92); border: 3px solid #d9b26a; border-radius: 40px;
       padding: 44px 40px 40px; box-shadow: 0 20px 50px rgba(80,55,20,.18); }
.ar { font-family: "Amiri", serif; font-weight: 700; font-size: 66px; line-height: 1.75; color: #1f4d3f; direction: rtl; }
.rule { width: 220px; height: 4px; background: #b8893a; border-radius: 4px; margin: 22px auto 24px; }
.mean { font-weight: 500; font-size: 40px; line-height: 1.45; color: #3b3326; font-style: italic; }
.num5 { width: 190px; height: 190px; border-radius: 50%; background: #1f4d3f; color: #f6e7c4; font-weight: 800; font-size: 120px;
        line-height: 190px; border: 6px solid #d9b26a; margin-bottom: 26px; }
.badge { font-weight: 800; font-size: 74px; color: #f6e7c4; background: #1f4d3f; border: 5px solid #d9b26a; border-radius: 30px;
         padding: 4px 34px; margin-bottom: 26px; }
.badge span { font-size: 40px; opacity: .7; }
.atitle { font-weight: 800; font-size: 104px; line-height: 1.05; color: #1f4d3f; }
.arule { width: 200px; height: 5px; background: #b8893a; border-radius: 5px; margin: 26px 0; }
.asub { font-weight: 500; font-size: 48px; color: #2b2a22; background: rgba(255,248,232,.9); padding: 10px 34px 12px; border-radius: 40px;
        box-shadow: 0 6px 18px rgba(80,55,20,.12); }
.dots { display: flex; gap: 22px; }
.dots i { width: 22px; height: 22px; border-radius: 50%; background: rgba(31,77,63,.35); display: block; }
.chip { margin-top: 40px; font-weight: 700; font-size: 42px; color: #f6e7c4; background: #1f4d3f; padding: 18px 42px; border-radius: 60px; }
"""


def assign_tracks(spans, first):
    tracks, out = [], []
    for st, en in spans:
        for i, tend in enumerate(tracks):
            if tend <= st + 1e-6:
                tracks[i] = en
                out.append(first + i)
                break
        else:
            tracks.append(en)
            out.append(first + len(tracks) - 1)
    return out


def build():
    aud = [f'  <audio id="{a["id"]}" data-start="{a["t"]}" data-duration="{a["dur"]}" data-media-start="{a["mstart"]}" '
           f'data-track-index="{a["track"]}" data-volume="{a["volume"]}" src="{a["file"]}"></audio>' for a in AUDIO]
    trs = assign_tracks([(x["start"], x["end"]) for x in items], 4)
    html_parts, js_parts = [], []
    for x, tr in zip(items, trs):
        html_parts.append(f'  <div id="{x["id"]}" class="clip ov" data-start="{x["start"]}" data-duration="{r(x["end"] - x["start"])}" '
                          f'data-track-index="{tr}">{x["html"]}\n  </div>')
        body = x["js"].strip().replace("{S}", str(x["start"])).replace("{E}", str(x["end"]))
        js_parts.append(f'  // {x["id"]}  {x["start"]}s - {x["end"]}s\n' + "\n".join("  " + l for l in body.splitlines()))
    html = f"""<!doctype html>
<!-- GENERATED by tools/generate.py - edit that file, then re-run it. -->
<html lang="ms">
<head>
<meta charset="utf-8">
<title>Amalan Rejab, Syaaban &amp; Ramadan (HyperFrames)</title>
<style>{CSS}</style>
</head>
<body>
<div id="root" data-composition-id="{COMP_ID}" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">

  <!-- Tracks 1-3: ElevenLabs VO chunks, pad, chimes -->
{chr(10).join(aud)}

  <!-- Tracks 4+: illustrations with camera motion, text cards -->
{chr(10).join(html_parts)}
</div>

<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js_parts)}

  tl.set({{}}, {{}}, {TOTAL});
  window.__timelines = window.__timelines || {{}};
  window.__timelines["{COMP_ID}"] = tl;
</script>
</body>
</html>
"""
    open(os.path.join(ROOT, "index.html"), "w").write(html)
    json.dump(dict(composition=COMP_ID, total=TOTAL, vo=[dict(id=v[0], media_in=v[1], media_out=v[2], at=v[3]) for v in VO],
                   scenes=[dict(id=s[0], image=s[1], start=r(s[2]), end=r(s[3])) for s in SCENES]),
              open(os.path.join(ROOT, "edit", "edl.json"), "w"), indent=2)
    print(f"index.html: total {TOTAL}s, {len(items)} clips")


if __name__ == "__main__":
    build()
