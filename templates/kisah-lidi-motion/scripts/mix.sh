#!/bin/bash
# Campur VO (dari align_voice.py mux) dengan muzik, muzik diperlahankan bila suara bercakap.
# Guna: bash mix.sh out/vo.mp4 music.wav out/Final_30s.mp4 [saat=30]
set -e
ffmpeg -nostdin -y -loglevel error -i "$1" -i "$2" -filter_complex "[0:a]aformat=channel_layouts=mono,loudnorm=I=-15:TP=-2,aresample=44100,asplit[v][k];[1:a]volume=0.42[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=400[d];[v][d]amix=2:normalize=0,alimiter=limit=0.9[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 -movflags +faststart -t "${4:-30}" "$3"
# Salinan kecil untuk Google Drive (had penyambung lebih kurang 7 MB)
ffmpeg -nostdin -y -loglevel error -i "$3" -c:v libx264 -b:v 1400k -maxrate 2000k -bufsize 4000k -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "${3%.mp4}_drive.mp4"
ls -l "$3" "${3%.mp4}_drive.mp4"
