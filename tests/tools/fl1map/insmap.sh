set -e
cd /tmp/fl1/map && node mkspec.js >/dev/null && python3 mkpe.py >/dev/null && python3 gen.py >/dev/null && python3 cross.py | tail -1
cd /tmp/hand && python3 handrender3.py fl1 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py fl1 land | tail -1 && python3 fixmoves.py fl1 | tail -1 && python3 /tmp/fl1/map/fixroute.py && python3 checkall.py fl1 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.fl1=JSON.parse(fs.readFileSync('/tmp/dm/fl1.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js fl1 >/dev/null && python3 overlap.py fl1
rsvg-convert -w 2600 /tmp/dm/fl1.full.svg -o /tmp/fl1map.png
