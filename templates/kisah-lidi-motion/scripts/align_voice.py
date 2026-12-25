"""Find pauses in a narration file, or place narration segments onto scenes and mux into the video.

1) Find pauses:   python3 align_voice.py pauses vo.mp3
2) Place + mux:   python3 align_voice.py mux video.mp4 vo.mp3 out.mp4 "0:3.7@0.3" "3.8:8.8@6.3" ...
   Each segment is  start:end@place  (seconds in vo.mp3 -> seconds in the video).
   Rule of thumb: place each scene's line ~0.3-1.2 s after that scene starts and make sure it ends
   before the next scene starts.
"""
import subprocess, sys, re

def pauses(vo):
    for d in ('0.35', '0.18'):
        r = subprocess.run(['ffmpeg', '-i', vo, '-af', f'silencedetect=noise=-35dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True)
        pts = re.findall(r'silence_(start|end): ([0-9.]+)', r.stderr)
        print(f'--- pauses >= {d}s ---')
        for i in range(0, len(pts) - 1, 2):
            print(f'{float(pts[i][1]):7.2f} -> {float(pts[i+1][1]):7.2f}')
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo], capture_output=True, text=True).stdout
    print('duration', dur.strip())

def mux(video, vo, out, segs):
    vdur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout)
    fc, labels = [], []
    for i, s in enumerate(segs):
        rng, at = s.split('@'); a, b = rng.split(':'); ms = int(float(at) * 1000)
        fc.append(f'[1]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={float(b)-float(a)-0.06:.2f}:d=0.06,adelay={ms}|{ms}[s{i}]')
        labels.append(f'[s{i}]')
    fc.append(''.join(labels) + f'amix=inputs={len(segs)}:normalize=0,apad,atrim=0:{vdur}[out]')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', video, '-i', vo, '-filter_complex', ';'.join(fc),
                    '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], check=True)
    print('muxed:', out)

if sys.argv[1] == 'pauses': pauses(sys.argv[2])
else: mux(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5:])
