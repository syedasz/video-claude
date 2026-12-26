"""Semak frame: python3 tools/stills.py out/sheet.jpg 0 1.5 3 ..."""
import sys, os, io
from PIL import Image
from playwright.sync_api import sync_playwright
ts = [float(x) for x in sys.argv[2:]]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
    g = b.new_page(viewport={"width": 1080, "height": 1920}); g.on("pageerror", lambda e: print("ERR", e)); g.on("console", lambda m: print(m.text))
    g.goto("file://" + os.path.abspath("index.html")); g.evaluate("document.fonts.ready.then(()=>1)"); ims = []
    for t in ts:
        g.evaluate(f"void tl.seek({t},false)"); ims.append(Image.open(io.BytesIO(g.screenshot(type="jpeg"))).resize((400, 711)))
    print("shots", flush=True); b.close()
c = 5; s = Image.new("RGB", (c * 406, (len(ims) + c - 1) // c * 717))
for i, m in enumerate(ims): s.paste(m, (i % c * 406, i // c * 717))
os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True); s.save(sys.argv[1])
