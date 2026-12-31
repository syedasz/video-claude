"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis)
   python3 tools/build_audio.py mulut -> assets/mulut.js (bukaan mulut watak ikut suara)"""
import sys, subprocess, numpy as np
SR, DUR = 44100, 42.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(.1, .85, .05), (1.4, 6.05, .95), (7.35, 11.4, 6.0), (12.38, 18.95, 10.55), (19.9, 26.55, 17.6), (27.6, 37.1, 24.75), (38.15, 43.2, 35.25)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy(); k = int(.015 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); return x
def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
for a, b, t in VO: put(vo, load("audio/vo_raw.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
vo *= .85 / np.abs(vo).max()
if sys.argv[1:] == ["mulut"]:
    n = SR // 30; v = np.array([np.sqrt((vo[max(0, i * n - n // 2):i * n + n] ** 2).mean()) for i in range(int(DUR * 30))])
    v = np.clip(v / np.percentile(v[v > .01], 88), 0, 1) ** .8; v[v < .12] = 0; v = np.convolve(np.pad(v, 1, "edge"), [.2, .6, .2], "valid")
    f = open("assets/mulut.js").read(); a = f.index("'") + 1; open("assets/mulut.js", "w").write(f[:a] + "".join(str(round(q * 9)) for q in v) + f[f.index("'", a):]); sys.exit()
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
for t in [5.65, 10.2, 17.25, 24.4, 34.85]: put(sfx, whoosh(.5, 400, 5000), t, .3); put(sfx, thud(), t + .32, .28)   # panel komik menyapu
def tr(m, t, g=.06): [put(sfx, bell(x, .9), t + i * .06, g) for i, x in enumerate(m)]
# 1: hujan, awan fikiran, carta naik, wang mengecil
put(sfx, water(5.7), 0, .025); put(sfx, pop(.8), .8, .2); put(sfx, pop(.7), 2.82, .2)
for i in range(4): put(sfx, bell(60 + i * 3, .4), 1.05 + i * .36, .05)
for i in range(5): put(sfx, bell(74 - i * 3, .4), 3.3 + i * .42, .045)
# 2: lompat, telefon naik, RM100
put(sfx, pop(1.2), 6.0, .2); put(sfx, whoosh(.5), 6.45, .15); put(sfx, thud(), 8.8, .4); put(sfx, cash(), 8.86, .09); tr((79, 83, 88), 8.9)
for t in (9.1, 9.28): put(sfx, pop(1.2), t, .13)
# 3: tiga kad
for t, m in ((11.57, 76), (13.46, 79), (15.54, 83)): put(sfx, whoosh(.3, 700, 4000), t, .16); put(sfx, bell(m, .8), t + .25, .07)
for i in range(4): put(sfx, bell(88 + i, .25), 16.05 + i * .24, .05)
put(sfx, pop(.9), 16.17, .2)
# 4: langkah telefon
put(sfx, whoosh(.45), 17.55, .13)
for t, m in ((18.7, 76), (19.72, 79), (21.16, 83), (22.73, 86)): put(sfx, pop(1.1), t, .17); put(sfx, bell(m, .7), t + .05, .06)
for t in (19.45, 20.95, 21.35, 23.4): put(sfx, tick(), t, .55)
put(sfx, cash(), 21.55, .08)
for i in range(4): put(sfx, bell(86 + i, .25), 23.0 + i * .28, .05)
put(sfx, pop(.8), 22.52, .16)
# 5: timbunan syiling, papan modal, graf naik turun
for t0, n, d in ((25.3, 2, .4), (26.35, 7, 1.0), (28.2, 14, 1.2)): [put(sfx, bell(84 + (i % 6), .2), t0 + i * d / n, .045) for i in range(n)]
for t in (25.55, 27.09, 29.03): put(sfx, pop(1.1), t, .18)
put(sfx, thud(), 30.13, .3); put(sfx, whoosh(.5), 31.05, .2); put(sfx, pop(.8), 31.8, .18)
for i in range(6): put(sfx, bell(66 + i * 3, .35), 32.05 + i * .2, .05)
put(sfx, pop(1.2), 33.1, .18); put(sfx, whoosh(.35, 300, 1500), 33.5, .2); put(sfx, thud(), 33.78, .35)
# 6: jongkong emas, follow, link bio
put(sfx, pop(.8), 35.4, .2); tr((84, 88, 91), 35.55, .05); put(sfx, whoosh(.4), 37.35, .16); put(sfx, pop(.9), 37.75, .18)
put(sfx, tick(), 38.7, .6); tr((84, 88, 91, 96), 38.75); put(sfx, pop(1), 38.85, .16); put(sfx, tick(), 39.5, .6); tr((84, 88, 91, 96), 39.55)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
