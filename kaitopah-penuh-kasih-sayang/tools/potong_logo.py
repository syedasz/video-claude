# potong watak opah dan surih tulisan jenama daripada logo asal. Jalankan dari folder projek: python3 tools/potong_logo.py
import cv2, json, numpy as np
im = cv2.imread('assets/asal/logo.png'); H = 627; b = cv2.resize(im, (H, H), interpolation=cv2.INTER_AREA)
m = np.full((H, H), cv2.GC_BGD, np.uint8); m[30:437, 90:536] = cv2.GC_PR_FGD
lab = cv2.cvtColor(b, cv2.COLOR_BGR2LAB).astype(float); mu = lab[150:260, 480:560].reshape(-1, 3).mean(0)
d = cv2.GaussianBlur(np.sqrt((((lab - mu) * [.35, 1, 1]) ** 2).sum(2)), (0, 0), 2); m[(d < 9) & (m == 3)] = cv2.GC_PR_BGD
for x0, y0, x1, y1 in [(210, 110, 410, 270), (150, 300, 480, 370), (190, 372, 330, 430), (330, 330, 440, 432), (440, 350, 512, 420)]: m[y0:y1, x0:x1] = cv2.GC_FGD
g, f = np.zeros((1, 65)), np.zeros((1, 65)); cv2.grabCut(b, m, None, g, f, 8, cv2.GC_INIT_WITH_MASK); k = ((m == 1) | (m == 3)).astype(np.uint8)
def besar(k, a): c, l, s, _ = cv2.connectedComponentsWithStats(k); return np.isin(l, [i for i in range(1, c) if s[i, 4] > a]).astype(np.uint8)
k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((4, 4), np.uint8)); k = besar(k, 2000); k = 1 - besar(1 - k, 260)
A = cv2.GaussianBlur(cv2.resize(k.astype(np.float32), (1254, 1254), interpolation=cv2.INTER_CUBIC), (0, 0), 2.2); A = np.clip((A - .55) / .3, 0, 1)
ys, xs = np.where(A > .5); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
o = np.dstack([im, (A * 255).astype(np.uint8)])[y0:y1, x0:x1]; cv2.imwrite('out/opah.png', o); cv2.imwrite('assets/img/opah.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 93]); print('opah', o.shape)
# tulisan: laluan vektor setiap huruf, dinormalkan kepada lebar 752 berpusat 395,104
S = 3; L = cv2.cvtColor(im, cv2.COLOR_BGR2LAB)[850:1110, 190:1075, 0]; L = cv2.GaussianBlur(cv2.resize(L, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC), (0, 0), 3)
cs, h = cv2.findContours((L < 95).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); I = [i for i in range(len(cs)) if cv2.contourArea(cs[i]) > 900 and cs[i][:, 0, 1].max() > 50 * S]   # buang bayang di atas tulisan
P = np.concatenate([cs[i][:, 0] for i in I]); a, z = P.min(0), P.max(0); sc = 752 / (z[0] - a[0]); mid = (a + z) / 2
def pth(c):
    c = c[:, 0]; q = np.stack([np.convolve(np.r_[c[-9:, j], c[:, j], c[:9, j]], np.ones(19) / 19, 'valid') for j in (0, 1)], 1)[::7]; q = (q - mid) * sc + [395, 104]; return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in q) + 'Z'
G = []
for i in sorted([i for i in I if h[0][i][3] < 0], key=lambda i: cs[i][:, 0, 0].min()):
    q = cs[i][:, 0]; e = [q[:, 0].min(), q[:, 0].max()]; kids = [i] + [j for j in I if h[0][j][3] == i]
    t = next((g for g in G if min(g[0][1], e[1]) - max(g[0][0], e[0]) > .6 * min(g[0][1] - g[0][0], e[1] - e[0])), None)   # titik huruf i
    if t: t[1] += kids; t[0] = [min(t[0][0], e[0]), max(t[0][1], e[1])]
    else: G.append([e, kids])
H_ = []
for e, ks in G: q = (np.concatenate([cs[i][:, 0] for i in ks]) - mid) * sc + [395, 104]; c = (q.min(0) + q.max(0)) / 2; H_.append([''.join(pth(cs[i]) for i in ks), round(float(c[0]), 1), round(float(c[1]), 1)])
open('assets/jenama.js', 'w').write('// tulisan jenama KaitOpah, disurih daripada logo asal: [laluan, pusat x, pusat y] setiap huruf\nconst HURUF = ' + json.dumps(H_) + ';\n'); print(len(H_), [x[1:] for x in H_])
