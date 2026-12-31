#!/usr/bin/env bash
# Guna dalam folder kerja di luar repo: bash <repo>/templates/motivasi-motion/pasang.sh <audio>
# Hasil: full.wav, voc.wav, suara16.wav, mix16.wav, ayat.txt (Whisper), masa.txt (masa setiap perkataan)
set -euo pipefail
A=$(realpath "$1"); T=$(dirname "$(realpath "$0")"); cp "$T"/*.py .
pip install --break-system-packages -q sherpa-onnx onnxruntime cairocffi soundfile numpy
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
for u in asr-models/sherpa-onnx-whisper-turbo.tar.bz2 source-separation-models/UVR-MDX-NET-Voc_FT.onnx asr-models/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12.tar.bz2; do
  f=$(basename $u); [ -f $f ] || curl -sfLO $B/$u; case $f in *.bz2) [ -d ${f%.tar.bz2} ] || tar xf $f --no-same-owner;; esac; done
ffmpeg -v error -y -i "$A" -ar 44100 -ac 2 full.wav; ffmpeg -v error -y -i full.wav -ar 16000 -ac 1 mix16.wav
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 full.wav); rm -f v[0-9]*.wav
for k in $(seq 0 8 ${D%.*}); do python3 suara.py pisah $k; done
python3 suara.py asr w | tee ayat.txt; python3 suara.py asr c | tee masa.txt
