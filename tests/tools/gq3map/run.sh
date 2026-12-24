set -e
cd /tmp/gq3/map2 && node mkspec.js >/dev/null && python3 gen.py | tail -1 && python3 mkplace.py >/dev/null
cd /tmp/hand && python3 handrender3.py gq3 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py gq3 land | tail -1 && python3 fixmoves.py gq3 | tail -1 && python3 checkall.py gq3 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.gq3=JSON.parse(fs.readFileSync('/tmp/dm/gq3.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js gq3 >/dev/null && python3 overlap.py gq3
rsvg-convert -w 2000 /tmp/dm/gq3.full.svg -o /tmp/gq3map.png
