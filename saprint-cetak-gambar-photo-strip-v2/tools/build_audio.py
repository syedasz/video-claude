"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 33.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.3, .1), (5.1, 10.85, 4.7), (11.2, 18.2, 10.8), (18.58, 24.4, 18.13), (24.75, 28.95, 24.37), (29.25, 31.6, 28.97)]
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
# Muzik: 92 bpm, D major, piano dan pad; hook lembut, rentak masuk pada babak jenama, lembut semula pada babak sinematik
beat = 60 / 92; ch = [(50, 57, 62, 66, 69), (47, 54, 59, 62, 66), (43, 50, 55, 59, 62), (45, 52, 57, 61, 64)]; mel = [78, None, 81, 78, 74, None, 78, 76, 71, None, 74, 78, 76, None, 73, 76]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 4.6 < tk < 23.7 or tk > 28.6
        for h in range(2): put(mus, pluck(c[1 + (k * 2 + h * 3) % 4] + 12, 1.4), tk + h * beat / 2, .24)
        if mel[(b * 4 + k) % 16]: put(mus, pluck(mel[(b * 4 + k) % 16], 1.8), tk, .2)
        if on:
            put(mus, kick(), tk, .42 if k % 2 == 0 else 0); put(mus, noise(.05, 6000, 13000) * np.linspace(1, 0, int(.05 * SR)) ** 2, tk + beat / 2, .09)
            if k % 2: put(mus, noise(.12, 1200, 5000) * np.exp(-np.arange(int(.12 * SR)) / SR * 40), tk, .16)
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
def klik():   # bunyi pengatup kamera
    x = np.zeros(int(.2 * SR)); put(x, noise(.03, 1500, 8000) * np.linspace(1, 0, int(.03 * SR)) ** 2, 0); put(x, noise(.05, 900, 6000) * np.linspace(1, 0, int(.05 * SR)) ** 2, .075, .8); return x
for t in (4.35, 10.4, 17.75, 28.5): put(sfx, whoosh(.65, 300, 4500), t, .28)
# A: gambar disedut, kunci
for i in range(4): put(sfx, whoosh(.4, 600, 4000), 2.05 + i * .13, .1)
put(sfx, tick(), 3.66, .6); put(sfx, thud(), 3.7, .3)
# B: logo, cetakan jatuh, strip, berus Online, klik
put(sfx, thud(), 5.45, .35)
for i, m in enumerate((74, 78, 81, 86)): put(sfx, bell(m), 5.9 + i * .06, .06)
for t in (7.25, 8.2): put(sfx, klik(), t, .3)
for t in (7.45, 7.7): put(sfx, thud(), t, .2)
for t in (8.1, 8.3): put(sfx, whoosh(.35, 500, 3000), t, .12)
put(sfx, whoosh(.35, 800, 5000), 9.45, .16); put(sfx, tick(), 10.05, .6)
# C: nombor, muat naik, template, pencetak, muat turun
for t in (10.8, 12.88, 14.83): put(sfx, pop(.9), t, .2)
for i in range(4): put(sfx, klik(), 11.88 + i * .22, .2)
put(sfx, bell(86, .8), 12.86, .07)
for t in (13.0, 13.1, 13.2): put(sfx, pop(1.2), t, .1)
put(sfx, tick(), 14.2, .6); put(sfx, bell(83, .8), 14.28, .07)
n = int(.85 * SR); w = np.arange(n) / SR; put(sfx, noise(.85, 300, 2200) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 13 * w))) * np.minimum(1, (.85 - w) / .1), 15.5, .16)   # pencetak
put(sfx, tick(), 16.55, .6)
for i, m in enumerate((79, 83, 86)): put(sfx, bell(m, .9), 17.05 + i * .06, .06)
# D: pengatup setiap majlis
for t in (18.5, 19.58, 20.33, 21.58, 22.38): put(sfx, whoosh(.35, 500, 3500), t - .25, .12); put(sfx, klik(), t, .38); put(sfx, pop(.9), t + .06, .1)
# E: loceng lembut
for i, m in enumerate((74, 78, 81)): put(sfx, bell(m, 2.2), 24.2 + i * .12, .035); put(sfx, bell(m + 5, 2.2), 27.0 + i * .12, .03)
# F: logo, butang, klik, konfeti
put(sfx, thud(), 28.95, .3)
for i in range(5): put(sfx, whoosh(.3, 500, 3000), 28.8 + i * .09, .06)
put(sfx, pop(.8), 29.92, .2); put(sfx, tick(), 31.12, .7)
for i, m in enumerate((78, 81, 86, 90)): put(sfx, bell(m), 31.15 + i * .07, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
