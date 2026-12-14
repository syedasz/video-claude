"""Low-res PREVIEW of the HyperFrames composition (not the final render).

What it does
  1. cuts assets/source.mp4 with the EDL in edit/edl.json (picture + audio)
  2. opens index.html in headless Chrome, seeks the GSAP timeline frame by
     frame and screenshots the motion-graphics layer with a transparent
     background
  3. applies the #cam punch-ins/shake to the picture, lays the graphics on top
  4. mixes the SFX and writes out/preview.mp4 (540x960, 30 fps)

Run:  python3 tools/generate.py && python3 tools/preview.py [--fps 30] [--scale 0.5]

For the real thing use HyperFrames itself:  npx hyperframes preview  /  render.
"""
import argparse
import json
import math
import os
import subprocess
import sys

import cv2
import numpy as np
from playwright.sync_api import sync_playwright

TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(TOOLS, ".."))
OUT = os.path.join(ROOT, "out")


def build_audio_list(edl, path):
    """Projects that list every audio clip in edl["audio"] (VO, music, SFX)."""
    inputs, parts, mix = [], [], []
    for j, a in enumerate(edl["audio"]):
        inputs += ["-i", os.path.join(ROOT, a["file"])]
        ms = int(round(a["t"] * 1000))
        parts.append(f"[{j}:a]aformat=sample_rates=44100:channel_layouts=stereo,"
                     f"volume={a['volume']},adelay={ms}|{ms},apad[f{j}]")
        mix.append(f"[f{j}]")
    parts.append("".join(mix) + f"amix=inputs={len(mix)}:normalize=0:duration=longest,alimiter=limit=0.95[aout]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(parts),
                    "-map", "[aout]", "-t", str(edl["total"]), path], check=True)


def build_audio(edl, path):
    if "audio" in edl:
        return build_audio_list(edl, path)
    src = os.path.join(ROOT, "assets", "source.mp4")
    inputs = ["-i", src]
    parts, labels = [], []
    for i, s in enumerate(edl["segments"]):
        d = s["src_out"] - s["src_in"]
        parts.append(f"[0:a]atrim={s['src_in']}:{s['src_out']},asetpts=PTS-STARTPTS,"
                     f"afade=t=in:d=0.015,afade=t=out:st={d - 0.02:.3f}:d=0.02[s{i}]")
        labels.append(f"[s{i}]")
    parts.append("".join(labels) + f"concat=n={len(labels)}:v=0:a=1,aformat=sample_rates=44100:channel_layouts=stereo[dlg]")
    mix = ["[dlg]"]
    for j, fx in enumerate(edl["sfx"]):
        inputs += ["-i", os.path.join(ROOT, fx["file"])]
        ms = int(round(fx["t"] * 1000))
        parts.append(f"[{j + 1}:a]aformat=sample_rates=44100:channel_layouts=stereo,"
                     f"volume={fx['volume']},adelay={ms}|{ms}[f{j}]")
        mix.append(f"[f{j}]")
    parts.append("".join(mix) + f"amix=inputs={len(mix)}:normalize=0:duration=first,alimiter=limit=0.95[aout]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(parts),
                    "-map", "[aout]", "-t", str(edl["total"]), path], check=True)


def base_video_reader(edl, w, h, fps):
    src = os.path.join(ROOT, "assets", "source.mp4")
    parts, labels = [], []
    for i, s in enumerate(edl["segments"]):
        parts.append(f"[0:v]trim={s['src_in']}:{s['src_out']},setpts=PTS-STARTPTS,"
                     f"fps={fps},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},setsar=1[v{i}]")
        labels.append(f"[v{i}]")
    lead = edl.get("lead", 0)
    pad = f",tpad=start_duration={lead}:start_mode=clone" if lead else ""  # footage starts later (opaque intro on top)
    parts.append("".join(labels) + f"concat=n={len(labels)}:v=1:a=0{pad}[vout]")
    cmd = ["ffmpeg", "-v", "error", "-i", src, "-filter_complex", ";".join(parts), "-map", "[vout]",
           "-f", "rawvideo", "-pix_fmt", "bgr24", "-"]
    return subprocess.Popen(cmd, stdout=subprocess.PIPE)


PREVIEW_CSS = """
html, body, #root { background: transparent !important; }
#cam video { display: none !important; }
"""

SEEK_JS = """
(t) => {
  document.querySelectorAll('#root .clip').forEach(el => {
    if (el.tagName === 'VIDEO' || el.tagName === 'AUDIO') return;
    const s = parseFloat(el.dataset.start), d = parseFloat(el.dataset.duration);
    el.style.display = (t >= s - 1e-6 && t < s + d - 1e-6) ? '' : 'none';
  });
  const tl = window.__timelines['%s'];
  tl.seek(t);
  const c = (document.getElementById('cam').__gl || {}).now || {};
  return {x: c.x || 0, y: c.y || 0, scale: c.scale || 1, rotation: c.rotation || 0};
}
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--scale", type=float, default=0.5)
    ap.add_argument("--only", type=str, default="", help="comma list of times: dump stills instead of a video")
    ap.add_argument("--root", type=str, default="", help="project folder (default: repo root)")
    args = ap.parse_args()
    global ROOT, OUT
    if args.root:
        ROOT = os.path.abspath(args.root)
        OUT = os.path.join(ROOT, "out")

    edl = json.load(open(os.path.join(ROOT, "edit", "edl.json")))
    W, H = int(edl["width"] * args.scale), int(edl["height"] * args.scale)
    fps = args.fps
    n_frames = int(round(edl["total"] * fps))
    os.makedirs(OUT, exist_ok=True)

    gsap_lite = open(os.path.join(TOOLS, "gsap-lite.js")).read()

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None,
                                    args=["--force-color-profile=srgb", "--font-render-hinting=none"])
        page = browser.new_page(viewport={"width": edl["width"], "height": edl["height"]}, device_scale_factor=args.scale)
        page.route("**/gsap*.js", lambda route: route.fulfill(status=200, content_type="application/javascript", body=gsap_lite))
        page.goto("file://" + os.path.join(ROOT, "index.html"))
        page.add_style_tag(content=PREVIEW_CSS)
        page.wait_for_function("window.__timelines && window.__timelines['%s']" % edl["composition"])
        page.evaluate("document.fonts.ready")
        seek = SEEK_JS % edl["composition"]
        root = page.locator("#root")

        def overlay_at(t):
            cam = page.evaluate(seek, t)
            png = root.screenshot(omit_background=True, type="png")
            return cam, cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_UNCHANGED)

        def composite(frame, cam, ov):
            s, rot = cam["scale"], cam["rotation"]
            if abs(s - 1) > 1e-4 or abs(rot) > 1e-4 or cam["x"] or cam["y"]:
                M = cv2.getRotationMatrix2D((W / 2, H / 2), -rot, s)
                M[0, 2] += cam["x"] * args.scale
                M[1, 2] += cam["y"] * args.scale
                frame = cv2.warpAffine(frame, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            if ov.ndim == 2 or ov.shape[2] == 3:  # fully opaque frame: PNG saved without alpha
                ov = cv2.cvtColor(ov, cv2.COLOR_GRAY2BGRA if ov.ndim == 2 else cv2.COLOR_BGR2BGRA)
            if ov.shape[:2] != (H, W):
                ov = cv2.resize(ov, (W, H), interpolation=cv2.INTER_AREA)
            a = ov[:, :, 3:4].astype(np.uint16)
            out = (ov[:, :, :3].astype(np.uint16) * a + frame.astype(np.uint16) * (255 - a)) // 255
            return out.astype(np.uint8)

        reader = base_video_reader(edl, W, H, fps)
        fsize = W * H * 3

        if args.only:
            wanted = sorted(int(round(float(x) * fps)) for x in args.only.split(","))
            i, last = 0, None
            while wanted:
                buf = reader.stdout.read(fsize)
                if len(buf) < fsize:
                    if last is None or i > n_frames:
                        break
                    buf = last  # past the footage: hold the last frame
                last = buf
                if i == wanted[0]:
                    frame = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
                    cam, ov = overlay_at(i / fps)
                    cv2.imwrite(os.path.join(OUT, f"still_{i / fps:06.2f}.jpg"), composite(frame, cam, ov))
                    wanted.pop(0)
                i += 1
            reader.kill()
            browser.close()
            print("stills written to", OUT)
            return

        audio = os.path.join(OUT, "preview_audio.wav")
        build_audio(edl, audio)
        dst = os.path.join(OUT, "preview.mp4")
        enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}",
                                "-r", str(fps), "-i", "-", "-i", audio, "-map", "0:v", "-map", "1:a",
                                "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
                                "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", dst],
                               stdin=subprocess.PIPE)
        for i in range(n_frames):
            buf = reader.stdout.read(fsize)
            if len(buf) < fsize:
                buf = last  # source ran out a frame early: hold last frame
            last = buf
            frame = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
            cam, ov = overlay_at(i / fps)
            enc.stdin.write(composite(frame, cam, ov).tobytes())
            if i % 90 == 0:
                print(f"frame {i}/{n_frames}", flush=True)
        enc.stdin.close()
        enc.wait()
        reader.kill()
        browser.close()
        print("preview written:", dst)


if __name__ == "__main__":
    main()
