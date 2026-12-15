#!/bin/bash
# EP01 Spread Emas: 3 klip ElevenLabs 16:9 5s -> 9:16 30s, teks atas skrin + VO
# Potongan babak diselaraskan dengan VO (take 3): 0-8.3 / 8.3-17.3 / 17.3-30
set -e
cd "$(dirname "$0")/.."; R=assets; T=$(mktemp -d); O=${1:-out/ep01_spread_emas_9x16.mp4}; mkdir -p out
B=/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf
M=/usr/share/fonts/opentype/inter/Inter-SemiBold.otf
VO_SHIFT=2.8   # buang senyap awal VO (~3.1s)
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
SRC=5.0417
seg(){ # input dur x0 x1
  f=$(echo "$2/$SRC" | bc -l)
  echo "[$1:v]setpts=${f}*PTS,framerate=30,trim=0:$2,setpts=PTS-STARTPTS,crop=405:720:'$3+($4-$3)*t/$2':0,scale=1080:1920:flags=lanczos,setsar=1"; }
dt(){ echo "drawtext=fontfile=$2:textfile=$T/$1:fontsize=$3:fontcolor=${7:-white}:line_spacing=16:text_align=C:x=(w-text_w)/2:y=$4:box=1:boxcolor=black@0.55:boxborderw=28:enable='between(t,$5,$6)'"; }
FC="$(seg 0 8.3 760 600)[v1];$(seg 1 9.0 250 650)[v2];$(seg 2 12.7 500 720)[v3];"
FC+="[v1][v2][v3]concat=n=3:v=1:a=0,trim=0:30,setpts=PTS-STARTPTS,"
FC+="$(dt 1a.txt $B 88 h*0.24 0.3 3.7 0xFFD54A),$(dt 1b.txt $B 80 h*0.24 3.7 6.4 0xFF6B6B),$(dt 1c.txt $B 92 h*0.24 6.4 8.3),"
FC+="$(dt 2a.txt $B 96 h*0.20 8.3 12.8 0xFFD54A),$(dt 2c.txt $M 60 h*0.29 8.3 12.8),$(dt 2s.txt $M 44 h*0.36 8.3 12.8),$(dt 2b.txt $B 54 h*0.22 12.8 17.3),"
FC+="$(dt 3a.txt $B 58 h*0.22 17.3 24.8 0x7CFC9A),$(dt 3s.txt $M 44 h*0.31 17.8 24.8),$(dt 3b.txt $B 76 h*0.40 24.8 30 0xFFD54A),"
FC+="drawtext=fontfile=$M:textfile=$T/wm.txt:fontsize=40:fontcolor=white@0.8:x=(w-text_w)/2:y=h*0.09:enable='lt(t,24.8)',"
FC+="fade=t=out:st=29.3:d=0.7,format=yuv420p[v];"
FC+="[3:a]atrim=start=$VO_SHIFT,asetpts=PTS-STARTPTS,adelay=300|300,loudnorm=I=-14:TP=-1.5:LRA=11,apad,atrim=0:30,afade=t=out:st=29.3:d=0.7[a]"
ffmpeg -v error -y -i $R/scene1.mp4 -i $R/scene2.mp4 -i $R/scene3.mp4 -i $R/vo.mp3 -filter_complex "$FC" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 23 -maxrate 1800k -bufsize 3600k -r 30 \
  -c:a aac -b:a 128k -ar 48000 -t 30 -movflags +faststart "$O"
