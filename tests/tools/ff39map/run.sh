set -e
cp /tmp/ff39/map/place.py /tmp/hand/ff39_place.py
cd /tmp/hand && python3 handrender3.py ff39 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py ff39 land | tail -1 && python3 fixmoves.py ff39 | tail -1 && python3 checkall.py ff39 | tail -1
python3 - <<'PY'
import json
D=json.load(open('/tmp/dm/ff39.items.json')); B=D['base']
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {D["W"]} {D["H"]}" width="{D["W"]}" height="{D["H"]}">{B["head"]}{B["bg"]}{"".join(i["m"] for i in D["items"] if i["k"]!="j")}{B["top"]}</svg>'
open('/tmp/dm/ff39.final.svg','w').write(svg)
PY
rsvg-convert -w 2000 /tmp/dm/ff39.final.svg -o /tmp/ff39/map/v.png
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.ff39=JSON.parse(fs.readFileSync('/tmp/dm/ff39.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js ff39 >/dev/null && python3 overlap.py ff39
