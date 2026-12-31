"""Potong gambar daripada assets/poster.jpg (luruskan perspektif) -> assets/img/"""
import cv2, numpy as np
im = cv2.imread("assets/poster.jpg")
def warp(q, w, h, name):
    M = cv2.getPerspectiveTransform(np.float32(q), np.float32([[0, 0], [w, 0], [w, h], [0, h]]))
    x = cv2.warpPerspective(im, M, (w, h), flags=cv2.INTER_LANCZOS4)
    x = cv2.addWeighted(x, 1.35, cv2.GaussianBlur(x, (0, 0), 2.2), -.35, 0); cv2.imwrite(f"assets/img/{name}.jpg", x, [1, 92])
b = lambda *p: [((x - 960) / 2 + 60, y / 2 + 670) for x, y in p]; c = lambda *p: [(x / 2 + 410, (y - 1000) / 2 + 735) for x, y in p]
warp(b((1009, 85), (1272, 70), (1284, 226), (1022, 245)), 520, 312, "budak1")
warp(b((1026, 265), (1287, 246), (1301, 396), (1039, 418)), 520, 312, "budak2")
warp(b((1041, 438), (1301, 418), (1314, 571), (1054, 592)), 520, 312, "budak3")
warp(b((1058, 611), (1317, 591), (1330, 742), (1070, 764)), 520, 312, "budak4")
warp(c((72, 1047), (613, 1091), (558, 1609), (26, 1566)), 900, 860, "keluarga")
warp(c((640, 1134), (1021, 1190), (940, 1600), (588, 1556)), 640, 760, "senja")
# logo: fail asal navy-emas (assets/logo-asal.png) -> 892x892 lutsinar
cv2.imwrite("assets/img/logo.png", cv2.resize(cv2.imread("assets/logo-asal.png", -1), (892, 892), interpolation=cv2.INTER_AREA))
