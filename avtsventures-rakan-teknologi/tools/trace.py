"""Jejak logo asal -> laluan vektor (sekali sahaja). python3 tools/trace.py > assets/logo-paths.js"""
import cv2, numpy as np, potrace
im = cv2.imread("assets/logo.png")[:, :, :3]; S = 4
im = cv2.resize(im, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC); im = cv2.GaussianBlur(im, (0, 0), 5).astype(int)
b, g, r = im[..., 0], im[..., 1], im[..., 2]
yel = (r - b) > 125; dark = (r + g + b < 170 * 3) & ((r - b) < 60)
CX = CY = 627
def path(m):
    out = []
    for c in potrace.Bitmap(~m).trace(turdsize=400, alphamax=1.15, opttolerance=1.6):
        f = lambda p: f"{p.x / S - CX:.1f} {p.y / S - CY:.1f}"
        out.append("M" + f(c.start_point) + "".join(f"L{f(s.c)}L{f(s.end_point)}" if s.is_corner else f"C{f(s.c1)} {f(s.c2)} {f(s.end_point)}" for s in c.segments) + "Z")
    return "".join(out)
n, lab, st, _ = cv2.connectedComponentsWithStats(yel.astype("uint8")); comps = []
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a > 3000: comps.append((x / S, y / S, w / S, h / S, i))
import sys
for c in sorted(comps): print(c, file=sys.stderr)
name = {}
for x, y, w, h, i in comps:
    k = "RING" if w > 1000 else "ARC1" if y < 300 else "ARC2" if y > 700 else {0: "A", 1: "V", 2: "T", 3: "S"}[int(np.searchsorted([380, 660, 900], x))]
    name[k] = path(lab == i)
print("const LG_ = {" + ",".join(f"{k}:'{v}'" for k, v in name.items()) + f",NAMA:'{path(dark)}'" + "};")
