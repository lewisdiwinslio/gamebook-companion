cd /tmp/sim
T="437,457,551,571,172,192,497,519,539,484"
T2="437,457,551,571,172,519,539,484"
CARRY='{"key":"cr2","file":"/home/claude/gamebook/books/cr2.js","gold":"/tmp/rt/golden/cr2.athena.json"}' V=1 TOP=400 AVOID=242 TAG=carry WAY="21,$T" TRIES=150000 timeout 2400 node simbeam.js cr3 /home/claude/gamebook/books/cr3.js > /tmp/cr3/g3_carry.out 2>&1 &
V=1 TOP=600 MW=1 SEEDS=4000,5000 AVOID=242 TAG=hera WAY="21,413,$T2" TRIES=200000 timeout 2400 node simbeam.js cr3 /home/claude/gamebook/books/cr3.js > /tmp/cr3/g3_hera.out 2>&1 &
wait
V=1 TOP=600 MW=1 SEEDS=4000,5000 AVOID=242 TAG=aphrodite WAY="21,76,$T" TRIES=200000 timeout 2400 node simbeam.js cr3 /home/claude/gamebook/books/cr3.js > /tmp/cr3/g3_aph.out 2>&1
touch /tmp/cr3/gold3.done
