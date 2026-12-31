"""Potong foto produk daripada gambar pengguna -> assets/m86.png (peranti) dan assets/m86-kotak.png    python3 tools/cut.py <gambar.jpg>"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import ConvexHull
im = Image.open(sys.argv[1]).convert("RGB"); Z = 4
def pill(x0, y0, x1, y1):
    r = (x1 - x0) / 2; a = np.linspace(0, np.pi, 90); cx = (x0 + x1) / 2
    return np.r_[np.c_[cx + r * np.cos(a), y0 + r - r * np.sin(a)], np.c_[cx + r * np.cos(a), y1 - r + r * np.sin(a)]]
def save(poly, box, name, up):
    x0, y0, x1, y1 = box; m = Image.new("L", ((x1 - x0) * Z, (y1 - y0) * Z)); ImageDraw.Draw(m).polygon([((x - x0) * Z, (y - y0) * Z) for x, y in poly], fill=255)
    s = ((x1 - x0) * up, (y1 - y0) * up); c = im.crop(box).resize(s, Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2)); c.putalpha(m.resize(s, Image.LANCZOS)); return c
p = np.r_[pill(145, 447, 317, 1137), pill(184, 444, 355, 1131)]; h = p[ConvexHull(p).vertices]
save(h, (140, 440, 360, 1142), "m86", 2).save("assets/m86.png")
save([(501, 436), (828, 436), (828, 1138), (501, 1138)], (499, 434, 830, 1140), "k", 2).rotate(90, expand=True).save("assets/m86-kotak.png")
