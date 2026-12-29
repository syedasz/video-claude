"""audio/words.json + potongan VO -> assets/timing.js (WORDS, SCENES, DUR) dan tools/timing.json.   python3 tools/timing.py
Setiap babak = senarai potongan (mula, tamat) dalam vo_raw.mp3. Potong di tempat senyap (silencedetect), jangan potong perkataan."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
DUR, TEMPO, START, GAP, INNER = 30.0, 1.08, .08, .34, .05
HOLD = {4: .2}   # jeda tambahan selepas babak ke-i
SC = [[(.15, 4.27)], [(5.25, 6.60), (6.92, 10.66)], [(11.43, 14.50), (14.76, 17.38)], [(18.08, 19.67), (19.96, 23.14)],
      [(23.69, 24.87), (25.12, 26.77), (27.0, 29.7)], [(30.29, 32.21), (32.5, 34.2)]]
raw = json.loads((ROOT / "audio/words.json").read_text()); raw = raw["words"] if isinstance(raw, dict) else raw
ws, tag = [], False
for w in raw:                                       # buang tag [ ... ]
    x = w["text"].strip()
    if not x: continue
    if x.startswith("["): tag = True
    if not tag: ws.append((x, w["start"], w["end"]))
    if x.endswith("]"): tag = False
t, clips, scenes = START, [], []
for i, sc in enumerate(SC):
    scenes.append(0 if i == 0 else round(t - .26, 3))
    for j, (a, b) in enumerate(sc): clips.append((a, b, round(t, 3))); t += (b - a) / TEMPO + (INNER if j < len(sc) - 1 else GAP + HOLD.get(i, 0))
end = t - GAP - HOLD.get(len(SC) - 1, 0); assert end < DUR - .6, f"VO terlalu panjang: {end:.2f}"
def m(x):
    for a, b, s in clips:
        if x <= b: return round(s + max(0, x - a) / TEMPO, 3)
    return round(end, 3)
W = [[w, m(a + .01), m(b - .01)] for w, a, b in ws]
(ROOT / "assets/timing.js").write_text(f"const DUR={DUR},SCENES={json.dumps(scenes)},WORDS={json.dumps(W, ensure_ascii=False)};\n")
(ROOT / "tools/timing.json").write_text(json.dumps(dict(dur=DUR, tempo=TEMPO, clips=clips, scenes=scenes, words=W), ensure_ascii=False))
print("tamat VO", round(end, 2), "babak", scenes)
for i, w in enumerate(W): print(i, *w, end=" | ")
