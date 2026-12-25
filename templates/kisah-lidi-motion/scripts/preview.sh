#!/bin/bash
# Contact sheet 12 frame. Guna: bash preview.sh page.html out "0.4 2 3.5 7 10 13.5 16.5 19 20 22.5 25.5 29"
set -e
D=$(cd "$(dirname "$0")" && pwd); PG=$1; OUT=$2; mkdir -p "$OUT"
T=$(python3 -c "import sys;print(' '.join(str(float(x)) for x in sys.argv[1].split()))" "${3:-0.4 2 3.5 7 10 13.5 16.5 19 20 22.5 25.5 29}")
python3 "$D/render.py" "$PG" "$OUT/v.mp4" 5 6 --stills=$(echo $T | tr ' ' ',')
i=0; rm -f "$OUT"/p_*.jpg
for t in $T; do ffmpeg -nostdin -y -loglevel error -i "$OUT/still_$t.jpg" -vf scale=400:-1 "$OUT/p_$(printf %02d $i).jpg"; i=$((i+1)); done
ffmpeg -nostdin -y -loglevel error -framerate 1 -i "$OUT/p_%02d.jpg" -vf "tile=6x$(( (i+5)/6 ))" -frames:v 1 "$OUT/sheet.jpg"
echo "$OUT/sheet.jpg"
