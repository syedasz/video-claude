"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.9; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', 0, 4.6, .1), ('vo_raw', 5.1, 7.95, 4.95), ('vo_raw', 8.45, 12.5, 8.25), ('vo_raw', 12.7, 15.75, 12.65), ('vo_raw', 15.95, 19.95, 16.0), ('vo_raw', 20.2, 23.65, 20.45), ('vo_raw', 23.9, 29.4, 24.3), ('vo_raw', 29.7, 33.84, 30.15)]
def load(f, a=0, b=999, af="anull"):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, "<f4")[int(a * SR):int(b * SR)].copy(); k = int(.015 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); return x
def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
for f, a, b, t in VO: put(vo, load(f"audio/{f}.mp3", a, b, "highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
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
# Muzik: 100 bpm, G major, petikan kotak muzik dan pad; rentak ringan, berhenti pada bunga layu dan babak kasih sayang
beat = 60 / 100; ch = [(43, 55, 59, 62, 67), (40, 52, 59, 64, 67), (48, 55, 60, 64, 67), (50, 54, 57, 62, 66)]; mel = [79, 83, None, 86, 83, None, 79, 76, None, 79, 84, None, 81, 78, None, 74]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 4.7 < tk < 24 or tk > 29.9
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
for t in (4.75, 8.1, 12.5, 15.9, 20.25, 30.0): put(sfx, whoosh(.6, 300, 4500), t, .24)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def detik(h=1): t = np.arange(int(.05 * SR)) / SR; return (np.sin(2 * np.pi * (1900 if h else 1400) * t) + .5 * noise(.05, 1500, 6000)) * np.exp(-t * 130)
def huu(f=430, d=.5):   # bunyi burung hantu
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * np.cumsum(f * (1 - .12 * t / d) * np.ones_like(t)) / SR; return (np.sin(w) + .18 * np.sin(2 * w)) * np.sin(np.pi * t / d) ** .7
# A: hari berlalu, bunga layu, kelopak gugur
put(sfx, whoosh(1.0, 200, 1500), 2.1, .12); put(sfx, whoosh(1.0, 200, 1500), 3.1, .12); put(sfx, pop(1.0), 2.52, .15); put(sfx, pop(.9), 2.8, .15)
for i, m in enumerate((79, 76, 72, 67)): put(sfx, bell(m, 1.2), 3.3 + i * .22, .05)
for q in (4.2, 4.6): put(sfx, thud(), q, .1)
# B: tulip kait keluar dari pasu, huruf jenama
put(sfx, whoosh(.5, 400, 3500), 5.25, .18); put(sfx, pop(.6), 5.35, .28); seri((79, 83, 86, 91), 5.5, .06, .06)
for i in range(8): put(sfx, pop(.9 + i * .07), 6.68 + i * .035, .09)
# C: kelopak dikait, tiga lagi, dicantum
for i in range(30): put(sfx, tick(), 8.5 + 1.35 * i / 30, .2)
for i in range(3): put(sfx, pop(.8 + i * .15), 10.05 + i * .2, .22)
put(sfx, whoosh(.5, 400, 3000), 10.95, .16); put(sfx, thud(), 11.5, .3); seri((79, 83, 86, 91, 95), 11.52, .06, .055)
# D: batang dan daun
for i in range(20): put(sfx, tick(), 12.95 + i * .052, .2)
put(sfx, pop(.8), 14.64, .25); put(sfx, pop(1.0), 15.04, .25); seri((83, 86, 91), 15.15, .06, .05)
# E: satu, tiga, sejambak
put(sfx, pop(.6), 16.12, .28); put(sfx, pop(.8), 17.33, .24); put(sfx, pop(.95), 17.45, .24)
for i in range(7): put(sfx, pop(.8 + i * .09), 18.85 + i * .06, .14)
put(sfx, bell(91), 19.2, .06); seri((79, 83, 86, 91, 95), 19.25, .06, .055)
# F: kertas, reben, hadiah
for q in (20.5, 20.9): put(sfx, noise(.35, 1500, 9000) * np.sin(np.pi * np.linspace(0, 1, int(.35 * SR))) ** 2 * (.5 + .5 * np.abs(np.sin(np.arange(int(.35 * SR)) / SR * 90))), q, .16)
for i in range(8): put(sfx, tick(), 21.45 + i * .05, .2)
put(sfx, pop(.7), 21.85, .28); seri((83, 86, 91), 21.9, .06, .05); put(sfx, pop(1.1), 23.05, .18); seri((79, 83, 86, 91, 95), 23.2, .06, .05)
# G: pangkah air, pangkah matahari, tetap mekar
put(sfx, whoosh(.65, 400, 3000), 24.15, .15)
for q in (24.62, 25.95): put(sfx, pop(.7), q, .22)
for q in (25.15, 26.58): put(sfx, buzz(), q, .05); put(sfx, tick(), q, .5); put(sfx, tick(), q + .17, .5)
put(sfx, whoosh(.8, 300, 2500), 27.0, .12); seri((79, 83, 86, 91), 27.5, .09, .045, 2.2); seri((83, 86, 91, 95, 98), 29.0, .07, .055, 2)
# H: lima warna, butang
for i in range(5): put(sfx, pop(.8 + i * .08), 30.15 + i * .08, .13); put(sfx, bell([79, 83, 86, 88, 91][i], .8), 31.0 + i * .1, .05)
put(sfx, pop(.8), 31.78, .2); put(sfx, tick(), 33.35, .7); seri((83, 86, 91, 95, 98), 33.6, .07, .05, 1.2)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
