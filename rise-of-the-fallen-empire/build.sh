#!/bin/bash
# ./build.sh  -> out/final.mp4 (babak yang sudah siap dalam out/ tidak dirender semula)
set -e; cd "$(dirname "$0")"; mkdir -p out ~/.fonts; cp assets/*.ttf ~/.fonts/; fc-cache -f
gcc -O3 -march=native -ffast-math -shared -fPIC -o out/engine.so engine.c -lm; export ENGINE=$PWD/out/engine.so
N=$(python3 generate.py list); seq 0 $((N-1)) | xargs -P 2 -I{} sh -c '[ -f out/s{}.mp4 ] || python3 generate.py render {} out/s{}.mp4'
for i in $(seq 0 $((N-1))); do echo "file 's$i.mp4'"; done > out/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/list.txt -i audio/rise-of-the-fallen-empire.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart out/penuh.mp4
# had GitHub 100MB
ffmpeg -v error -y -i out/penuh.mp4 -c:v libx264 -preset fast -b:v 9M -maxrate 13M -bufsize 26M -pix_fmt yuv420p -c:a copy -movflags +faststart out/final.mp4
