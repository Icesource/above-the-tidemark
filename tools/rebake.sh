#!/bin/bash
# Rebuild the distributable archive from the portable v1.0.0 Blender project.
set -euo pipefail
cd "$(dirname "$0")/.."
project="${1:-Above-the-Tidemark.blend}"
python="${PYTHON:-python3}"
blender="${BLENDER:-blender}"
mkdir -p proofs/baked docs/assets
"$blender" -b --factory-startup --disable-autoexec "$project" --python-exit-code 1 -P tools/extract.py
"$blender" -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/nursery.py
"$python" tools/bake.py
"$python" tools/valley.py
"$python" tools/leaves.py
"$python" tools/surface.py
"${CXX:-c++}" -std=c++17 -O3 -ffast-math -pthread tools/sky.cpp -o proofs/sky
proofs/sky 6144 > proofs/sky.ppm
cwebp -q 95 -m 5 proofs/sky.ppm -o proofs/baked/cloud.webp
"$python" tools/miniatures.py
node tools/pack.mjs
node tools/build.mjs
