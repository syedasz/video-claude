"""Print the speech segments of a VO file (pauses >= 0.2s) to help fill spec.json "vo" ranges.
    python3 vo_chunks.py assets/vo_raw.mp3 [-38]"""
import re, subprocess, sys
f = sys.argv[1] if len(sys.argv) > 1 else "assets/vo_raw.mp3"
db = sys.argv[2] if len(sys.argv) > 2 else "-38"
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
log = subprocess.run(["ffmpeg", "-i", f, "-af", f"silencedetect=n={db}dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
se = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
t = 0.0
for k, (a, b) in enumerate(zip(ss, se)):
    print(f"seg {k + 1:2d}: {t:6.2f} - {a:6.2f}   (pause {b - a:.2f}s)")
    t = b
print(f"seg {len(ss) + 1:2d}: {t:6.2f} - {dur:6.2f}   (end)")
