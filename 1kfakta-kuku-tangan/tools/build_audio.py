"""VO + muzik ingin tahu (pizzicato, marimba, bes) + SFX -> out/audio.wav   python3 tools/build_audio.py   (semua kecuali VO disintesis)"""
import subprocess, json, numpy as np
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; J = json.loads((ROOT / "tools/timing.json").read_text())
SR, DUR = 44100, J["dur"]; N = int(SR * DUR); rng = np.random.default_rng(7); w = lambda i: J["words"][i][1]; SCN = J["scenes"]
def load(f, a, b, af):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,{af}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, "<f4").copy(); k = int(.012 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); return x
def put(buf, x, t, g=1.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
vo, sfx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
for a, b, t in J["clips"]: put(vo, load(ROOT / "audio/vo_raw.mp3", a, b, f"atempo={J['tempo']},highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=8:release=150:makeup=2"), t)
vo *= .85 / np.abs(vo).max()
hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
def noise(d, lo, hi):
    n = int(d * SR); F = np.fft.rfft(rng.normal(0, 1, n)); q = np.fft.rfftfreq(n, 1 / SR)
    F *= np.exp(-((np.log(q + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2); x = np.fft.irfft(F, n); return x / np.abs(x).max()
def pizz(m, d=.5): t = tt(d); p = 2 * np.pi * hz(m) * t; return sum(np.sin(p * k) / k ** 1.3 * np.exp(-t * (7 + 4 * k)) for k in range(1, 7)) * np.minimum(1, t / .003)
def mar(m, d=.9): t = tt(d); p = 2 * np.pi * hz(m) * t; return (np.sin(p) * np.exp(-t * 6) + .3 * np.sin(3.93 * p) * np.exp(-t * 22)) * np.minimum(1, t / .003)
def kick(): t = tt(.28); return np.sin(2 * np.pi * (50 * t + 4.5 * (1 - np.exp(-t * 30)))) * np.exp(-t * 14)
beat = 60 / 116; ch = [(50, 57, 62, 65), (46, 53, 58, 62), (43, 55, 58, 62), (45, 57, 61, 64)]; mel = [74, None, 77, 76, 74, None, 70, None, 74, 70, None, 67, 69, 73, 76, None]
for b in range(int(DUR / (4 * beat)) + 1):
    c, t0 = ch[b % 4], b * 4 * beat
    for k in range(4):
        put(mus, pizz(c[0] - 12, .7), t0 + k * beat, .8 if k % 2 == 0 else .4)
        if k % 2 == 0: put(mus, kick(), t0 + k * beat, .7)
        for h in (0, 1): put(mus, pizz(c[1 + (k * 2 + h) % 3] + 12), t0 + (k + h / 2) * beat, .3); put(mus, noise(.05, 5000, 12000) * np.linspace(1, 0, int(.05 * SR)) ** 2, t0 + (k + h / 2) * beat, .07 + .06 * h)
        m = mel[(b * 4 + k) % 16]
        if m: put(mus, mar(m), t0 + k * beat, .32)
mus *= .026 / np.sqrt((mus ** 2).mean()); T = np.arange(N) / SR; mus *= np.clip(T / .1, 0, 1) * np.clip((DUR - T) / .6, 0, 1)
def whoosh(d=.5, lo=300, hi=3000): x = noise(d, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def boom(): t = tt(.7); return np.sin(2 * np.pi * (42 * t + 6 * (1 - np.exp(-t * 18)))) * np.exp(-t * 6) + .25 * np.pad(noise(.15, 200, 2000) * np.linspace(1, 0, int(.15 * SR)) ** 2, (0, len(t) - int(.15 * SR)))
def tick(f=1): return noise(.025, 2000 * f, 6000 * f) * np.linspace(1, 0, int(.025 * SR))
def ding(m, d=1.2): t = tt(d); p = 2 * np.pi * hz(m) * t; return (np.sin(p) * np.exp(-t * 4) + .3 * np.sin(2.76 * p) * np.exp(-t * 9)) * np.minimum(1, t / .003)
def rise(d, a, b): t = tt(d); f = a * (b / a) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * (t / d) ** 1.5 * np.minimum(1, (d - t) / .03)
def slide(): t = tt(.7); f = 620 * (.25 ** (t / .7)); return np.sin(2 * np.pi * np.cumsum(f) / SR + 2 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, (.7 - t) / .15)
def paper(): x = noise(.4, 1200, 9000); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) * (.5 + .5 * np.abs(np.sin(np.linspace(0, 26, len(x)))))
for t in SCN[1:]: put(sfx, paper(), t - .2, .2); put(sfx, whoosh(), t - .22, .22)
E = lambda i: J["words"][i][2]
def wind(d): x = noise(d, 180, 1400); return x * (.6 + .4 * np.sin(2 * np.pi * .7 * np.arange(len(x)) / SR)) * np.minimum(1, np.linspace(0, 5, len(x))) * np.minimum(1, np.linspace(6, 0, len(x)))
def squeak(d, up): t = tt(d); f = np.linspace(520, 760, len(t)) if up else np.linspace(760, 520, len(t)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .35 + noise(d, 800, 5000)[:len(t)] * .65) * np.sin(np.pi * t / d) ** .6
def buzz(): t = tt(.25); return np.sign(np.sin(2 * np.pi * 150 * t)) * np.exp(-t * 10)
def meow(): t = tt(.5); f = 520 + 330 * np.sin(np.pi * t / .5); p = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(p) + .5 * np.sin(2 * p) + .25 * np.sin(3 * p)) * np.sin(np.pi * t / .5) ** 1.2
def stretch(d, a, b): return rise(d, a, b) * .7 + .3 * noise(d, 900, 2600)[:len(tt(d))] * np.linspace(0, 1, len(tt(d)))
# A: kuku memanjang, 4x dihentak
put(sfx, boom(), 0, .5); put(sfx, stretch(3.4, 180, 520), .25, .045); put(sfx, boom(), w(5), .8); put(sfx, ding(86), w(5), .1); put(sfx, mar(69), w(2), .22); put(sfx, mar(64), w(10), .22)
# B: kertas lama dipangkah, kajian, cap 2x
put(sfx, thud() if "thud" in globals() else kick(), SCN[1] + .2, .4); put(sfx, whoosh(.25, 800, 5000), w(14) - .08, .25); put(sfx, buzz(), w(14), .08); put(sfx, paper(), w(15) - .15, .25)
for i in range(2): put(sfx, mar(67 + i * 5), w(15) + .2 + i * .25, .2)
put(sfx, boom(), w(22), 1); put(sfx, ding(88), w(22), .1)
# C: tumbuh di sebelah pembaris
for a0, b0, n, top in ((27, 29, 35, 700), (34, 36, 16, 430)):
    d = E(b0) - w(a0); put(sfx, stretch(d, 220, top), w(a0) - .05, .07)
    for i in range(n): put(sfx, tick(1.1), w(a0) + d * i / n, .1)
    put(sfx, ding(91 if n > 20 else 79), E(b0), .1)
# D: tanda soal, degup jantung, darah
for i in range(2): put(sfx, mar(72 + i * 3), w(37) + .1 + i * .2, .25)
for i in range(int((SCN[4] - w(42)) / .63) + 1): put(sfx, kick(), w(42) + i * .63, .8); put(sfx, kick(), w(42) + i * .63 + .17, .5)
put(sfx, ding(86), w(47), .1)
# E: kuku tercabut (pop), kalendar berputar
for k0, a0, b0, n in ((51, 52, E(55), 6), (57, 58, w(61) + .1, 18)):
    put(sfx, mar(81, .4), w(k0) + .02, .35); put(sfx, whoosh(.4, 600, 4000), w(k0), .16)
    for i in range(n): put(sfx, paper()[:int(.09 * SR)] * np.linspace(1, 0, int(.09 * SR)), w(a0) - .1 + (b0 - w(a0) + .1) * (i + .5) / n, .3)
put(sfx, ding(84), E(55), .09); put(sfx, boom(), w(61), .9)
# F: mentol menyala, butang
put(sfx, whoosh(.8, 700, 5000), SCN[5] + .1, .12)
for i, m in enumerate((74, 78, 81, 86)): put(sfx, ding(m), SCN[5] + .3 + i * .08, .08)
put(sfx, mar(74), w(67), .2); put(sfx, tick(), w(68) + .15, .25); put(sfx, ding(90), w(68) + .17, .08)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .55
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
