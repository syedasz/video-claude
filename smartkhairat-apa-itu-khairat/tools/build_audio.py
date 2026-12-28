"""VO + latar nasyid (humming) + SFX sintesis -> out/audio.wav    python3 tools/build_audio.py"""
import subprocess, numpy as np
SR, DUR = 44100, 42.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video. Jeda diubah sedikit supaya setiap ciri sempat dilihat.
VO = [(0, 2.9, .1), (3.6, 11.5, 3.3), (12.3, 18.7, 11.6), (19.2, 21.38, 18.3), (21.38, 22.76, 20.68), (22.76, 24.07, 22.38), (24.07, 25.42, 23.97), (25.42, 26.7, 25.6), (26.7, 28.4, 27.2), (28.9, 33.7, 29.3), (34.3, 39.55, 34.5)]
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
put(sfx, pop(.8), .95, .25); put(sfx, pop(1.1), 1.7, .18); put(sfx, pop(1.2), 1.9, .18)
for t in [3.1, 11.4, 18.2, 29.0, 34.3]: put(sfx, whoosh(), t - .05, .2)
for i, m in enumerate([72, 76, 79, 84]): put(sfx, bell(m, 2), 3.4 + i * .22, .07)
for i, t in enumerate([6.8, 7.9, 8.8]): put(sfx, pop(1 + i * .15), t, .22)
put(sfx, bell(84), 9.7, .09); put(sfx, pop(.8), 13.2, .22)
for i in range(4): put(sfx, pop(1 + i * .1), 13.65 + i * .12, .12)
for i in range(8): put(sfx, bell(88 + i % 3 * 3, .6), 15.65 + i * .17, .06)
put(sfx, pop(.9), 16.1, .15)
put(sfx, thud(), 19.55, .4)
for t in [18.7, 20.88, 22.5, 24.1, 25.77, 27.37]: put(sfx, pop(1), t - .08, .24); put(sfx, whoosh(.4), t + 1.02, .07)
for i, t in enumerate([30.4, 31.8, 32.8]): put(sfx, pop(1 + i * .15), t, .22); put(sfx, bell(79 + i * 5), t, .06)
for i, m in enumerate([72, 76, 79]): put(sfx, bell(m), 34.6 + i * .09, .07)
put(sfx, pop(1), 35.85, .18); put(sfx, pop(1.2), 36.45, .18)
for i in range(21): put(sfx, noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR)), 38.05 + i * .052, .05)
for i in range(7): put(sfx, pop(1 + i * .07), 39.65 + i * .09, .1)
# Latar mengecil bila suara bercakap
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
sfx *= .6
mix = vo + mus * (1 - .4 * np.clip(env / .04, 0, 1)) + sfx
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
