"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 39.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.05, .1), (5.2, 9.85, 4.7), (10.78, 16.35, 9.98), (17.3, 21.55, 16.1), (22.42, 27.0, 20.97), (27.82, 32.7, 26.17), (33.58, 38.95, 31.68)]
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
for t in [9.4, 15.6, 20.4, 25.6, 31.1]: put(sfx, whoosh(.55, 150, 1600), t, .28); put(sfx, thud(), t + .4, .35)   # gelang logo menutup skrin
# A: tingkat kedai naik, laman lama jatuh, tahun
for t in [.3, .65]: put(sfx, thud(), t + .15, .3); put(sfx, pop(1), t + .1, .15)
put(sfx, whoosh(.4, 300, 2500), 1.9, .2); put(sfx, thud(), 2.25, .7); put(sfx, tick(), 2.27, .3)
def buzz(): t = np.arange(int(.3 * SR)) / SR; return np.sign(np.sin(2 * np.pi * 155 * t)) * np.exp(-t * 9) * np.minimum(1, t / .004)
put(sfx, buzz(), 2.95, .08); put(sfx, whoosh(.7, 300, 4000), 4.25, .24)
# B: gelang dilukis, huruf logo, ikon
put(sfx, whoosh(.8, 900, 5000), 4.65, .12)
for i, t in enumerate([5.65, 5.82, 5.98, 6.2]): put(sfx, bell([76, 79, 83, 88][i], .9), t, .08); put(sfx, pop(.8 + i * .12), t, .12)
put(sfx, whoosh(.4), 6.35, .08); put(sfx, pop(.8), 7.95, .18)
for i in range(4): put(sfx, pop(1 + i * .12), 8.45 + i * .09, .13)
# C: laman dibina, jadi telefon, carian naik, checkout berkunci
for i in range(5): put(sfx, pop(.8 + i * .08), 10.05 + i * .13, .13)
put(sfx, whoosh(.6), 11.85, .16)
put(sfx, whoosh(.35), 12.85, .12)
for i in range(3): put(sfx, tick(), 13.4 + i * .12, .2)
put(sfx, bell(88, .8), 13.85, .06); put(sfx, whoosh(.35), 14.05, .12); put(sfx, tick(), 14.75, .3); put(sfx, tick(), 15.0, .35); put(sfx, bell(84), 15.05, .08)
# D: ikon aplikasi, topi graduasi, tiga pengguna
for i in range(9): put(sfx, pop(.8 + i * .05), 16.25 + i * .06, .1)
put(sfx, whoosh(.3), 17.05, .12); put(sfx, thud(), 17.36, .45)
for i, t in enumerate([18.12, 18.82, 19.57]): put(sfx, whoosh(.3), t - .03, .12); put(sfx, pop(.8 + i * .15), t + .08, .2)
for i in range(5): put(sfx, tick(), 19.75 + i * .06, .12)
# E: pelayan disusun, kotak naik ke awan, perisai, simpanan data
put(sfx, buzz(), 21.1, .04)
for i in range(3): put(sfx, thud(), 22.0 + i * .2, .45); put(sfx, tick(), 22.02 + i * .2, .2)
put(sfx, bell(84, .7), 22.45, .06)
for i in range(7): put(sfx, pop(1 + i * .05), 23.2 + i * .17, .11)
put(sfx, bell(88), 23.95, .08); put(sfx, whoosh(.35), 24.4, .1)
for i in range(3): put(sfx, water(.45), 24.62 + i * .13, .07)
# F: idea, design, cloud, pasukan
put(sfx, bell(91, .8), 26.6, .08)
for i, t in enumerate([26.5, 27.3, 28.65]): put(sfx, pop(.8 + i * .15), t, .2)
for t in [26.85, 28.0]: put(sfx, whoosh(.5), t, .1)
put(sfx, whoosh(.6), 29.15, .14)
for i in range(6): put(sfx, pop(.8 + i * .08), 29.5 + i * .1, .14)
# G: alamat ditaip, butang
for i in range(11): put(sfx, tick(), 33.85 + i * .105, .1)
put(sfx, pop(.8), 33.25, .16); put(sfx, pop(1), 35.7, .16); put(sfx, tick(), 36.57, .35)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 36.62 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
