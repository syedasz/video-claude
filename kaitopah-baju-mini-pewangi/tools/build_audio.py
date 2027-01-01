"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 35.8; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', 0, 3.35, .1), ('vo_raw', 4.33, 6.35, 3.65), ('vo_raw', 6.95, 13.35, 6.0), ('vo_raw', 14.1, 20.0, 12.7), ('vo_raw', 20.4, 23.15, 18.85), ('vo_raw', 23.5, 26.75, 21.77), ('vo_raw', 27.2, 32.2, 25.35), ('vo_raw', 32.6, 36.95, 30.55)]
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
# Muzik: 96 bpm, G major, petikan kotak muzik dan pad; rentak ringan, berhenti pada babak kasih sayang
beat = 60 / 96; ch = [(43, 55, 59, 62, 67), (40, 52, 55, 59, 64), (48, 55, 60, 64, 67), (50, 54, 57, 62, 66)]; mel = [83, None, 86, 83, 79, None, 83, 86, 84, None, 79, 84, 81, 78, 81, None]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 3.4 < tk < 21.6 or 24 < tk < 25.3 or tk > 30.3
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
for t in (3.45, 5.7, 21.65, 30.3): put(sfx, whoosh(.55, 400, 4500), t, .22)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def neon(d=.5): t = np.arange(int(d * SR)) / SR; return np.sign(np.sin(2 * np.pi * 120 * t)) * (np.sin(2 * np.pi * 11 * t) > -.2) * np.minimum(1, (d - t) / .3)
def letup(): n = int(.9 * SR); x = noise(.9, 200, 5000); return x * np.exp(-np.arange(n) / SR * 5)
# A: tanda soal
for i in range(3): put(sfx, pop(.8 + i * .2), 1.4 + i * .16, .15)
seri((86, 91, 95), .1, .16, .03); seri((83, 86), 2.9, .12, .04)
# B: opah muncul, huruf
put(sfx, whoosh(.5), 3.6, .12); put(sfx, pop(.7), 3.9, .18)
for i in range(8): put(sfx, pop(.9 + i * .07), 4.42 + i * .05, .09)
seri((79, 83, 86, 91), 4.8); put(sfx, pop(1.1), 5.05, .18)
# C: gelang dikait, donat bertabur
for q in np.arange(6.8, 10.75, .12): put(sfx, tick(), q, .19)
seri((83, 86, 91), 10.9); put(sfx, whoosh(.4), 11.4, .1)
for i in range(14): put(sfx, pop(1.1 + .5 * ((i * 7) % 5) / 5), 11.45 + i * .035, .05)
# D: peniti, label, lipat
for i in range(4): put(sfx, tick(), 12.8 + i * .09, .55); put(sfx, pop(1.2), 12.8 + i * .09, .1)
for t, p in ((13.16, .9), (13.96, 1.0), (15.12, 1.1), (15.32, 1.2)): put(sfx, pop(p), t, .2)
put(sfx, whoosh(.8, 300, 2500), 16.15, .18); put(sfx, thud(), 16.9, .2); put(sfx, pop(.7), 17.65, .22); seri((79, 83, 86, 91, 95), 17.7, .06, .055)
# E: badan, renda
for q in np.arange(19.05, 20.2, .09): put(sfx, tick(), q, .22)
for i in range(16): put(sfx, pop(.8 + i * .04), 20.4 + i * .055, .08)
put(sfx, pop(.7), 21.05, .2); seri((86, 91, 95, 98), 21.1)
# F: botol masuk, kereta
for i in range(3): put(sfx, thud(), 22.0 + i * .4, .12)
put(sfx, whoosh(.55, 400, 3000), 22.9, .2); put(sfx, thud(), 23.42, .35); seri((79, 83, 86, 91, 95), 23.45, .06, .06); put(sfx, neon(), 23.55, .022)
put(sfx, whoosh(1.0, 120, 900), 23.9, .22)
# deruman jalan perlahan sepanjang babak kereta
n = int(6.2 * SR); put(sfx, noise(6.2, 70, 420) * np.minimum(1, np.linspace(0, 6, n)) * np.minimum(1, np.linspace(8, 0, n)), 24.0, .05)
# G: kecil, kasih sayang
put(sfx, whoosh(.5, 800, 4000), 25.4, .1); put(sfx, pop(1.5), 26.45, .15); put(sfx, whoosh(.8, 300, 2500), 27.75, .12); put(sfx, neon(), 29.65, .022); seri((79, 83, 86, 91), 29.5, .09, .045, 2.2)
# H: tiga warna, butang
for i, t in enumerate((31.0, 31.5, 31.8)): put(sfx, whoosh(.3, 500, 3000), t - .15, .1); put(sfx, pop(.8 + i * .15), t + .1, .2); put(sfx, bell([83, 86, 91][i]), t + .15, .05)
put(sfx, pop(.8), 32.8, .2); put(sfx, neon(), 32.85, .022); put(sfx, tick(), 34.0, .7); seri((79, 83, 86, 91, 95), 34.35, .08, .05, 1.4)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
