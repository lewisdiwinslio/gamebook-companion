cd /tmp/sim
T="437,457,551,571,172,192,497,519,539,484"
run(){ V=1 TOP=400 AVOID=242 TAG=$1 WAY="21,$2,$T" TRIES=$3 timeout 3500 node simbeam.js cr3 /home/claude/gamebook/books/cr3.js > /tmp/cr3/g_$1.out 2>&1; }
run poseidon 508 150000 & run athena 268 150000 & wait
run ares 229 150000 & run hera 413 150000 & wait
run apollo 158 150000 & run aphrodite 76 150000 & wait
touch /tmp/cr3/gold.done
