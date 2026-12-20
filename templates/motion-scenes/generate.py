"""Reusable HyperFrames template: N illustrations + text cards + chunked ElevenLabs VO.

Usage (from a project folder that holds spec.json and assets/):
    python3 ../templates/motion-scenes/build_audio.py      # pad.wav + chime.wav (once per project)
    python3 ../templates/motion-scenes/vo_chunks.py         # prints pauses in assets/vo_raw.mp3 to fill spec.json
    python3 ../templates/motion-scenes/generate.py          # spec.json -> index.html
    npx hyperframes render --output out/final.mp4

spec.json
{
  "id": "jumaat-18dis",
  "title": "...",
  "kicker": "Peringatan Jumaat",          # small label on the first scene (optional)
  "scene_len": 8.0,                        # default seconds per scene
  "xfade": 0.5,
  "vo_file": "assets/vo_raw.mp3",
  "scenes": [
    {"img": "assets/img/1.jpg",
     "title": "Hari ini Jumaat", "sub": "Hari yang paling mulia",
     "badge": null,                          # e.g. "1/5" to show a numbered badge
     "vo": [0.0, 6.4],                       # media in/out seconds of vo_file for this scene
     "len": 8.0,                             # optional override
     "origin": "55% 72%", "scale": [1.04, 1.14], "x": [0, -15]},
    ...
  ],
  "outro": {"title": "...", "sub": "...", "cta": "Follow untuk ...", "vo": [a, b], "len": 4.0, "img": "assets/img/1.jpg"}
}
The VO chunk of each scene starts 0.35s after the scene starts. Cards sit in the top
empty cream area of the illustrations (the image prompts ask for the top 40% to be empty).
"""
import json
import os
import sys

PROJ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
spec = json.load(open(os.path.join(PROJ, "spec.json")))
W, H = 1080, 1920
XF = spec.get("xfade", 0.5)
LEN = spec.get("scene_len", 8.0)
VO_LEAD = 0.35


def r(x):
    return round(x, 3)


scenes = list(spec["scenes"])
outro = spec.get("outro")
if outro:
    scenes.append(dict(outro, is_outro=True, len=outro.get("len", 4.0), img=outro.get("img", scenes[0]["img"])))

t = 0.0
for s in scenes:
    s["start"] = r(t)
    t += s.get("len", LEN)
    s["end"] = r(t)
    if s.get("vo"):
        vlen = s["vo"][1] - s["vo"][0]
        s["end"] = r(max(s["end"], s["start"] + VO_LEAD + vlen + 0.6))
        t = s["end"]
TOTAL = r(scenes[-1]["end"])

items, audio = [], []


def clip(cid, start, end, html, js=""):
    items.append(dict(id=cid, start=r(start), end=r(end), html=html, js=js))


for i, s in enumerate(scenes):
    sid = f"s{i + 1}"
    st = s["start"] if i == 0 else s["start"] - XF / 2
    en = s["end"] if i == len(scenes) - 1 else s["end"] + XF / 2
    s0, s1 = s.get("scale", [1.04, 1.14] if i % 2 == 0 else [1.14, 1.04])
    x0, x1 = s.get("x", [0, -15] if i % 2 == 0 else [-15, 10])
    org = s.get("origin", "55% 72%")
    js = f'tl.fromTo("#{sid} .kb", {{scale: {s0}, x: {x0}}}, {{scale: {s1}, x: {x1}, duration: {r(en - st)}, ease: "none"}}, {{S}});\n'
    js += (f'tl.from("#{sid}", {{opacity: 0, duration: {XF}, ease: "sine.inOut"}}, {{S}});\n' if i > 0
           else 'tl.from("#s1", {opacity: 0, duration: 0.8, ease: "power1.out"}, 0);\n')
    if s["img"].endswith(".mp4"):
        # Video scene: a timed <video> inside an always-present wrapper (HyperFrames syncs the video itself).
        vtrack = 100 + i
        ms = s.get("media_start", 0)
        js = js.replace("{S}", str(r(st)))
        js = f'tl.set("#{sid}", {{opacity: 0}}, 0);\ntl.set("#{sid}", {{opacity: 1}}, {r(st)});\n' + js + f'tl.set("#{sid}", {{opacity: 0}}, {r(en)});\n'
        items.append(dict(id=sid, start=r(st), end=r(en), raw=True,
                          html=f'  <div id="{sid}" class="vwrap"><div class="kb" style="transform-origin:{org}">'
                               f'<video class="clip" data-start="{r(st)}" data-duration="{r(en - st)}" data-track-index="{vtrack}" '
                               f'data-media-start="{ms}" src="{s["img"]}" muted playsinline></video></div></div>', js=js))
        if s.get("amb"):
            audio.append(dict(id=f"amb{i + 1}", file=s["amb"], t=r(st), mstart=ms, dur=r(en - st), volume=s.get("amb_vol", 0.25), track=90 + i))
    else:
        clip(sid, st, en, f'<div class="kb" style="transform-origin:{org}"><img src="{s["img"]}" alt=""></div>', js)

    # text card
    cid = f"c{i + 1}"
    kicker = spec.get("kicker") if i == 0 and spec.get("kicker") else ""
    badge = f'<div class="badge">{s["badge"]}</div>' if s.get("badge") else ""
    kick = f'<div class="kicker">{kicker}</div>' if kicker else ""
    sub = f'<div class="rule"></div><div class="sub">{s["sub"]}</div>' if s.get("sub") else ""
    cta = f'<div class="chip">{s["cta"]}</div>' if s.get("cta") else ""
    top = s.get("card_top", 300)
    clip(cid, s["start"], s["end"], f"""
<div class="layer" style="top:{top}px">{kick}{badge}<div class="title">{s["title"]}</div>{sub}{cta}</div>""", f"""
tl.from("#{cid} .kicker, #{cid} .badge", {{y: -20, scale: 0.8, opacity: 0, duration: 0.45, ease: "back.out(2)"}}, {{S}} + 0.1);
tl.from("#{cid} .title", {{y: 30, opacity: 0, duration: 0.55, ease: "power3.out"}}, {{S}} + 0.2);
tl.from("#{cid} .rule", {{scaleX: 0, duration: 0.5, ease: "power2.inOut"}}, {{S}} + 0.5);
tl.from("#{cid} .sub", {{y: 12, opacity: 0, duration: 0.5, ease: "power2.out"}}, {{S}} + 0.7);
tl.from("#{cid} .chip", {{scale: 0.6, opacity: 0, duration: 0.5, ease: "back.out(2)"}}, {{S}} + 1.6);
""" + ("" if s.get("is_outro") else f'tl.to("#{cid} .layer", {{opacity: 0, y: -20, duration: 0.3, ease: "power1.in"}}, {{E}} - 0.3);\n'))

    if s.get("extra_html"):
        clip(f"x{i + 1}", s["start"], s["end"], s["extra_html"], s.get("extra_js", ""))

    if s.get("vo"):
        a, b = s["vo"]
        audio.append(dict(id=f"vo{i + 1}", file=spec["vo_file"], t=r(s["start"] + VO_LEAD), mstart=a, dur=r(b - a), volume=1.0, track=1))
    if i > 0:
        audio.append(dict(id=f"chime{i + 1}", file="assets/chime.wav", t=r(s["start"]), mstart=0, dur=1.5, volume=0.3, track=3))

# progress dots (not on outro)
n = len(spec["scenes"])
dots = "".join(f'<i id="dot{k}"></i>' for k in range(n))
djs = "".join(f'tl.to("#dot{k}", {{background: "#b8893a", scale: 1.3, duration: 0.3}}, {scenes[k]["start"]});\n' for k in range(n))
if spec.get("dots", True):
  clip("dots", 0, scenes[n - 1]["end"], f'<div class="layer" style="top:1820px"><div class="dots">{dots}</div></div>', djs)

audio.append(dict(id="pad", file="assets/pad.wav", t=0, mstart=0, dur=TOTAL, volume=0.3, track=2))

CSS = """
html, body { margin: 0; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #f3e6cc;
        font-family: "Poppins", "Montserrat", sans-serif; color: #1f4d3f; }
.ov { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.kb { position: absolute; inset: 0; }
.kb img, .kb video { width: 1080px; height: 1920px; display: block; object-fit: cover; }
.vwrap { position: absolute; inset: 0; overflow: hidden; }
.layer { position: absolute; left: 60px; width: 960px; display: flex; flex-direction: column; align-items: center; text-align: center; }
.kicker { font-weight: 600; font-size: 38px; letter-spacing: 5px; text-transform: uppercase; color: #b8893a; margin-bottom: 18px; }
.badge { font-weight: 800; font-size: 60px; color: #f6e7c4; background: #1f4d3f; border: 5px solid #d9b26a; border-radius: 28px;
         padding: 2px 30px; margin-bottom: 24px; }
.title { font-weight: 800; font-size: 96px; line-height: 1.08; color: #1f4d3f; }
.rule { width: 200px; height: 5px; background: #b8893a; border-radius: 5px; margin: 26px 0; }
.sub { font-weight: 500; font-size: 46px; line-height: 1.35; color: #2b2a22; background: rgba(255,248,232,.9); padding: 10px 34px 12px;
       border-radius: 40px; box-shadow: 0 6px 18px rgba(80,55,20,.12); }
.chip { margin-top: 36px; font-weight: 700; font-size: 40px; color: #f6e7c4; background: #1f4d3f; padding: 18px 40px; border-radius: 60px; }
.dots { display: flex; gap: 22px; }
.dots i { width: 22px; height: 22px; border-radius: 50%; background: rgba(31,77,63,.35); display: block; }
"""


def assign_tracks(spans, first):
    tracks, out = [], []
    for st, en in spans:
        for k, tend in enumerate(tracks):
            if tend <= st + 1e-6:
                tracks[k] = en
                out.append(first + k)
                break
        else:
            tracks.append(en)
            out.append(first + len(tracks) - 1)
    return out


aud = [f'  <audio id="{a["id"]}" data-start="{a["t"]}" data-duration="{a["dur"]}" data-media-start="{a["mstart"]}" '
       f'data-track-index="{a["track"]}" data-volume="{a["volume"]}" src="{a["file"]}"></audio>' for a in audio]
clips_ = [x for x in items if not x.get("raw")]
trs = dict(zip([x["id"] for x in clips_], assign_tracks([(x["start"], x["end"]) for x in clips_], 4)))
hp, jp = [], []
for x in items:
    if x.get("raw"):
        hp.append(x["html"])
        jp.append(f'  // {x["id"]} (video)  {x["start"]}s - {x["end"]}s\n' + "\n".join("  " + l for l in x["js"].strip().splitlines()))
        continue
    tr = trs[x["id"]]
    hp.append(f'  <div id="{x["id"]}" class="clip ov" data-start="{x["start"]}" data-duration="{r(x["end"] - x["start"])}" '
              f'data-track-index="{tr}">{x["html"]}\n  </div>')
    body = x["js"].strip().replace("{S}", str(x["start"])).replace("{E}", str(x["end"]))
    jp.append(f'  // {x["id"]}  {x["start"]}s - {x["end"]}s\n' + "\n".join("  " + l for l in body.splitlines()))

html = f"""<!doctype html>
<!-- GENERATED by templates/motion-scenes/generate.py from spec.json - edit spec.json, then re-run. -->
<html lang="ms">
<head><meta charset="utf-8"><title>{spec.get("title", spec["id"])} (HyperFrames)</title><style>{CSS}{spec.get("extra_css", "")}</style></head>
<body>
<div id="root" data-composition-id="{spec["id"]}" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">
{chr(10).join(aud)}
{chr(10).join(hp)}
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({{ paused: true }});
{chr(10).join(jp)}
  tl.set({{}}, {{}}, {TOTAL});
  window.__timelines = window.__timelines || {{}};
  window.__timelines["{spec["id"]}"] = tl;
</script>
</body>
</html>
"""
open(os.path.join(PROJ, "index.html"), "w").write(html)
os.makedirs(os.path.join(PROJ, "edit"), exist_ok=True)
json.dump(dict(total=TOTAL, scenes=[dict(img=s["img"], title=s["title"], start=s["start"], end=s["end"], vo=s.get("vo")) for s in scenes]),
          open(os.path.join(PROJ, "edit", "edl.json"), "w"), indent=2, ensure_ascii=False)
print(f"index.html: {len(scenes)} scenes, total {TOTAL}s")
