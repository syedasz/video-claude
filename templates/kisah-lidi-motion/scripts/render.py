"""Render an animated HTML page (exposing window.seek(t)) into a 1080x1920 MP4.
Usage: python3 render.py page.html out.mp4 [scenes=5] [secs_per_scene=6] [--stills t1,t2,...]
The page must define seek(T) that draws the frame at time T seconds (deterministic, no timers).
"""
import subprocess, os, sys
from playwright.sync_api import sync_playwright

args = [a for a in sys.argv[1:] if not a.startswith('--')]
html, out = os.path.abspath(args[0]), os.path.abspath(args[1])
N = int(args[2]) if len(args) > 2 else 5
SD = float(args[3]) if len(args) > 3 else 6
stills = None
for a in sys.argv:
    if a.startswith('--stills='):
        stills = [float(x) for x in a.split('=', 1)[1].split(',')]
FPS = 30
work = os.path.dirname(out)
chrome = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + html); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    if stills:
        for t in stills:
            pg.evaluate(f'seek({t})')
            pg.screenshot(path=os.path.join(work, f'still_{t}.jpg'), type='jpeg', quality=80)
        print('stills written'); b.close(); sys.exit(0)
    parts = []
    for i in range(N):
        tmp = os.path.join(work, f'scene{i}.tmp.mp4'); fin = os.path.join(work, f'scene{i}.mp4')
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
        for f in range(int(SD * FPS)):
            pg.evaluate(f'seek({i*SD + f/FPS})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close()
        if ff.wait() == 0: os.rename(tmp, fin)
        parts.append(fin); print('scene', i, 'done', flush=True)
    b.close()

lst = os.path.join(work, 'list.txt')
open(lst, 'w').write(''.join(f"file '{x}'\n" for x in parts))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
print('video:', out)
