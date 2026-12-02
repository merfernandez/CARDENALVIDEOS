#!/bin/bash
# Vuelve a transcribir el video YA CORTADO (v-cut.mp4) para que los tiempos de los
# subtítulos salgan del audio final (evita desfases al repartir palabras).
# Uso: bash scripts/subtitulos_finales.sh carpeta_public
set -euo pipefail
DIR="public/$1"
TMP=$(mktemp -d)
ffmpeg -v error -y -i "$DIR/v-cut.mp4" -ar 16000 -ac 1 "$TMP/a.wav"
whisper.cpp/build/bin/whisper-cli -m whisper.cpp/ggml-large-v3-turbo.bin -f "$TMP/a.wav" -l es \
  --dtw large.v3.turbo -ojf -of "$TMP/dtw" -t 8 >/dev/null 2>&1
python3 scripts/dtw_captions.py "$TMP/dtw.json" "$DIR/v-cut-captions.json" >/dev/null
rm -rf "$TMP"
