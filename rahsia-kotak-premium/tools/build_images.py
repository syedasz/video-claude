"""Potong gambar daripada poster TFlorist (slides/s*.png) ke public/img (perlu model isnet-general-use.onnx dari rembg).
    python3 tools/build_images.py <laluan isnet-general-use.onnx>"""
import sys, cv2, numpy as np, onnxruntime as ort
sess = ort.InferenceSession(sys.argv[1]); nm = sess.get_inputs()[0].name
S = {i: cv2.imread(f"slides/s{i}.png") for i in range(1, 6)}


def matte(im):
    x = cv2.cvtColor(cv2.resize(im, (1024, 1024)), cv2.COLOR_BGR2RGB).astype(np.float32)
    m = sess.run(None, {nm: (x / x.max() - .5).transpose(2, 0, 1)[None]})[0][0, 0]
    m = (m - m.min()) / (m.max() - m.min())
    return np.clip((cv2.resize(m, im.shape[1::-1], interpolation=cv2.INTER_CUBIC) - .06) / .88, 0, 1)


def up(im, z=2):
    b = cv2.resize(im, None, fx=z, fy=z, interpolation=cv2.INTER_LANCZOS4)
    return cv2.addWeighted(b, 1.35, cv2.GaussianBlur(b, (0, 0), 1.8), -.35, 0)


def save(n, im, a, z=2):
    cv2.imwrite(f"public/img/{n}.png", np.dstack([up(im, z), (np.clip(cv2.resize(a.astype(np.float32), None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC), 0, 1) * 255).astype(np.uint8)]))


# Hamper dan belon (poster 2) sebagai dua lapisan. Koordinat = poster - (430, 0)
im = S[2][0:1100, 430:942]; a = matte(im)
b = np.zeros_like(a); b[:246, 205:] = 1; b[246:292, 303:] = 1; b[:324, 326:348] = 1
bal = a * b; ham = a * (1 - b)
# buang ros merah jambu yang terpotong di bucu kanan bawah
cut = np.ones_like(a); cv2.fillPoly(cut, [np.array([[286, 1100], [286, 1010], [345, 1046], [452, 1046], [462, 985], [512, 960], [512, 1100]])], 0)
soft = cv2.GaussianBlur(cut, (0, 0), 1.2)
ham *= soft; ham[690:800, 487:] = 0
# lengkapkan badan kotak hitam di belakang ros, dan kemaskan garis dasar
yy, xx = np.mgrid[0:1100, 0:512].astype(np.float32)
base = 1030 + 47 * np.sqrt(np.clip(1 - ((xx - 253) / 171) ** 2, 0, 1))
box = np.clip(base - yy, 0, 1) * np.clip(423 - xx, 0, 1) * (yy > 990)
ham *= np.where(yy > 1012, np.clip(base - yy, 0, 1), 1)
fill = np.dstack([np.full_like(xx, v) for v in im[1020, 275].astype(np.float32)])
k = ((1 - soft) * box)[..., None]
im = (im * (1 - k) + fill * k).astype(np.uint8); ham = np.maximum(ham, box * (xx > 270))
ham[:, :14] *= np.linspace(0, 1, 14); ham[:, -14:] *= np.linspace(1, 0, 14)
save("hamper", im, ham); save("belon", im[0:330, 205:512], bal[0:330, 205:512])
im = S[2][1556:1672, 735:920]; save("ros", im, np.clip((matte(im) - .16) / .5, 0, 1))
# Empat langkah ruffle
for n, (x0, y0, x1, y1) in {"t1": (32, 1296, 244, 1544), "t2": (256, 1296, 458, 1512), "t3": (470, 1306, 671, 1520), "t4": (683, 1308, 908, 1550)}.items():
    cv2.imwrite(f"public/img/{n}.jpg", up(S[2][y0:y1, x0:x1], 3), [1, 93])
r, cx, cy = 175, 468, 210
cv2.imwrite("public/img/logo.jpg", up(S[5][cy - r:cy + r, cx - r:cx + r], 2), [1, 93])
