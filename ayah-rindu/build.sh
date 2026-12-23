#!/usr/bin/env bash
# Guna: ./build.sh [lagu.m4a]   -> out/senyap.mp4 (dan out/final.mp4 jika lagu diberi)
set -euo pipefail
SONG=${1:+$(realpath "$1")}; cd "$(dirname "$0")"; mkdir -p out; cd out
read -r CLIP DUR NF < <(python3 ../generate.py info); M=$((NF/2))
python3 ../generate.py r 0 $M a.mp4 & A=$!
python3 ../generate.py r $M $NF b.mp4 & Z=$!
wait $A; wait $Z
printf "file a.mp4\nfile b.mp4\n" > list.txt
ffmpeg -v error -y -f concat -i list.txt -c copy -movflags +faststart senyap.mp4
[ -z "$SONG" ] || ffmpeg -v error -y -i senyap.mp4 -ss $CLIP -t $DUR -i "$SONG" -map 0:v -map 1:a -c:v copy -af "afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($DUR-1.6)"):d=1.6" -c:a aac -b:a 192k -movflags +faststart final.mp4
