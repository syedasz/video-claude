"""Placeholder audio for this edit: reuse the synthesized SFX from the Livelah
project and add a camera shutter and a soft piano/pad music bed.

Run:  python3 tools/build_audio_assets.py
"""
import os
import shutil
import sys
import wave

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
sys.path.insert(0, os.path.join(ROOT, "..", "tools"))
import build_sfx as base  # noqa: E402

SR = base.SR
OUT = os.path.join(ROOT, "assets", "sfx")


def write(path, x, peak=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def piano_note(f, sec, vel=1.0):
    t = np.arange(int(SR * sec)) / SR
    env = np.minimum(1, t * 60) * np.exp(-t / 1.6)
    tone = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.6)
            + 0.12 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.3))
    return tone * env * vel


def music_bed(total=32.0, bpm=72):
    """Gentle I-vi-IV-V in C with a soft pad and a slow arpeggio."""
    n = int(SR * total)
    mix = np.zeros(n)
    beat = 60 / bpm
    chords = [  # (bass, arpeggio notes)
        (130.81, [261.63, 329.63, 392.00, 493.88]),   # Cmaj7
        (110.00, [220.00, 261.63, 329.63, 392.00]),   # Am7
        (87.31, [174.61, 220.00, 261.63, 329.63]),    # Fmaj7
        (98.00, [196.00, 246.94, 293.66, 392.00]),    # G
    ]
    bar = 4 * beat
    t_all = np.arange(n) / SR
    i = 0
    t0 = 0.0
    while t0 < total:
        bass, arp = chords[i % 4]
        # pad: detuned sines with slow swell
        st, en = int(SR * t0), min(n, int(SR * (t0 + bar + 0.6)))
        tt = t_all[st:en] - t0
        sw = np.minimum(1, tt / 0.8) * np.minimum(1, (bar + 0.6 - tt) / 0.8)
        pad = sum(np.sin(2 * np.pi * f * (1 + d) * tt) for f in arp[:3] for d in (-0.003, 0.003)) / 6
        mix[st:en] += 0.22 * pad * sw
        # bass note
        b = piano_note(bass, min(bar + 1, total - t0), 0.5)
        mix[st:st + len(b)] += b[: n - st]
        # arpeggio: 8 eighth notes
        for k in range(8):
            ts = t0 + k * beat / 2
            if ts >= total:
                break
            note = piano_note(arp[[0, 1, 2, 3, 2, 1, 2, 3][k]] * 2, 2.0, 0.28 if k else 0.36)
            s = int(SR * ts)
            mix[s:s + len(note)] += note[: n - s]
        t0 += bar
        i += 1
    # simple "room": a few quiet delays
    wet = np.zeros(n)
    for d, g in ((0.11, 0.25), (0.23, 0.18), (0.37, 0.12)):
        k = int(SR * d)
        wet[k:] += mix[:-k] * g
    mix = mix + wet
    fade = int(SR * 1.5)
    mix[:int(SR * 0.6)] *= np.linspace(0, 1, int(SR * 0.6))
    mix[-fade:] *= np.linspace(1, 0, fade)
    return mix


def main():
    os.makedirs(OUT, exist_ok=True)
    src = os.path.join(ROOT, "..", "assets", "sfx")
    for name in ("pop", "whoosh", "sparkle", "chime", "ding", "riser"):
        shutil.copy(os.path.join(src, name + ".wav"), os.path.join(OUT, name + ".wav"))
    # camera shutter: two clicks with a short noise burst
    rng = np.random.default_rng(3)
    s = np.zeros(int(SR * 0.25))
    click = base.onepole_lp(rng.standard_normal(int(SR * 0.03)), 5000) * base.env_exp(0.03, 0.004)
    s[:len(click)] += click
    s[int(SR * 0.09):int(SR * 0.09) + len(click)] += 0.8 * click
    write(os.path.join(OUT, "shutter.wav"), s, 0.6)
    write(os.path.join(ROOT, "assets", "music_bed.wav"), music_bed(), 0.7)
    print("audio assets written")


if __name__ == "__main__":
    main()
