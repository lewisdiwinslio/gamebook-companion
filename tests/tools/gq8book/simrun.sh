#!/bin/bash
# usage: simrun.sh K STEPS [RUL] [SEED]
cd /tmp/sim; RUL=$3 SEED=${4:-99} SECRETS=70,75,100,174,190,227 node -e "
process.argv=['','','gq8','/tmp/gq8/gq8.js','$1','all','$2'];
const fs=require('fs'); let s=fs.readFileSync('/tmp/sim/simgq.js','utf8').replace(\"eval(fs.readFileSync('/home/claude/gamebook/gqg.js', 'utf8'))\",\"eval(fs.readFileSync('/tmp/gq8/gqg.js', 'utf8'))\"); eval(s);" 2>&1 | tail -5
