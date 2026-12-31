"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 31.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.55, .05), (4.12, 7.55, 3.92), (8.15, 11.1, 8.1), (11.65, 16.2, 11.85), (16.7, 19.5, 16.92), (19.66, 22.65, 20.86), (23.15, 27.1, 25.35)]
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
# Muzik: 90 bpm, C major, piano dan pad; rentak berhenti pada babak kenangan dan babak ibu ayah
beat = 60 / 90; ch = [(48, 55, 60, 64, 67), (43, 55, 59, 62, 67), (45, 52, 57, 60, 64), (41, 53, 57, 60, 65)]; mel = [76, None, 79, 84, 83, None, 79, 74, 72, None, 76, 81, 81, 79, 77, None]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 3.6 < tk < 7.4 or 11.4 < tk < 19.6 or tk > 25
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
for t in (3.75, 11.45, 16.65, 25.0): put(sfx, whoosh(.65, 300, 4500), t, .28)
# A: kotak melompat, ibu muncul
for i in range(3): put(sfx, thud(), .3 + i * .604, .22)
put(sfx, pop(.8), 1.9, .2)
for i, m in enumerate((79, 84, 88)): put(sfx, bell(m), 2.85 + i * .07, .06)
# B: pangkah
for t in (4.9, 6.81): put(sfx, buzz(), t, .1); put(sfx, thud(), t, .3); put(sfx, thud(), t + .16, .3)
put(sfx, whoosh(.4), 6.0, .15); put(sfx, pop(.9), 4.1, .15)
# C: gambar jatuh, loceng kenangan
for t in (7.95, 8.1, 8.25, 8.35): put(sfx, thud(), t, .1); put(sfx, whoosh(.3, 600, 3000), t - .2, .05)
for i, m in enumerate((84, 88, 91, 96)): put(sfx, bell(m, 2.4), 8.6 + i * .28, .035)
for i, m in enumerate((79, 84, 88)): put(sfx, bell(m, 2.2), 10.4 + i * .1, .04)
# D: pilih, muat naik, pencetak, logo
put(sfx, tick(), 12.2, .6); put(sfx, bell(86, .7), 12.28, .06); put(sfx, pop(1), 13.15, .16); put(sfx, whoosh(.7, 500, 4000), 13.45, .16)
n = int(1.0 * SR); w = np.arange(n) / SR; put(sfx, noise(1.0, 300, 2200) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 13 * w))) * np.minimum(1, (1.0 - w) / .1), 14.47, .16)
put(sfx, pop(.8), 15.5, .2)
for i, m in enumerate((79, 84, 88)): put(sfx, bell(m), 15.55 + i * .06, .06)
# E: masuk kotak, tulis
for t in (17.0, 17.35): put(sfx, whoosh(.35, 500, 3000), t, .12); put(sfx, thud(), t + .32, .22)
put(sfx, whoosh(.4), 18.25, .13)
for a, b in ((18.54, 19.09), (19.05, 19.55)):
    for q in np.arange(a, b, .075): put(sfx, noise(.06, 2500, 8000) * np.hanning(int(.06 * SR)), q, .07)
put(sfx, bell(91, 1), 19.5, .06)
# G: hati, tutup dibuka, cahaya
put(sfx, whoosh(.7, 400, 3000), 19.85, .16); put(sfx, pop(.7), 20.32, .2); put(sfx, thud(), 20.85, .2)
for i, m in enumerate((72, 76, 79, 84, 88, 91)): put(sfx, bell(m, 2.2), 20.75 + i * .08, .035)
for i, m in enumerate((84, 88, 91)): put(sfx, bell(m, 2), 23.3 + i * .1, .04)
# F: keluarga, butang, klik
for i in range(3): put(sfx, pop(.8 + i * .12), 25.25 + i * .15, .14)
put(sfx, pop(.8), 27.24, .2); put(sfx, tick(), 29.12, .7)
for i, m in enumerate((79, 84, 88, 91)): put(sfx, bell(m), 29.15 + i * .07, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
