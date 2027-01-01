"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 36.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', 0, 3.15, .1), ('vo_raw', 4.5, 6.8, 3.5), ('vo_raw', 7.45, 13.55, 6.15), ('vo_raw', 14.42, 19.55, 12.6), ('vo_raw', 20.28, 26.5, 18.1), ('vo_raw', 27.2, 32.95, 24.65), ('vo_raw', 33.68, 38.0, 30.7)]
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
# Muzik: 96 bpm, F major, petikan kotak muzik dan pad; rentak ringan, berhenti pada babak kasih sayang
beat = 60 / 96; ch = [(41, 53, 57, 60, 65), (50, 53, 57, 62, 65), (46, 53, 58, 62, 65), (48, 55, 58, 60, 64)]; mel = [81, None, 84, 81, 77, None, 81, None, 82, 81, 77, None, 79, None, 76, 79]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 3.4 < tk < 24.3 or tk > 30.5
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
for t in (3.35, 5.95, 12.4, 17.85, 24.4, 30.45): put(sfx, whoosh(.55, 400, 4500), t, .22)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def neon(d=.5): t = np.arange(int(d * SR)) / SR; return np.sign(np.sin(2 * np.pi * 120 * t)) * (np.sin(2 * np.pi * 11 * t) > -.2) * np.minimum(1, (d - t) / .3)
def letup(): n = int(.9 * SR); x = noise(.9, 200, 5000); return x * np.exp(-np.arange(n) / SR * 5)
# A: kilauan, garis neon beg
seri((93, 89, 96), .1, .16, .03); put(sfx, whoosh(.9, 600, 3000), 2.05, .1); put(sfx, neon(), 2.95, .025)
# B: gelang neon, huruf
put(sfx, pop(.7), 3.6, .2); put(sfx, neon(), 4.1, .025)
for i in range(8): put(sfx, pop(.9 + i * .07), 4.56 + i * .05, .09)
seri((77, 81, 84, 89), 5.0)
# C: tiga simbol
for t, b in ((6.1, 7.0), (7.62, 8.68), (9.78, 11.16)):
    put(sfx, whoosh(.4, 500, 3500), t, .14); put(sfx, pop(.8), t + .3, .18)
    for q in np.arange(t + .55, t + 1.5, .11): put(sfx, tick(), q, .2)
    seri((84, 89), b + .05)
# D: satu hingga lima, kipas, shell
for i in range(5): put(sfx, pop(.7 + i * .13), 13.2 + i * .36, .22); put(sfx, bell(77 + [0, 2, 4, 7, 9][i], .8), 13.24 + i * .36, .045)
put(sfx, whoosh(.6, 500, 4000), 15.4, .14); seri((81, 84, 89, 93), 15.65); put(sfx, neon(), 16.95, .03); put(sfx, pop(.6), 16.95, .22); seri((84, 89, 93, 96), 17.05)
# E: tapak, pusing naik, tali, siap
for q in np.arange(18.15, 21.45, .1): put(sfx, tick(), q, .2)
for i in range(5): put(sfx, pop(.7 + i * .1), 19.95 + i * .34, .12)
put(sfx, whoosh(.9, 300, 2500), 21.5, .14); put(sfx, thud(), 22.7, .28); seri((77, 81, 84, 89, 93, 96), 22.72, .06, .055)
put(sfx, pop(.8), 23.32, .18)
# F: simbol masuk ke dalam beg, hati neon
for i in range(22): put(sfx, bell([77, 79, 81, 84, 86, 89][i % 6] + 12, .5), 25.45 + i * .085, .014)
put(sfx, whoosh(1.2, 500, 3000), 27.6, .1); put(sfx, neon(), 28.95, .022); seri((77, 81, 84, 89), 29.6, .09, .045, 2.2)
# G: bunga api, tiga pilihan, butang
for t in (30.9, 31.5, 32.3, 33.2, 33.9, 34.5, 34.9, 35.2): put(sfx, letup(), t, .09); put(sfx, thud(), t, .1)
for i, t in enumerate((31.25, 31.6, 31.85)): put(sfx, pop(.8 + i * .15), t, .2)
put(sfx, pop(.8), 32.75, .2); put(sfx, neon(), 32.8, .022); put(sfx, tick(), 33.95, .7); seri((77, 81, 84, 89, 93), 34.3, .08, .05, 1.6)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
