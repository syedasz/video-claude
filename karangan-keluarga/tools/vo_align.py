"""Find where each script phrase sits in the ElevenLabs voiceover.

Run:  python3 tools/vo_align.py assets/vo.mp3   -> edit/vo_timing.json
Without a file it writes an ESTIMATE (2.4 words/s) so the edit can be built
before the audio arrives.

Method: speech chunks come from silence detection; phrases are laid out in
proportion to their length and each phrase boundary snaps to the nearest gap.
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from script import PHRASES  # noqa: E402

ROOT = os.path.join(HERE, "..")


def words(s):
    return len(re.findall(r"[\w'-]+", s))


def estimate():
    t, out = 0.0, []
    for p in PHRASES:
        d = max(0.7, words(p["text"]) / 2.4)
        out.append({"start": round(t, 3), "end": round(t + d, 3)})
        t += d + p.get("gap", 0.3)
    return out


def detect(path):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                               capture_output=True, text=True).stdout)
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=noise=-38dB:d=0.18", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    gaps = list(zip(starts, ends + [dur] * (len(starts) - len(ends))))
    speech_start = ends[0] if starts and starts[0] < 0.05 and ends else 0.0
    speech_end = starts[-1] if gaps and gaps[-1][1] >= dur - 0.05 else dur
    inner = [(a, b) for a, b in gaps if a > speech_start + 0.05 and b < speech_end - 0.05]
    # merge gaps that touch (silencedetect sometimes splits one pause in two)
    merged = []
    for a, b in inner:
        if merged and a - merged[-1][1] < 0.01:
            merged[-1] = (merged[-1][0], b)
        else:
            merged.append((a, b))
    inner = merged
    if len(inner) == len(PHRASES) - 1:   # one chunk per phrase: map directly
        bounds = [speech_start] + [x for g in inner for x in g] + [speech_end]
        return [{"start": round(bounds[2 * i], 3), "end": round(bounds[2 * i + 1], 3)} for i in range(len(PHRASES))], dur
    total_chars = sum(len(p["text"]) for p in PHRASES)
    span = speech_end - speech_start
    out, cursor, acc = [], speech_start, 0
    used = set()
    for i, p in enumerate(PHRASES):
        acc += len(p["text"])
        if i == len(PHRASES) - 1:
            out.append({"start": round(cursor, 3), "end": round(speech_end, 3)})
            break
        guess = speech_start + span * acc / total_chars
        cand = [(abs((a + b) / 2 - guess), j, a, b) for j, (a, b) in enumerate(inner) if j not in used and a > cursor + 0.3]
        if cand:
            _, j, a, b = min(cand)
            used.add(j)
            out.append({"start": round(cursor, 3), "end": round(a, 3)})
            cursor = b
        else:
            out.append({"start": round(cursor, 3), "end": round(guess, 3)})
            cursor = guess
    return out, dur


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else None
    if path:
        timing, dur = detect(path)
        src = {"file": os.path.relpath(path, ROOT), "duration": round(dur, 3), "estimated": False}
    else:
        timing = estimate()
        src = {"file": None, "duration": timing[-1]["end"] + 0.4, "estimated": True}
    data = {"source": src, "phrases": [dict(id=p["id"], text=p["text"], **t) for p, t in zip(PHRASES, timing)]}
    os.makedirs(os.path.join(ROOT, "edit"), exist_ok=True)
    with open(os.path.join(ROOT, "edit", "vo_timing.json"), "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    for p in data["phrases"]:
        print(f'{p["start"]:6.2f}-{p["end"]:6.2f}  {p["text"]}')


if __name__ == "__main__":
    main()
