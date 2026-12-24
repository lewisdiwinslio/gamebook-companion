set -e
cd /tmp/wot3/map && node mkspec.js >/dev/null && python3 mkpe.py >/dev/null && python3 gen.py >/dev/null && python3 cross.py | tail -1
cd /tmp/hand && python3 handrender3.py wot3 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py wot3 land | tail -1 && python3 fixmoves.py wot3 | tail -1 && python3 /tmp/wot3/map/fixroute.py && python3 checkall.py wot3 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.wot3=JSON.parse(fs.readFileSync('/tmp/dm/wot3.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js wot3 >/dev/null && python3 overlap.py wot3
rsvg-convert -w 2600 /tmp/dm/wot3.full.svg -o /tmp/wot3map.png
