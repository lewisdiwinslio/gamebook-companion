set -e
cd /tmp/wot1/map && node mkspec.js >/dev/null && python3 mkpe.py >/dev/null && python3 gen.py >/dev/null && python3 cross.py | tail -1
cd /tmp/hand && python3 handrender3.py wot1 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py wot1 land | tail -1 && python3 fixmoves.py wot1 | tail -1 && python3 /tmp/wot1/fixroute.py && python3 checkall.py wot1 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.wot1=JSON.parse(fs.readFileSync('/tmp/dm/wot1.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js wot1 >/dev/null && python3 overlap.py wot1
rsvg-convert -w 2600 /tmp/dm/wot1.full.svg -o /tmp/wot1map.png
