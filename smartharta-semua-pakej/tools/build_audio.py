"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 39.3; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(.08, 4.3, .13), (5.77, 13.55, 4.82), (14.63, 20.3, 12.92), (21.3, 30.65, 18.83), (31.43, 36.1, 29.62), (37.08, 39.5, 34.73)]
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
# Muzik: 104 bpm, gitar petik, bes, kick dan shaker
beat = 60 / 104; ch = [(55, 62, 67, 71), (64, 67, 71, 76), (60, 64, 67, 72), (62, 66, 69, 74)]; mel = [83, None, 79, 74, 76, None, 79, None, 76, 79, None, 72, 74, None, 78, 81]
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
def water(d): x = noise(d, 500, 4000); return x * (.6 + .4 * np.sin(2 * np.pi * 7 * np.arange(len(x)) / SR)) * np.minimum(1, np.linspace(0, 8, len(x))) * np.minimum(1, np.linspace(5, 0, len(x)))
for t in [4.25, 12.45, 18.35, 29.1, 34.2]: put(sfx, whoosh(.45, 150, 1200), t, .28); put(sfx, thud(), t + .38, .4); put(sfx, whoosh(.45, 300, 2200), t + .42, .16)   # pintu
put(sfx, tick(), .15, .2); put(sfx, pop(.8), .18, .2); put(sfx, whoosh(.25), .45, .1)
put(sfx, pop(1), 1.43, .2); put(sfx, whoosh(.9, 1200, 6000), 1.5, .1); put(sfx, pop(1.15), 2.64, .18); put(sfx, water(1.7), 2.7, .07)
put(sfx, bell(79), 5.7, .07); put(sfx, bell(84), 5.82, .07); put(sfx, whoosh(.4), 8.45, .1)
for i, t in enumerate([9.69, 10.5, 11.08, 11.67]): put(sfx, pop(1 + i * .1), t, .18)
for i in range(7): put(sfx, tick(), 12.98 + i * .09, .09)
put(sfx, thud(), 13.85, .5)
for t in [14.36, 15.71, 17.17]: put(sfx, whoosh(.45), t, .13); put(sfx, bell(91, .5), t + .4, .05)
for i in range(3): put(sfx, bell(88, .7), 14.75 + i * .16, .09)
put(sfx, pop(1.3), 16.95, .18)
for i in range(6): put(sfx, pop(.9 + i * .08), 17.55 + i * .07, .1)
put(sfx, thud(), 19.78, .4)
for i in range(10): put(sfx, pop(.9 + i * .05), 20.05 + i * .22, .1)
for t in [22.95, 24.2, 25.8]: put(sfx, whoosh(.5), t, .14); put(sfx, thud(), t + .5, .3)
for t, n in [(23.6, 10), (25.1, 12), (26.75, 14)]:
    for i in range(n): put(sfx, pop(.9 + i * .05), t + i * .6 / n, .07)
put(sfx, whoosh(.7), 27.65, .16)
for i in range(4): put(sfx, pop(1 + i * .12), 28.05 + i * .1, .15)
for i in range(8): put(sfx, tick(), 29.95 + i * .08, .1)
put(sfx, thud(), 30.6, .5); put(sfx, whoosh(.6, 600, 5000), 30.6, .16)
for i, m in enumerate([79, 83, 86, 91]): put(sfx, bell(m), 30.65 + i * .07, .07)
put(sfx, pop(1), 32.5, .18); put(sfx, pop(1.15), 33.46, .18)
put(sfx, pop(1), 34.75, .18)
for i in range(14): put(sfx, tick(), 35.9 + i * .06, .07)
for i, m in enumerate([79, 84, 88]): put(sfx, bell(m), 37.2 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
