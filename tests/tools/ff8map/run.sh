set -e
cd /tmp/ff8/map && node mkspec.js >/dev/null && python3 mkplace.py >/dev/null && cp places.txt /tmp/hand/ff8_place.py
cd /tmp/hand && python3 handrender3.py ff8 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py ff8 land | tail -1 && python3 fixmoves.py ff8 | tail -1 && python3 checkall.py ff8 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ff8.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ff8.final.svg','w').write(svg)
PY
rsvg-convert -w 1300 /tmp/dm/ff8.final.svg -o /tmp/ff8/map/v.png
