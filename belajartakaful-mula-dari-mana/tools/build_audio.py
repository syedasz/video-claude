"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 38.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.05, .1), (4.97, 9.4, 4.65), (10.14, 13.25, 9.89), (13.95, 18.12, 13.89), (18.75, 23.55, 18.85), (24.1, 29.6, 24.25), (30.16, 35.15, 30.46)]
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
for t in [4.15, 9.4, 13.4, 18.3, 23.7, 29.95, 32.35]: put(sfx, whoosh(.25, 1500, 7000), t, .12); put(sfx, tick(), t + .21, .3); put(sfx, whoosh(.45, 200, 2200), t + .2, .24)
# A: buku jatuh, garisan kusut, tanda soal
for i in range(2, 6): put(sfx, thud(), -.4 + i * .28 + .33, .32); put(sfx, tick(), -.4 + i * .28 + .34, .2)
for i in range(4): put(sfx, thud(), .1 + i * .32 + .33, .32)
put(sfx, whoosh(1.4, 700, 3500), 2.05, .1)
for i, t in enumerate([2.66, 2.95, 3.44]): put(sfx, pop(.8 + i * .15), t, .2)
# B: logo ditulis
put(sfx, whoosh(.7, 1200, 6000), 4.6, .1); put(sfx, pop(.9), 4.68, .18)
for i, t in enumerate([5.3, 5.5, 5.75, 5.95]): put(sfx, bell([76, 79, 83, 88][i], .9), t, .07)
put(sfx, pop(.8), 8.05, .18)
for i in range(3): put(sfx, pop(1 + i * .12), 8.45 + i * .12, .14)
# C: jawapan ditanda, Part A, Part C
for i in range(5): put(sfx, tick(), 10.1 + i * .13, .25)
put(sfx, whoosh(.35), 11.25, .14); put(sfx, bell(83, .8), 11.82, .07); put(sfx, whoosh(.35), 12.3, .14)
for i in range(5): put(sfx, tick(), 12.55 + i * .13, .2)
put(sfx, bell(88, .8), 12.7, .07)
# D: main video, tiga konsep
put(sfx, tick(), 14.58, .4); put(sfx, pop(1), 14.62, .16)
for i in range(3): put(sfx, pop(.9 + i * .1), 15.36 + i * .14, .1)
for i, t in enumerate([17.0, 17.32, 17.62]): put(sfx, whoosh(.28), t, .12); put(sfx, bell([79, 83, 86][i], .7), t + .14, .06)
# E: pilihan muncul, salah, cuba lagi, betul
for i in range(3): put(sfx, pop(.85 + i * .1), 19.62 + i * .14, .13)
def buzz(): t = np.arange(int(.3 * SR)) / SR; return np.sign(np.sin(2 * np.pi * 155 * t)) * np.exp(-t * 9) * np.minimum(1, t / .004)
put(sfx, tick(), 21.27, .35); put(sfx, buzz(), 21.35, .08); put(sfx, whoosh(.5, 500, 3500), 22.0, .13); put(sfx, tick(), 22.6, .35)
for i, m in enumerate([79, 83, 86, 91]): put(sfx, bell(m, 1.1), 22.68 + i * .08, .07)
# F: jam berdetik, tiga tempat
for i in range(7): put(sfx, tick(), 25.7 + i * .17, .2)
for t in [27.0, 27.85, 28.7]: put(sfx, whoosh(.3), t, .13); put(sfx, pop(.95), t + .15, .18)
# G: pintu dewan
put(sfx, whoosh(.6, 200, 1500), 30.5, .2); put(sfx, thud(), 31.05, .35)
for i in range(5): put(sfx, bell([79, 83, 86, 88, 91][i], .8), 31.65 + i * .07, .045)
# H: alamat ditaip, butang
for i in range(18): put(sfx, tick(), 33.78 + i * .069, .09)
put(sfx, pop(.8), 33.5, .16); put(sfx, pop(1), 34.95, .16); put(sfx, tick(), 36.02, .35)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 36.07 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
