set -e
node /tmp/ff48/map/mkspec.js
cp /tmp/ff48/map/place.py /tmp/hand/ff48_place.py
cd /tmp/hand && python3 handrender3.py ff48 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py ff48 land | tail -1 && python3 fixmoves.py ff48 | tail -1 && python3 checkall.py ff48 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ff48.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ff48.final.svg','w').write(svg)
PY
rsvg-convert -w 2400 /tmp/dm/ff48.final.svg -o /tmp/ff48/map/v.png
node /tmp/dm/putmap.js ff48
cd /tmp/mx && node full.js ff48 >/dev/null && python3 overlap.py ff48
