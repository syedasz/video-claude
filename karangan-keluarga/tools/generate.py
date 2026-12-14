"""Generate the HyperFrames composition for "Karangan: Keluarga Saya".

Everything is timed off the voiceover (edit/vo_timing.json, written by
tools/vo_align.py), so a new VO take re-times the whole edit:
    python3 tools/vo_align.py assets/vo.mp3 && python3 tools/generate.py

Picture plan
  * footage (writing) runs until "Dan ayat terakhir dia..."; the long pause
    where he stops writing and reaches for the phone (src 4.2-8.0) is cut,
    and only as much of it comes back as the voiceover needs
  * then a still of the finished essay: slow push-in to the last line, a
    highlighter draws over "Saya sayang keluarga saya." as it is spoken
"""
import json
import os
import wave

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
COMP_ID = "karangan-keluarga"
W, H = 1080, 1920
SRC_DUR = 13.8
VO_OFFSET = 0.3            # VO starts this long after the first frame
TAIL = 1.4                 # hold after the last word

import sys  # noqa: E402
sys.path.insert(0, os.path.dirname(__file__))
from script import PHRASES  # noqa: E402

vo = json.load(open(os.path.join(ROOT, "edit", "vo_timing.json")))
TP = {p["id"]: (round(p["start"] + VO_OFFSET, 3), round(p["end"] + VO_OFFSET, 3)) for p in vo["phrases"]}


def S(pid):
    return TP[pid][0]


def E_(pid):
    return TP[pid][1]


def r(x):
    return round(x, 3)


# ---------------------------------------------------------------------------
# Cut list
# ---------------------------------------------------------------------------
HOOK_END = r(S("p2") - 0.1)               # teaser on the essay still until "Tajuk dia"
CUT = r(S("p8") - 0.05)                    # back to the essay still for the payoff
need = min(CUT - HOOK_END, SRC_DUR)
if need <= 4.2:
    SEGMENTS = [("a", 0.0, r(need))]
elif need <= 10.0:
    SEGMENTS = [("a", 0.0, 4.2), ("b", 8.0, r(8.0 + need - 4.2))]
else:   # need some of the pause back: take its tail end, just before he writes again
    extra = need - 10.0
    SEGMENTS = [("a", 0.0, 4.2), ("b", r(8.0 - extra), 13.8)]
starts, t = {}, HOOK_END
for sid, a, b in SEGMENTS:
    starts[sid] = r(t)
    t += b - a
CUT = r(t)
TOTAL = r(E_("p11") + TAIL)

# Essay still geometry (composition px, the still is 1080x2520 placed at y=-300)
LINE_C = (625, 803)      # centre of "Saya sayang Keluarga saya."
LINE_ANGLE = 112         # degrees, text runs down-left
LINE_LEN = 500

overlays = []


def ov(oid, start, end, html, js):
    overlays.append(dict(id=oid, start=r(start), end=r(end), html=html, js=js))


# Hook: the finished essay, last line hidden under frosted glass -------------
cx, cy = LINE_C
ov("ov-hook", 0.0, HOOK_END, f"""
<div id="hookcam" style="position:absolute;inset:0;transform-origin:{cx}px {cy}px">
  <img src="assets/still_ayat.jpg" alt="" style="position:absolute;left:0;top:-300px;width:1080px;height:2520px">
  <div style="position:absolute;left:{cx - LINE_LEN // 2 - 20}px;top:{cy - 50}px;width:{LINE_LEN + 40}px;height:100px;transform:rotate({LINE_ANGLE}deg)">
    <div id="frost" class="frost"><span class="qm">? ? ?</span></div>
  </div>
</div>
<div class="full vignette"></div>
<div class="layer" style="top:170px"><div id="hookchip" class="chip">Ayat terakhir dia&#8230; <span class="emo">&#x1F97A;</span></div></div>""", f"""
tl.fromTo("#hookcam", {{scale: 1.35, x: {540 - cx}, y: {980 - cy}}}, {{scale: 1.6, x: {540 - cx}, y: {980 - cy}, duration: {HOOK_END}, ease: "none"}}, {{S}});
tl.from("#frost", {{scaleX: 0, duration: 0.5, ease: "power2.out"}}, {{S}} + 0.3);
tl.from("#hookchip", {{y: -120, opacity: 0, duration: 0.45, ease: "back.out(1.8)"}}, {{S}} + 0.15);
tl.to("#hookchip", {{scale: 1.06, duration: 0.45, repeat: 3, yoyo: true, ease: "sine.inOut"}}, {{S}} + 0.8);
""")

ov("ov-hookflash", HOOK_END, HOOK_END + 0.35, '<div id="hflash" class="full" style="background:#fff"></div>', """
tl.fromTo("#hflash", {opacity: 0.85}, {opacity: 0, duration: 0.35, ease: "power2.out"}, {S});
""")

# Essay title -----------------------------------------------------------------
ov("ov-title", S("p3"), S("p4"), """
<div class="layer" style="top:330px"><div class="tilt-l"><div id="title" class="tape">&#x201C;Keluarga Saya&#x201D;</div></div></div>""", """
tl.from("#title", {scale: 0.4, opacity: 0, duration: 0.45, ease: "back.out(2)"}, {S});
tl.to("#title", {y: -40, opacity: 0, duration: 0.25, ease: "power2.in"}, {E} - 0.25);
""")

# Family photo polaroid ----------------------------------------------------------
ov("ov-polaroid", S("p4"), E_("p6") + 0.2, """
<div class="full" id="pflash" style="background:#fff"></div>
<div class="layer" style="top:230px"><div class="tilt-r"><div id="polaroid" class="polaroid">
  <img src="assets/photo_crop.jpg" alt="">
  <div class="pcap">keluarga kami <span class="emo">&#x2764;&#xFE0F;</span></div>
</div></div></div>""", """
tl.fromTo("#pflash", {opacity: 0.7}, {opacity: 0, duration: 0.3, ease: "power2.out"}, {S});
tl.from("#polaroid", {y: -900, rotation: -25, duration: 0.6, ease: "back.out(1.3)"}, {S});
tl.to("#polaroid", {rotation: 2, duration: 1.2, repeat: 1, yoyo: true, ease: "sine.inOut"}, {S} + 0.6);
tl.to("#polaroid", {y: -1000, duration: 0.35, ease: "power2.in"}, {E} - 0.35);
""")

# "ibu ✓  ayah ✓" chips ------------------------------------------------------
p4d = E_("p5") - S("p5")
ov("ov-names", S("p5"), E_("p6") + 0.2, """
<div class="layer" style="top:870px;flex-direction:row;justify-content:center;gap:36px">
  <div id="c-ibu" class="namechip">ibu <span class="tick">&#x2713;</span></div>
  <div id="c-ayah" class="namechip">ayah <span class="tick">&#x2713;</span></div>
</div>""", f"""
tl.from("#c-ibu", {{scale: 0, rotation: -12, duration: 0.35, ease: "back.out(2.5)"}}, {{S}} + 0.15);
tl.from("#c-ayah", {{scale: 0, rotation: 12, duration: 0.35, ease: "back.out(2.5)"}}, {{S}} + {r(p4d * 0.55)});
tl.to("#ov-names .namechip", {{opacity: 0, y: 40, duration: 0.25, stagger: 0.06}}, {{E}} - 0.3);
""")

# "tak tertinggal seorang pun" - one figure per family member -----------------
FAM = ["&#x1F9D1;", "&#x1F9D1;", "&#x1F9D2;", "&#x1F9D2;", "&#x1F9D2;", "&#x1F9D2;"]
ov("ov-family", S("p7"), CUT,
   '<div class="layer" style="top:300px;flex-direction:row;justify-content:center;gap:14px">'
   + "".join(f'<span class="emo fam" style="font-size:118px">{e}</span>' for e in FAM)
   + '</div><div class="layer" style="top:450px"><div id="hearts" class="emo" style="font-size:90px">&#x2764;&#xFE0F;</div></div>', f"""
tl.from("#ov-family .fam", {{scale: 0, y: 60, duration: 0.3, stagger: {r(max(0.1, (E_("p7") - S("p7") - 0.3) / 7))}, ease: "back.out(2.5)"}}, {{S}} + 0.1);
tl.from("#hearts", {{scale: 0, duration: 0.4, ease: "elastic.out(1, 0.5)"}}, {r(E_("p7") - 0.2)});
""")

# Essay still: push in + highlighter ------------------------------------------
cx, cy = LINE_C
ov("ov-still", CUT, TOTAL, f"""
<div id="endcam" style="position:absolute;inset:0;transform-origin:{cx}px {cy}px">
  <img src="assets/still_ayat.jpg" alt="" style="position:absolute;left:0;top:-300px;width:1080px;height:2520px">
  <div style="position:absolute;left:{cx - LINE_LEN // 2}px;top:{cy - 32}px;width:{LINE_LEN}px;height:64px;transform:rotate({LINE_ANGLE}deg)">
    <div id="marker" class="marker"></div>
  </div>
</div>
<div id="vig" class="full vignette"></div>
<div id="tflash" class="full" style="background:#fff"></div>""", f"""
tl.fromTo("#tflash", {{opacity: 0.85}}, {{opacity: 0, duration: 0.35, ease: "power2.out"}}, {{S}});
tl.fromTo("#endcam", {{scale: 1.0, x: 0, y: 0}}, {{scale: 1.9, x: {540 - cx}, y: {980 - cy}, duration: {r(S("p9") + 0.2 - CUT)}, ease: "power2.inOut"}}, {{S}});
tl.to("#endcam", {{scale: 2.05, duration: {r(TOTAL - S("p9") - 0.2)}, ease: "none"}}, {r(S("p9") + 0.2)});
tl.fromTo("#vig", {{opacity: 0}}, {{opacity: 1, duration: 1.0}}, {{S}});
tl.fromTo("#marker", {{scaleX: 0}}, {{scaleX: 1, duration: {r(max(0.6, E_("p9") - S("p9")))}, ease: "power1.inOut"}}, {S("p9")});
""")

ov("ov-quote", S("p9"), TOTAL, """
<div class="layer" style="top:230px"><div id="quote" class="quote">&#x201C;Saya sayang<br>keluarga saya.&#x201D; <span id="qheart" class="emo" style="font-size:88px">&#x2764;&#xFE0F;</span></div></div>""", f"""
tl.from("#quote", {{y: 50, opacity: 0, duration: 0.6, ease: "power3.out"}}, {{S}});
tl.from("#qheart", {{scale: 0, duration: 0.5, ease: "elastic.out(1, 0.45)"}}, {r(E_("p9") - 0.1)});
tl.to("#qheart", {{scale: 1.15, duration: 0.35, repeat: 5, yoyo: true, ease: "sine.inOut"}}, {r(E_("p9") + 0.45)});
""")

ov("ov-fade", TOTAL - 0.7, TOTAL, '<div id="fadeout" class="full" style="background:#000"></div>', """
tl.fromTo("#fadeout", {opacity: 0}, {opacity: 1, duration: 0.7, ease: "power1.in"}, {S});
""")

# Captions (all phrases except the quote, which gets its own big treatment) ----
ids = [p["id"] for p in PHRASES]
for i, p in enumerate(PHRASES):
    if p["id"] == "p9":
        continue
    st = S(p["id"]) - 0.05
    nxt = S(ids[i + 1]) - 0.05 if i + 1 < len(ids) else TOTAL - 0.7
    en = min(nxt, E_(p["id"]) + 0.6) if p["id"] != "p11" else TOTAL - 0.7
    words = []
    for w_ in p["text"].split():
        cls = "w hl" if w_ in p["hl"] else "w"
        words.append(f'<span class="{cls}">{w_}</span>')
    ov(f"cap-{p['id']}", st, en, f'<div class="layer" style="top:1430px"><div class="cap">{" ".join(words)}</div></div>', """
tl.from("#cap-%s .w", {y: 26, opacity: 0, duration: 0.18, stagger: 0.05, ease: "power2.out"}, {S});
""" % p["id"])

# Camera on the footage: slow push-in
CAM_JS = f"""
tl.fromTo("#cam", {{scale: 1.0}}, {{scale: 1.1, duration: {r(CUT - HOOK_END)}, ease: "none"}}, {HOOK_END});
"""

# ---------------------------------------------------------------------------
# Audio
# ---------------------------------------------------------------------------
SFX = [
    (0.3, "riser", 0.25),
    (r(HOOK_END - 0.25), "whoosh", 0.45),
    (r(S("p3")), "pop", 0.45),
    (r(S("p4")), "shutter", 0.7),
    (r(S("p5") + 0.15), "pop", 0.4), (r(S("p5") + p4d * 0.55), "pop", 0.4),
    (r(S("p7") + 0.1), "sparkle", 0.3),
    (r(CUT - 0.25), "whoosh", 0.45),
    (r(S("p9")), "sparkle", 0.4),
    (r(E_("p9") - 0.1), "chime", 0.35),
]
VO_FILE = vo["source"]["file"]
MUSIC = ("assets/music_bed.wav", 0.0, 0.22)


def wav_len(path):
    with wave.open(os.path.join(ROOT, path)) as w:
        return w.getnframes() / w.getframerate()


CSS = """
html, body { margin: 0; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #000;
        font-family: "Montserrat", "Poppins", "Noto Color Emoji", sans-serif; }
#cam { position: absolute; inset: 0; transform-origin: 50% 50%; }
#cam video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ov { position: absolute; inset: 0; pointer-events: none; }
.full { position: absolute; inset: 0; }
.layer { position: absolute; left: 0; width: 1080px; display: flex; flex-direction: column; align-items: center; }
.emo { font-family: "Noto Color Emoji", sans-serif; display: inline-block; line-height: 1; }
.chip { display: inline-block; font-weight: 800; font-size: 58px; color: #2b1d0e; background: #fff7e0;
        padding: 18px 40px; border-radius: 60px; border: 6px solid #2b1d0e; box-shadow: 0 10px 0 rgba(0,0,0,.25); }
.tilt-l { transform: rotate(-3deg); }
.tilt-r { transform: rotate(4deg); }
.tape { display: inline-block; font-family: "Comic Relief", "Comic Neue", cursive; font-weight: 700; font-size: 112px;
        color: #1d2a6b; background: #fffdf2; padding: 16px 56px 22px; box-shadow: 0 12px 24px rgba(0,0,0,.35);
        background-image: repeating-linear-gradient(#fffdf2 0 54px, #c9d6ff 54px 57px); }
.polaroid { display: inline-block; background: #fff; padding: 24px 24px 18px; box-shadow: 0 18px 40px rgba(0,0,0,.45); }
.polaroid img { display: block; width: 660px; height: 429px; object-fit: cover; }
.pcap { font-family: "Comic Relief", cursive; font-weight: 700; font-size: 60px; color: #333; text-align: center; padding-top: 14px; }
.namechip { display: inline-block; font-family: "Comic Relief", cursive; font-weight: 700; font-size: 76px; color: #1d2a6b;
            background: #fffdf2; border: 6px solid #1d2a6b; border-radius: 26px; padding: 8px 34px 14px;
            box-shadow: 0 10px 0 rgba(0,0,0,.25); }
.tick { color: #e53935; font-weight: 900; }
.marker { width: 100%; height: 100%; background: rgba(255, 214, 0, .42); border-radius: 14px;
          transform-origin: 0 50%; }
.frost { width: 100%; height: 100%; border-radius: 40px; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
         background: rgba(255,255,255,.35); transform-origin: 0 50%; display: flex; align-items: center; justify-content: center;
         box-shadow: 0 0 0 4px rgba(255,255,255,.6); }
.qm { font-weight: 900; font-size: 60px; color: #1d2a6b; letter-spacing: 6px; }
.vignette { background: radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,.55) 100%); }
.quote { font-family: "Comic Relief", cursive; font-weight: 700; font-size: 104px; line-height: 1.15; color: #fff;
         text-align: center; text-shadow: 0 6px 0 rgba(0,0,0,.55), 0 0 40px rgba(0,0,0,.6); display: inline-block; }
.cap { max-width: 940px; text-align: center; font-weight: 800; font-size: 66px; line-height: 1.2; color: #fff;
       -webkit-text-stroke: 12px #111; paint-order: stroke fill; text-shadow: 0 6px 0 rgba(0,0,0,.4); }
.w { display: inline-block; }
.hl { color: #FFD23F; }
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
    vid = [f'    <video id="v-{sid}" class="clip" data-start="{starts[sid]}" data-duration="{r(b - a)}" data-track-index="0" '
           f'data-media-start="{a}" src="assets/source.mp4" muted playsinline></video>' for sid, a, b in SEGMENTS]
    audio = []
    if VO_FILE:
        vlen = vo["source"]["duration"]
        audio.append(dict(id="vo", file=VO_FILE, t=VO_OFFSET, volume=1.0, dur=r(min(vlen, TOTAL - VO_OFFSET)), track=1))
    audio.append(dict(id="music", file=MUSIC[0], t=MUSIC[1], volume=MUSIC[2], dur=TOTAL, track=2))
    sfx_sorted = sorted(SFX)
    lens = {n: wav_len(f"assets/sfx/{n}.wav") for _, n, _ in sfx_sorted}
    trk = assign_tracks([(t_, t_ + lens[n]) for t_, n, _ in sfx_sorted], 20)
    for i, ((t_, n, v), tr) in enumerate(zip(sfx_sorted, trk)):
        audio.append(dict(id=f"sfx-{i:02d}-{n}", file=f"assets/sfx/{n}.wav", t=t_, volume=v, dur=r(lens[n]), track=tr))
    aud_html = [f'  <audio id="{a["id"]}" data-start="{a["t"]}" data-duration="{a["dur"]}" data-track-index="{a["track"]}" '
                f'data-volume="{a["volume"]}" src="{a["file"]}"></audio>' for a in audio]

    ov_tr = assign_tracks([(x["start"], x["end"]) for x in overlays], 3)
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
<title>Karangan: Keluarga Saya (HyperFrames)</title>
<style>{CSS}</style>
</head>
<body>
<div id="root" data-composition-id="{COMP_ID}" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">

  <!-- Track 0: footage, original sound muted (it is only room tone) -->
  <div id="cam">
{chr(10).join(vid)}
  </div>

  <!-- Tracks 1-2: ElevenLabs voiceover + music bed; 20+: SFX -->
{chr(10).join(aud_html)}

  <!-- Tracks 3+: graphics and captions -->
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
    edl = dict(composition=COMP_ID, total=TOTAL, width=W, height=H, cut_to_still=CUT,
               vo_estimated=vo["source"]["estimated"],
               segments=[dict(id=s, src_in=a, src_out=b, out_start=starts[s]) for s, a, b in SEGMENTS], lead=HOOK_END,
               overlays=[dict(id=x["id"], start=x["start"], end=x["end"]) for x in overlays],
               audio=[dict(file=a["file"], t=a["t"], volume=a["volume"]) for a in audio])
    with open(os.path.join(ROOT, "edit", "edl.json"), "w") as f:
        json.dump(edl, f, indent=2, ensure_ascii=False)
    print(f"index.html: total {TOTAL}s, cut to still at {CUT}s, segments {SEGMENTS}, "
          f"{len(overlays)} overlays, VO {'ESTIMATED' if not VO_FILE else VO_FILE}")


if __name__ == "__main__":
    build()
