#!/bin/bash
# mix45.sh video.mp4 suara.wav muzik.wav output.mp4
set -e
ffmpeg -nostdin -y -loglevel error -i "$1" -i "$2" -i "$3" -filter_complex "[1:a]apad,atrim=0:45,asplit[v][k];[2:a]volume=0.5[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=450[d];[v][d]amix=2:normalize=0,alimiter=limit=0.89,apad[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -ac 2 -movflags +faststart -t 45 "$4"
