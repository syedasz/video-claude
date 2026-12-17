"""Generate the HyperFrames composition for "Renungan: Kembalilah kepada-Nya".

Source: 10s AI clip (720x1280) - night reflection, sujud, reading the Quran,
doa at dawn. ElevenLabs voiceover (voice "Imran - Malay Calm Narrator",
eleven_v4), sped up 1.10x so each line lands on its scene:

    python3 tools/build_audio.py   # vo.mp3 (from vo_raw.mp3) + pad bed
    python3 tools/generate.py      # -> index.html
    npx hyperframes preview
    npx hyperframes render --output out/final.mp4
"""
import json
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
COMP_ID = "renungan-doa"
W, H = 1080, 1920
SRC_DUR = 9.5                # source fades to black after ~9.55s
VO_OFFSET = 0.2

# Phrase timings in assets/vo.mp3 (after 1.10x), seconds
PHRASES = [
    ("p1", 0.05, 1.76, "Bila hati terasa jauh&#8230;", []),
    ("p2", 2.25, 3.47, "kembalilah kepada-Nya.", ["kepada-Nya."]),
    ("p3", 3.97, 4.64, "Dalam sujud,", ["sujud,"]),
    ("p4", 5.04, 5.92, "ada ketenangan.", ["ketenangan."]),
    ("p5", 6.36, 7.29, "Dalam Al-Quran,", ["Al-Quran,"]),
    ("p6", 7.53, 8.28, "ada jawapan.", ["jawapan."]),
    ("p7", 8.72, 9.64, "Dan dalam doa&#8230;", ["doa&#8230;"]),
    ("p8", 10.05, 10.95, "ada harapan.", ["harapan."]),
]
T = {p[0]: (round(p[1] + VO_OFFSET, 3), round(p[2] + VO_OFFSET, 3)) for p in PHRASES}
END_STILL = SRC_DUR                      # footage ends, last frame held as a still
TOTAL = round(T["p8"][1] + 2.4, 3)       # room for the end card


def r(x):
    return round(x, 3)


overlays = []


def ov(oid, start, end, html, js=""):
    overlays.append(dict(id=oid, start=r(start), end=r(end), html=html, js=js))


# Soft fade up from black + small series tag ----------------------------------
ov("ov-open", 0.0, 0.9, '<div id="open" class="full" style="background:#000"></div>', """
tl.fromTo("#open", {opacity: 1}, {opacity: 0, duration: 0.9, ease: "power1.out"}, {S});
""")
ov("ov-tag", 0.3, 3.6, """
<div class="layer" style="top:200px"><div id="tag" class="tag">&#x1F319;&nbsp; Renungan Malam</div></div>""", """
tl.from("#tag", {y: -30, opacity: 0, duration: 0.7, ease: "power2.out"}, {S});
tl.to("#tag", {opacity: 0, duration: 0.5, ease: "power1.in"}, {E} - 0.5);
""")

# Warm dawn glow as the doa scene comes in ------------------------------------
ov("ov-dawn", 7.9, TOTAL, '<div id="dawn" class="full dawn"></div>', """
tl.fromTo("#dawn", {opacity: 0}, {opacity: 1, duration: 1.6, ease: "sine.inOut"}, {S});
""")

# Held last frame with slow push-in ------------------------------------------
ov("ov-still", END_STILL, TOTAL, """
<div id="endcam" class="full" style="transform-origin:50% 42%">
  <img src="assets/end_still.jpg" alt="" style="position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover">
</div>
<div class="full vignette"></div>
<div class="full dawn"></div>""", f"""
tl.fromTo("#endcam", {{scale: 1.0}}, {{scale: 1.08, duration: {r(TOTAL - END_STILL)}, ease: "none"}}, {{S}});
""")

# End card -------------------------------------------------------------------
EC = r(T["p8"][1] + 0.15)
ov("ov-endcard", EC, TOTAL, """
<div id="ecdim" class="full" style="background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 100%)"></div>
<div class="layer" style="top:1180px">
  <div id="ec1" class="ec-title">Kembalilah kepada-Nya</div>
  <div id="ecline" class="ec-line"></div>
  <div id="ec2" class="ec-sub">&#x1F932;&nbsp; Semoga hati kita sentiasa tenang</div>
</div>""", """
tl.fromTo("#ecdim", {opacity: 0}, {opacity: 1, duration: 0.6}, {S});
tl.from("#ec1", {y: 30, opacity: 0, duration: 0.7, ease: "power3.out"}, {S} + 0.1);
tl.fromTo("#ecline", {scaleX: 0}, {scaleX: 1, duration: 0.6, ease: "power2.inOut"}, {S} + 0.45);
tl.from("#ec2", {y: 20, opacity: 0, duration: 0.6, ease: "power2.out"}, {S} + 0.7);
""")

ov("ov-fade", TOTAL - 0.6, TOTAL, '<div id="fadeout" class="full" style="background:#000"></div>', """
tl.fromTo("#fadeout", {opacity: 0}, {opacity: 1, duration: 0.6, ease: "power1.in"}, {S});
""")

# Captions: pairs of phrases share one card, second line fades in on cue -----
PAIRS = [("p1", "p2"), ("p3", "p4"), ("p5", "p6"), ("p7", "p8")]
ph = {p[0]: p for p in PHRASES}


def words(pid):
    _, _, _, text, hl = ph[pid]
    return " ".join(f'<span class="w{" hl" if w in hl else ""}">{w}</span>' for w in text.split())


for i, (a, b) in enumerate(PAIRS):
    st = T[a][0] - 0.1
    en = (T[PAIRS[i + 1][0]][0] - 0.15) if i + 1 < len(PAIRS) else EC
    oid = f"cap-{i + 1}"
    ov(oid, st, en, f"""
<div class="layer" style="top:1330px">
  <div class="cap"><div class="l1">{words(a)}</div><div class="l2">{words(b)}</div></div>
</div>""", f"""
tl.from("#{oid} .l1 .w", {{y: 18, opacity: 0, filter: "blur(6px)", duration: 0.35, stagger: 0.07, ease: "power2.out"}}, {{S}});
tl.from("#{oid} .l2 .w", {{y: 18, opacity: 0, filter: "blur(6px)", duration: 0.35, stagger: 0.07, ease: "power2.out"}}, {r(T[b][0] - 0.05)});
tl.to("#{oid} .cap", {{opacity: 0, duration: 0.25, ease: "power1.in"}}, {{E}} - 0.25);
""")

CAM_JS = f"""
tl.fromTo("#cam", {{scale: 1.0}}, {{scale: 1.06, duration: {SRC_DUR}, ease: "none"}}, 0);
"""

AUDIO = [
    dict(id="vo", file="assets/vo.mp3", t=VO_OFFSET, volume=1.0, dur=11.02, track=1),
    dict(id="amb", file="assets/ambience.wav", t=0.0, volume=0.55, dur=SRC_DUR, track=2),
    dict(id="pad", file="assets/pad.wav", t=0.0, volume=0.35, dur=TOTAL, track=3),
]

CSS = """
html, body { margin: 0; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #000;
        font-family: "Poppins", "Montserrat", "Noto Color Emoji", sans-serif; }
#cam { position: absolute; inset: 0; transform-origin: 50% 42%; filter: contrast(1.06) saturate(1.08) brightness(1.02); }
#cam video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ov { position: absolute; inset: 0; pointer-events: none; }
.full { position: absolute; inset: 0; }
.layer { position: absolute; left: 0; width: 1080px; display: flex; flex-direction: column; align-items: center; }
.vignette { background: radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 40%, rgba(0,0,0,.6) 100%); }
.dawn { background: radial-gradient(ellipse at 85% 25%, rgba(255,190,110,.22) 0%, rgba(255,190,110,0) 55%);
        mix-blend-mode: screen; }
.tag { font-weight: 500; font-size: 40px; letter-spacing: 6px; color: rgba(255,255,255,.92); text-transform: uppercase;
       padding: 14px 34px; border: 2px solid rgba(255,255,255,.45); border-radius: 60px;
       background: rgba(0,0,0,.25); backdrop-filter: blur(6px); }
.cap { text-align: center; color: #fff; font-weight: 600; font-size: 68px; line-height: 1.25;
       text-shadow: 0 3px 18px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.9); }
.l2 { margin-top: 6px; }
.w { display: inline-block; }
.hl { color: #F3D28A; }
.ec-title { font-weight: 700; font-size: 72px; color: #fff; text-shadow: 0 4px 24px rgba(0,0,0,.8); }
.ec-line { width: 300px; height: 4px; margin: 26px 0 24px; background: #F3D28A; border-radius: 4px; transform-origin: 50% 50%; }
.ec-sub { font-weight: 400; font-size: 46px; color: rgba(255,255,255,.95); text-shadow: 0 3px 16px rgba(0,0,0,.8); }
"""


def assign_tracks(items, first):
    tracks, out = [], []
    for st, en in items:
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
    aud_html = [f'  <audio id="{a["id"]}" data-start="{a["t"]}" data-duration="{a["dur"]}" data-track-index="{a["track"]}" '
                f'data-volume="{a["volume"]}" src="{a["file"]}"></audio>' for a in AUDIO]
    ov_tr = assign_tracks([(x["start"], x["end"]) for x in overlays], 4)
    ov_html, ov_js = [], []
    for x, tr in zip(overlays, ov_tr):
        ov_html.append(f'  <div id="{x["id"]}" class="clip ov" data-start="{x["start"]}" '
                       f'data-duration="{r(x["end"] - x["start"])}" data-track-index="{tr}">{x["html"]}\n  </div>')
        body = x["js"].strip().replace("{S}", str(x["start"])).replace("{E}", str(x["end"]))
        ov_js.append(f'  // {x["id"]}  {x["start"]}s - {x["end"]}s\n' + "\n".join("  " + l for l in body.splitlines()))

    html = f"""<!doctype html>
<!-- GENERATED by tools/generate.py - edit that file, then re-run it. -->
<html lang="ms">
<head>
<meta charset="utf-8">
<title>Renungan: Kembalilah kepada-Nya (HyperFrames)</title>
<style>{CSS}</style>
</head>
<body>
<div id="root" data-composition-id="{COMP_ID}" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">

  <!-- Track 0: footage (sound comes from assets/ambience.wav) -->
  <div id="cam">
    <video id="v-a" class="clip" data-start="0" data-duration="{SRC_DUR}" data-track-index="0" data-media-start="0" src="assets/source.mp4" muted playsinline></video>
  </div>

  <!-- Tracks 1-3: ElevenLabs voiceover, original ambience, soft pad -->
{chr(10).join(aud_html)}

  <!-- Tracks 4+: grade, captions, end card -->
{chr(10).join(ov_html)}
</div>

<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({{ paused: true }});
{chr(10).join("  " + l for l in CAM_JS.strip().splitlines())}

{chr(10).join(ov_js)}

  tl.set({{}}, {{}}, {TOTAL});
  window.__timelines = window.__timelines || {{}};
  window.__timelines["{COMP_ID}"] = tl;
</script>
</body>
</html>
"""
    with open(os.path.join(ROOT, "index.html"), "w") as f:
        f.write(html)
    edl = dict(composition=COMP_ID, total=TOTAL, width=W, height=H, vo_offset=VO_OFFSET, end_still=END_STILL,
               phrases={k: v for k, v in T.items()},
               overlays=[dict(id=x["id"], start=x["start"], end=x["end"]) for x in overlays],
               audio=[dict(file=a["file"], t=a["t"], volume=a["volume"]) for a in AUDIO])
    with open(os.path.join(ROOT, "edit", "edl.json"), "w") as f:
        json.dump(edl, f, indent=2, ensure_ascii=False)
    print(f"index.html: total {TOTAL}s, {len(overlays)} overlays")


if __name__ == "__main__":
    build()
