"""VO + muzik sintesis ceria + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 35.0; N = int(SR * DUR); rng = np.random.default_rng(7)
# (mula, tamat) dalam vo_raw.mp3, saat mula dalam video
VO = [(0, 3.12, .1), (4.66, 9.7, 3.75), (10.92, 15.25, 9.15), (16.0, 19.98, 13.8), (20.82, 25.95, 18.15), (26.75, 31.65, 23.6), (32.17, 36.42, 28.8)]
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
# Muzik: 122 bpm, bes elektronik, plak cerah dan tepukan; hook lebih kosong, penuh bermula babak jenama
beat = 60 / 122; ch = [(57, 60, 64, 69), (53, 57, 60, 65), (60, 64, 67, 72), (55, 59, 62, 67)]; mel = [76, 79, None, 81, 77, None, 76, 72, 79, None, 76, 79, None, 74, 79, 83]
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
for t in [3.45, 8.85, 13.5, 17.8, 23.25, 28.45]: put(sfx, whoosh(.6, 300, 4500), t, .3); put(sfx, thud(), t + .3, .28)   # gelang membesar
# A: amaran bateri, internet tersekat
for t in (.35, .75): put(sfx, beep(.12, 740), t, .09)
put(sfx, buzz(), .95, .07); put(sfx, whoosh(.35, 600, 4000), 1.7, .15); put(sfx, beep(.1, 620), 2.35, .08); put(sfx, buzz(), 2.62, .07)
# B: logo, kilat, kad
put(sfx, whoosh(.5, 600, 5000), 3.9, .14); put(sfx, pop(1), 4.75, .2); put(sfx, pop(1.4), 5.45, .2); put(sfx, bell(88), 5.95, .08); put(sfx, whoosh(.7, 500, 3500), 6.0, .1)
put(sfx, pop(.9), 7.24, .2); put(sfx, pop(1.1), 7.92, .2); put(sfx, whoosh(.8, 300, 2500), 8.05, .14)
# C: modem, laptop, menaip
put(sfx, thud(), 9.3, .4); put(sfx, pop(.8), 9.1, .18)
for i, m in enumerate((79, 84, 88)): put(sfx, bell(m, .8), 10.35 + i * .13, .07)
put(sfx, whoosh(.45), 11.35, .15); put(sfx, pop(.9), 11.65, .18)
for i in range(10): put(sfx, tick(), 12.4 + i * .09, .13)
put(sfx, pop(1.3), 12.86, .2); put(sfx, bell(91, .8), 13.0, .07)
# D: aksesori, palam, cas, berlari
put(sfx, pop(.8), 13.85, .18); put(sfx, whoosh(.35, 600, 3000), 14.5, .12)
for i in range(4): put(sfx, pop(.85 + i * .12), 15.24 + i * .1, .16)
put(sfx, whoosh(.4), 16.02, .15); put(sfx, tick(), 16.42, .5)
for i in range(6): put(sfx, bell(72 + i * 3, .35), 16.55 + i * .18, .045); put(sfx, thud(), 16.98 + i * .15, .13)
# E: tag, hati, kanta, bintang
for i in range(6): put(sfx, pop(.8 + i * .06), 18.15 + i * .07, .09)
for i in range(3): put(sfx, pop(1.1 + i * .1), 19.13 + i * .1, .15)
for i in range(5): put(sfx, pop(1.5 + rng.random() * .5), 20.3 + i * .12, .08)
for i in range(3): put(sfx, whoosh(.3, 800, 3500), 21.05 + i * .36, .1)
put(sfx, pop(.9), 22.24, .2); put(sfx, thud(), 22.72, .35)
for i, m in enumerate((79, 83, 88)): put(sfx, bell(m, .9), 22.74 + i * .06, .06)
# F: tiga tanda semak
put(sfx, thud(), 23.62, .25)
for t, m in ((25.78, 79), (26.82, 83), (27.62, 86)): put(sfx, tick(), t, .5); put(sfx, bell(m, .8), t + .03, .08)
# G: follow dan link bio
put(sfx, pop(.8), 29.1, .18); put(sfx, tick(), 30.08, .6); put(sfx, pop(1), 30.95, .18); put(sfx, tick(), 32.37, .6)
for i, m in enumerate([84, 88, 91, 96]): put(sfx, bell(m), 30.16 + i * .07, .06); put(sfx, bell(m), 32.45 + i * .07, .06)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
