"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.9; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', .2, 3.85, .1), ('vo_raw', 5.1, 8.7, 4.05), ('vo_raw', 9.6, 12.4, 8.0), ('vo_raw', 13.28, 16.25, 11.2), ('vo_raw', 17.1, 21.68, 14.6), ('vo_raw', 22.45, 25.75, 19.55), ('vo_raw', 26.45, 33.45, 23.2), ('vo_raw', 34.3, 38.3, 30.5)]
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
# Muzik: 108 bpm, D major, petikan kotak muzik dan pad; rentak ringan, berhenti pada babak anggaran dan kasih sayang
beat = 60 / 108; ch = [(50, 57, 62, 66, 69), (47, 54, 59, 62, 66), (43, 55, 59, 62, 67), (45, 57, 61, 64, 69)]; mel = [78, None, 81, 86, None, 85, 81, 78, 79, None, 83, 86, None, 81, 76, None]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = tk < 23 or tk > 30.2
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
for t in (3.85, 7.8, 11.0, 14.4, 19.35, 30.3): put(sfx, whoosh(.6, 300, 4500), t, .24)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def detik(h=1): t = np.arange(int(.05 * SR)) / SR; return (np.sin(2 * np.pi * (1900 if h else 1400) * t) + .5 * noise(.05, 1500, 6000)) * np.exp(-t * 130)
def huu(f=430, d=.5):   # bunyi burung hantu
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * np.cumsum(f * (1 - .12 * t / d) * np.ones_like(t)) / SR; return (np.sin(w) + .18 * np.sin(2 * w)) * np.sin(np.pi * t / d) ** .7
# A: gulung benang jatuh
for i, q in enumerate((.5, .9, 1.4, 1.9, 2.4, 2.6, 2.85, 3.05)): put(sfx, thud(), q + .17, .2); put(sfx, pop(.6 + i * .07), q + .17, .14)
# B: gulung berputar, huruf jenama, milk cotton
for i in range(12): put(sfx, pop(.7 + i * .06), 4.05 + i * .05, .07)
for i in range(8): put(sfx, pop(.9 + i * .07), 4.9 + i * .035, .09)
put(sfx, whoosh(.4, 400, 3500), 6.4, .16); put(sfx, thud(), 6.65, .3); seri((78, 81, 86, 90), 6.8, .06, .055)
# C, D, E: jahitan barang, gulung dikira
for a0, a1, q1, q2, n1, n2 in ((8.05, 9.65, 8.95, 10.0, 2, 1), (11.25, 12.95, 12.33, 13.28, 4, 1), (14.65, 17.55, 17.02, 17.94, 10, 2)):
    for i in range(int((a1 - a0) / .05)): put(sfx, tick(), a0 + i * .05, .14)
    for i in range(n1): put(sfx, pop(.7 + i * .08), q1 - .08 + i * min(.13, .75 / n1), .2)
    for i in range(n2): put(sfx, pop(1.3 + i * .15), q2 - .03 + i * .12, .24)
    seri((81, 86, 90, 93), q2 + .1, .06, .05)
put(sfx, whoosh(.5, 300, 2500), 15.9, .14)
# F: jarum 2 dan 3 mm
for q in (19.75, 19.97): put(sfx, whoosh(.3, 500, 3000), q - .1, .12); put(sfx, thud(), q + .2, .2)
put(sfx, pop(.9), 20.95, .22); put(sfx, bell(86), 21.0, .05); put(sfx, pop(.7), 21.77, .22); put(sfx, bell(81), 21.82, .05)
# G: lebih kurang, saiz, ketat dan longgar, kasih sayang
put(sfx, whoosh(.65, 400, 3000), 23.0, .15); put(sfx, pop(.7), 23.8, .2)
for i in range(3): put(sfx, pop(1.2 - i * .2), 25.62 + i * .14, .2)
for i in range(2): put(sfx, pop(1.0 - i * .25), 26.6 + i * .3, .2)
put(sfx, whoosh(.6, 300, 2500), 27.95, .14); put(sfx, thud(), 28.25, .2); seri((78, 81, 86, 90, 93), 29.3, .09, .045, 2.2)
# H: tiga pilihan, butang
for i in range(3): put(sfx, pop(.8 + i * .15), 31.0 + i * .24, .2); put(sfx, bell([78, 81, 86][i], .9), 31.05 + i * .24, .05)
put(sfx, pop(.8), 32.13, .2); put(sfx, tick(), 33.65, .7); seri((81, 86, 90, 93, 98), 33.85, .07, .05, 1)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
