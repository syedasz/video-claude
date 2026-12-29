"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 39.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.75, .1), (6.2, 10.82, 5.55), (11.88, 15.78, 10.95), (16.76, 21.2, 15.6), (22.14, 27.9, 20.85), (28.66, 33.1, 27.35), (34.07, 38.75, 32.5)]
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
for t in [4.9, 10.3, 14.95, 20.2, 26.7, 31.85, 34.1]: put(sfx, whoosh(.25, 1500, 7000), t, .12); put(sfx, tick(), t + .21, .3); put(sfx, whoosh(.45, 200, 2200), t + .2, .24)
# A: tiga pintu terbuka, tanda soal
for i, t in enumerate([1.3, 1.84, 2.68]): put(sfx, tick(), t, .35); put(sfx, whoosh(.35, 300, 2000), t, .12); put(sfx, bell([79, 83, 86][i], .7), t + .05, .05)
for i in range(3): put(sfx, pop(.8 + i * .15), 3.41 + i * .14, .18)
# B: tapak jatuh, tiga bata
put(sfx, whoosh(.8, 800, 4000), 5.35, .08); put(sfx, whoosh(.3), 6.4, .14); put(sfx, thud(), 6.72, .7)
for i, t in enumerate([7.58, 8.66, 9.53]): put(sfx, thud(), t, .4); put(sfx, pop(.85 + i * .12), t, .14)
# C: kereta masuk, rumah, perisai
put(sfx, pop(.8), 11.7, .18); put(sfx, whoosh(.7, 150, 1200), 13.2, .22); put(sfx, thud(), 14.25, .4)
for i, t in enumerate([14.1, 14.68]): put(sfx, bell([83, 88][i], .8), t, .06)
# D: hujan perlahan, payung terbuka, carta
put(sfx, noise(4.6, 2500, 9000) * np.minimum(1, np.minimum(np.linspace(0, 8, int(4.6 * SR)), np.linspace(8, 0, int(4.6 * SR)))), 15.3, .03)
put(sfx, pop(.8), 16.42, .16); put(sfx, whoosh(.35, 200, 2500), 16.88, .22); put(sfx, thud(), 17.1, .25); put(sfx, pop(1), 18.78, .18)
# E: formula
for i, t in enumerate([23.1, 23.76, 25.58, 26.13]): put(sfx, pop(.8 + (i % 2) * .15), t, .2); put(sfx, tick(), t, .2)
for t in [24.0, 26.35]: put(sfx, bell(86, .8), t, .06)
put(sfx, pop(.9), 21.55, .16); put(sfx, whoosh(.3), 22.1, .1); put(sfx, whoosh(.3), 24.25, .1)
# F: satu laluan lulus, tambah C
for i in range(2): put(sfx, pop(.8 + i * .15), 27.15 + i * .13, .15)
put(sfx, tick(), 29.05, .3); put(sfx, bell(83, .9), 29.12, .07); put(sfx, whoosh(.4), 30.5, .18); put(sfx, thud(), 30.9, .4)
for i, m in enumerate([84, 88, 91]): put(sfx, bell(m, 1), 30.95 + i * .07, .05)
# G dan H
put(sfx, whoosh(.4), 32.15, .12); put(sfx, pop(.9), 33.38, .18); put(sfx, whoosh(.6, 1200, 6000), 34.35, .08)
for i in range(18): put(sfx, tick(), 35.66 + i * .067, .09)
put(sfx, pop(.9), 35.43, .15); put(sfx, tick(), 37.57, .35)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 37.62 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
