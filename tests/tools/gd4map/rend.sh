set -e
cd /tmp/gd4/map && node mkspec.js >/dev/null && python3 place.py >/dev/null && cp place.py /tmp/hand/gd4_place.py
cd /tmp/hand && python3 handrender3.py gd4 2>&1 | grep -v "^  jump" | tail -4
cd /tmp/dm && python3 touch.py gd4 land | tail -1 && python3 fixmoves.py gd4 | tail -1 && python3 checkall.py gd4 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/gd4.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/gd4.final.svg','w').write(svg)
PY
rsvg-convert -w ${W:-1800} /tmp/dm/gd4.final.svg -o /tmp/gd4/map/v.png
