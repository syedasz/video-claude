"""Bina audio: potong VO ikut babak, muzik latar petikan lembut dan SFX (disintesis, bebas hak cipta).
    python3 tools/build_audio.py        -> public/audio/vo.mp3, public/audio/music-sfx.mp3
"""
import subprocess
import numpy as np

SR, DUR = 44100, 30.0
N = int(SR * DUR)
rng = np.random.default_rng(4)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video, kelajuan
VO = [
    (0, 1.49, 0.12, 1.06), (1.83, 3.27, 1.64, 1.06),
    (4.36, 5.02, 3.37, 1.06), (5.21, 6.2, 4.11, 1.06), (6.53, 7.2, 5.15, 1.06), (7.35, 9.68, 5.89, 1.06),
    (10.71, 11.2, 8.47, 1.06), (11.54, 12.33, 9.04, 1.06), (12.53, 13.62, 9.90, 1.06), (13.89, 15.22, 11.04, 1.06),
    (16.26, 16.73, 12.67, 1.06), (16.93, 17.67, 13.22, 1.06), (17.95, 20.19, 14.03, 1.06),
    (21.17, 21.58, 16.53, 1.06), (21.84, 24.84, 17.02, 1.06), (25.16, 25.85, 19.96, 1.06), (25.98, 26.98, 20.72, 1.06),
    (27.97, 28.54, 22.05, 1.06), (28.83, 31.47, 22.70, 1.06), (31.74, 32.12, 25.30, 1.06), (32.29, 33.29, 25.76, 1.06),
    (34.21, 35.26, 27.09, 1.06), (35.37, 36.76, 28.19, 1.06),
]


def load(a, b, tempo):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "audio/vo_raw.mp3", "-af",
                          f"atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={tempo},afade=t=in:d=0.02", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, "<f4").copy()
    k = int(0.04 * SR); x[-k:] *= np.linspace(1, 0, k)
    return x


def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR))
    if i < len(buf):
        x = x[: len(buf) - i]; buf[i:i + len(x)] += x * g


def save(x, name, af):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", af, "-ac", "2", "-b:a", "192k", name],
                   input=np.clip(x, -1, 1).astype("<f4").tobytes(), check=True)


vo = np.zeros(N)
for a, b, at, tempo in VO:
    x = load(a, b, tempo)
    print(f"VO {at:5.2f} -> {at + len(x) / SR:5.2f}")
    put(vo, x, at)
vo *= 0.8 / np.abs(vo).max()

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
def slide(f0, f1, d):  # nada meluncur: layu turun, segar naik
    t = np.arange(int(d * SR)) / SR; k = np.log(f1 / f0) / d
    return np.sin(2 * np.pi * f0 * (np.exp(k * t) - 1) / k) * np.sin(np.pi * t / d) ** .6


def snip():
    return np.concatenate([noise(.07, 3000, 11000, lambda u: 1 - u), np.zeros(int(.03 * SR)), noise(.09, 2000, 9000, lambda u: (1 - u) ** 2)])


def gurgle(d):
    x = np.zeros(int(d * SR))
    for t in np.sort(rng.random(int(d * 16)) * (d - .15)): put(x, pop(rng.uniform(.6, 1.5)), t, rng.uniform(.3, 1))
    return x


for i in range(6): put(sfx, pop(.9 + i * .08), .05 + i * .07, .07)
put(sfx, pop(.7), 2.25, .28)
for t in [2.95, 8.1, 12.3, 16.15, 21.65, 26.65]: put(sfx, whoosh(), t, .16)
put(sfx, rustle(.8), 12.6, .09); put(sfx, rustle(.6), 8.45, .06)
for t0, n in [(3.05, 8), (8.15, 7), (12.35, 6), (21.9, 5), (22.1, 5)]:   # kad melonjak masuk
    for i in range(n): put(sfx, pop(1 + i * .05), t0 + i * .045, .08)
for i, t in enumerate([5.15, 5.89, 6.6, 9.9, 17.1, 19.96, 22.7, 25.3]): put(sfx, pop(1.1 + (i % 3) * .12), t, .2)
for t in [18.1, 20.75]: put(sfx, pop(.7), t, .26)
for i, m in enumerate([84, 88, 91, 96, 100, 103]): put(sfx, pluck(m, 1.5), 26.95 + i * .06, .13)
for i in range(3): put(sfx, pop(1 + i * .1), 27.05 + i * .1, .12)
for t in [27.12, 28.0, 28.35]: put(sfx, pop(1.35), t, .2)

# Muzik mengecil sedikit bila suara bercakap
env = np.convolve(np.abs(vo), np.ones(int(.25 * SR)) / int(.25 * SR), "same")
duck = 1 - .5 * np.clip(env / .05, 0, 1)
subprocess.run(["mkdir", "-p", "public/audio"])
save(vo, "public/audio/vo.mp3", "highpass=f=80,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100")
save(mus * duck + sfx, "public/audio/music-sfx.mp3", "alimiter=limit=0.8")
