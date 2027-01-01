# pecahkan beruang kepada bahagian (kepala, telinga, badan, tangan, kaki, hati, mata, mulut) -> assets/img/b-*.webp dan assets/bahagian.js
import cv2, json, numpy as np
from PIL import Image
a = np.array(Image.open('assets/img/beruang.webp').convert('RGBA')); H, W = a.shape[:2]; rgb = a[..., :3].copy(); al = a[..., 3].astype(float) / 255; Y, X = np.mgrid[0:H, 0:W].astype(float)
def el(cx, cy, rx, ry, r=0): r = np.deg2rad(r); x, y = X - cx, Y - cy; u, v = x * np.cos(r) + y * np.sin(r), -x * np.sin(r) + y * np.cos(r); return np.sqrt((u / rx) ** 2 + (v / ry) ** 2)
lembut = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.6)
# tekstur coklat bersambung daripada dahi
p = rgb[150:290, 260:640].astype(float); p *= p.mean((0, 1)) / cv2.GaussianBlur(p, (0, 0), 22); p = np.hstack([p, p[:, ::-1]]); p = np.vstack([p, p[::-1]]); T = np.tile(p, (H // p.shape[0] + 1, W // p.shape[1] + 1, 1))[:H, :W]
def isi(e, gelap=.42, m=1.): return np.clip(T * (m * (1.06 - gelap * np.clip(e, 0, 1) ** 3))[..., None], 0, 255)
lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(float); K = lab[..., 0] * 100 / 255
hp = np.zeros((H, W), np.uint8); cv2.fillPoly(hp, [np.array([(525, 582), (545, 550), (580, 522), (620, 507), (690, 501), (745, 523), (776, 562), (772, 625), (752, 700), (718, 772), (655, 850), (592, 912), (545, 943), (520, 946), (492, 932), (425, 880), (352, 812), (312, 758), (290, 700), (280, 625), (277, 572), (310, 528), (370, 506), (430, 509), (480, 535), (510, 562)])], 1); hati = cv2.GaussianBlur(hp.astype(np.float32), (0, 0), 7) > .5
merah = cv2.dilate(((lab[..., 1] > 151) & (lab[..., 2] < 158)).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
out = {}
def simpan(n, img, m, q=92):
    ys, xs = np.where(m > .02); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; o = np.dstack([np.clip(img, 0, 255), m * 255]).astype(np.uint8)[y0:y1, x0:x1]; Image.fromarray(o).save(f'assets/img/b-{n}.webp', quality=q, method=6); out[n] = [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]
campur = lambda dasar, nampak: dasar * (1 - lembut(nampak)[..., None]) + rgb * lembut(nampak)[..., None]
tg = {'tanganL': el(215, 650, 113, 104, 12), 'tanganR': el(829, 636, 102, 112, -8)}
# kepala tanpa mata dan mulut
e = el(492, 322, 350, 248, -5); nampak = (e < 1.01) & (al > .9) & ~cv2.dilate(hati.astype(np.uint8), np.ones((9, 9))).astype(bool) & (tg['tanganL'] > 1.05) & (tg['tanganR'] > 1.05) & (Y < 548)
kep = campur(isi(e, .5, .84), nampak).astype(np.uint8)
gel = (K < 30) & (X > 440) & (X < 618) & (Y > 404) & (Y < 486) & ((Y > 420) | (X < 470) | (X > 580) | ((X > 512) & (X < 552))); gel = cv2.morphologyEx(gel.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); mulut = cv2.dilate(gel, np.ones((5, 5), np.uint8)); simpan('mulut', rgb, lembut(mulut))
kep = cv2.inpaint(kep, cv2.dilate(mulut, np.ones((7, 7), np.uint8)), 7, cv2.INPAINT_TELEA)
for n, x, y, sx in (('mataL', 347, 384, 400), ('mataR', 675, 332, 560)):
    simpan(n, rgb, lembut((X - x) ** 2 + (Y - y) ** 2 < 39 ** 2)); r = 50; src = kep[200 - r:200 + r + 1, sx - r:sx + r + 1].copy(); mk = np.zeros((2 * r + 1, 2 * r + 1), np.uint8); cv2.circle(mk, (r, r), r - 3, 255, -1); kep = cv2.seamlessClone(src, kep, mk, (x, y), cv2.NORMAL_CLONE)
simpan('kepala', kep.astype(float), lembut(e < 1))
# telinga (belakang kepala), tangan, kaki, hati, badan
for n, q in (('telingaL', el(172, 236, 131, 146, 10)), ('telingaR', el(754, 152, 127, 133, -10))):
    v = (al > .9) & (e > .985) & (Y < 380) & ((X < 300) if n == 'telingaL' else (X > 600)); m = (((q < .97) & (e < 1.06)) | v).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); c, l, st, _ = cv2.connectedComponentsWithStats(m); simpan(n, campur(isi(q, .3, .62), v), lembut(l == 1 + st[1:, 4].argmax()))
for n, q in tg.items(): simpan(n, campur(isi(q, .42, .9), (q < 1.01) & (al > .9) & ~merah), lembut(q < 1))
for n, pol in (('kakiL', [[0, 800], [60, 752], [150, 742], [290, 752], [330, 800], [396, 872], [404, 900], [404, 1047], [0, 1047]]), ('kakiR', [[996, 800], [940, 752], [880, 740], [770, 750], [700, 806], [622, 886], [610, 920], [610, 1047], [996, 1047]])):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.array(pol)], 1); m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 9) > .5; simpan(n, rgb.astype(float), lembut(m & (al > .9) & ~hati & (tg['tanganL'] > 1.02) & (tg['tanganR'] > 1.02)))
# bahagian hati di bawah tangan diisi dengan kaitan pink bersebelahan
hr = rgb.astype(float); bL, bR = lembut((tg['tanganL'] < 1.07))[..., None], lembut((tg['tanganR'] < 1.07))[..., None]; hr = hr * (1 - bL) + np.roll(rgb, -130, 1) * bL; hr = hr * (1 - bR) + np.roll(rgb, 130, 1) * bR; simpan('hati', hr, lembut(hati)); b = el(500, 752, 262, 238); bay = 1 - .5 * np.exp(-np.clip(e - 1, 0, 9) / .1); [bay := bay * (1 - .3 * np.exp(-np.clip(q - 1, 0, 9) / .12)) for q in tg.values()]; simpan('badan', isi(b, .5, .92) * bay[..., None], lembut(b < 1))
open('assets/bahagian.js', 'w').write('// bahagian beruang: [x, y, lebar, tinggi] dalam kanvas 996 x 1047\nconst BHG = ' + json.dumps(out) + ';\n'); print(out)
