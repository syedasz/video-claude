"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 39.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.3, .1), (5.36, 10.15, 5.11), (10.85, 16.3, 10.6), (16.98, 22.2, 16.73), (22.68, 26.9, 22.43), (27.42, 31.25, 27.17), (31.7, 37.56, 31.45)]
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
# Muzik: 112 bpm, petikan bersinkopasi, bes, kick, tepuk dan shaker
beat = 60 / 112; ch = [(57, 60, 64, 69), (53, 60, 65, 69), (55, 60, 64, 67), (55, 59, 62, 67)]; mel = [76, None, 72, 74, 72, None, 69, None, 72, 76, None, 79, 74, None, 71, 74]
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
for t in [9.98, 16.1, 21.8, 26.55, 30.85]: put(sfx, whoosh(.55, 150, 1600), t, .28); put(sfx, thud(), t + .4, .4)   # cakera logo menutup skrin
def flap(): return noise(.07, 900, 5000) * np.linspace(1, 0, int(.07 * SR)) ** 1.5
for a in [.3, 1.45, 2.35]:
    put(sfx, pop(.9), a + .05, .2)
    for i in range(6): put(sfx, flap(), a + i * .06, .14)
put(sfx, thud(), 3.35, .35)
for i in range(10): put(sfx, flap(), 3.35 + i * .06, .1)
put(sfx, whoosh(.85, 300, 4000), 4.3, .24); put(sfx, thud(), 4.82, .55); put(sfx, bell(81), 5.3, .07); put(sfx, bell(88), 5.42, .07)   # disedut jadi logo
put(sfx, whoosh(.4), 6.9, .1); put(sfx, pop(.8), 8.55, .2)
for i in range(3): put(sfx, pop(1 + i * .15), 8.95 + i * .1, .14)
for t in [11.5, 17.25, 22.9]: put(sfx, whoosh(.5), t, .14)
for i in range(7): put(sfx, pop(.8 + i * .06), 12.3 + i * .15, .13)
put(sfx, whoosh(1.2, 300, 1800), 13.1, .12)
for i in range(3): put(sfx, bell(84 + i * 3, .6), 13.44 + i * .32, .07)
put(sfx, whoosh(.5), 14.55, .13)
for i in range(7): put(sfx, tick(), 14.85 + i * .07, .1)
put(sfx, thud(), 15.72, .6); put(sfx, bell(88, .8), 15.75, .06)
for i in range(6): put(sfx, pop(.8 + i * .08), 17.75 + i * .11, .13)
for i in range(5): put(sfx, tick(), 19.05 + i * .07, .12)
put(sfx, pop(1.4), 19.78, .18)
for i in range(5): put(sfx, bell(79 + i * 2, .5), 20.4 + i * .09, .05)
for i in range(6): put(sfx, flap(), 21.2 + i * .035, .12)
for i in range(5): put(sfx, pop(.8 + i * .08), 23.35 + i * .1, .13)
put(sfx, whoosh(.6), 23.8, .12)
for i in range(5): put(sfx, pop(1.1 + i * .06), 24.63 + i * .09, .12)
for i in range(5): put(sfx, bell(76 + i * 3, .5), 25.88 + i * .12, .06)
for i in range(3): put(sfx, pop(.8 + i * .1), 27.25 + i * .1, .16)
put(sfx, thud(), 28.2, .5); put(sfx, whoosh(.4), 27.95, .12)
for i in range(9): put(sfx, flap(), 29.3 + i * .09, .13); put(sfx, tick(), 29.55 + i * .09, .1)
put(sfx, bell(84), 30.45, .07); put(sfx, pop(.8), 31.25, .15); put(sfx, pop(.9), 32.25, .16)
for i in range(13): put(sfx, tick(), 32.75 + i * .075, .07)
put(sfx, pop(1), 34.85, .16)
for i in range(17): put(sfx, tick(), 35.3 + i * .075, .07)
put(sfx, tick(), 37.45, .3)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 37.5 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
