"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 33.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.62, .1), (5.05, 9.22, 4.15), (10.25, 13.38, 8.69), (14.26, 18.62, 12.14), (19.37, 23.6, 16.79), (24.46, 30.15, 21.49), (30.92, 35.03, 27.54)]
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
# Muzik: 116 bpm, bes elektronik, plak cerah dan tepukan; hook lebih kosong, penuh bermula babak jenama
beat = 60 / 116; ch = [(62, 66, 69, 74), (59, 62, 66, 71), (55, 59, 62, 67), (57, 61, 64, 69)]; mel = [81, None, 78, 74, 78, 74, None, 71, 74, None, 79, 78, 76, None, 73, 76]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; on = t0 > 3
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
for t in [3.75, 8.3, 11.85, 16.45, 21.1, 27.15]: put(sfx, whoosh(.6, 300, 4500), t, .3); put(sfx, thud(), t + .3, .28)   # gelang membesar
# A: hotspot berdenyut, bateri lemah
for t in (.3, 1.1): put(sfx, bell(84, .5), t, .05)
put(sfx, whoosh(.4, 600, 4000), 2.05, .15); put(sfx, beep(.12, 740), 2.5, .08); put(sfx, beep(.12, 740), 2.8, .08); put(sfx, buzz(), 3.18, .07)
# B: logo, kotak mendarat, bergegar, peranti keluar
put(sfx, pop(1), 4.3, .16); put(sfx, whoosh(.4), 5.2, .14); put(sfx, thud(), 5.74, .6); put(sfx, pop(1.2), 5.75, .15)
for i in range(5): put(sfx, tick(), 5.98 + i * .1, .25)
put(sfx, whoosh(.5, 700, 6000), 6.45, .2)
for i, m in enumerate((78, 81, 86, 90)): put(sfx, bell(m, 1), 7.2 + i * .07, .06)
# C: masuk poket, SIM ditolak
put(sfx, pop(.9), 8.65, .16); put(sfx, whoosh(.5, 300, 1800), 9.5, .2); put(sfx, thud(), 10.0, .35)
put(sfx, whoosh(.35), 10.3, .14); put(sfx, pop(1), 10.7, .16); put(sfx, buzz(), 11.08, .07)
# D: empat rangkaian
for i, t in enumerate([13.45, 14.1, 15.0, 15.96]): put(sfx, pop(.9 + i * .12), t - .06, .2); put(sfx, bell([74, 78, 81, 86][i], .7), t, .07)
# E: sepuluh peranti, jam berputar
for i in range(10): put(sfx, pop(.8 + i * .08), 16.97 + i * .09, .13)
put(sfx, whoosh(.4), 18.75, .14)
for i in range(8): put(sfx, tick(), 19.75 + i * .11, .35)
put(sfx, bell(90, 1), 20.5, .08); put(sfx, pop(1), 20.17, .18)
# F: hadiah, pelan, dua tanda semak
put(sfx, pop(1.1), 21.77, .18); put(sfx, bell(86, .8), 22.25, .06); put(sfx, pop(.85), 23.88, .18); put(sfx, pop(1), 25.65, .16)
for t, m in ((26.12, 81), (26.52, 86)): put(sfx, tick(), t, .5); put(sfx, bell(m, .8), t + .03, .08)
# G: link bio, follow
put(sfx, pop(.8), 27.7, .15); put(sfx, pop(1), 28.22, .18); put(sfx, tick(), 28.77, .6); put(sfx, pop(1.2), 29.52, .18); put(sfx, tick(), 30.36, .6)
for i, m in enumerate([81, 86, 90, 93]): put(sfx, bell(m), 28.85 + i * .07, .06); put(sfx, bell(m), 30.44 + i * .07, .06)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
