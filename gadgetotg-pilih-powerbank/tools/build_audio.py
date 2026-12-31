"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.55, .05), (5.05, 8.05, 4.1), (9.04, 15.25, 7.7), (16.12, 19.95, 14.4), (20.78, 25.16, 18.7), (26.05, 30.2, 23.5), (31.07, 35.5, 28.1)]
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
# Muzik: 120 bpm, bes elektronik, plak cerah dan tepukan; hook lebih kosong, penuh bermula babak jenama
beat = 60 / 120; ch = [(53, 57, 60, 65), (60, 64, 67, 72), (62, 65, 69, 74), (58, 62, 65, 70)]; mel = [77, None, 81, 84, 79, 76, None, 79, 81, None, 77, 74, 77, 74, None, 70]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; on = t0 > 3
    for k in range(4):
        put(mus, kick(), t0 + k * beat, .6 if on else .25); put(mus, pluck(c[0] - 24, .4), t0 + (k + .5) * beat, .55); put(mus, pluck(c[0] - 24, .3), t0 + k * beat, .3)
        for h in range(2): put(mus, pluck(c[(k * 2 + h * 3) % 4] + (12 if on else 0), .5), t0 + (k + h / 2) * beat, .22 if on else .14)
        if on:
            put(mus, noise(.05, 6000, 13000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + .5) * beat, .14)
            if k % 2: put(mus, noise(.12, 1200, 5000) * np.exp(-np.arange(int(.12 * SR)) / SR * 40), t0 + k * beat, .24)
            m = mel[(b * 4 + k) % 16]
            if m: put(mus, pluck(m), t0 + k * beat, .18)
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
for t in [3.7, 7.3, 14.0, 18.35, 23.15, 27.75]: put(sfx, whoosh(.6, 300, 4500), t, .3); put(sfx, thud(), t + .3, .28)   # gelang membesar
# A: membesar, pangkah
put(sfx, whoosh(.4, 200, 1800), .65, .2); put(sfx, thud(), .98, .6); put(sfx, whoosh(.3), 2.35, .12); put(sfx, buzz(), 2.72, .08)
# B: logo, tiga kad
put(sfx, pop(1), 4.2, .15); put(sfx, whoosh(.45), 5.3, .14)
for i in range(3): put(sfx, pop(.85 + i * .15), 5.95 + i * .22, .18)
# C: kotak, nombor, aliran, kanta
put(sfx, thud(), 7.85, .3); put(sfx, tick(), 9.3, .5); put(sfx, pop(1.1), 9.32, .16); put(sfx, whoosh(.4), 10.65, .15)
put(sfx, water(1.1), 11.35, .09); put(sfx, pop(.9), 11.8, .13); put(sfx, whoosh(.4), 12.5, .15); put(sfx, pop(1.2), 12.8, .13)
for i, m in enumerate((77, 81, 84)): put(sfx, bell(m, .9), 13.3 + i * .07, .06)
# D: tolok, tiga lencana, padan
put(sfx, whoosh(.5, 500, 5000), 14.95, .16)
for i in range(6): put(sfx, tick(), 15.0 + i * .07, .3)
for i, t in enumerate((16.0, 16.68, 17.5)): put(sfx, pop(.9 + i * .15), t, .18)
for i, m in enumerate((77, 81, 84, 89)): put(sfx, bell(m, 1), 17.7 + i * .06, .06)
# E: port, tiga peranti, jongkat-jongkit
for i in range(3): put(sfx, tick(), 19.3 + i * .1, .45)
put(sfx, whoosh(.3, 800, 4000), 19.95, .1)
for i in range(3): put(sfx, pop(1 + i * .12), 20.96 + i * .28, .16)
put(sfx, whoosh(.4), 22.0, .14); put(sfx, thud(), 22.45, .45); put(sfx, pop(.8), 22.5, .15); put(sfx, pop(1.2), 22.65, .15)
# F: kembung, panas, berhenti
put(sfx, beep(.14, 520), 23.6, .07); put(sfx, whoosh(.6, 150, 1200), 24.65, .22)
for i in range(4): put(sfx, beep(.09, 880), 25.95 + i * .2, .06)
put(sfx, thud(), 26.8, .6); put(sfx, buzz(), 26.82, .08)
# G: follow, link bio
put(sfx, pop(.8), 28.5, .16); put(sfx, tick(), 29.45, .6); put(sfx, pop(1), 30.4, .18); put(sfx, tick(), 32.1, .6)
for i, m in enumerate([84, 89, 93, 96]): put(sfx, bell(m), 29.52 + i * .07, .06); put(sfx, bell(m), 32.18 + i * .07, .06)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
