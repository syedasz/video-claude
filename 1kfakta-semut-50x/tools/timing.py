"""audio/words.json + potongan VO -> assets/timing.js (WORDS, SCENES, DUR) dan tools/timing.json.   python3 tools/timing.py
Setiap babak = senarai potongan (mula, tamat) dalam vo_raw.mp3. Potong di tempat senyap (silencedetect), jangan potong perkataan."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
DUR, TEMPO, START, GAP, INNER = 30.0, 1.07, .08, .36, .05
HOLD = {4: .45}   # jeda tambahan selepas babak ke-i (babak 4: batu jatuh)
SC = [[(0, 4.2)], [(5.22, 7.05), (7.28, 9.44), (9.68, 11.32)], [(12.12, 12.83), (13.22, 14.22), (14.57, 17.77)],
      [(18.55, 20.6), (20.93, 25.02)], [(25.80, 29.56)], [(30.28, 32.2), (32.43, 34.35)]]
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
