#!/bin/bash
# usage: tryways.sh book runs "edges" way1 way2 ...
k=$1; n=$2; ed=$3; shift 3
for w in "$@"; do r=$(STRONG=1 EPS=0.08 EDGES="$ed" WAY=$w TAG=w timeout 580 node /tmp/sim/simwinS.js $k /home/claude/gamebook/books/$k.js $n 2>&1 | head -2 | tr '\n' ' ' | cut -c1-330); echo "$w :: $r"; done
