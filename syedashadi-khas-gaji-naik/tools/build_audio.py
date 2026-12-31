"""VO + muzik sintesis ceria + SFX -> assets/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis)"""
import sys, subprocess, numpy as np
SR, DUR = 44100, 49.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(.1, 4.75, .1), (5.8, 7.5, 4.95), (8.1, 21.1, 7.05), (21.45, 26.7, 20.5), (27.55, 34.5, 26.25), (34.9, 40.6, 34.05), (41.27, 47.65, 40.62)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy(); k = int(.015 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); return x
def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
for a, b, t in VO: put(vo, load("assets/vo_raw.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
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
# Muzik: 112 bpm, bes elektronik, plak cerah dan tepukan; hook lebih kosong, penuh bermula babak jenama
beat = 60 / 112; ch = [(57, 60, 64, 69), (53, 57, 60, 65), (60, 64, 67, 72), (55, 59, 62, 67)]; mel = [76, 79, None, 81, 77, None, 76, 72, 79, None, 76, 79, None, 74, 79, 83]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; on = t0 > 5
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
for t in [4.75, 6.85, 9.9, 20.3, 27.4, 30, 33.9]: put(sfx, whoosh(.55, 400, 5000), t - .28, .32); put(sfx, thud(), t + .05, .25)   # panel komik menyapu
def tr(m, t, g=.06): [put(sfx, bell(x, .9), t + i * .06, g) for i, x in enumerate(m)]
put(sfx, pop(.9), .02, .15); put(sfx, water(4.6), 0, .02); put(sfx, thud(), 2.36, .55)                       # 1 hook
put(sfx, whoosh(.4), 4.9, .15); put(sfx, thud(), 5.1, .35)                                                     # 2 panel
put(sfx, thud(), 7.22, .35); [put(sfx, tick(), 7.8 + i * .09, .3) for i in range(12)]; put(sfx, cash(), 8.9, .06)  # 3 slip
put(sfx, thud(), 10.64, .55); put(sfx, cash(), 10.68, .09); tr((79, 83, 88, 91), 10.72); tr((84, 88, 91), 11.8, .05) # 4 naik
for i, t in enumerate((13.08, 14.2, 15.1)): put(sfx, whoosh(.3, 700, 4000), t - .05, .15); put(sfx, pop(1 - i * .1), t + .2, .2)
put(sfx, whoosh(1.2, 500, 5000), 17.2, .2); [put(sfx, bell(84 - i * 3, .3), 17.25 + i * .12, .045) for i in range(9)]  # 6 dompet
put(sfx, buzz(), 18.3, .12); put(sfx, thud(), 18.32, .6)
put(sfx, water(3.2), 22.8, .06); put(sfx, whoosh(.4), 23.3, .15); [put(sfx, bell(76 - i * 3, .35), 24.15 + i * .15, .05) for i in range(5)]
tr((76, 79, 83, 88), 26.25, .05); put(sfx, thud(), 27.54, .35); put(sfx, thud(), 28.34, .4); [put(sfx, bell(67 + i * 3, .3), 28.45 + i * .09, .05) for i in range(8)]
put(sfx, thud(), 30.19, .4); tr((84, 88, 91, 96), 31.15)
put(sfx, whoosh(.35), 34.85, .16); put(sfx, pop(.8), 35.2, .2); put(sfx, cash(), 36.0, .05)
put(sfx, whoosh(.4), 37.55, .16); [put(sfx, bell(72 + i * 3, .3), 38.1 + i * .09, .05) for i in range(5)]; [put(sfx, bell(86 - i * 3, .3), 38.9 + i * .1, .05) for i in range(7)]
put(sfx, thud(), 40.79, .4); put(sfx, thud(), 42.64, .5); tr((79, 83, 88), 42.7)
put(sfx, whoosh(.45), 44.4, .18); put(sfx, pop(.9), 44.7, .18); put(sfx, tick(), 45.46, .6); tr((84, 88, 91, 96), 45.52); put(sfx, pop(1), 45.85, .16); put(sfx, tick(), 46.44, .6); tr((84, 88, 91, 96), 46.5)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "assets/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
