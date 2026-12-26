set -e
cp /tmp/e26/map/place.py /tmp/hand/ffe26_place.py
cd /tmp/hand && python3 handrender3.py ffe26 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py ffe26 land | tail -1 && python3 fixmoves.py ffe26 | tail -1 && python3 checkall.py ffe26 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ffe26.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ffe26.final.svg','w').write(svg)
PY
rsvg-convert -w 2000 /tmp/dm/ffe26.final.svg -o /tmp/e26/map/v.png
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.ffe26=JSON.parse(fs.readFileSync('/tmp/dm/ffe26.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js ffe26 >/dev/null && python3 overlap.py ffe26
