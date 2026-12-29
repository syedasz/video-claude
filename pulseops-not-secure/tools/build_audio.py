"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 37.5; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 4.5, .1), (5.6, 9.3, 4.9), (10.4, 14.75, 9.0), (15.58, 24.5, 13.78), (25.08, 30.42, 23.06), (30.6, 33.6, 28.7), (33.76, 37.87, 32.06)]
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
# Muzik: 112 bpm, arpeggio digital, bes dan degup jantung (dua kick); lebih kosong semasa hook
beat = 60 / 112; ch = [(57, 60, 64, 69), (53, 57, 60, 65), (48, 55, 64, 67), (55, 59, 62, 67)]; mel = [76, None, 72, 74, None, 72, 69, None, 76, 79, None, 76, 74, None, 71, 74]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; on = t0 > 4.2
    for k in range(4):
        put(mus, pluck(c[0] - 24, .6), t0 + k * beat, .6 if on else .35)
        if k % 2 == 0: put(mus, kick(), t0 + k * beat, .5); put(mus, kick(), t0 + (k + .35) * beat, .3)
        if on:
            for h, i in enumerate((0, 2)): put(mus, pluck(c[(k + i) % 4] + 12, .5), t0 + (k + h / 2) * beat, .2)
            put(mus, noise(.05, 5000, 12000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + .5) * beat, .12)
            if k % 2: put(mus, noise(.12, 1200, 5000) * np.exp(-np.arange(int(.12 * SR)) / SR * 40), t0 + k * beat, .18)
            m = mel[(b * 4 + k) % 16]
            if m: put(mus, pluck(m), t0 + k * beat, .2)
mus *= .026 / np.sqrt((mus ** 2).mean()); T = np.arange(N) / SR; mus *= np.clip(T / .3, 0, 1) * np.clip((DUR - T) / 1.6, 0, 1)
def whoosh(d=.6, lo=400, hi=3000): x = noise(d, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pop(p=1.0): t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (420 * p * t + 1500 * p * t ** 2)) * np.exp(-t * 34) * np.minimum(1, t / .002)
def bell(m, d=1.6): t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * hz(m) * t; return (np.sin(w) * np.exp(-t * 3.5) + .3 * np.sin(2 * w) * np.exp(-t * 7)) * np.minimum(1, t / .004)
def thud(): t = np.arange(int(.35 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 5 * (1 - np.exp(-t * 25)))) * np.exp(-t * 13)
def tick(): return noise(.02, 2500, 7000) * np.linspace(1, 0, int(.02 * SR))
def water(d): x = noise(d, 500, 4000); return x * (.6 + .4 * np.sin(2 * np.pi * 7 * np.arange(len(x)) / SR)) * np.minimum(1, np.linspace(0, 8, len(x))) * np.minimum(1, np.linspace(5, 0, len(x)))
def buzz(): t = np.arange(int(.3 * SR)) / SR; return np.sign(np.sin(2 * np.pi * 155 * t)) * np.exp(-t * 9) * np.minimum(1, t / .004)
def beep(d=.12, f=990): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .005) * np.minimum(1, (d - t) / .02)
for t in [4.5, 8.6, 13.35, 22.65, 28.35, 31.65]: put(sfx, beep(.1), t + .1, .12); put(sfx, whoosh(.5, 200, 2500), t + .12, .26); put(sfx, thud(), t + .3, .3)   # garis nadi membelah skrin
# A: pelanggan datang, amaran merah, pelanggan lari
for i in range(3): put(sfx, pop(.8 + i * .12), .15 + i * .14, .14)
put(sfx, buzz(), 1.76, .11); put(sfx, thud(), 1.78, .7); put(sfx, beep(.1, 700), 1.98, .08); put(sfx, beep(.1, 700), 2.14, .08)
put(sfx, whoosh(.7, 300, 3000), 3.5, .22)
# B: tempoh berkurang, cop TAMAT
for i in range(16): put(sfx, tick(), 5.55 + i * .125, .1)
put(sfx, whoosh(.25), 7.6, .14); put(sfx, thud(), 7.84, .95); put(sfx, tick(), 7.86, .4)
# C: data bergerak dalam terowong berkunci
for i in range(8): put(sfx, pop(1 + (i % 2) * .15), 9.35 + i * .42, .08)
put(sfx, whoosh(.5), 10.05, .12); put(sfx, tick(), 10.3, .35); put(sfx, bell(84, 1), 10.34, .08)
# D: tiga bar, anak panah turun
put(sfx, whoosh(1, 300, 1800), 13.95, .1); put(sfx, whoosh(.7, 300, 2500), 15.5, .15)
for t, m in [(17.86, 79), (20.95, 74)]: put(sfx, whoosh(.5, 400, 2500), t, .1); put(sfx, pop(.9), t + .1, .2); put(sfx, bell(m, 1), t + .5, .07)
# E: logo, tiga peringatan, tarikh tamat
put(sfx, whoosh(.7, 900, 5000), 22.95, .1); put(sfx, bell(76, 1), 23.15, .08); put(sfx, bell(83, 1), 23.48, .08)
for t in [25.18, 25.92, 26.89]:
    for i in range(2): put(sfx, bell(91, .5), t + i * .13, .08)
    put(sfx, pop(1), t, .16)
put(sfx, buzz(), 27.88, .06)
# F: sijil dipusing, tanda semak, pelanggan kembali
put(sfx, whoosh(.6), 29.4, .16); put(sfx, pop(1), 29.9, .2); put(sfx, bell(88, 1), 30.02, .08)
for i in range(3): put(sfx, pop(.8 + i * .12), 30.3 + i * .1, .15)
# G: peringatan sampai, alamat ditaip
put(sfx, pop(.9), 33.07, .16); put(sfx, bell(91, .5), 33.4, .08); put(sfx, bell(91, .5), 33.53, .08); put(sfx, pop(.8), 34.1, .16)
for i in range(13): put(sfx, tick(), 34.72 + i * .085, .1)
for i, m in enumerate([81, 84, 88]): put(sfx, bell(m), 35.88 + i * .09, .07)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
