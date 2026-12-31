"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.8, 0), (4.65, 7.9, 4.3), (8.6, 12.7, 8.15), (13.3, 16.2, 12.8), (16.68, 19.55, 16.18), (20.1, 23.55, 20.15), (24.05, 28.7, 24.15), (29.28, 32.7, 29.38)]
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
# Muzik: 104 bpm, F major, piano dan pad; rentak berhenti pada babak malam dan babak satu untuk
beat = 60 / 104; ch = [(41, 53, 57, 60, 65), (48, 55, 60, 64, 67), (50, 57, 62, 65, 69), (46, 53, 58, 62, 65)]; mel = [77, None, 81, 84, 84, 82, 79, None, 81, None, 77, 74, 74, 77, None, 79]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 3.9 < tk < 7.7 or 12.4 < tk < 23.7 or tk > 29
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
for t in (23.8, 29.0): put(sfx, whoosh(.65, 300, 4500), t, .28)
def gulung(t0, d=.7):   # gulungan filem bergerak
    for q in np.arange(0, d, .055): put(sfx, noise(.025, 1500, 6000) * np.linspace(1, 0, int(.025 * SR)), t0 + q, .22)
# A: empat petak menyala
for i in range(4): put(sfx, klik(), 2.6 + i * .16, .22)
for t in (3.95, 7.75, 12.45, 15.85, 19.7): gulung(t); put(sfx, whoosh(.7, 400, 3000), t, .16)
for t in (7.75, 12.45, 15.85): put(sfx, klik(), t, .5)
# 1: beg membesar
n = int(.5 * SR); w = np.arange(n) / SR; put(sfx, np.sin(2 * np.pi * (160 * w + 260 * w ** 2)) * np.minimum(1, (.5 - w) / .1), 6.15, .14); put(sfx, thud(), 6.65, .35)
# 2: detik jam, menaip, kopi
for i in range(5): put(sfx, tick(), 8.2 + i * .5, .3)
for i in range(12): put(sfx, tick(), 9.0 + i * .1 + rng.random() * .03, .12)
for i in range(4): put(sfx, pop(.9 + i * .15), 10.5 + i * .16, .16)
put(sfx, bell(84, 1.2), 11.3, .05)
# 3: hati
put(sfx, pop(.7), 14.9, .2)
for i, m in enumerate((77, 81, 84)): put(sfx, bell(m, 1.4), 14.98 + i * .08, .05)
# 4: topi dilambung, sorakan loceng
put(sfx, whoosh(.8, 500, 5000), 17.9, .26); put(sfx, klik(), 18.23, .5)
for i, m in enumerate((77, 81, 84, 89, 93)): put(sfx, bell(m, 1.8), 18.0 + i * .08, .06)
# D: tanda semak, film strip jatuh, logo
for i in range(4): put(sfx, pop(1 + i * .1), 20.6 + i * .14, .16)
put(sfx, whoosh(.45, 500, 3500), 21.3, .18); put(sfx, thud(), 21.75, .35); put(sfx, klik(), 21.6, .35)
for i, m in enumerate((77, 81, 84, 89)): put(sfx, bell(m), 21.82 + i * .06, .06)
put(sfx, pop(.8), 22.6, .2)
# E: tiga penerima
for t, m in ((24.9, 81), (26.4, 84), (28.25, 89)): put(sfx, pop(.9), t - .35, .16); put(sfx, bell(m, 1.6), t, .06); put(sfx, bell(m + 4, 1.6), t + .1, .045)
# F: keluarga, butang, klik
for i in range(3): put(sfx, pop(.8 + i * .12), 29.3 + i * .12, .13)
for i, m in enumerate((77, 81, 84, 89)): put(sfx, bell(m), 30.1 + i * .06, .05)
put(sfx, pop(.8), 30.92, .2); put(sfx, tick(), 32.62, .7)
for i, m in enumerate((81, 84, 89, 93)): put(sfx, bell(m), 32.65 + i * .07, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
