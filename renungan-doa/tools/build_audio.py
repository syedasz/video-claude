"""Build audio assets: vo.mp3 (1.10x, cleaned), ambience.wav (source sound), pad.wav (soft synth bed)."""
import os
import subprocess
import wave

import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
A = lambda p: os.path.join(ROOT, "assets", p)  # noqa: E731
SR = 44100
DUR = 13.8

subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", A("vo_raw.mp3"), "-af",
                "atempo=1.10,highpass=f=70,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=120,"
                "loudnorm=I=-15:TP=-1.5:LRA=7", "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", "192k", A("vo.mp3")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", A("source.mp4"), "-vn", "-af", "afade=t=out:st=8.7:d=0.8",
                "-ar", str(SR), "-ac", "2", A("ambience.wav")], check=True)

# Soft pad: D major add9 voicing, slow swell, gentle shimmer
t = np.arange(int(SR * DUR)) / SR
notes = [146.83, 220.0, 293.66, 369.99, 440.0, 659.25]
sig = np.zeros_like(t)
for i, f in enumerate(notes):
    lfo = 1 + 0.003 * np.sin(2 * np.pi * (0.15 + 0.05 * i) * t)
    amp = 0.18 if f < 300 else 0.10
    sig += amp * (np.sin(2 * np.pi * f * lfo * t) + 0.3 * np.sin(2 * np.pi * 2 * f * lfo * t + i))
env = np.clip(t / 2.5, 0, 1) * np.clip((DUR - t) / 2.0, 0, 1)
sig = sig * env
sig /= np.max(np.abs(sig)) / 0.5
d = int(0.023 * SR)
left, right = sig.copy(), np.concatenate([np.zeros(d), sig[:-d]])
st = (np.stack([left, right], 1) * 32767).astype(np.int16)
with wave.open(A("pad.wav"), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(st.tobytes())
print("audio assets built")
