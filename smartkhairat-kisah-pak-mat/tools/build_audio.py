"""VO + latar nasyid (humming) + SFX sintesis -> out/audio.wav    python3 tools/build_audio.py"""
import subprocess, numpy as np
SR, DUR = 44100, 38.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video. Jeda diubah sedikit supaya setiap ciri sempat dilihat.
VO = [(0, 4.3, .1), (4.9, 7.42, 4.6), (7.42, 9.45, 7.22), (9.45, 11.9, 9.35), (12.4, 15.5, 11.9), (15.8, 17.85, 15.8), (17.85, 19.46, 18.35), (19.46, 21.2, 20.46), (21.4, 25.1, 23.0), (25.35, 30.48, 28.35), (30.48, 32.76, 33.78)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy()
def put(buf, x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx = np.zeros(N), np.zeros(N)
for a, b, t in VO: put(vo, load("audio/vo_raw.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
vo *= .85 / np.abs(vo).max()
mus = np.zeros(N); put(mus, load("audio/bg_nasyid.mp3", 4.9), 0); mus *= .026 / np.sqrt((mus ** 2).mean())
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
def tik(): x = noise(.03, 1800, 6000); return x * np.linspace(1, 0, len(x)) ** 3
def buk(): x = noise(.16, 90, 500); return x * np.linspace(1, 0, len(x)) ** 2
for i in range(9): put(sfx, tik(), .25 + i * .5, .14 if i % 2 else .1)
for i in range(5): put(sfx, buk() if i % 2 else paper(), .5 + i * .8, .22)
put(sfx, pop(.8), 1.2, .15); put(sfx, pop(.9), 1.6, .15)
for t in [4.4, 11.7, 15.5, 22.7, 28.1]: put(sfx, whoosh(), t - .05, .2)
for i in range(3): put(sfx, pop(.8 + i * .08), 4.9 + i * .16, .16); put(sfx, pop(.65 + i * .08), 6.17 + i * .16, .16)
for i in range(16): put(sfx, paper(), 9.6 + i * .085, .1)
for i, m in enumerate([67, 72, 76, 79]): put(sfx, bell(m, 2), 11.9 + i * .12, .07)
put(sfx, pop(1), 13.15, .2)
for i, m in enumerate([79, 84, 88, 91]): put(sfx, bell(m, 1.8), 13.85 + i * .07, .09)
for a, b in [(16.05, 17.08), (18.53, 19.3), (20.63, 21.4)]: put(sfx, pop(.8), a - .05, .22); put(sfx, whoosh(.5), b - .1, .13); put(sfx, bell(84), b + .2, .09)
for i in range(7): put(sfx, noise(.06, 3800, 5200) * np.hanning(int(.06 * SR)), 23.1 + i * .7, .03)
put(sfx, bell(91, .9), 25.1, .06); put(sfx, bell(95, .9), 25.35, .05); put(sfx, pop(1.2), 25.9, .16)
for i, m in enumerate([72, 76, 79]): put(sfx, bell(m), 28.5 + i * .09, .07)
put(sfx, thud(), 30.1, .45); put(sfx, pop(1.1), 31.2, .18)
for i in range(21): put(sfx, noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR)), 34.5 + i * .052, .05)
put(sfx, bell(88), 35.7, .08)
# Latar mengecil bila suara bercakap
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
sfx *= .6
mix = vo + mus * (1 - .4 * np.clip(env / .04, 0, 1)) + sfx
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
