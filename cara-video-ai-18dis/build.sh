#!/bin/bash
# Bina video akhir 30s: babak 1 (HyperFrames) + babak 2 (klip Claude Motion) + babak 3 (HyperFrames) + VO ElevenLabs.
set -e
cd "$(dirname "$0")"
mkdir -p out
[ -f out/s13.mp4 ] || PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome npx -y hyperframes render --output out/s13.mp4
ffmpeg -v error -y -i out/s13.mp4 -i assets/clip/scene2-motion.mp4 -i assets/vo_raw.mp3 -i assets/pad.wav -i assets/chime.wav -filter_complex "
[0:v]trim=0:10,setpts=PTS-STARTPTS,fps=30,format=yuv420p[a];
[1:v]trim=0:10,setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,fps=30,format=yuv420p,setsar=1[b];
[0:v]trim=10:20,setpts=PTS-STARTPTS,fps=30,format=yuv420p[c];
[a][b][c]concat=n=3:v=1:a=0[v];
[2:a]atrim=0:6.45,asetpts=PTS-STARTPTS,adelay=400|400[v1];
[2:a]atrim=6.55:14.6,asetpts=PTS-STARTPTS,adelay=10400|10400[v2];
[2:a]atrim=14.65:23.8,asetpts=PTS-STARTPTS,adelay=20300|20300[v3];
[3:a]volume=0.25[pad];
[4:a]asplit=2[ch1][ch2];[ch1]adelay=10000|10000,volume=0.3[k1];[ch2]adelay=20000|20000,volume=0.3[k2];
[v1][v2][v3][pad][k1][k2]amix=inputs=6:normalize=0:duration=longest,atrim=0:30,aresample=44100[aud]" \
 -map "[v]" -map "[aud]" -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -movflags +faststart -t 30 out/final.mp4
cp out/final.mp4 cara-video-ai-18dis-final.mp4
