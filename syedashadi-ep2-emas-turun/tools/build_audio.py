"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis)
   python3 tools/build_audio.py mulut -> assets/mulut.js (bukaan mulut watak ikut suara)"""
import sys, subprocess, numpy as np
SR, DUR = 44100, 44.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 2.95, .05), (3.1, 5.15, 3.2), (6.7, 15.8, 5.75), (17.05, 20.9, 15.45), (24.27, 31.35, 21.6), (32.4, 39.35, 29.3), (40.4, 45.6, 36.8)]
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
for t in [5.45, 15.15, 21.25, 28.95, 36.45]: put(sfx, whoosh(.5, 400, 5000), t, .3); put(sfx, thud(), t + .32, .28)   # panel komik menyapu
def tr(m, t, g=.06): [put(sfx, bell(x, .9), t + i * .06, g) for i, x in enumerate(m)]
# 1: aplikasi, kejutan, nilai turun
for i in range(4): put(sfx, bell(76 + i * 2, .4), .3 + i * .25, .04)
put(sfx, buzz(), 3.24, .12); put(sfx, thud(), 3.26, .5); put(sfx, pop(1.2), 3.32, .2)
for i in range(6): put(sfx, bell(78 - i * 3, .35), 3.45 + i * .14, .05)
# 2: dua sebab
put(sfx, pop(.8), 7.0, .25); put(sfx, whoosh(.35, 600, 3500), 8.0, .16)
for t in (10.15, 11.2): put(sfx, pop(1.1), t, .18)
put(sfx, cash(), 11.65, .06); put(sfx, whoosh(.35, 600, 3500), 12.15, .16)
for i in range(6): put(sfx, pop(.9 + (i % 2) * .25), 13.0 + i * .317, .13)
# 3: roller coaster: rantai naik, puncak, meluncur
for i in range(22): put(sfx, tick(), 15.6 + i * .12, .28)
tr((84, 88, 91), 18.25); put(sfx, whoosh(1.7, 300, 5200), 19.0, .4); put(sfx, thud(), 20.6, .3)
# 4: tiga papan tanda
for t, m in ((24.1, 76), (25.68, 79), (27.5, 83)): put(sfx, whoosh(.35, 500, 2500), t - .05, .15); put(sfx, thud(), t + .2, .28); put(sfx, bell(m, .8), t + .22, .06)
# 5: wang jadi gram, kemudian tanda soal
for t in (30.0, 31.6): put(sfx, pop(1), t, .16); [put(sfx, bell(84 + i, .22), t + .75 + i * .08, .05) for i in range(6)]
put(sfx, cash(), 32.7, .05); put(sfx, whoosh(.5), 33.3, .2); put(sfx, pop(.7), 34.2, .22); put(sfx, pop(1.1), 35.1, .16); put(sfx, pop(.9), 35.3, .16)
# 6: kotak misteri, follow, episod 3
put(sfx, pop(.8), 36.95, .2); put(sfx, whoosh(.4), 39.4, .16); put(sfx, pop(.9), 39.65, .18); put(sfx, tick(), 40.45, .6); tr((84, 88, 91, 96), 40.5)
put(sfx, whoosh(.5, 500, 6000), 40.8, .2); tr((72, 76, 79, 84, 88, 91), 40.95, .06)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
