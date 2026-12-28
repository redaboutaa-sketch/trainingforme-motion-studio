#!/usr/bin/env bash
# Rendu final d'un film : tools/render.sh <nom> -> out/<nom>.mp4 (au premier plan : HyperFrames s'arrête si son parent disparaît)
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"; HF="${TFM_HF:-$R/node_modules/.bin/hyperframes}"; V="$(basename "$1")"
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1
mkdir -p "$R/out"; cd "$R/build/$V"; "$HF" render -o "$R/out/$V.mp4" --crf "${TFM_CRF:-16}" --quiet
