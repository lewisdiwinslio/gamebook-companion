#!/bin/bash
# Replays every book's recorded path (winning path, or endgame for Sorcery 2-4). Prints failures and a count.
cd /tmp/sim; n=0; f=0
for g in /tmp/rt/golden/*.json; do b=$(basename $g .json); k=${b%%.*}; tag=${b#*.}; [ "$tag" = "$b" ] && tag=""; n=$((n+1))
  if grep -q '"fl": *1' $g; then out=$(MODE=check node simwinF.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"gd": *1' $g; then out=$(MODE=check node simwinK.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"cr": *1' $g; then out=$(MODE=check TAG=$tag node simwinX.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"gq": *1' $g; then out=$(MODE=check CARRY=${tag:+1} node simwinQ.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"wot": *1' $g; then out=$(MODE=check TAG=$tag node simwinW.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"lw": *1' $g; then out=$(MODE=check node simwinL.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  elif grep -q '"sor": *1' $g; then out=$(MODE=check TAG=$tag node simwinS.js $k /home/claude/gamebook/books/$k.js 1 2>&1 | tail -1)
  else out=$(MODE=check node simwin.js $k 1 2>&1 | tail -1); fi
  case "$out" in PASS*) ;; *) f=$((f+1)); echo "$b: $out" | cut -c1-300;; esac; done
echo "recorded paths: $((n-f)) of $n pass"
