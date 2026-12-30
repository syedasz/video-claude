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
def plip(f=900): t = tt(.16); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.4 * (t / .16) ** 2)) / SR) * np.exp(-t * 26) * np.minimum(1, t / .002)
def hujan(d, g=1): x = noise(d, 1500, 11000); return x * np.minimum(1, np.linspace(0, 8, len(x))) * np.minimum(1, np.linspace(8, 0, len(x)))
# A: hujan, meter 11, kanta
put(sfx, boom(), 0, .45); put(sfx, hujan(SCN[1] + .1), 0, .07); put(sfx, rise(.9, 180, 520), .15, .05); put(sfx, boom(), w(3), .7); put(sfx, ding(86), w(3), .1)
for i in range(14): put(sfx, plip(700 + 700 * rng.random()), .2 + i * .27, .07)
put(sfx, whoosh(.35, 600, 4000), w(7) - .15, .2); put(sfx, plip(1100), w(9), .3)
# B: tapak kaki pelari, basikal
for i in range(12):
    if SCN[1] + .3 + i * np.pi / 10 < w(14): put(sfx, noise(.07, 200, 1500) * np.linspace(1, 0, int(.07 * SR)) ** 2, SCN[1] + .3 + i * np.pi / 10, .28)
put(sfx, boom(), w(12), .4); put(sfx, whoosh(.5), w(14) - .15, .25); put(sfx, rise(.75, 220, 880), w(16), .06); put(sfx, boom(), E(18), .85); put(sfx, ding(88), E(18), .1)
for i in range(int((SCN[2] - w(21)) / .055)): put(sfx, tick(1.4), w(21) + i * .055, .07)
put(sfx, whoosh(.7, 400, 5000), w(21), .16)
# C: udara menolak, meter berhenti
put(sfx, mar(74), w(24), .22); put(sfx, mar(77), w(26), .22); put(sfx, wind(SCN[3] - w(28)), w(28), .13); put(sfx, rise(E(33) - w(28), 160, 430), w(28), .05); put(sfx, boom(), w(34), .8); put(sfx, ding(86), w(34), .1)
# D: angin hilang, jatuh, hentaman
put(sfx, wind(E(36) - SCN[3]), SCN[3], .1); d = E(44) - .05 - w(37); put(sfx, rise(d, 200, 1500), w(37), .07)
for i in range(24): put(sfx, tick(.8 + i * .03), w(37) + d * i / 24, .1)
put(sfx, boom(), w(37) + d, 1.2); put(sfx, noise(.5, 300, 6000) * np.exp(-tt(.5) * 8), w(37) + d, .3)
# E: dipangkah, jadi leper, roti
put(sfx, plip(600), SCN[4] + .25, .3); put(sfx, whoosh(.2, 800, 5000), w(49) - .02, .25); put(sfx, buzz(), w(49) + .05, .08)
put(sfx, slide(), w(53), .05); put(sfx, boom(), w(55), .7); put(sfx, whoosh(.35), w(56) - .1, .18); put(sfx, mar(81, .4), w(57), .35); put(sfx, ding(88), w(58), .1)
# F: mentol menyala, butang
put(sfx, whoosh(.8, 700, 5000), SCN[5] + .1, .12)
for i, m in enumerate((74, 78, 81, 86)): put(sfx, ding(m), SCN[5] + .3 + i * .08, .08)
put(sfx, mar(74), w(64), .2); put(sfx, tick(), w(65) + .15, .25); put(sfx, ding(90), w(65) + .17, .08)
k = int(.3 * SR); c = np.cumsum(np.concatenate([np.zeros(k), np.abs(vo)])); env = (c[k:] - c[:-k])[:N] / k
mix = vo + mus * (1 - .35 * np.clip(env / .04, 0, 1)) + sfx * .55
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100", "-ac", "2", "out/audio.wav"], input=mix.astype("<f4").tobytes(), check=True)
