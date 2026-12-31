#!/bin/bash
# Tiga klip asal -> assets/base.mp4 (1080x1920, 30fps, tanpa bunyi). Setiap baris: klip, mula, tamat (saat sumber), tempoh dalam video
set -e; cd "$(dirname "$0")/.."; mkdir -p out; rm -f out/b*.mp4 out/l.txt; i=0
while read -r c a b d; do
  i=$((i+1)); f=out/b$(printf %02d $i).mp4; n=$(python3 -c "print(round($d*30))"); k=$(python3 -c "print($d/($b-$a))")
  ffmpeg -nostdin -v error -y -ss $a -t $(python3 -c "print($b-$a)") -i clips/$c.mp4 -an -vf "setpts=(PTS-STARTPTS)*$k,scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:3:3,unsharp=7:7:0.9:5:5:0,fps=30,tpad=stop_mode=clone:stop_duration=6" -frames:v $n -c:v libx264 -crf 14 -preset fast -pix_fmt yuv420p -g 30 $f
  echo "file '$(basename $f)'" >> out/l.txt
done <<'L'
c2 7.7 10 4.75
c2 0 1.5 5.15
c2 0 2.55 3.15
c2 2.55 4.3 3.8
c2 4.3 8.6 3.45
c3 0 6.05 5.7
c3 6.05 7.45 1.4
c3 7.45 7.6 2.6
c3 7.6 10 3.9
c1 0 4 3.7
c1 4 5.4 2.9
c1 5.4 10 8.6
L
ffmpeg -v error -y -f concat -i out/l.txt -c copy assets/base.mp4
