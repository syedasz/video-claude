"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 30.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0.05, 3.5, 0.05), (4.4, 7.2, 4.05), (7.95, 14.35, 7.35), (15.08, 17.3, 14.58), (17.85, 20.7, 17.5), (21.25, 24.95, 20.95), (25.48, 27.98, 25.28)]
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
# Muzik: 116 bpm, G major, ceria; rentak berhenti semasa kiraan 3, 2, 1
beat = 60 / 116; ch = [(43, 55, 59, 62, 67), (52, 55, 59, 64, 67), (48, 55, 60, 64, 67), (50, 54, 57, 62, 66)]; mel = [83, None, 79, 83, 86, None, 83, 79, 84, None, 88, 84, 86, 81, None, 78]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = not (10.2 < tk < 13.0)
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
for t in (3.7, 7.0, 20.6, 24.95): put(sfx, whoosh(.6, 300, 4500), t, .28)
# A: kabin masuk telefon, boleh
put(sfx, whoosh(.75, 400, 3000), 1.2, .22); put(sfx, pop(.7), 1.95, .2); put(sfx, thud(), 2.56, .3)
for i, m in enumerate((79, 83, 86, 91)): put(sfx, bell(m), 2.58 + i * .06, .07)
# B: barisan lari, borang dibuang
put(sfx, whoosh(.5, 500, 4000), 5.03, .22)
for i in range(5): put(sfx, thud(), 5.05 + i * .08, .12)
put(sfx, whoosh(.55, 500, 4500), 6.13, .2)
for i, m in enumerate((83, 88)): put(sfx, bell(m), 6.45 + i * .1, .07)
# C: pilih template, buka kamera, kiraan
for i in range(4): put(sfx, pop(.9 + i * .1), 7.3 + i * .07, .1)
put(sfx, tick(), 7.9, .6); put(sfx, bell(86, .7), 8.0, .06); put(sfx, tick(), 8.86, .7); put(sfx, whoosh(.5, 500, 4000), 9.0, .18)
for t in (10.36, 11.24, 12.04): put(sfx, beep(.14, 880), t - .05, .09)
put(sfx, beep(.3, 1320), 12.85, .07)
# D: empat tangkapan
for i, t in enumerate((13.12, 14.1, 14.95, 15.95)): put(sfx, klik(), t, .65); put(sfx, whoosh(.35, 700, 4000), t + .08, .1); put(sfx, pop(1 + i * .15), t + .44, .17)
# E: pengatup, gambar masuk strip, warna template, lencana
put(sfx, klik(), 17.15, .5)
for i in range(4): put(sfx, pop(1 + i * .1), 17.5 + i * .16, .13)
for t in (18.45, 18.87): put(sfx, tick(), t, .5); put(sfx, bell(83, .6), t, .04)
put(sfx, thud(), 19.36, .35)
for i, m in enumerate((79, 83, 86, 91)): put(sfx, bell(m), 19.4 + i * .06, .07)
# F: suka, daftar, album
put(sfx, pop(.8), 21.06, .22); put(sfx, bell(88, 1), 21.1, .05); put(sfx, pop(.9), 21.65, .15); put(sfx, tick(), 22.34, .7)
put(sfx, whoosh(.4), 22.6, .13); put(sfx, whoosh(.6, 500, 3000), 23.1, .14); put(sfx, thud(), 23.72, .25)
for i, m in enumerate((79, 83, 86)): put(sfx, bell(m, 1.6), 23.75 + i * .08, .05)
# G: telefon, butang, klik
for i in range(3): put(sfx, pop(.8 + i * .12), 25.25 + i * .12, .13)
for i in range(1, 6): put(sfx, klik(), 24.95 + .8 * i, .1)
put(sfx, pop(.8), 26.2, .2); put(sfx, tick(), 27.59, .7)
for i, m in enumerate((79, 83, 86, 91)): put(sfx, bell(m), 27.62 + i * .07, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
