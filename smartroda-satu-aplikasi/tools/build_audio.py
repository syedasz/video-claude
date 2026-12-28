"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 36.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(.1, 3.0, .15), (4.35, 8.05, 3.9), (8.95, 11.05, 8.35), (11.9, 12.95, 11.5), (13.0, 14.1, 12.85), (14.1, 15.4, 14.34), (15.5, 17.6, 16.0), (18.5, 22.05, 18.6), (22.2, 26.0, 22.3), (26.1, 29.4, 26.3), (29.6, 34.27, 30.0)]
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
# Muzik memandu: 112 bpm, gitar petik, bes, kick dan shaker
beat = 60 / 112; ch = [(60, 64, 67, 72), (67, 71, 74, 79), (57, 60, 64, 69), (65, 69, 72, 77)]; mel = [79, None, 76, 79, None, 74, 71, None, 72, None, 76, 72, None, 77, 76, 74]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat
    for k, i in enumerate([0, 2, 3, 1, 2, 3, 1, 2]): put(mus, pluck(c[i]), t0 + k * beat / 2, .3)
    for k in range(4):
        put(mus, pluck(c[0] - 24 if k % 2 == 0 else c[2] - 24, .7), t0 + k * beat, .6); put(mus, noise(.05, 5000, 12000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + .5) * beat, .12)
        if b: put(mus, kick(), t0 + k * beat, .5)
        m = mel[(b * 4 + k) % 16]
        if m and b > 1: put(mus, pluck(m), t0 + k * beat, .2)
mus *= .026 / np.sqrt((mus ** 2).mean()); T = np.arange(N) / SR; mus *= np.clip(T / .3, 0, 1) * np.clip((DUR - T) / 1.6, 0, 1)
def whoosh(d=.6, lo=400, hi=3000): x = noise(d, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pop(p=1.0): t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)
def bell(m, d=1.6): t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t; return (np.sin(w) * np.exp(-t * 3.5) + .3 * np.sin(2 * w) * np.exp(-t * 7)) * np.minimum(1, t / .004)
def thud(): t = np.arange(int(.35 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 5 * (1 - np.exp(-t * 25)))) * np.exp(-t * 13)
def tick(): return noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR))
def motor(d, f0, f1):  # enjin lalu
    t = np.arange(int(d * SR)) / SR; f = np.linspace(f0, f1, len(t)); p = 2 * np.pi * np.cumsum(f) / SR
    return sum(np.sin(k * p) / k for k in range(1, 6)) * (.7 + .3 * np.sin(p / 2)) * np.sin(np.pi * t / d) ** 1.5 * .5
for t in [3.5, 7.9, 11.1, 18.2, 29.5]: put(sfx, whoosh(.75, 90, 700), t, .4); put(sfx, whoosh(.55, 600, 3500), t + .1, .14)
put(sfx, pop(.9), .28, .22); put(sfx, pop(1.1), 1.94, .22)
for i in range(6): put(sfx, tick(), .25 + i / 2.2, .12)
for t in [5.12, 5.44, 5.76, 6.08]: put(sfx, whoosh(.25), t, .06); put(sfx, pop(1.2), t + .45, .12)
put(sfx, thud(), 6.6, .45); put(sfx, motor(1.5, 95, 150), 8.1, .1); put(sfx, motor(1.8, 60, 85), 9.3, .1)
for i in range(4): put(sfx, pop(1 + i * .1), 12.0 + i * .14, .12)
put(sfx, whoosh(.35), 12.6, .1); put(sfx, whoosh(.35), 14.03, .1)
for i in range(20): put(sfx, tick(), 12.95 + i * .055, .06)
for i in range(3): put(sfx, bell(88, .7), 14.35 + i * .16, .1)
put(sfx, thud(), 16.05, .5); put(sfx, bell(84), 16.1, .07); put(sfx, motor(.9, 100, 80), 16.65, .09)
put(sfx, whoosh(.4), 18.5, .1)
for i in range(3): put(sfx, pop(1 + i * .12), 19.5 + i * .2, .16)
put(sfx, thud(), 20.54, .45); put(sfx, whoosh(.5), 22.0, .14)
for i in range(8): put(sfx, pop(1 + i * .07), 23.18 + i * .09, .13)
put(sfx, thud(), 24.4, .45); put(sfx, whoosh(.5), 26.0, .14); put(sfx, pop(.9), 26.4, .18); put(sfx, pop(1.1), 27.55, .16); put(sfx, pop(1.25), 27.8, .16)
put(sfx, bell(79), 27.9, .06); put(sfx, bell(84), 28.05, .06)
put(sfx, motor(1.4, 80, 60), 29.95, .07); put(sfx, pop(1), 32.1, .18)
for i in range(13): put(sfx, tick(), 33.13 + i * .065, .07)
for i, m in enumerate([79, 84, 88]): put(sfx, bell(m), 34.45 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
