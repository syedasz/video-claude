"""Synthesise the soft pad bed and the card chime (no external music needed)."""
import os
import sys
import wave

import numpy as np

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
SR = 44100


def save(name, sig):
    sig = sig / np.max(np.abs(sig)) * 0.5
    d = int(0.021 * SR)
    st = np.stack([sig, np.concatenate([np.zeros(d), sig[:-d]])], 1)
    with wave.open(os.path.join(ROOT, "assets", name), "wb") as w:
        w.setnchannels(2), w.setsampwidth(2), w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


# Pad: two chords (D add9 -> B minor 7) crossfading, slow swell
DUR = float(sys.argv[2]) if len(sys.argv) > 2 and not sys.argv[2].startswith("--") else 60.0
t = np.arange(int(SR * DUR)) / SR


def chord(freqs):
    s = np.zeros_like(t)
    for i, f in enumerate(freqs):
        lfo = 1 + 0.003 * np.sin(2 * np.pi * (0.13 + 0.04 * i) * t)
        s += (0.18 if f < 300 else 0.09) * (np.sin(2 * np.pi * f * lfo * t) + 0.25 * np.sin(4 * np.pi * f * lfo * t + i))
    return s


# Default bed: Islamic nasheed-style humming (vocal only, no instruments, no lyrics).
# Put a different file at <projek>/assets/bg_nasyid.mp3 to override; --synth uses the old pad.
import subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
bg = os.path.join(ROOT, "assets", "bg_nasyid.mp3")
if not os.path.exists(bg):
    bg = os.path.join(HERE, "bg_nasyid.mp3")
USE_NASYID = "--synth" not in sys.argv and os.path.exists(bg)
if USE_NASYID:
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-stream_loop", "-1", "-i", bg, "-t", str(DUR), "-af",
                    f"afade=t=in:d=2,afade=t=out:st={DUR - 3}:d=3,loudnorm=I=-20:TP=-3", "-ar", str(SR), "-ac", "2",
                    os.path.join(ROOT, "assets", "pad.wav")], check=True)

x = 0.5 + 0.5 * np.sin(2 * np.pi * t / 16.0 - np.pi / 2)
pad = (1 - x) * chord([146.83, 220.0, 293.66, 369.99, 659.25]) + x * chord([123.47, 185.0, 293.66, 440.0, 554.37])
pad *= np.clip(t / 2.5, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1)
if not USE_NASYID:
    save("pad.wav", pad)

# Chime: soft bell (inharmonic partials, exponential decay)
tc = np.arange(int(SR * 1.5)) / SR
bell = sum(a * np.sin(2 * np.pi * f * tc) * np.exp(-tc * k) for f, a, k in
           [(1318.5, 1.0, 3.0), (1976.0, 0.5, 4.5), (2637.0, 0.3, 6.0), (659.25, 0.4, 2.5)])
bell *= np.clip(tc / 0.005, 0, 1)
save("chime.wav", bell)
print("pad.wav, chime.wav")
