"""Bina audio: potong VO ikut babak, muzik latar petikan lembut dan SFX (disintesis, bebas hak cipta).
    python3 tools/build_audio.py        -> public/audio/vo.mp3, public/audio/music-sfx.mp3
"""
import subprocess
import numpy as np

SR, DUR = 44100, 30.0
N = int(SR * DUR)
rng = np.random.default_rng(4)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video, kelajuan
VO = [(0.00, 4.76, 0.15, 1.04), (5.85, 11.70, 5.05, 1.04), (12.33, 20.18, 11.00, 1.04), (20.80, 27.07, 18.90, 1.04), (27.57, 31.42, 25.25, 1.04)]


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


for i in range(14): put(sfx, noise(.09, 3000, 9000, lambda u: (1 - u) ** 2), 2.0 + i * .14, .07)
put(sfx, slide(560, 240, .9), 3.2, .07); put(sfx, thud(), 3.78, .4)
for t in [4.6, 10.55, 18.45, 24.8]: put(sfx, whoosh(), t, .15)
put(sfx, pop(1), 5.62, .2); put(sfx, clink(1.1), 5.7, .05); put(sfx, pop(1.2), 7.47, .24)
put(sfx, pop(.8), 8.47, .2)
for i in range(3): put(sfx, rustle(.3), 9.5 + i * .33, .16)
put(sfx, pop(.6), 9.62, .16)
put(sfx, slide(300, 720, .8), 11.15, .06); put(sfx, pop(1.1), 11.32, .16)
put(sfx, whoosh(.5), 12.4, .1); put(sfx, rustle(.6), 13.15, .26); put(sfx, pop(1), 13.22, .16)
for i, t in enumerate([15.0, 15.6, 16.2, 16.8, 17.35, 17.9]): put(sfx, pop(1 + i * .1), t, .26); put(sfx, rustle(.25), t, .1)
put(sfx, clink(1.3), 18.0, .09)
put(sfx, pop(.7), 19.52, .16)
for t in [20.45, 21.75]: put(sfx, pop(.9), t, .2); put(sfx, thud(), t + .22, .38)
put(sfx, whoosh(.4), 23.1, .12); put(sfx, pop(1), 23.22, .16)
for t in [23.6, 24.4]: put(sfx, thud(1.3), t, .25); put(sfx, noise(.28, 1500, 8000, lambda u: u ** .5 * (1 - u)), t + .2, .3)
for i, m in enumerate([84, 88, 91, 96, 100, 103]): put(sfx, pluck(m, 1.5), 25.35 + i * .06, .12)
put(sfx, pop(1.1), 25.42, .16); put(sfx, pop(1.2), 26.42, .18)
for i in range(3): put(sfx, pop(1 + i * .1), 26.7 + i * .1, .12)
for t in [27.55, 28.1, 28.65]: put(sfx, pop(1.35), t, .16)

# Muzik mengecil sedikit bila suara bercakap
env = np.convolve(np.abs(vo), np.ones(int(.25 * SR)) / int(.25 * SR), "same")
duck = 1 - .5 * np.clip(env / .05, 0, 1)
subprocess.run(["mkdir", "-p", "public/audio"])
save(vo, "public/audio/vo.mp3", "highpass=f=80,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100")
save(mus * duck + sfx, "public/audio/music-sfx.mp3", "alimiter=limit=0.8")
