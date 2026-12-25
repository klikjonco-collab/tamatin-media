#!/bin/bash
# pemakaian: ./build.sh <planId> [vo.mp3]   -> out/<id>/final.mp4  (butuh npm ci, ffmpeg, python3 numpy+scipy, Chrome)
set -e
cd "$(dirname "$0")"
ID=$1; VO=${2:-vo/$ID.mp3}
mkdir -p out/$ID
npx esbuild src/plans.ts --bundle --format=esm --outfile=out/plans.mjs --log-level=error
node render2.mjs $ID out/$ID 2>&1 | grep -v "Detected\|Memory\|inadvert\|Using the" | tail -3
node mkevents.mjs $ID out/$ID/events.json
DUR=$(node -e "import('./out/plans.mjs').then(m=>console.log(m.PLANS['$ID'].dur))")
python3 ../reel-engine/mix2.py out/$ID $DUR out/$ID/mix.wav $VO
ffmpeg -y -loglevel error -i out/$ID/video.mp4 -i out/$ID/mix.wav -t $DUR -c:v copy -c:a aac -b:a 160k -af loudnorm=I=-17:TP=-1.5:LRA=9 -movflags +faststart out/$ID/final.mp4
python3 glitch.py out/$ID/final.mp4
ls -l out/$ID/final.mp4
