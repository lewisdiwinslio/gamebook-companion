set -e
cd /tmp/gd5/map && node mkspec.js >/dev/null && python3 place.py >/dev/null && cp place.py /tmp/hand/gd5_place.py
cd /tmp/hand && python3 handrender3.py gd5 2>&1 | grep -v "^  jump" | tail -4
cd /tmp/dm && python3 touch.py gd5 land | tail -1 && python3 fixmoves.py gd5 | tail -1 && python3 checkall.py gd5 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/gd5.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/gd5.final.svg','w').write(svg)
PY
rsvg-convert -w ${W:-1800} /tmp/dm/gd5.final.svg -o /tmp/gd5/map/v.png
