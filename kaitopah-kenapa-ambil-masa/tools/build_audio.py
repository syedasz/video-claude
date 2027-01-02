"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.6; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', 0, 2.25, .1), ('vo_raw', 3.65, 5.7, 2.65), ('vo_raw', 6.57, 9.7, 5.05), ('vo_raw', 10.53, 14.55, 8.55), ('vo_raw', 15.42, 20.8, 13.05), ('vo_raw', 21.6, 24.7, 18.9), ('vo_raw', 25.35, 31.8, 22.5), ('vo_raw', 32.57, 36.74, 29.45)]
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
# Muzik: 92 bpm, C major, petikan kotak muzik dan pad; rentak ringan, berhenti pada babak pagi ke malam dan kasih sayang
beat = 60 / 92; ch = [(48, 55, 60, 64, 67), (45, 52, 57, 60, 64), (41, 53, 57, 60, 65), (43, 55, 59, 62, 67)]; mel = [76, 79, None, 84, 83, None, 79, None, 81, None, 77, 81, 79, None, 74, None]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 2.4 < tk < 12.6 or 18.6 < tk < 22 or tk > 29.2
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
for t in (2.45, 4.85, 12.7, 18.6, 29.15): put(sfx, whoosh(.6, 300, 4500), t, .24)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def detik(h=1): t = np.arange(int(.05 * SR)) / SR; return (np.sin(2 * np.pi * (1900 if h else 1400) * t) + .5 * noise(.05, 1500, 6000)) * np.exp(-t * 130)
# A: jam berdetik
for i, q in enumerate(np.arange(.05, 2.4, .175)): put(sfx, detik(i % 2), q, .22)
put(sfx, pop(.9), 1.6, .16)
# B: bilik Opah, huruf jenama
for i in range(8): put(sfx, pop(.9 + i * .07), 3.66 + i * .05, .09)
seri((76, 79, 84, 88), 4.05)
# C: kaitan pertama, kedua, kemudian makin laju
put(sfx, pop(.7), 5.72, .28); put(sfx, bell(84), 5.8, .05)
for q in (7.0, 7.25, 7.48): put(sfx, pop(.9), q, .18)
for i in range(44): put(sfx, tick(), 7.5 + 1.15 * (i / 44) ** .8, .2)
# D: silap, alamak, buka balik, kait semula
put(sfx, buzz(), 8.6, .07); put(sfx, buzz(), 9.82, .06); put(sfx, thud(), 9.85, .25); put(sfx, pop(.6), 9.75, .18)
for i in range(18): put(sfx, pop(1.6 - i * .05), 11.03 + i * .038, .06)
put(sfx, whoosh(.7, 400, 2500), 11.0, .12)
for i in range(34): put(sfx, tick(), 11.82 + i * .024, .2)
seri((79, 84, 88, 91), 12.45, .06, .05)
# E: detik jam perlahan, pagi ke malam, cengkerik
for i, q in enumerate(np.arange(13.1, 18.5, .32)): put(sfx, detik(i % 2), q, .09)
for m, q in ((88, 13.2), (91, 13.4), (88, 13.62)): put(sfx, bell(m, .5), q, .025)
put(sfx, whoosh(1.0, 200, 1500), 13.6, .1); put(sfx, whoosh(1.2, 150, 1200), 15.1, .1)
n = int(2.6 * SR); u = np.arange(n) / SR; put(sfx, np.sin(2 * np.pi * 4300 * u) * (np.sin(2 * np.pi * 26 * u) > 0) * (np.sin(2 * np.pi * 1.7 * u) > .1) * np.minimum(1, u / .5) * np.minimum(1, (2.6 - u) / .4), 15.9, .012)
for q in np.arange(16.9, 18.4, .14): put(sfx, tick(), q, .13)
# F: tiga beruang, kanta, label
for i in range(3): put(sfx, thud(), 19.15 + i * .22, .16)
put(sfx, whoosh(1.2, 500, 2500), 20.35, .08)
for i in range(3): put(sfx, pop(.8 + i * .15), 20.5 + i * .42, .2)
seri((84, 88, 91, 96), 21.5)
# G: benang jadi hati, tiga lencana
put(sfx, whoosh(.65, 400, 3000), 22.2, .15); put(sfx, thud(), 25.8, .32); put(sfx, whoosh(.5), 25.55, .12)
for q, m in ((25.95, 79), (26.9, 84), (28.07, 88)): put(sfx, pop(.8), q, .2); put(sfx, bell(m), q + .05, .055)
seri((76, 79, 84, 88), 28.4, .09, .045, 2.2)
# H: kotak hadiah, label, butang
for i in range(6): put(sfx, tick(), 29.75 + i * .11, .35)
put(sfx, pop(.6), 30.45, .28); put(sfx, whoosh(.5, 500, 4000), 30.4, .14); seri((79, 84, 88, 91, 96), 30.5, .06, .055)
for i in range(4): put(sfx, pop(.9 + i * .1), 30.8 + i * .15, .13)
put(sfx, pop(.8), 31.4, .2); put(sfx, tick(), 32.68, .7); seri((79, 84, 88, 91, 96), 32.95, .08, .05, 1.5)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
