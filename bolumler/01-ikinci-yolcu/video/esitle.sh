#!/bin/sh
# Repodaki kompozisyon kaynagini OpenMontage HyperFrames calisma alanina kopyalar (projects/ git disinda).
D=$(cd "$(dirname "$0")" && pwd); R=$(cd "$D/../../.." && pwd)
WS="$R/kaynaklar/OpenMontage/projects/ikinci-yolcu-cift-pozlama/hyperframes"
mkdir -p "$WS/lib" "$WS/assets/fonts"
cp "$D/index.html" "$D/sahne.js" "$WS/"
cp "$R/assets/lib/gsap.min.js" "$WS/lib/"
cp "$R"/assets/fonts/Newsreader-*.ttf "$R/assets/fonts/OFL-newsreader.txt" "$WS/assets/fonts/"
cp "$R/kaynaklar/OpenMontage/projects/ikinci-yolcu-cift-pozlama/assets/audio/final_miks.wav" "$WS/assets/"
echo "$WS"
