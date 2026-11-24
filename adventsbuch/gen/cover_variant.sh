#!/bin/bash
# Einband in anderer Höhe neu rechnen: ./cover_variant.sh <HU> <ziel.webp> <fonts.css-URL> <arbeitsordner>
# HU = Höhe in Einheiten bei Breite 300 (Original 410, Seitenverhältnis 300/HU). Gleiche Materialien wie das Original.
set -e
HU=$1; OUT=$(realpath -m "$2"); FONTS=$3; WD=$(realpath -m "$4"); GEN=$(cd "$(dirname "$0")" && pwd)
H=$(python3 -c "print(round(1200*$HU/300))")
mkdir -p "$WD"
python3 "$GEN/cover_art.py" "$WD" "$HU" "$FONTS"
for w in gold blind brass; do node "$GEN/rasterize.js" "file://$WD/cover-$w.html" "$WD/mask-$w.png" 1200 "$H"; done
cd "$WD" && PYTHONPATH="$GEN" python3 "$GEN/make_cover.py" "$OUT"
