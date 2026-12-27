set -e
cd /tmp/gq6/map && node mkspec.js >/dev/null && python3 place.py >/dev/null && cp place.py /tmp/hand/gq6_place.py
cd /tmp/hand && python3 handrender3.py gq6 2>&1 | grep -v "^  jump" | tail -4
cd /tmp/dm && python3 touch.py gq6 land | tail -1 && python3 fixmoves.py gq6 | tail -1 && python3 checkall.py gq6 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/gq6.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/gq6.final.svg','w').write(svg)
PY
rsvg-convert -w ${W:-1800} /tmp/dm/gq6.final.svg -o /tmp/gq6/map/v.png
