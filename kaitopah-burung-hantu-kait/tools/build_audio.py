"""VO + muzik sintesis hangat (piano dan pad) + SFX -> out/audio.wav    python3 tools/build_audio.py   (semua kecuali VO disintesis, bebas hak cipta)"""
import subprocess, numpy as np
SR, DUR = 44100, 34.8; N = int(SR * DUR); rng = np.random.default_rng(7)
# (fail, mula, tamat, saat mula dalam video).
VO = [('vo_raw', 0, 2.95, .1), ('vo_raw', 4.4, 8.6, 3.35), ('vo_raw', 9.68, 12.65, 8.0), ('vo_raw', 13.76, 17.5, 11.45), ('vo_raw', 18.5, 22.95, 15.55), ('vo_raw', 23.74, 26.05, 20.4), ('vo_raw', 26.88, 32.85, 23.2), ('vo_raw', 33.74, 37.69, 29.7)]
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
# Muzik: 96 bpm, F major, petikan kotak muzik dan pad; rentak ringan, berhenti pada hook, kelip mata dan babak malam
beat = 60 / 96; ch = [(41, 53, 57, 60, 65), (48, 55, 60, 64, 67), (43, 55, 58, 62, 67), (46, 53, 58, 62, 65)]; mel = [81, None, 77, 84, None, 79, 76, None, 82, 79, None, 74, 77, None, 81, None]
def pad(ns, d):
    t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(n) * t) + .5 * np.sin(2 * np.pi * hz(n) * 1.004 * t) for n in ns) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat; put(mus, pad([n + 12 for n in c[1:4]], 4 * beat + .5), t0, .06); put(mus, pluck(c[0] - 12, 2.2), t0, .5)
    for k in range(4):
        tk = t0 + k * beat; on = 3.4 < tk < 20.1 or tk > 29.3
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
for t in (5.3, 7.75, 11.2, 15.3, 20.2, 29.4): put(sfx, whoosh(.6, 300, 4500), t, .24)
def seri(ms, t, d=.07, g=.05, l=1.8):
    for i, m in enumerate(ms): put(sfx, bell(m, l), t + i * d, g)
def detik(h=1): t = np.arange(int(.05 * SR)) / SR; return (np.sin(2 * np.pi * (1900 if h else 1400) * t) + .5 * noise(.05, 1500, 6000)) * np.exp(-t * 130)
def huu(f=430, d=.5):   # bunyi burung hantu
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * np.cumsum(f * (1 - .12 * t / d) * np.ones_like(t)) / SR; return (np.sin(w) + .18 * np.sin(2 * w)) * np.sin(np.pi * t / d) ** .7
# A: mata berpindah celah, gulung benang bergoyang, burung hantu muncul
for q in (.98, 1.82, 2.5): put(sfx, pop(.7), q, .2); put(sfx, pop(1.1), q + .07, .14)
for i in range(7): put(sfx, thud(), 2.95 + i * .07, .1)
put(sfx, whoosh(.5, 300, 3500), 3.3, .22); put(sfx, thud(), 3.5, .34); seri((77, 81, 84, 89), 3.6, .06, .06)
put(sfx, huu(430, .22), 4.9, .05); put(sfx, huu(400, .42), 5.0 + .14, .05)
# B: huruf jenama
for i in range(8): put(sfx, pop(.9 + i * .07), 6.76 + i * .04, .09)
seri((77, 81, 84, 89), 7.16)
# C: jahitan badan naik baris demi baris, kemudian telur
for i in range(46): put(sfx, tick(), 8.15 + 2.2 * (i / 46), .2)
for i in range(8): put(sfx, bell(65 + [0, 2, 4, 5, 7, 9, 11, 12][i], .6), 8.3 + i * .25, .03)
put(sfx, pop(.6), 10.38, .28); put(sfx, bell(84), 10.45, .05)
# D: dua mata, paruh
for a0 in (12.08, 12.64):
    for i in range(16): put(sfx, tick(), a0 + i * .045, .2)
put(sfx, pop(.6), 13.4, .26); put(sfx, pop(.75), 13.48, .2); seri((81, 84, 89), 13.45, .06, .05)
put(sfx, pop(1.2), 13.86, .26)
# E: sayap, telinga, kepak
for q in (15.78, 16.98): put(sfx, whoosh(.45, 300, 2600), q, .2); put(sfx, thud(), q + .5, .24)
put(sfx, pop(.8), 18.36, .25); put(sfx, pop(1.0), 18.44, .22); seri((84, 89, 93), 18.8, .06, .05)
for i in range(4): put(sfx, whoosh(.16, 250, 1800), 19.4 + i * .2, .16)
# F: kelip mata
for q in (21.48, 21.96): put(sfx, pop(1.5), q, .2); put(sfx, bell(93, .7), q + .05, .05)
seri((77, 81, 84, 89, 93), 22.15, .06, .05)
# G: malam, cengkerik dan burung hantu
put(sfx, whoosh(.7, 200, 1500), 22.95, .14)
n = int(5.8 * SR); u = np.arange(n) / SR; put(sfx, np.sin(2 * np.pi * 4300 * u) * (np.sin(2 * np.pi * 26 * u) > 0) * (np.sin(2 * np.pi * 1.3 * u) > .2) * np.minimum(1, u / .5) * np.minimum(1, (5.8 - u) / .6), 23.3, .009)
put(sfx, huu(400, .25), 26.0, .045); put(sfx, huu(370, .42), 26.0 + .28, .045)
seri((77, 81, 84, 89), 28.4, .09, .045, 2.2)
# H: tanda nama, cadangan nama, butang
put(sfx, pop(.7), 30.2, .26)
for i in range(3): put(sfx, pop(.9 + i * .1), 30.72 + i * .22, .15)
put(sfx, pop(.8), 30.97, .2); put(sfx, tick(), 32.55, .7); seri((81, 84, 89, 93, 96), 32.9, .08, .05, 1.5)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .6
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
