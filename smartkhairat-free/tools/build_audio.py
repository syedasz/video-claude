"""VO + latar nasyid (humming) + SFX sintesis -> out/audio.wav    python3 tools/build_audio.py"""
import subprocess, numpy as np
SR, DUR = 44100, 38.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video. Jeda ditambah sebelum babak akhir.
VO = [(0.0, 29.65, 0.2), (29.65, 35.55, 30.45)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy()
def put(buf, x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx = np.zeros(N), np.zeros(N)
for a, b, t in VO: put(vo, load("audio/vo_raw.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
vo *= .85 / np.abs(vo).max()
mus = np.zeros(N); put(mus, load("audio/bg_nasyid.mp3"), 0); mus *= .026 / np.sqrt((mus ** 2).mean())
T = np.arange(N) / SR; mus *= np.clip(T / .8, 0, 1) * np.clip((DUR - T) / 1.8, 0, 1)
def noise(d, lo, hi):
    n = int(d * SR); F = np.fft.rfft(rng.normal(0, 1, n)); q = np.fft.rfftfreq(n, 1 / SR)
    F *= np.exp(-((np.log(q + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2)
    x = np.fft.irfft(F, n); return x / np.abs(x).max()
def whoosh(d=.6): x = noise(d, 400, 3000); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def paper(): x = noise(.28, 1800, 8000); return x * np.linspace(1, 0, len(x)) ** 2 * (.4 + .6 * np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, 30), rng.random(30)))
def pop(p=1.0): t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)
def bell(m, d=1.6): t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * 440 * 2 ** ((m - 69) / 12) * t; return (np.sin(w) * np.exp(-t * 3.5) + .3 * np.sin(2 * w) * np.exp(-t * 7)) * np.minimum(1, t / .004)
def thud(): t = np.arange(int(.35 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 5 * (1 - np.exp(-t * 25)))) * np.exp(-t * 13)
for t in [.35, .8, 1.2, 1.65, 2.0]: put(sfx, paper(), t, .12)
for t in [1.75, 2.0]: put(sfx, pop(.8), t, .16)
for t in [3.0, 10.25, 14.9, 22.9, 30.4]: put(sfx, whoosh(), t, .2)
for t in [17.15, 18.95, 20.85]: put(sfx, whoosh(.4), t, .1)
for i, m in enumerate([72, 76, 79]): put(sfx, bell(m), 3.7 + i * .09, .08); put(sfx, bell(m + 5), 31 + i * .09, .08)
put(sfx, thud(), 5.38, .5); put(sfx, pop(1.1), 6.2, .2)
for i in range(16): put(sfx, pop(1 + i * .05), 7.15 + i * .105, .05)
put(sfx, bell(84), 8.8, .1)
for i, t in enumerate([11.35, 12.0, 12.75, 13.6]): put(sfx, pop(.8 + i * .12), t, .22)
for i in range(6): put(sfx, pop(1.2 + i * .06), 15.65 + i * .12, .07)
for i in range(5): put(sfx, bell(91 + i % 2 * 3, .5), 17.75 + i * .16, .05)
put(sfx, bell(88, .6), 20.3, .09)
for i in range(6): put(sfx, pop(.8 + i * .1), 21.2 + i * .09, .07)
for i, t in enumerate([26.1, 27.15, 28.1]): put(sfx, pop(1 + i * .15), t, .2)
for i in range(20): put(sfx, noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR)), 31.35 + i * .05, .05)
for i, m in enumerate([79, 84, 88]): put(sfx, bell(m), 36.2 + i * .08, .09)
# Latar mengecil bila suara bercakap
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
sfx *= .6
mix = vo + mus * (1 - .4 * np.clip(env / .04, 0, 1)) + sfx
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
