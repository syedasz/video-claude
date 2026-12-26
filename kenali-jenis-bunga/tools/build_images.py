"""Potong bunga daripada slide poster TFlorist (slides/s*.png) ke public/img/*.png (latar lutsinar).
    python3 tools/build_images.py"""
import cv2, numpy as np
S = {i: cv2.imread(f"slides/s{i}.png") for i in range(7)}
# nama: (slide, x0, y0, x1, y1, pejal?)   pejal = isi bahagian dalam supaya kelopak cerah tidak telus
CUT = {
 "mawar": (1, 50, 798, 242, 1003, 1), "tulip": (1, 262, 806, 448, 1003, 1), "carnation": (1, 478, 804, 672, 1003, 1), "gerbera": (1, 692, 800, 892, 1003, 1),
 "sunflower": (1, 260, 1112, 450, 1326, 1), "hydrangea": (1, 478, 1112, 674, 1326, 1), "orkid": (5, 572, 582, 716, 728, 1),
 "babys": (2, 32, 556, 243, 781, 0), "caspia": (2, 264, 545, 442, 781, 0), "statice": (2, 468, 560, 660, 781, 1), "wax": (2, 700, 556, 892, 781, 0),
 "misty": (2, 98, 984, 318, 1205, 0), "rice": (2, 362, 984, 562, 1205, 0), "solidago": (2, 608, 974, 832, 1205, 1),
 "eucalyptus": (3, 78, 540, 326, 765, 1), "ruscus": (3, 376, 540, 592, 765, 1), "fern": (3, 622, 536, 886, 765, 1),
 "monstera": (3, 72, 944, 298, 1145, 1), "song": (3, 356, 930, 570, 1145, 1), "pittosporum": (3, 652, 934, 860, 1145, 1),
 "peony": (5, 213, 950, 360, 1078, 1), "ranunculus": (5, 390, 950, 534, 1080, 1), "sweetpea": (5, 748, 938, 902, 1080, 1),
}
Z = 2


def up(im, z=Z):
    b = cv2.resize(im, None, fx=z, fy=z, interpolation=cv2.INTER_LANCZOS4)
    return cv2.addWeighted(b, 1.35, cv2.GaussianBlur(b, (0, 0), 1.8), -.35, 0)


K3 = np.ones((3, 3), np.uint8)
for n, (s, x0, y0, x1, y1, solid) in CUT.items():
    im = S[s][y0:y1, x0:x1]
    lab = cv2.cvtColor(im.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    # latar = nada cerah lazim pada tepi (krim, dan jubin kelabu untuk slide 3)
    edge = np.concatenate([lab[:6].reshape(-1, 3), lab[:, :5].reshape(-1, 3), lab[:, -5:].reshape(-1, 3)])
    bgs = [np.median(edge[edge[:, 0] > 88], 0)]
    if s == 3:
        full = cv2.cvtColor(S[3].astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
        bgs = [full[p:p + 4, q:q + 4].reshape(-1, 3).mean(0) for p, q in ((600, 340), (575, 80), (740, 80), (740, 590), (1000, 340))]
    d = np.min([np.sqrt((((lab - b) * (1, 1.5, 1.5)) ** 2).sum(2)) for b in bgs], 0)
    lo, hi = (9, 24) if s == 3 else (3.5, 11) if solid else (4, 18)
    a = np.clip((d - lo) / (hi - lo), 0, 1)
    m = (a > .5).astype(np.uint8)
    if solid and s != 3:
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, K3)
        c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        fill = np.zeros_like(m)
        cv2.drawContours(fill, [q for q in c if cv2.contourArea(q) > 40], -1, 1, -1)
        a = np.maximum(a * cv2.dilate(fill, K3), cv2.erode(fill, K3))
    else:  # buang bintik kecil jauh dari bunga
        k, lb, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m, np.ones((7, 7), np.uint8)))
        for i in range(1, k):
            if st[i, 4] < 260: a[lb == i] = 0
    # buang sisa warna latar pada tepi separa telus
    bg = np.median(im[d < lo], 0) if (d < lo).any() else np.array([240, 246, 250])
    A = a[..., None]
    fg = np.where(A > .05, np.clip((im - bg * (1 - A)) / np.maximum(A, .05), 0, 255), im).astype(np.uint8)
    al = np.clip(cv2.resize((a * 255).astype(np.float32), None, fx=Z, fy=Z, interpolation=cv2.INTER_CUBIC), 0, 255).astype(np.uint8)
    out = np.dstack([up(fg), al])
    ys, xs = np.where(al > 40)
    cv2.imwrite(f"public/img/{n}.png", out[ys.min():ys.max() + 1, xs.min():xs.max() + 1])

# Bunga putih: kekalkan latar tetapi samakan dengan warna kertas kad (#FFFDF8), tepi dilembutkan
for n, sl, x0, y0, x1, y1 in [("lily", 1, 42, 1112, 246, 1326), ("anemone", 5, 568, 940, 714, 1078)]:
    im = S[sl][y0:y1, x0:x1].astype(np.float32)
    bg = np.median(np.concatenate([im[:5].reshape(-1, 3), im[:, :5].reshape(-1, 3)]), 0)
    im = np.clip(im / (bg - 2) * (248, 253, 255), 0, (248, 253, 255)).astype(np.uint8)
    a = np.zeros(im.shape[:2], np.float32); a[5:, 5:-5] = 255
    b = cv2.copyMakeBorder(a, 0, 20, 0, 0, cv2.BORDER_REPLICATE)
    a = cv2.GaussianBlur(b, (0, 0), 2)[:-20]
    cv2.imwrite(f"public/img/{n}.png", np.dstack([up(im), cv2.resize(a, None, fx=Z, fy=Z).astype(np.uint8)]))

# Contoh bunga kering: gambar bulat
for n, cx, cy in [("pampas", 547, 928), ("bunny", 680, 928), ("p-babys", 813, 928), ("p-hydrangea", 593, 1113), ("cotton", 743, 1115)]:
    r = 50
    im = up(S[4][cy - r:cy + r, cx - r:cx + r], 3)
    m = np.zeros(im.shape[:2], np.uint8)
    cv2.circle(m, (150, 150), 148, 255, -1, cv2.LINE_AA)
    cv2.imwrite(f"public/img/{n}.png", np.dstack([im, m]))
r, cx, cy = 162, 390, 256
cv2.imwrite("public/img/logo.png", up(S[6][cy - r:cy + r, cx - r:cx + r], 2))
