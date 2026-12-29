"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 37.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.2, .1), (3.95, 8.9, 4.15), (9.52, 14.32, 10.02), (14.98, 19.98, 15.68), (20.45, 27.1, 21.4), (27.57, 28.85, 29.07), (29.0, 32.72, 30.5)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy(); k = int(.015 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); return x
def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
for a, b, t in VO: put(vo, load("audio/vo_raw.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
vo *= .85 / np.abs(vo).max()
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def noise(d, lo, hi):
    n = int(d * SR); F = np.fft.rfft(rng.normal(0, 1, n)); q = np.fft.rfftfreq(n, 1 / SR)
    F *= np.exp(-((np.log(q + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2)
    x = np.fft.irfft(F, n); return x / np.abs(x).max()
def pluck(m, d=1.2):
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t
    return (np.sin(w) * np.exp(-t * 4) + .4 * np.sin(2 * w) * np.exp(-t * 7) + .18 * np.sin(3 * w) * np.exp(-t * 11)) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .1)
def kick(): t = np.arange(int(.25 * SR)) / SR; return np.sin(2 * np.pi * (52 * t + 4 * (1 - np.exp(-t * 30)))) * np.exp(-t * 16)
# Muzik: 104 bpm, petikan bersinkopasi, bes, kick, tepuk dan shaker
beat = 60 / 104; ch = [(55, 59, 62, 67), (52, 59, 64, 67), (48, 60, 64, 67), (50, 57, 62, 66)]; mel = [74, None, 79, 78, 76, None, 71, 74, None, 76, 79, None, 78, 74, None, 69]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat
    for k, i in enumerate([0, 3, 2, 3, 1, 3, 2, 1]): put(mus, pluck(c[i], .9), t0 + k * beat / 2, .28)
    for k in range(4):
        put(mus, pluck(c[0] - 24, .6), t0 + k * beat, .6); put(mus, noise(.05, 5000, 12000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + .5) * beat, .12)
        if b > 1: put(mus, kick(), t0 + k * beat, .5)
        if b > 1 and k % 2: put(mus, noise(.12, 1200, 5000) * np.exp(-np.arange(int(.12 * SR)) / SR * 40), t0 + k * beat, .2)
        m = mel[(b * 4 + k) % 16]
        if m and b > 1: put(mus, pluck(m), t0 + k * beat, .2)
mus *= .026 / np.sqrt((mus ** 2).mean()); T = np.arange(N) / SR; mus *= np.clip(T / .3, 0, 1) * np.clip((DUR - T) / 1.6, 0, 1)
def whoosh(d=.6, lo=400, hi=3000): x = noise(d, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pop(p=1.0): t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)
def bell(m, d=1.6): t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t; return (np.sin(w) * np.exp(-t * 3.5) + .3 * np.sin(2 * w) * np.exp(-t * 7)) * np.minimum(1, t / .004)
def thud(): t = np.arange(int(.35 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 5 * (1 - np.exp(-t * 25)))) * np.exp(-t * 13)
def tick(): return noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR))
def water(d): x = noise(d, 500, 4000); return x * (.6 + .4 * np.sin(2 * np.pi * 7 * np.arange(len(x)) / SR)) * np.minimum(1, np.linspace(0, 8, len(x))) * np.minimum(1, np.linspace(5, 0, len(x)))
# peralihan garisan: dua garisan bertemu, kemudian skrin terbuka
for t in [3.5, 9.4, 15.05, 20.85, 28.4, 30.1]: put(sfx, whoosh(.25, 1500, 7000), t, .12); put(sfx, tick(), t + .21, .3); put(sfx, whoosh(.45, 200, 2200), t + .2, .24)
# A: tiga blok T B E
for i, t in enumerate([2.26, 2.42, 2.58]): put(sfx, whoosh(.25), t - .22, .1); put(sfx, thud(), t, .4); put(sfx, pop(.8 + i * .15), t, .15)
# B: huruf ditekan, perkataan mengembang
for i, t in enumerate([4.2, 4.38, 4.6]): put(sfx, bell([79, 83, 86][i], .7), t, .06)
put(sfx, whoosh(.45), 4.8, .14)
for t in [5.16, 5.88, 6.28]: put(sfx, whoosh(.4, 900, 5000), t - .03, .12); put(sfx, tick(), t, .25)
put(sfx, pop(.8), 7.4, .2)
# C: langkah kaki, lompat, tanda lulus
for i in range(5): put(sfx, tick(), 9.8 + i * .17, .18)
for i, t in enumerate([11.32, 13.32, 14.0]): put(sfx, whoosh(.3, 500, 3000), t, .12); put(sfx, thud(), t + .35, .35); put(sfx, bell([79, 83, 88][i], .9), t + .4, .07)
for i, m in enumerate([84, 88, 91]): put(sfx, bell(m, 1), 14.45 + i * .07, .05)
# D: fail dibuka, dua kad
put(sfx, thud(), 15.75, .3); put(sfx, whoosh(.4), 16.95, .14); put(sfx, pop(.9), 17.36, .2); put(sfx, bell(83, .8), 17.42, .06)
for t in [18.04, 19.5]: put(sfx, whoosh(.35), t, .14); put(sfx, tick(), t + .3, .3)
# E: jalan bercabang, kad B dan C
put(sfx, whoosh(.6, 300, 2500), 21.2, .1); put(sfx, whoosh(.6), 22.2, .12)
for i in range(2): put(sfx, pop(.8 + i * .15), 22.4 + i * .15, .13)
for i, t in enumerate([23.6, 25.97]): put(sfx, pop(.85), t, .22); put(sfx, bell([79, 84][i], .8), t + .25, .06)
for i in range(3): put(sfx, tick(), 23.65 + i * .15, .15); put(sfx, tick(), 25.98 + i * .15, .15)
for t in [24.48, 26.95]: put(sfx, pop(1.1), t, .15)
# F: dua pilihan
for i, t in enumerate([28.88, 29.03]): put(sfx, pop(.9 + i * .2), t, .16)
# G: logo, alamat ditaip, klik
put(sfx, pop(.7), 30.35, .2); put(sfx, whoosh(.7, 1200, 6000), 30.5, .09)
for i in range(18): put(sfx, tick(), 32.63 + i * .067, .09)
put(sfx, pop(.9), 32.4, .15); put(sfx, tick(), 34.87, .35)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 34.92 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
