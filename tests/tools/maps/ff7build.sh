cd /tmp/hand && python3 handrender3.py ff7 >/dev/null && cd /tmp/dm && python3 touch.py ff7 land >/dev/null && python3 fixmoves.py ff7 | tail -1 && python3 checkall.py ff7 | tail -1 && python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ff7.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ff7.final.svg','w').write(svg)
PY
rsvg-convert -w 2529 ff7.final.svg -o ff7.final.png
