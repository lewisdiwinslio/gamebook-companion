# after a map is (re)rendered and put in the app: move crowded labels, clear the compass and scale bar, then report
cd /tmp/mx
for k in "$@"; do node full.js $k >/dev/null 2>&1; done
for pass in 1 2; do python3 fixlab2.py "$@" > /tmp/mx/fl_last.txt 2>&1; node apply2.js /tmp/mx/moves2.json >/dev/null; for k in "$@"; do node full.js $k >/dev/null 2>&1; done; done
node cornerfix2.js "$@"
for k in "$@"; do node full.js $k >/dev/null 2>&1; done
BORDER=1 python3 overlap.py "$@" 2>&1 | grep -v "agent-proxy\|fonts.goo\|If a host\|Allowed\|README"
python3 insov.py "$@" 2>&1 | grep -v "agent-proxy\|fonts.goo\|If a host\|Allowed\|README\|misc': \[\]}\|'N'\]\|'2 leagues'\]"
