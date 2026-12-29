"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 35.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(.18, 4.35, .08), (5.7, 8.3, 4.73), (9.18, 13.12, 8.85), (13.88, 17.98, 13.43), (18.78, 23.85, 18.25), (24.4, 28.5, 24.1), (29.12, 32.55, 28.87)]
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
# Muzik: 118 bpm, bes elektronik, plak cerah dan tepukan; hook lebih kosong, penuh bermula babak jenama
beat = 60 / 118; ch = [(60, 64, 67, 72), (55, 59, 62, 67), (57, 60, 64, 69), (53, 57, 60, 65)]; mel = [79, None, 76, 79, None, 74, 71, 74, 76, None, 72, 76, None, 77, 76, 72]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; on = t0 > 4
    for k in range(4):
        put(mus, kick(), t0 + k * beat, .6 if on else .25); put(mus, pluck(c[0] - 24, .4), t0 + (k + .5) * beat, .55); put(mus, pluck(c[0] - 24, .3), t0 + k * beat, .3)
        for h in range(2): put(mus, pluck(c[(k * 2 + h * 3) % 4] + (12 if on else 0), .5), t0 + (k + h / 2) * beat, .22 if on else .14)
        if on:
            put(mus, noise(.05, 6000, 13000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + .5) * beat, .14)
            if k % 2: put(mus, noise(.12, 1200, 5000) * np.exp(-np.arange(int(.12 * SR)) / SR * 40), t0 + k * beat, .24)
            m = mel[(b * 4 + k) % 16]
            if m: put(mus, pluck(m), t0 + k * beat, .18)
mus *= .026 / np.sqrt((mus ** 2).mean()); T = np.arange(N) / SR; mus *= np.clip(T / .3, 0, 1) * np.clip((DUR - T) / 1.6, 0, 1)
def whoosh(d=.6, lo=400, hi=3000): x = noise(d, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pop(p=1.0): t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)
def bell(m, d=1.6): t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t; return (np.sin(w) * np.exp(-t * 3.5) + .3 * np.sin(2 * w) * np.exp(-t * 7)) * np.minimum(1, t / .004)
def thud(): t = np.arange(int(.35 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 5 * (1 - np.exp(-t * 25)))) * np.exp(-t * 13)
def tick(): return noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR))
def water(d): x = noise(d, 500, 4000); return x * (.6 + .4 * np.sin(2 * np.pi * 7 * np.arange(len(x)) / SR)) * np.minimum(1, np.linspace(0, 8, len(x))) * np.minimum(1, np.linspace(5, 0, len(x)))
def buzz(): t = np.arange(int(.3 * SR)) / SR; return np.sign(np.sin(2 * np.pi * 155 * t)) * np.exp(-t * 9) * np.minimum(1, t / .004)
def beep(d=.12, f=990): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .005) * np.minimum(1, (d - t) / .02)
def cash(): return sum(np.pad(bell(m, .5), (int(d * SR), int((.12 - d) * SR))) for m, d in ((93, 0), (98, .06)))
for t in [4.4, 8.4, 13.0, 17.85, 23.7, 28.4]: put(sfx, whoosh(.62, 300, 4500), t, .3); put(sfx, thud(), t + .34, .28)   # anak panah menyapu
# A: skrol, dompet kosong
for i in range(1, 5): put(sfx, whoosh(.22, 900, 5000), i / 1.9, .13)
put(sfx, pop(.8), 2.45, .18); put(sfx, thud(), 2.62, .4); put(sfx, whoosh(.3, 500, 2500), 2.82, .12); put(sfx, buzz(), 3.2, .07)
# B: logo dibina
for i in range(5): put(sfx, tick(), 5.05 + i * .06, .2)
put(sfx, thud(), 5.8, .5); put(sfx, pop(.9), 5.98, .2); put(sfx, pop(1.5), 6.38, .18); put(sfx, whoosh(.55, 600, 6000), 6.5, .18)
for i, m in enumerate((76, 79, 84)): put(sfx, bell(m, 1), 6.34 + i * .12, .06); put(sfx, pop(.9 + i * .15), 7.5 + i * .13, .15)
put(sfx, bell(88), 7.25, .08)
# C: menaip, tiga kad
for i in range(16): put(sfx, tick(), 9.0 + i * .12, .13)
for i, t in enumerate([10.95, 11.42, 12.2]): put(sfx, whoosh(.3, 700, 4000), t, .12); put(sfx, pop(.9 + i * .15), t + .2, .2); put(sfx, bell([79, 83, 86][i], .7), t + .25, .06)
# D: rak, pilih, rakam, link
for i in range(3): put(sfx, pop(.8 + i * .1), 13.6 + i * .1, .14)
put(sfx, pop(1.2), 15.42, .22); put(sfx, bell(88, .7), 15.5, .07); put(sfx, whoosh(.45), 15.83, .16); put(sfx, beep(.1, 880), 16.2, .1); put(sfx, pop(1), 16.83, .2); put(sfx, tick(), 17.28, .5); put(sfx, bell(91, .8), 17.32, .08)
# E: pembeli, beli, link, syiling
for i, t in enumerate([18.4, 20.35, 20.56, 21.2]): put(sfx, pop(.85 + i * .1), t, .17)
put(sfx, bell(86, .6), 20.85, .07)
for i in range(8): put(sfx, cash(), 22.62 + i * .11 + .25, .05)
# F: jam, lompat, buku
for i in range(6): put(sfx, tick(), 24.3 + i * .28, .35)
for i in range(3): put(sfx, whoosh(.25, 600, 2500), 26.1 + i * .42, .1); put(sfx, bell((76, 79, 84)[i], .7), 26.46 + i * .42, .08); put(sfx, thud(), 26.46 + i * .42, .3)
put(sfx, pop(1), 27.28, .18); put(sfx, bell(91, .9), 27.4, .06)
# G: butang follow
put(sfx, whoosh(.6, 900, 5000), 28.8, .1); put(sfx, pop(.8), 30.1, .18); put(sfx, tick(), 30.7, .6)
for i, m in enumerate([84, 88, 91, 96]): put(sfx, bell(m), 30.78 + i * .07, .07)
put(sfx, whoosh(.5, 2000, 9000), 30.8, .12)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
