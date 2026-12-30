#!/bin/zsh
# Rebuild the editable scenes on macOS with Blender 5.2.1.
# Run zsh atelier/build.zsh from the project. Outputs only go to proofs/.
set -eu
cd "${0:A:h:h}"
mkdir -p proofs
clang++ -O3 -std=c++17 -dynamiclib -o proofs/ice.dylib atelier/ice.cpp
TAG="${TAG:-rebuilt}" W=7680 PW=3840 Q=3 S=192 NOISE=.0075 \
  HAZE=.71 RAYS=.00048 GOLD=.69 WALK_X=-2.055 WALK_Y=13.32 \
  KERNEL=OFF STAGE=1 SAVE=1 RENDER=0 \
  blender -b --factory-startup --python-exit-code 1 -P atelier/main.py
