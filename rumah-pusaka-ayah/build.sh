#!/usr/bin/env bash
# Guna: ./build.sh audio/voiceover.mp3   -> out/final.mp4
# Render ikut segmen. Segmen yang sudah ada dalam out/ digunakan semula: padam segmen yang berubah sahaja, atau padam out/ untuk render penuh.
set -euo pipefail
SONG=$(realpath "$1"); cd "$(dirname "$0")"; mkdir -p out; cd out
CUT=(0 202 322 548 806 1036 1240 1528 1676 1876 2068 2286 2474 2715); : > list.txt
for q in 0 1 2 3 4 5 6 7 8 9 10 11 12; do echo "file s$q.mp4" >> list.txt; [ -f s$q.mp4 ] || echo "$q ${CUT[$q]} ${CUT[$((q+1))]}"; done \
 | xargs -r -P 2 -L 1 sh -c 'python3 ../generate.py r $1 $2 s$0.mp4'
ffmpeg -v error -y -f concat -i list.txt -i "$SONG" -map 0:v -map 1:a -map_metadata -1 -c:v copy -c:a aac -b:a 192k -movflags +faststart final.mp4
