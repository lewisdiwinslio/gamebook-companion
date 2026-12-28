#!/bin/bash
# The gate: every guide or map change must pass this before it is reported done.
# Usage: bash tests/check_all.sh            (from the repo; restores the working tools under /tmp if a fresh machine)
REPO=$(cd "$(dirname "$0")/.." && pwd); T=$REPO/tests/tools; W=/home/claude/gamebook
[ -d $W ] || { mkdir -p $W/books; cp $REPO/*.js $REPO/index.html $W/; cp $REPO/books/*.js $W/books/; }
mkdir -p /tmp/sim /tmp/dm /tmp/mx /tmp/rt/golden /tmp/gt
cp $T/sim/* /tmp/sim/ 2>/dev/null; cp -n $T/maps/*.py $T/maps/*.js $T/maps/*.sh /tmp/dm/ 2>/dev/null; cp -n $T/maps/data/* /tmp/dm/ 2>/dev/null
cp -n $REPO/tests/maps/* /tmp/mx/ 2>/dev/null; cp $REPO/tests/golden/*.json /tmp/rt/golden/ 2>/dev/null; cp $REPO/tests/golden_check.sh /tmp/rt/ 2>/dev/null
# the map labels are measured in the fonts the app itself uses (IM Fell English), or the label checks mean nothing
mkdir -p ~/.fonts; cp -n $REPO/tests/fonts/*.ttf ~/.fonts/ 2>/dev/null; fc-cache -f >/dev/null 2>&1
FAIL=0
echo "== 1. recorded winning paths"; OUT=$(bash /tmp/rt/golden_check.sh | tail -1); echo "$OUT"; echo "$OUT" | grep -q "pass" && ! echo "$OUT" | grep -qv "\([0-9]*\) of \1 pass" || FAIL=1
echo "== 2. Tunnels & Trolls simulations (no errors; stuck only where listed as a known harness limit)"
# Arena of Khazan: its fights are set up in earlier sections, so starting the harness mid-book gives false errors; these two run from the start only, 300 times.
KNOWN="ak:20A akd:20A"
for k in $(cd $W/books && ls *.js | sed 's/\.js$//' | grep -E '^(bc|bcd|ded|dedd|nd|ndd|ww|wwd|gl|gld|so|sod|cot|cotd|ak|akd|aod|el|rm|rmd|vq)$'); do
  case $k in ak|akd) R=$(cd /tmp/sim && ONLY=start node simo2.js $k 300 2>&1);; *) R=$(cd /tmp/sim && node simo2.js $k 50 2>&1);; esac; E=$(echo "$R" | grep -c "ERR"); S=$(echo "$R" | grep -o "stuck [^']*" | sed "s/stuck //" | while read s; do echo "$KNOWN" | grep -qw "$k:$s" || echo $s; done | tr '\n' ' ')
  [ "$E" != "0" -o -n "$S" ] && { echo "  FAIL $k errors=$E stuck=$S"; FAIL=1; } || echo "  ok $k"; done
echo "== 3. Fighting Fantasy and Sorcery! simulations"
for k in ff1 ff2 ff3 ff8 ff11 ff14 ff19 ff20 ff21 ff23 ff25 ff28 ff29 ff30 ff31 ff32 ff34 ff35 ff36 ff38 ff39 ff41 ff16 ff43 ff44 ff45 ff46 ff49 ff50 ff51 ff52 ff53 ff54 ff55 ff56 ff57 ff59 ff40 ff48 ffe21 ffe26 ffe29 ff9 ff5 ff6 ff7 ff10 ff24 sor1 sor2 sor3 sor4; do [ -f $W/books/$k.js ] || continue; R=$(cd /tmp/sim && node simall4.js $k $W/books/$k.js 15 2>&1 | tail -1)
  echo "$R" | grep -q "errs 0 {}" && echo "  ok $k" || { echo "  FAIL $k $R"; FAIL=1; }; done
echo "== 3b. Lone Wolf simulations (every section, random play: no errors, no stuck states)"
for k in lw1 lw2 lw3 lw4 lw5; do [ -f $W/books/$k.js ] || continue; R=$(cd /tmp/sim && node simlw.js $k $W/books/$k.js 8 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "loops {}" && echo "  ok $k" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done
echo "== 3c. Way of the Tiger simulations (every section, random play, and again with random rulings: no errors, no stuck states)"
for k in wot1 wot2 wot3 wot4 wot5 wot6; do [ -f $W/books/$k.js ] || continue; for rr in "" 1; do R=$(cd /tmp/sim && RUL=$rr node simwot.js $k $W/books/$k.js 6 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "loops {}" && echo "  ok $k${rr:+ (rulings)}" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done; done
echo "== 3d. Fabled Lands simulations (every section, random play, and again with random rulings and long walks from 1: no errors, no stuck states, every section reached)"
for k in fl1; do [ -f $W/books/$k.js ] || continue; for rr in "" 1; do R=$(cd /tmp/sim && RUL=$rr LONG=${rr:+30} SEED=${rr:-99}${rr:+7} node simfl.js $k $W/books/$k.js 3 all 80 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "unseen 0" && echo "  ok $k${rr:+ (rulings)}" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done; done
echo "== 3e. GrailQuest simulations (every section, random play, and again with random rulings and long walks from the start: no errors, no stuck states, every section reached)"
for k in gq1 gq2 gq3 gq4 gq5 gq6 gq7 gq8; do [ -f $W/books/$k.js ] || continue; for rr in "" 1; do R=$(cd /tmp/sim && RUL=$rr LONG=${rr:+30} SEED=${rr:-99}${rr:+7} node simgq.js $k $W/books/$k.js 4 all 150 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "unseen 0" && echo "  ok $k${rr:+ (rulings)}" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done; done
echo "== 3f. Golden Dragon simulations (every section, random play, and again with random rulings and long walks from 1: no errors, no stuck states, every section reached)"
for k in gd1 gd3 gd4 gd5 gd6; do [ -f $W/books/$k.js ] || continue; for rr in "" 1; do R=$(cd /tmp/sim && RUL=$rr LONG=${rr:+40} SEED=${rr:-99}${rr:+7} node simgd.js $k $W/books/$k.js 4 all 150 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "unseen 0" && echo "  ok $k${rr:+ (rulings)}" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done; done
echo "== 3g. Cretan Chronicles simulations (every paragraph, random play, and again with random rulings and long walks from 1: no errors, no stuck states, every paragraph reached)"
for k in cr1 cr2 cr3; do [ -f $W/books/$k.js ] || continue; for rr in "" 1; do R=$(cd /tmp/sim && RUL=$rr LONG=${rr:+40} SEED=${rr:-99}${rr:+7} node simcr.js $k $W/books/$k.js 4 all 150 2>&1)
  echo "$R" | grep -q "errs 0 {}" && echo "$R" | grep -q "stuck {}" && echo "$R" | grep -q "unseen 0" && echo "  ok $k${rr:+ (rulings)}" || { echo "  FAIL $k $(echo $R | tr '\n' ' ' | cut -c1-300)"; FAIL=1; }; done; done
echo "== 3h. every book's rulings panel is well formed (each ruling has its key, question and two readings)"
R=$(node -e "global.window={};const fs=require('fs');for(const f of fs.readdirSync('$W/books')){if(!f.endsWith('.js')||f=='maps.js'||f=='maps2.js')continue;try{require('$W/books/'+f);}catch(e){}}const B=window.BOOKS||{};let bad=[];for(const k in B){for(const r of (B[k].rulings||[]))if(!r||!r.k||!r.q||!r.a||!r.b)bad.push(k);}console.log(bad.length?'bad '+[...new Set(bad)].join(' '):'ok');")
echo "  $R"; [ "$R" = "ok" ] || FAIL=1
echo "== 3i. no guide shows a value it does not have (undefined, NaN, null) on any card, in every engine"
(cd /tmp/sim && python3 $T/sim/mkbadtext.py simgq simgd simcr simfl simlw simwot simall4)
BT=""; for k in $(cd $W/books && ls gq*.js gd*.js cr*.js fl*.js lw*.js wot*.js 2>/dev/null | sed 's/\.js$//'); do case $k in gq*) S=simgq;; gd*) S=simgd;; cr*) S=simcr;; fl*) S=simfl;; lw*) S=simlw;; wot*) S=simwot;; esac
  case $S in simlw|simwot) R=$(cd /tmp/sim && timeout 600 node _t_$S.js $k $W/books/$k.js 1 2>&1 | grep BADTEXT);; *) R=$(cd /tmp/sim && SEED=5 timeout 600 node _t_$S.js $k $W/books/$k.js 1 all 60 2>&1 | grep BADTEXT);; esac
  [ "$R" = "BADTEXT 0" ] || BT="$BT $k:${R:-no result}"; done
for k in ff1 ff2 ff3 ff8 ff11 ff14 ff19 ff20 ff21 ff23 ff25 ff28 ff29 ff30 ff31 ff32 ff34 ff35 ff36 ff38 ff39 ff41 ff16 ff43 ff44 ff45 ff46 ff49 ff50 ff51 ff52 ff53 ff54 ff55 ff56 ff57 ff59 ff40 ff48 ffe21 ffe26 ffe29 ff9 ff5 ff6 ff7 ff10 ff24 sor1 sor2 sor3 sor4; do [ -f $W/books/$k.js ] || continue
  R=$(cd /tmp/sim && timeout 300 node _t_simall4.js $k $W/books/$k.js 1 2>&1 | grep BADTEXT); [ "$R" = "BADTEXT 0" ] || BT="$BT $k:${R:-no result}"; done
[ -z "$BT" ] && echo "  ok" || { echo "  FAIL$BT" | cut -c1-1500; FAIL=1; }
echo "== 4. every map: every possible move drawn (checkall) and no crowded labels"
for k in $(node -e "global.window={};require('$W/books/maps.js');require('$W/books/maps2.js');console.log(Object.keys(window.BOOKMAPS).join(' '))"); do
  if [ -f /tmp/dm/$k.spec.json ] || [ -f /tmp/dm/$k.items.json ]; then R=$(cd /tmp/dm && python3 checkall.py $k 2>&1 | tail -1); echo "$R" | grep -qE "(^| )0( |$)|fail(ure)?s?: ?0|0 fail" && echo "  ok moves $k" || { echo "  FAIL moves $k: $R"; FAIL=1; }; fi
  (cd /tmp/mx && node full.js $k >/dev/null 2>&1); done
OV=$(cd /tmp/mx && BORDER=1 python3 overlap.py $(node -e "global.window={};require('$W/books/maps.js');require('$W/books/maps2.js');console.log(Object.keys(window.BOOKMAPS).join(' '))") 2>&1 | grep -v proxy | grep -v " 0$" | grep -v "^ ")
[ -z "$OV" ] && echo "  ok labels" || { echo "  FAIL labels: $OV"; FAIL=1; }
KS=$(node -e "global.window={};require('$W/books/maps.js');require('$W/books/maps2.js');console.log(Object.keys(window.BOOKMAPS).join(' '))")
IO=$(cd /tmp/mx && python3 insov.py $KS 2>&1 | grep "'o': \[\[")
[ -z "$IO" ] && echo "  ok no plan box over another" || { echo "  FAIL plan boxes overlap: $IO" | cut -c1-800; FAIL=1; }
RA=$(cd /tmp/mx && python3 regaud.py $KS 2>&1 | grep -v "agent-proxy\|fonts.goo\|If a host\|Allowed\|README" | grep -v "\['', '', ''\]$\|\[''\]$\|\['', ''\]$")
[ -z "$RA" ] && echo "  ok every label sits in its own plan" || { echo "  FAIL labels outside their plan: $RA" | cut -c1-800; FAIL=1; }
echo; [ $FAIL = 0 ] && echo "GATE PASSED" || echo "GATE FAILED"
