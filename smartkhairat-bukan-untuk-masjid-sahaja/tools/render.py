"""python3 tools/render.py stills 0 5 10   -> out/sheet.jpg
   python3 tools/render.py video           -> out/video.mp4 (tambah nombor babak 0-6 untuk render babak itu sahaja; tanpa bunyi, 1080x1920 30fps)"""
import sys, subprocess, os
from multiprocessing import Process
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; OUT = ROOT / "out"; OUT.mkdir(exist_ok=True)
FPS, DUR = 30, 35.5; CUT = [0, 6.5, 11.5, 16.2, 20, 24.1, 28.5, DUR]
def page(p):
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
    g = b.new_page(viewport={"width": 1080, "height": 1920}); g.on("pageerror", lambda e: print("RALAT", e)); g.goto(f"file://{ROOT}/index.html?r"); g.evaluate("ready"); return b, g
def seg(ids):
    with sync_playwright() as p:
        b, g = page(p)
        for i in ids:
            f, tmp = OUT / f"seg{i}.mp4", OUT / f"tmp{i}.mp4"
            ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-colorspace", "bt470bg", str(tmp)], stdin=subprocess.PIPE)
            for n in range(round(CUT[i] * FPS), round(CUT[i + 1] * FPS)):
                g.evaluate(f"draw({n / FPS})"); ff.stdin.write(g.screenshot(type="jpeg", quality=94))
            ff.stdin.close(); assert ff.wait() == 0; tmp.rename(f); print("siap", i, flush=True)
        b.close()
if sys.argv[1] == "stills":
    from PIL import Image
    ts = [float(x) for x in sys.argv[2:]]; ims = []
    with sync_playwright() as p:
        b, g = page(p); g.on("pageerror", lambda e: print(e))
        for t in ts: g.evaluate(f"draw({t})"); f = OUT / f"s{t}.jpg"; g.screenshot(path=str(f), type="jpeg", quality=92); ims.append(Image.open(f).resize((432, 768)))
        b.close()
    c = min(5, len(ims)); sh = Image.new("RGB", (c * 440, -(-len(ims) // c) * 776), "#888")
    for i, m in enumerate(ims): sh.paste(m, (i % c * 440, i // c * 776))
    sh.save(OUT / "sheet.jpg", quality=88)
else:
    N = len(CUT) - 1; ps = [Process(target=seg, args=(x,)) for x in (([0, 1, 2], [3, 4, 5, 6]) if len(sys.argv) < 3 else [[int(i)] for i in sys.argv[2:]])]
    [x.start() for x in ps]; [x.join() for x in ps]; assert all(x.exitcode == 0 for x in ps)
    (OUT / "l.txt").write_text("".join(f"file 'seg{i}.mp4'\n" for i in range(N)))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", str(OUT / "l.txt"), "-c", "copy", str(OUT / "video.mp4")], check=True)
