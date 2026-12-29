"""Jejak logo PulseOps -> laluan vektor + gradien linear bagi setiap bahagian. python3 tools/trace.py > assets/logo-paths.js"""
import cv2, numpy as np, potrace, sys
im0 = cv2.imread("assets/logo.png")[:, :, :3]; S = 4; CX = CY = 627
im = cv2.GaussianBlur(cv2.resize(im0, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC), (0, 0), 3).astype(int)
m = im.min(axis=2) < 0; m = (im[..., 2] < 150)
n, lab, st, ce = cv2.connectedComponentsWithStats(m.astype("uint8"))
def path(mk):
    out = []
    for c in potrace.Bitmap(~mk).trace(turdsize=60, alphamax=1.1, opttolerance=.8):
        f = lambda p: f"{p.x / S - CX:.1f} {p.y / S - CY:.1f}"
        out.append("M" + f(c.start_point) + "".join(f"L{f(s.c)}L{f(s.end_point)}" if s.is_corner else f"C{f(s.c1)} {f(s.c2)} {f(s.end_point)}" for s in c.segments) + "Z")
    return "".join(out)
def grad(mk):
    # gradien linear: cari sudut yang paling sepadan dengan warna asal
    e = cv2.erode(mk.astype("uint8"), np.ones((9, 9)))[::S, ::S] > 0
    ys, xs = np.nonzero(e if e.sum() > 50 else mk[::S, ::S]); col = im0[ys, xs][:, ::-1].astype(float); x, y = xs - CX, ys - CY; best = None
    for a in range(0, 180, 5):
        u = x * np.cos(np.radians(a)) + y * np.sin(np.radians(a)); lo, hi = u.min(), u.max() + 1e-6; b = ((u - lo) / (hi - lo) * 8).astype(int).clip(0, 7)
        mean = np.array([col[b == i].mean(0) if (b == i).any() else [np.nan] * 3 for i in range(8)]); err = ((col - mean[b]) ** 2).sum()
        if best is None or err < best[0]: best = (err, a, lo, hi, mean)
    _, a, lo, hi, mean = best; cx, cy = x.mean(), y.mean(); c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); k = cx * c + cy * s
    st = [["#%02x%02x%02x" % tuple(int(v) for v in q), round((i + .5) / 8, 3)] for i, q in enumerate(mean) if not np.isnan(q[0])]
    return [round(float(v), 1) for v in (cx + (lo - k) * c, cy + (lo - k) * s, cx + (hi - k) * c, cy + (hi - k) * s)] + [st]
parts, tag = [], np.zeros_like(m)
for i in range(1, n):
    x, y, w, h, a = [v / S for v in st[i]]
    if st[i][4] < 300: continue
    if y > 970: tag |= lab == i
    else: parts.append((x, y, w, h, i))
import json
out = []
for x, y, w, h, i in sorted(parts, key=lambda p: (p[1] > 800, p[0])):
    print(round(x), round(y), round(w), round(h), file=sys.stderr); out.append({"b": [round(v - o, 1) for v, o in ((x, CX), (y, CY), (w, 0), (h, 0))], "g": grad(lab == i), "d": path(lab == i)})
out.append({"tag": 1, "d": path(tag)})
print("const LG_ = " + json.dumps(out) + ";")
