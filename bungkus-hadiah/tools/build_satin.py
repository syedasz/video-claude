"""Latar kain satin (prosedural, tiada gambar luar) -> assets/img/satin.jpg"""
import numpy as np
from PIL import Image
W, H = 540, 960
y, x = np.mgrid[0:H, 0:W].astype(np.float32) / 540
rng = np.random.default_rng(11)
def n(f, a):
    p = rng.random(8) * 6.28
    return a * sum(np.sin(f * (x * np.cos(q) + y * np.sin(q)) + p[i]) for i, q in enumerate([.3, 1.3, 2.2, 2.9])) / 2
u, v = x + n(2.6, .16), y + n(3.1, .15)
h = np.sin((u * .75 + v * 1.0) * 8 + n(4, .8)) * .5 + np.sin((u * .4 + v * 1.5) * 13 + n(5, .9)) * .22 + n(7, .07)
gy, gx = np.gradient(h, 1 / 540)
L = np.array([-.45, -.6, .75]); L = L / np.linalg.norm(L)
k = .13; nz = 1 / np.sqrt(1 + (k * gx) ** 2 + (k * gy) ** 2)
d = np.clip((-k * gx * L[0] - k * gy * L[1] + L[2]) * nz, 0, 1)
s = np.clip(d, 0, 1) ** 9
lo, mid, hi = (np.array(c, np.float32) for c in [(176, 138, 118), (231, 205, 187), (255, 246, 236)])
t = np.clip(d * 1.05, 0, 1)[..., None]
c = lo + (mid - lo) * np.clip(t * 1.25, 0, 1) + (hi - mid) * (s[..., None] * .75)
Image.fromarray(np.clip(c, 0, 255).astype("uint8")).resize((1080, 1920), Image.BICUBIC).save("assets/img/satin.jpg", quality=90)
