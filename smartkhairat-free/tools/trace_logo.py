"""Jejak logo SmartKhairat daripada poster menjadi vektor -> assets/data.js (termasuk matriks QR laman web)."""
import sys, json, numpy as np, potrace, qrcode
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB").crop((60, 20, 330, 280)).resize((2160, 2080), Image.LANCZOS)
a = np.asarray(im).astype(int); S = .5   # koordinat akhir 1080x1040
Y, X = np.mgrid[:2080, :2160]
inside = (X - 1084) ** 2 + (Y - 1044) ** 2 < 900 ** 2
ink = (a.min(2) < 120) & inside
def path(m):
    d = ""
    for c in potrace.Bitmap(~m).trace(turdsize=400, alphamax=1.1, opttolerance=1.2):
        f = lambda p: f"{p.x*S:.1f},{p.y*S:.1f}"
        d += "M" + f(c.start_point)
        for s in c.segments:
            d += (f"L{f(s.c)}L{f(s.end_point)}" if s.is_corner else f"C{f(s.c1)} {f(s.c2)} {f(s.end_point)}")
        d += "Z"
    return d
band = lambda y0, y1: ink & (Y >= y0 * 2) & (Y < y1 * 2)
q = qrcode.QRCode(border=0, error_correction=qrcode.ERROR_CORRECT_M); q.add_data("https://www.smartkhairat.org"); q.make()
json_ = dict(dome=path(band(90, 648)), smart=path(band(652, 780)), khairat=path(band(785, 892)), qr=["".join("1" if v else "0" for v in r) for r in q.get_matrix()])
open("assets/data.js", "w").write("const LOGO=" + json.dumps(json_) + ";\n")
