"""Potong gambar dan bunga sudut daripada 5 slide asal (assets/slides) ke assets/img.
    python3 tools/build_images.py [EDSR_x3.pb]     model EDSR pilihan untuk besarkan 3x dengan lebih tajam"""
import sys
import cv2, numpy as np
S = {i: cv2.imread(f"assets/slides/slide{i}.jpg") for i in range(1, 6)}
sr = None
if len(sys.argv) > 1:
    try:
        sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(sys.argv[1]); sr.setModel("edsr", 3)
    except Exception as e:
        print("EDSR tak boleh guna:", e); sr = None

def up(im):
    im = cv2.fastNlMeansDenoisingColored(im, None, 1.5, 4, 5, 15)     # kurangkan blok JPEG
    if sr is not None: return sr.upsample(im)
    b = cv2.resize(im, None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4)
    return cv2.addWeighted(b, 1.45, cv2.GaussianBlur(b, (0, 0), 2.2), -.45, 0)

CROPS = {  # nama: (slide, x0, y0, x1, y1)
 "gunting": (1, 45, 654, 372, 910), "serong": (1, 45, 953, 372, 1210), "daun": (1, 45, 1252, 372, 1508),
 "pasu-rendah": (2, 62, 492, 294, 726), "pasu-tinggi": (2, 307, 492, 524, 726),
 "susun1": (2, 63, 1181, 296, 1387), "susun2": (2, 351, 1181, 591, 1387), "susun3": (2, 646, 1181, 882, 1387),
 "g3": (3, 292, 520, 481, 732), "g5": (3, 489, 480, 674, 732), "g7": (3, 682, 480, 893, 732),
 "tinggi": (3, 496, 811, 892, 1114), "seimbang": (3, 296, 1230, 574, 1430), "campur": (3, 586, 1230, 862, 1430),
 "jambangan": (4, 363, 464, 638, 778), "cahaya": (4, 363, 842, 607, 1131), "buah": (4, 616, 842, 862, 1131),
 "logo": (5, 270, 110, 672, 512)}
for n, (s, x0, y0, x1, y1) in CROPS.items():
    im = S[s][y0:y1, x0:x1].copy()
    if n in ("tinggi", "cahaya", "buah", "g5", "g7", "campur", "jambangan"):
        m = np.zeros(im.shape[:2], np.uint8)
        if n == "tinggi":     # buang garis putus-putus asal
            for y, xe in ((854, 689), (937, 640), (1014, 585)): m[y - y0 - 3:y - y0 + 4, :xe - x0] = 255
        if n == "cahaya": cv2.circle(m, (392 - x0, 871 - y0), 24, 255, -1)
        if n == "buah": cv2.circle(m, (828 - x0, 871 - y0), 24, 255, -1)
        if n == "g5": cv2.circle(m, (516 - x0, 496 - y0), 23, 255, -1)
        if n == "g7": cv2.circle(m, (708 - x0, 496 - y0), 23, 255, -1)
        if n == "jambangan": m[668 - y0:, 585 - x0:] = 255
        im = cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA)
    cv2.imwrite(f"assets/img/{n}.jpg", up(im), [cv2.IMWRITE_JPEG_QUALITY, 92])

def corner(name, s, poly, box, f=9):
    x0, y0, x1, y1 = box
    m = np.zeros(S[s].shape[:2], np.uint8); cv2.fillPoly(m, [np.array(poly)], 255)
    big = cv2.copyMakeBorder(m, 60, 60, 60, 60, cv2.BORDER_REPLICATE)
    m = cv2.GaussianBlur(cv2.erode(big, np.ones((9, 9))), (0, 0), f)[60:-60, 60:-60]
    im = np.dstack([S[s], m])[y0:y1, x0:x1]
    cv2.imwrite(f"assets/img/{name}.png", cv2.resize(im, None, fx=1.7, fy=1.7, interpolation=cv2.INTER_CUBIC))
corner("tl", 3, [(0,0),(262,0),(262,75),(225,140),(160,160),(135,310),(0,310)], (0,0,280,340))
corner("tr", 3, [(690,0),(942,0),(942,365),(800,365),(770,270),(770,135),(690,125)], (670,0,942,390))
corner("bl", 4, [(0,1455),(120,1480),(200,1590),(345,1600),(345,1672),(0,1672)], (0,1430,370,1672))
corner("br", 4, [(942,1445),(850,1465),(745,1500),(735,1595),(645,1605),(645,1672),(942,1672)], (625,1425,942,1672))
