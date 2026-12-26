set -e
cp /tmp/e29/map/place.py /tmp/hand/ffe29_place.py
cd /tmp/hand && python3 handrender3.py ffe29 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py ffe29 land | tail -1 && python3 fixmoves.py ffe29 | tail -1 && python3 checkall.py ffe29 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ffe29.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ffe29.final.svg','w').write(svg)
PY
rsvg-convert -w 2000 /tmp/dm/ffe29.final.svg -o /tmp/e29/map/v.png
node /tmp/dm/putmap.js ffe29
cd /tmp/mx && node full.js ffe29 >/dev/null && python3 overlap.py ffe29
