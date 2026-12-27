#!/bin/bash
# usage: chain6.sh PREFIX|none  then lines "goal|req|way|K|avoid" on stdin
cd /tmp/gq6; prev=$1; i=0
while IFS='|' read g req way k av; do [ -z "$g" ] && continue; i=$((i+1)); out=/tmp/gq6/st_${g}_$i.json
  if [ "$prev" = "none" ]; then GDIR=/tmp/rt6/golden/ AVOID=$av REQ=$req PICK=${PK-lp} MAXD=${MD} OUT=$out WAY=$way GOAL=$g MODE=find STEPS=3000 timeout 3000 node simwinQ.js gq6 /tmp/gq6/gq6.js ${k:-150} > st_$g.log 2>&1; [ -f /tmp/rt6/golden/gq6.json ] && cp /tmp/rt6/golden/gq6.json $out
  else GDIR=/tmp/rt6/golden/ AVOID=$av REQ=$req PICK=${PK-lp} MAXD=${MD} PREFIX=$prev OUT=$out WAY=$way GOAL=$g MODE=stage STEPS=3000 timeout 3000 node simwinQ.js gq6 /tmp/gq6/gq6.js ${k:-150} > st_$g.log 2>&1; fi
  [ -f $out ] || { echo "FAILED at $g"; tail -n 2 st_$g.log | cut -c1-400; exit 1; }; echo "goal $g ok $(tail -n 2 st_$g.log | head -1)"; prev=$out
done
echo "DONE $prev"
