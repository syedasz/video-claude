#!/bin/bash
# EP01 Spread Emas: 3 klip 16:9 5s -> 9:16 30s dengan teks atas skrin (tanpa VO)
set -e
cd "$(dirname "$0")/.."; R=assets; T=$(mktemp -d); O=${1:-out/ep01_spread_emas_9x16.mp4}; mkdir -p out
B=/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf
M=/usr/share/fonts/opentype/inter/Inter-SemiBold.otf
printf 'BELI: RM400' > $T/1a.txt
printf 'JUAL BALIK: RM360' > $T/1b.txt
printf 'Kena tipu ke?' > $T/1c.txt
printf 'SPREAD = RM40' > $T/2a.txt
printf 'RM400 − RM360' > $T/2c.txt
printf '(Contoh simulasi sahaja)' > $T/2s.txt
printf 'Barang kemas: upah biasanya\nTAK dikembalikan sepenuhnya' > $T/2b.txt
printf 'Semak harga beli balik dulu' > $T/3a.txt
printf 'Polisi setiap kedai berbeza' > $T/3s.txt
printf 'Follow @syedashadi' > $T/3b.txt
printf '@syedashadi' > $T/wm.txt
# slow 2x with frame blending, pan crop 405x720, scale 1080x1920
S='setpts=2*PTS,framerate=30,'
P(){ echo "crop=405:720:'$1+($2-$1)*t/10':0,scale=1080:1920:flags=lanczos,setsar=1"; }
dt(){ # file font size y start end [color] [box]
  echo "drawtext=fontfile=$2:textfile=$T/$1:fontsize=$3:fontcolor=${7:-white}:line_spacing=16:text_align=C:x=(w-text_w)/2:y=$4:box=1:boxcolor=black@0.55:boxborderw=28:enable='between(t,$5,$6)'"; }
FC="[0:v]${S}$(P 760 600)[v1];[1:v]${S}$(P 250 650)[v2];[2:v]${S}$(P 500 720)[v3];"
FC+="[v1][v2][v3]concat=n=3:v=1:a=0,trim=0:30,setpts=PTS-STARTPTS,"
FC+="$(dt 1a.txt $B 88 h*0.24 0.3 3.5 0xFFD54A),$(dt 1b.txt $B 80 h*0.24 3.5 6.5 0xFF6B6B),$(dt 1c.txt $B 92 h*0.24 6.5 10),"
FC+="$(dt 2a.txt $B 96 h*0.20 10 15 0xFFD54A),$(dt 2c.txt $M 60 h*0.29 10 15),$(dt 2s.txt $M 44 h*0.36 10 15),$(dt 2b.txt $B 54 h*0.22 15 20),"
FC+="$(dt 3a.txt $B 58 h*0.22 20 25 0x7CFC9A),$(dt 3s.txt $M 44 h*0.31 20.5 25),$(dt 3b.txt $B 76 h*0.40 25 30 0xFFD54A),"
FC+="drawtext=fontfile=$M:textfile=$T/wm.txt:fontsize=40:fontcolor=white@0.8:x=(w-text_w)/2:y=h*0.09:enable='lt(t,25)',"
FC+="fade=t=out:st=29.3:d=0.7,format=yuv420p[v]"
ffmpeg -v error -y -i $R/scene1.mp4 -i $R/scene2.mp4 -i $R/scene3.mp4 \
  -f lavfi -t 30 -i anullsrc=r=48000:cl=stereo -filter_complex "$FC" \
  -map "[v]" -map 3:a -c:v libx264 -preset veryfast -crf 20 -r 30 -c:a aac -b:a 128k -shortest -movflags +faststart "$O"
