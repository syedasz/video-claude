#!/usr/bin/env bash
# Render ikut babak (boleh ulang satu babak sahaja: ./render.sh 3), cantum, kemudian letak audio.
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p out
RANGES=(0-140 141-560 561-893 894-1220 1221-1571 1572-1799)
for i in ${@:-1 2 3 4 5 6}; do
  npx remotion render src/index.tsx KotakPremium "out/tmp$i.mp4" --frames="${RANGES[$((i-1))]}" --muted --crf=17 --jpeg-quality=92 ${CHROME:+--browser-executable="$CHROME"}
  mv "out/tmp$i.mp4" "out/seg$i.mp4"
done
printf "file 'seg%s.mp4'\n" 1 2 3 4 5 6 > out/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/list.txt -i public/audio/vo.mp3 -i public/audio/music-sfx.mp3 \
  -filter_complex "[1:a][2:a]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 60 -movflags +faststart rahsia-kotak-premium-final.mp4
