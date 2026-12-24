# re-render one map with the current renderer and put it in the app
k=$1
cd /tmp/hand && python3 handrender3.py $k | grep -v "^  jump" | tail -3
cd /tmp/dm && python3 touch.py $k land >/dev/null && python3 fixmoves.py $k | tail -1
for f in /tmp/$k/map/fixroute.py /tmp/$k/fixroute.py; do [ -f $f ] && python3 $f && break; done
python3 checkall.py $k | tail -1
