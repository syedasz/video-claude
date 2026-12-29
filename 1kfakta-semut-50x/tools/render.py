"""python3 tools/render.py stills 0 5 10   -> out/sheet.jpg
   python3 tools/render.py video [segmen]  -> out/video.mp4 (tanpa bunyi, 1080x1920 30fps). Sempadan segmen diambil daripada tools/timing.json"""
import sys, subprocess, os, json
from multiprocessing import Process
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; OUT = ROOT / "out"; OUT.mkdir(exist_ok=True)
J = json.loads((ROOT / "tools/timing.json").read_text()); FPS, DUR = 30, J["dur"]; CUT = J["scenes"] + [DUR]
def page(p):
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
    g = b.new_page(viewport={"width": 1080, "height": 1920}); g.on("pageerror", lambda e: print("RALAT", e)); g.goto(f"file://{ROOT}/index.html?r"); g.evaluate("ready"); return b, g
def seg(ids):
    with sync_playwright() as p:
        b, g = page(p)
        for i in ids:
            f, tmp = OUT / f"seg{i}.mp4", OUT / f"tmp{i}.mp4"
            ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-colorspace", "bt470bg", str(tmp)], stdin=subprocess.PIPE)
            for n in range(round(CUT[i] * FPS), round(CUT[i + 1] * FPS)):
                g.evaluate(f"draw({n / FPS})"); ff.stdin.write(g.screenshot(type="jpeg", quality=93))
            ff.stdin.close(); assert ff.wait() == 0; tmp.rename(f); print("siap", i, flush=True)
        b.close()
if sys.argv[1] == "stills":
    from PIL import Image
    ts = [float(x) for x in sys.argv[2:]]; ims = []
    with sync_playwright() as p:
        b, g = page(p)
        for t in ts: g.evaluate(f"draw({t})"); f = OUT / f"s{t}.jpg"; g.screenshot(path=str(f), type="jpeg", quality=92); ims.append(Image.open(f).resize((432, 768)))
        b.close()
    c = min(5, len(ims)); sh = Image.new("RGB", (c * 440, -(-len(ims) // c) * 776), "#888")
    for i, m in enumerate(ims): sh.paste(m, (i % c * 440, i // c * 776))
    sh.save(OUT / "sheet.jpg", quality=88)
else:
    N = len(CUT) - 1; ps = [Process(target=seg, args=(x,)) for x in ((list(range(0, N, 2)), list(range(1, N, 2))) if len(sys.argv) < 3 else [[int(i)] for i in sys.argv[2:]])]
    [x.start() for x in ps]; [x.join() for x in ps]; assert all(x.exitcode == 0 for x in ps)
    (OUT / "l.txt").write_text("".join(f"file 'seg{i}.mp4'\n" for i in range(N)))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", str(OUT / "l.txt"), "-c", "copy", str(OUT / "video.mp4")], check=True)
