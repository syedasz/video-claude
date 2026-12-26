#!/usr/bin/env bash
# Guna: ./build.sh audio/voiceover.mp3   -> out/final.mp4
# Satu segmen bagi setiap babak. Segmen yang sudah ada dalam out/ digunakan semula: padam segmen yang berubah sahaja (s<babak>.mp4), atau padam out/ untuk render penuh.
set -euo pipefail
SONG=$(realpath "$1"); cd "$(dirname "$0")"; mkdir -p out; cd out
read -ra CUT <<< "$(python3 ../generate.py cuts)"; N=$((${#CUT[@]}-1)); : > list.txt
for ((q=0;q<N;q++)); do echo "file s$q.mp4" >> list.txt; [ -f s$q.mp4 ] || echo "$q ${CUT[$q]} ${CUT[$((q+1))]}"; done \
 | xargs -r -P 2 -L 1 sh -c 'python3 ../generate.py r $1 $2 s$0.mp4'
ffmpeg -v error -y -f concat -i list.txt -i "$SONG" -map 0:v -map 1:a -map_metadata -1 -c:v copy -c:a aac -b:a 192k -movflags +faststart final.mp4
