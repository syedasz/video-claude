"""Bina audio: potong VO ikut babak, muzik latar petikan lembut dan SFX (disintesis, bebas hak cipta).
    python3 tools/build_audio.py        -> public/audio/vo.mp3, public/audio/music-sfx.mp3
"""
import subprocess
import numpy as np

SR, DUR = 44100, 30.0
N = int(SR * DUR)
rng = np.random.default_rng(4)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video, kelajuan
VO = [(0.00, 5.30, 0.15, 1.04), (6.30, 13.06, 5.55, 1.04), (14.05, 19.22, 12.35, 1.04), (20.07, 27.58, 17.65, 1.04), (28.23, 31.86, 25.20, 1.04)]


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


def clink(p=1.0):  # cawan seramik
    t = np.arange(int(.35 * SR)) / SR
    return sum(np.sin(2 * np.pi * 1900 * p * k * t) * np.exp(-t * (14 + 9 * i)) / (i + 1) for i, k in enumerate([1, 2.32, 3.9]))


def gurgle(d):
    x = np.zeros(int(d * SR))
    for t in np.sort(rng.random(int(d * 16)) * (d - .15)): put(x, pop(rng.uniform(.6, 1.5)), t, rng.uniform(.3, 1))
    return x


def shutter():  # klik kamera
    return np.concatenate([noise(.03, 1500, 7000, lambda u: 1 - u), np.zeros(int(.05 * SR)), noise(.05, 1000, 5000, lambda u: (1 - u) ** 2)])


def thud(p=1.0):  # tayar terlanggar lubang
    t = np.arange(int(.22 * SR)) / SR
    return np.sin(2 * np.pi * (95 * p * t - 90 * t ** 2)) * np.exp(-t * 20) + .25 * noise(.22, 200, 1500, lambda u: (1 - u) ** 4)


def snip():
    return np.concatenate([noise(.07, 3000, 11000, lambda u: 1 - u), np.zeros(int(.03 * SR)), noise(.09, 2000, 9000, lambda u: (1 - u) ** 2)])


def snip():
    return np.concatenate([noise(.07, 3000, 11000, lambda u: 1 - u), np.zeros(int(.03 * SR)), noise(.09, 2000, 9000, lambda u: (1 - u) ** 2)])


def thud(p=1.0):
    t = np.arange(int(.25 * SR)) / SR
    return np.sin(2 * np.pi * (110 * p * t - 110 * t ** 2)) * np.exp(-t * 17) + .25 * noise(.25, 200, 1800, lambda u: (1 - u) ** 4)


def splash(d=.8, k=1.0):
    return noise(d, 350 * k, 5200 * k, lambda u: np.minimum(1, u / .03) * (1 - u) ** 2.4)


for i in range(7): put(sfx, noise(.02, 1500, 6000, lambda u: 1 - u), .5 + i * .15, .12)
put(sfx, pop(1.1), 1.72, .2); put(sfx, pop(.95), 2.37, .2)
for i in range(3): put(sfx, pop(.7 - i * .06), 2.72 + i * .16, .15)
put(sfx, whoosh(.5), 3.6, .14)
for i in range(4): put(sfx, pop(1 + i * .1), 3.92 + i * .13, .18)
put(sfx, clink(.9), 4.27, .12); put(sfx, thud(1.4), 4.27, .25)
for t in [5.1, 8.6, 11.95, 17.25, 24.8]: put(sfx, whoosh(), t, .15)
for i in range(3): put(sfx, pop(1 + i * .1), 6.52 + i * .13, .2); put(sfx, pop(1.2 + i * .1), 7.47 + i * .16, .2)
for t in [8.63, 12.08, 17.38, 24.93]: put(sfx, clink(1.2), t, .1); put(sfx, pluck(84, 1.0), t, .08)
put(sfx, pop(.9), 9.02, .16); put(sfx, rustle(.45), 9.78, .16); put(sfx, pop(1.2), 10.32, .2)
for i in range(6): put(sfx, noise(.025, 1800, 6000, lambda u: 1 - u), 10.0 + i * .13, .1)
for i, t in enumerate([11.0, 11.5]): put(sfx, pop(1 + i * .15), t + .02, .24)
put(sfx, slide(300, 480, .7), 13.0, .06); put(sfx, pop(1), 14.12, .22); put(sfx, slide(420, 700, .7), 14.9, .06); put(sfx, slide(700, 460, .5), 15.8, .05)
put(sfx, pop(1.2), 16.37, .24); put(sfx, clink(1.1), 16.4, .1)
for i in range(5): put(sfx, pop(.8 + i * .08), 17.77 + i * .08, .12)
put(sfx, pop(1.2), 19.07, .2); put(sfx, whoosh(.4), 19.4, .1); put(sfx, shutter(), 19.75, .22)
put(sfx, whoosh(.5), 20.5, .12); put(sfx, pop(.9), 21.22, .2); put(sfx, pop(1.1), 23.12, .2)
for i, m in enumerate([84, 88]): put(sfx, pluck(m, 1.2), 23.27 + i * .08, .12)
for i, m in enumerate([84, 88, 91, 96, 100, 103]): put(sfx, pluck(m, 1.5), 25.45 + i * .06, .12)
for i in range(4): put(sfx, noise(.09, 2500, 8000, lambda u: 1 - u), 25.57 + i * .16, .09)
for i in range(3): put(sfx, pop(1 + i * .1), 26.5 + i * .1, .12)
put(sfx, pop(1.5), 27.77, .26)
for t in [26.9, 28.3, 28.75]: put(sfx, pop(1.35), t, .16)

# Muzik mengecil sedikit bila suara bercakap
env = np.convolve(np.abs(vo), np.ones(int(.25 * SR)) / int(.25 * SR), "same")
duck = 1 - .5 * np.clip(env / .05, 0, 1)
subprocess.run(["mkdir", "-p", "public/audio"])
save(vo, "public/audio/vo.mp3", "highpass=f=80,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100")
save(mus * duck + sfx, "public/audio/music-sfx.mp3", "alimiter=limit=0.8")
