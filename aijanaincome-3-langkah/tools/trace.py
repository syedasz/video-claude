"""Jejak huruf, tagline dan buku daripada assets/logo.jpg -> laluan vektor. Bahagian geometri (A, i, robot, litar, bar, anak panah) dilukis dalam logo.js.
python3 tools/trace.py > assets/logo-paths.js   (perlu opencv, potracer)"""
import cv2, numpy as np, potrace, json
im0 = cv2.imread("assets/logo.jpg"); S = 4; CX, CY = 540, 571
im = cv2.GaussianBlur(cv2.resize(im0, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC), (0, 0), 1.6)
m = im.max(2) > 118; n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype("uint8"))
def path(mk, turd=30):
    out = []
    for c in potrace.Bitmap(~mk if INV else mk).trace(turdsize=turd, alphamax=1.0, opttolerance=.5):
        f = lambda p: f"{p.x / S - CX:.1f} {p.y / S - CY:.1f}"
        out.append("M" + f(c.start_point) + "".join(f"L{f(s.c)}L{f(s.end_point)}" if s.is_corner else f"C{f(s.c1)} {f(s.c2)} {f(s.end_point)}" for s in c.segments) + "Z")
    return "".join(out)
INV = True
let, tag, book, dol, rays = [], np.zeros_like(m), np.zeros_like(m), np.zeros_like(m), np.zeros_like(m)
for i in range(1, n):
    x, y, w, h = [v / S for v in st[i][:4]]
    if st[i][4] < 400: continue
    if 635 < y < 660 and h > 100: let.append((x, i, w))
    elif 805 < y < 850 and h < 40: tag |= lab == i
    elif 870 < y < 1060 and h < 150:
        if 895 < y < 945 and 515 < x < 535 and w > 25: dol |= lab == i
        elif y < 940: rays |= lab == i
        else: book |= lab == i
let.sort(); D = {"let": [{"cx": round(x + w / 2 - CX, 1), "d": path(lab == i)} for x, i, w in let], "tag": path(tag, 8), "book": path(book, 20), "dol": path(dol, 8), "rays": path(rays, 8)}
print("const LG_ = " + json.dumps(D) + ";")
