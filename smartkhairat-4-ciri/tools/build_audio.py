"""VO + latar nasyid (humming) + SFX sintesis -> out/audio.wav    python3 tools/build_audio.py"""
import subprocess, numpy as np
SR, DUR = 44100, 33.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video. Jeda diubah sedikit supaya setiap ciri sempat dilihat.
VO = [(0, 4.6, .15), (5.35, 9.0, 5.2), (9.35, 12.5, 9.6), (12.85, 16.9, 13.5), (17.15, 20.75, 18.2), (20.95, 26.0, 22.4), (26.2, 29.3, 27.95)]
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
for i in range(4): put(sfx, pop(1 + i * .12), 2.3 + i * .32, .22)
for t in [4.9, 9.4, 13.3, 18.0, 22.2, 27.8]: put(sfx, whoosh(), t - .05, .2)
for t in [5.3, 9.77, 13.58, 18.29]: put(sfx, thud(), t, .45)
for i in range(8): put(sfx, paper(), 6.3 + i * .05, .06); put(sfx, pop(1.1 + i * .05), 7.65 + i * .07, .07)
put(sfx, whoosh(.5), 7.1, .12)
for i in range(4): put(sfx, bell(86 + i * 2, .8), 11.33 + i * .42, .1)
for i in range(18): put(sfx, noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR)), 14.6 + i * .04, .05)
put(sfx, whoosh(.5), 15.2, .12); put(sfx, pop(1.1), 16.25, .2); put(sfx, pop(1.3), 16.47, .2)
put(sfx, paper(), 19.25, .15)
for i in range(6): put(sfx, pop(.8 + i * .1), 19.55 + i * .1, .08)
put(sfx, thud(), 23.3, .45)
for i in range(18): put(sfx, pop(1 + i * .05), 24.3 + i * .11, .045)
for i, m in enumerate([79, 84, 88]): put(sfx, bell(m), 26.4 + i * .08, .08); put(sfx, bell(m - 7), 28.1 + i * .09, .07)
for i in range(20): put(sfx, noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR)), 28.65 + i * .05, .05)
for i in range(4): put(sfx, pop(1 + i * .12), 30 + i * .14, .16)
put(sfx, bell(91), 30.75, .09)
# Latar mengecil bila suara bercakap
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
sfx *= .6
mix = vo + mus * (1 - .4 * np.clip(env / .04, 0, 1)) + sfx
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
