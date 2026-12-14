"""Synthesise placeholder sound effects (no downloads needed).

Run:  python3 tools/build_sfx.py
Writes WAV files into assets/sfx/. Swap any of them for a real SFX file with
the same name if you want a more polished sound.
"""
import os
import wave

import numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx")
rng = np.random.default_rng(7)


def t_axis(sec):
    return np.arange(int(SR * sec)) / SR


def env_exp(sec, tau):
    return np.exp(-t_axis(sec) / tau)


def sweep(f0, f1, sec, curve="exp"):
    t = t_axis(sec)
    if curve == "exp":
        f = f0 * (f1 / f0) ** (t / sec)
    else:
        f = f0 + (f1 - f0) * t / sec
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def onepole_lp(x, cutoff):
    """Time-varying one-pole low-pass. cutoff: scalar or array (Hz)."""
    cutoff = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


def fade(x, ms_in=2, ms_out=10):
    n_in, n_out = int(SR * ms_in / 1000), int(SR * ms_out / 1000)
    x = x.copy()
    if n_in:
        x[:n_in] *= np.linspace(0, 1, n_in)
    if n_out:
        x[-n_out:] *= np.linspace(1, 0, n_out)
    return x


def write(name, x, peak=0.9):
    x = fade(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    data = (x * 32767).astype(np.int16)
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


def pad(x, sec):
    out = np.zeros(int(SR * sec))
    out[: len(x)] += x[: len(out)]
    return out


def bell(freqs, sec, tau):
    t = t_axis(sec)
    return sum(np.sin(2 * np.pi * f * t) / (i + 1) for i, f in enumerate(freqs)) * np.exp(-t / tau)


def main():
    os.makedirs(OUT, exist_ok=True)

    # boom: sub drop with a click on top
    boom = sweep(130, 38, 0.9) * env_exp(0.9, 0.28)
    click = rng.standard_normal(int(SR * 0.9)) * env_exp(0.9, 0.006)
    write("boom", boom + 0.35 * onepole_lp(click, 3000))

    # whoosh: noise through a rising-then-falling low-pass, bell envelope
    sec = 0.5
    t = t_axis(sec)
    shape = np.sin(np.pi * t / sec) ** 2
    n = rng.standard_normal(len(t))
    write("whoosh", onepole_lp(n, 300 + 5200 * shape) * shape, 0.8)

    # riser: noise + sine sweeping up, crescendo
    sec = 0.7
    t = t_axis(sec)
    up = (t / sec) ** 2
    write("riser", (onepole_lp(rng.standard_normal(len(t)), 400 + 7000 * up) * 0.8
                    + 0.3 * sweep(300, 1800, sec)) * up, 0.75)

    # pop: short upward blip
    write("pop", sweep(500, 1400, 0.08) * env_exp(0.08, 0.025), 0.8)

    # blip (credit counting down)
    write("blip", np.sign(np.sin(2 * np.pi * 880 * t_axis(0.09))) * env_exp(0.09, 0.03) * 0.5, 0.55)

    # buzz (credits empty / error)
    t = t_axis(0.35)
    write("buzz", onepole_lp(np.sign(np.sin(2 * np.pi * 110 * t)), 1800) * np.minimum(1, (0.35 - t) * 20), 0.6)

    # rewind: fast tape scramble going up
    sec = 0.3
    t = t_axis(sec)
    trem = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))
    write("rewind", (sweep(200, 2600, sec) * 0.6 + onepole_lp(rng.standard_normal(len(t)), 2500) * 0.6) * trem, 0.6)

    # stamp: punchy boom + noise slap
    slap = onepole_lp(rng.standard_normal(int(SR * 0.6)), 2200) * env_exp(0.6, 0.04)
    write("stamp", sweep(160, 45, 0.6) * env_exp(0.6, 0.15) + 0.8 * slap)

    # ding: bell
    write("ding", bell([1318.5, 2637, 3951], 1.2, 0.35), 0.6)

    # ka-ching: cash register
    rattle = onepole_lp(rng.standard_normal(int(SR * 0.12)), 4000) * env_exp(0.12, 0.03)
    k = pad(rattle, 1.1)
    k[int(SR * 0.07):] += bell([2093, 2637, 3136], 1.1 - 0.07, 0.3)[: len(k) - int(SR * 0.07)]
    write("kaching", k, 0.65)

    # sparkle: random high twinkles
    s = np.zeros(int(SR * 0.7))
    for i in range(9):
        st = int(SR * 0.06 * i + rng.uniform(0, 0.02) * SR)
        f = rng.uniform(2200, 5200)
        b = bell([f], 0.25, 0.06)
        s[st:st + len(b)] += b[: len(s) - st] * (1 - i / 12)
    write("sparkle", s, 0.5)

    # bonk: cartoon head hit
    wood = onepole_lp(rng.standard_normal(int(SR * 0.3)), 1500) * env_exp(0.3, 0.01)
    write("bonk", sweep(420, 90, 0.3) * env_exp(0.3, 0.09) + 0.6 * wood, 0.85)

    # chime: happy arpeggio
    c = np.zeros(int(SR * 1.0))
    for i, f in enumerate([523.3, 659.3, 784.0, 1046.5]):
        st = int(SR * 0.08 * i)
        b = bell([f, f * 2], 1.0 - 0.08 * i, 0.25)
        c[st:st + len(b)] += b
    write("chime", c, 0.55)

    # click: UI tap
    write("click", onepole_lp(rng.standard_normal(int(SR * 0.04)), 6000) * env_exp(0.04, 0.004)
          + 0.4 * np.sin(2 * np.pi * 2100 * t_axis(0.04)) * env_exp(0.04, 0.006), 0.7)

    # printer: receipt ticks
    p = np.zeros(int(SR * 0.6))
    tick = onepole_lp(rng.standard_normal(int(SR * 0.02)), 5000) * env_exp(0.02, 0.003)
    for i in range(10):
        st = int(SR * 0.05 * i)
        p[st:st + len(tick)] += tick
    write("printer", p, 0.5)

    # trumpet: silly elephant toot (saw with vibrato, low-passed)
    sec = 0.6
    t = t_axis(sec)
    f = np.interp(t, [0, 0.15, 0.45, 0.6], [180, 330, 360, 300]) * (1 + 0.03 * np.sin(2 * np.pi * 7 * t))
    ph = np.cumsum(f) / SR
    saw = 2 * (ph - np.floor(ph + 0.5))
    write("trumpet", onepole_lp(saw, 1400) * np.minimum(1, t * 25) * np.minimum(1, (sec - t) * 8), 0.55)

    print("SFX written to", os.path.abspath(OUT))


if __name__ == "__main__":
    main()
