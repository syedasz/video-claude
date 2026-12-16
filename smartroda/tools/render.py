"""Frame-accurate local render of the HyperFrames composition (fallback when `npx hyperframes render` isn't available).
Usage: python3 tools/render.py [--fps 30] [--gsap /path/gsap.min.js] [--out out/final.mp4]
Steps the GSAP timeline frame by frame in headless Chrome, seeks each <video> exactly, screenshots,
then mixes every <audio data-start ...> with ffmpeg and muxes H.264 + AAC."""
import argparse, json, os, subprocess, sys, threading, http.server, functools, shutil, tempfile
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser()
ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--gsap", default="/home/claude/gsap-src/dist/gsap.min.js")
ap.add_argument("--out", default="out/final.mp4")
ap.add_argument("--chrome", default="/usr/bin/google-chrome")
a = ap.parse_args()
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
srv = None
# http-server (node) supports Range requests, needed for exact video seeking
port = 8791
proc = subprocess.Popen(["http-server", "-p", str(port), "-s", "-c-1", root])
import time; time.sleep(1.5)
frames = tempfile.mkdtemp(prefix="frames-")
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=a.chrome, args=["--mute-audio"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.route("**/gsap.min.js", lambda r: r.fulfill(path=a.gsap, content_type="application/javascript"))
        pg.route("https://cdn.jsdelivr.net/**", lambda r: r.abort())  # Montserrat is used from the system fonts
        pg.goto(f"http://127.0.0.1:{port}/index.html")
        pg.wait_for_function("window.__timelines && Object.keys(window.__timelines).length")
        pg.evaluate("document.fonts.ready")
        info = pg.evaluate("""() => {
          const st=document.querySelector('[data-composition-id]');
          return {id: st.dataset.compositionId, dur: parseFloat(st.dataset.duration),
            audio: [...st.querySelectorAll('audio[data-start]')].map(e=>({src:e.getAttribute('src'),start:+e.dataset.start,
              dur:+e.dataset.duration, ms:+(e.dataset.mediaStart||0), vol:+(e.dataset.volume||1)}))}}""")
        pg.evaluate("""() => { window.__render = async (t) => {
          const st=document.querySelector('[data-composition-id]'); const tl=window.__timelines[st.dataset.compositionId];
          tl.seek(t,false); const waits=[];
          for (const el of st.querySelectorAll('[data-start]')) {
            if (el.tagName==='AUDIO') continue;
            const s=+el.dataset.start, d=+el.dataset.duration, on=t>=s&&t<s+d;
            el.style.visibility = on?'visible':'hidden';
            if (el.tagName==='VIDEO' && on) {
              const target=(+el.dataset.mediaStart||0)+(t-s);
              if (Math.abs(el.currentTime-target)>0.001) waits.push(new Promise(r=>{el.addEventListener('seeked',r,{once:true}); el.currentTime=target;}));
            }
          }
          await Promise.all(waits);
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        }; }""")
        n = int(round(info["dur"] * a.fps))
        for f in range(n):
            pg.evaluate(f"window.__render({f / a.fps})")
            pg.screenshot(path=f"{frames}/{f:05d}.jpg", type="jpeg", quality=92)
            if f % 60 == 0: print(f"frame {f}/{n}", flush=True)
        b.close()
finally:
    proc.terminate()
# ---- audio mix ----
no_vo = any(au['src'].endswith('vo.mp3') and not os.path.exists(au['src']) for au in info['audio'])
if no_vo:
    print('no VO found: raising music bed to 0.9')
    for au in info['audio']:
        if au['src'].endswith('bed.mp3'): au['vol'] = 0.9
ins, flt, labels = [], [], []
for i, au in enumerate(info["audio"]):
    if not os.path.exists(au["src"]):
        print("skip missing audio:", au["src"]); continue
    k = 1 + len(ins) // 2; ins += ["-i", au["src"]]; d = int(au["start"] * 1000)
    flt.append(f"[{k}:a]atrim={au['ms']}:{au['ms'] + au['dur']},asetpts=PTS-STARTPTS,volume={au['vol']},aresample=48000,aformat=channel_layouts=stereo,adelay={d}|{d}[a{k}]")
    labels.append(f"[a{k}]")
os.makedirs(os.path.dirname(a.out) or ".", exist_ok=True)
fc = ";".join(flt) + f";{''.join(labels)}amix=inputs={len(labels)}:normalize=0,atrim=0:{info['dur']},alimiter=limit=0.95[mix]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(a.fps), "-i", f"{frames}/%05d.jpg", *ins,
                "-filter_complex", fc, "-map", "0:v", "-map", "[mix]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", a.out], check=True)
shutil.rmtree(frames)
print("done", a.out)
