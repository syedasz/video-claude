#!/usr/bin/env bash
# Guna: ./build.sh audio/voiceover-bersih.mp3   -> out/final.mp4
set -euo pipefail
SONG=$(realpath "$1"); cd "$(dirname "$0")"; mkdir -p out; cd out
python3 ../generate.py r 0 495 a.mp4 & A=$!
python3 ../generate.py r 495 990 b.mp4 & B=$!
wait $A; wait $B
printf "file a.mp4\nfile b.mp4\n" > list.txt
ffmpeg -v error -y -f concat -i list.txt -i "$SONG" -map 0:v -map 1:a -map_metadata -1 -c:v copy -c:a aac -b:a 192k -movflags +faststart final.mp4
