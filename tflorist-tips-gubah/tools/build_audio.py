"""Bina audio: VO dikemas + muzik petikan lembut dan SFX (disintesis, bebas hak cipta).
    python3 tools/generate.py && python3 tools/build_audio.py   -> assets/vo.mp3, assets/music-sfx.mp3
"""
import json, subprocess
import numpy as np

C = json.load(open("tools/cues.json")); P, CUTS = C["P"], C["CUTS"]
SR, DUR = 44100, C["TOTAL"]
N = int(SR * DUR)
rng = np.random.default_rng(4)
AF = "highpass=f=80,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "assets/vo_raw.mp3", "-af", AF, "-b:a", "192k", "assets/vo.mp3"], check=True)


def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR))
    if i < len(buf):
        x = x[: len(buf) - i]; buf[i:i + len(x)] += x * g


def save(x, name, af):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", af, "-ac", "2", "-b:a", "192k", name],
                   input=np.clip(x, -1, 1).astype("<f4").tobytes(), check=True)


raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/vo.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
vo = np.zeros(N); put(vo, np.frombuffer(raw, "<f4"), C["OFF"])

hz = lambda m: 440 * 2 ** ((m - 69) / 12)


def pluck(m, d=1.6):
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t
    x = np.sin(w) * np.exp(-t * 3.2) + .35 * np.sin(2 * w) * np.exp(-t * 6) + .16 * np.sin(5.4 * w) * np.exp(-t * 22)
    return x * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .1)


mus = np.zeros(N)
beat = 60 / 96
chords = [(60, 64, 67, 71), (57, 60, 64, 67), (65, 69, 72, 76), (55, 59, 62, 69)]
mel = [79, None, 76, None, 74, 76, None, 72, None, 74, 76, None, 79, None, 81, 79]
bars = int(DUR / (4 * beat)) + 1
for b in range(bars):
    c, t0 = chords[b % 4], b * 4 * beat
    for k, i in enumerate([0, 2, 1, 3, 2, 1, 3, 2]):
        put(mus, pluck(c[i]), t0 + k * beat / 2 + rng.normal(0, .005), .34)
    put(mus, pluck(c[0] - 12, 2.4), t0, .5); put(mus, pluck(c[0] - 12, 2.0), t0 + 2 * beat, .34)
    for k in range(4):
        m = mel[(b * 4 + k) % 16]
        if m: put(mus, pluck(m, 1.8), t0 + k * beat, .22)
    d = 4 * beat + .6; t = np.arange(int(d * SR)) / SR
    pad = sum(np.sin(2 * np.pi * hz(m) * t + p) for p, m in enumerate(c)) * np.sin(np.pi * t / d) ** 1.2
    put(mus, pad, t0, .03)
    for k in range(8):
        e = np.arange(int(.05 * SR)) / SR
        put(mus, np.diff(rng.normal(0, 1, len(e)), prepend=0) * np.exp(-e * 90), t0 + k * beat / 2, .02 if k % 2 else .008)
mus *= .15 / np.sqrt((mus ** 2).mean()) * .5
mus[-int(1.1 * SR):] *= np.linspace(1, 0, int(1.1 * SR))


def pop(p=1.0):
    t = np.arange(int(.12 * SR)) / SR
    return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)


def noise(d, lo, hi, env):
    n = int(d * SR); F = np.fft.rfft(rng.normal(0, 1, n)); q = np.fft.rfftfreq(n, 1 / SR)
    F *= np.exp(-((np.log(q + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2)
    x = np.fft.irfft(F, n); return x / np.abs(x).max() * env(np.linspace(0, 1, n))


whoosh = lambda d=.45: noise(d, 500, 3500, lambda u: np.sin(np.pi * u) ** 2)
def rustle(d=.7):
    grains = np.interp(np.linspace(0, 1, int(d * SR)), np.linspace(0, 1, 60), rng.random(60) ** 2.5)
    return noise(d, 2200, 9500, lambda u: np.sin(np.pi * u)) * grains


sfx = np.zeros(N)
bell = lambda t, ms, g=.12: [put(sfx, pluck(m, 1.5), t + i * .06, g) for i, m in enumerate(ms)]
for t in CUTS: put(sfx, whoosh(.55), t - .35, .2)
for i in (3, 8, 15, 21): put(sfx, pop(.8), P[i], .26)                      # tajuk langkah
for i in (5, 6, 9, 10, 11, 12, 13, 18, 19, 23): put(sfx, pop(1.05), P[i], .18)
put(sfx, pop(.65), P[1], .28); bell(P[4] + 1.0, [96, 103], .1)             # kilauan gunting
put(sfx, noise(.16, 2500, 9000, lambda u: np.sin(np.pi * u)), P[5] + .9, .3)  # potong
put(sfx, noise(1.0, 300, 1500, lambda u: np.sin(np.pi * u)), P[6] + .75, .12) # air naik
for i, d in enumerate((0, .62, 1.3)): put(sfx, pop(1 + i * .15), P[17] + d, .3)
bell(P[19] + .7, [84, 91], .14); put(sfx, pop(.45), P[19] + 1.1, .3)
for i in range(7): put(sfx, pop(1.3 + (i * 5 % 7) * .08), P[22] + i * .17, .09)
for d in (1.5, 2.4): put(sfx, pop(.45), P[23] + d, .3)
bell(P[24] - .05, [84, 88, 91, 96, 100, 103])
for d in (0, 1.45): put(sfx, pop(1.2), P[25] + d, .28)

# Muzik mengecil bila suara bercakap
env = np.convolve(np.abs(vo), np.ones(int(.25 * SR)) / int(.25 * SR), "same")
duck = 1 - .5 * np.clip(env / .05, 0, 1)
save(mus * duck + sfx, "assets/music-sfx.mp3", "alimiter=limit=0.8")
